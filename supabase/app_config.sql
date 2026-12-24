-- ============================================================================
-- AIRBUBESS — CONFIGURATION GLOBALE SUPABASE (app_config + admin_set_app_config)
-- Script autonome, idempotent et sans risque pour admin_credentials.
-- Relie :
--   - Bannières & Partenaires (key = 'banners')
--   - Partenaires du simulateur de crédit (key = 'credit_partners')
--   - Identité du site, Footer, Réseaux sociaux, YouTube & Paramètres (key = 'site_settings')
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. PRÉREQUIS ADMIN (NE MODIFIE JAMAIS les identifiants admin existants)
-- ----------------------------------------------------------------------------
create table if not exists public.admin_credentials (
  id text primary key default 'primary',
  login text not null unique,
  password_hash text not null,
  display_name text not null default 'Administrateur',
  failed_attempts integer not null default 0 check (failed_attempts >= 0),
  locked_until timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.admin_credentials enable row level security;
revoke all on table public.admin_credentials from public, anon, authenticated;

create table if not exists public.admin_sessions (
  token_hash text primary key,
  admin_id text not null references public.admin_credentials(id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);

create index if not exists idx_admin_sessions_expires on public.admin_sessions (expires_at);
alter table public.admin_sessions enable row level security;
revoke all on table public.admin_sessions from public, anon, authenticated;

create or replace function public.require_admin_session(p_token text)
returns text
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_hash text;
  v_admin_id text;
begin
  if p_token is null or char_length(trim(p_token)) < 32 then
    raise exception 'unauthorized' using errcode = '28000';
  end if;

  v_hash := encode(digest(trim(p_token), 'sha256'), 'hex');

  select s.admin_id into v_admin_id
  from public.admin_sessions s
  where s.token_hash = v_hash
    and s.expires_at > now();

  if v_admin_id is null then
    raise exception 'unauthorized' using errcode = '28000';
  end if;

  return v_admin_id;
end;
$$;

revoke all on function public.require_admin_session(text) from public, anon, authenticated;

-- ----------------------------------------------------------------------------
-- 2. TABLE UNIQUE DE CONFIGURATION : public.app_config
-- ----------------------------------------------------------------------------
create table if not exists public.app_config (
  key text primary key check (key in ('banners', 'credit_partners', 'site_settings')),
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Assure la contrainte si une ancienne version existait déjà
do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'app_config_key_check'
      and conrelid = 'public.app_config'::regclass
  ) then
    alter table public.app_config
      add constraint app_config_key_check
      check (key in ('banners', 'credit_partners', 'site_settings'));
  end if;
end $$;

-- RLS : lecture publique pour tous les visiteurs, écriture bloquée (RPC SECURITY DEFINER uniquement)
alter table public.app_config enable row level security;

grant usage on schema public to anon, authenticated;
revoke insert, update, delete, truncate on table public.app_config from public, anon, authenticated;
grant select on table public.app_config to anon, authenticated;

drop policy if exists "app_config_select_public" on public.app_config;
create policy "app_config_select_public"
  on public.app_config
  for select
  to anon, authenticated
  using (true);

-- ----------------------------------------------------------------------------
-- 3. RPC ADMINISTRATEUR : public.admin_set_app_config(p_token, p_key, p_value)
-- ----------------------------------------------------------------------------
create or replace function public.admin_set_app_config(
  p_token text,
  p_key text,
  p_value jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_row public.app_config%rowtype;
begin
  -- Vérifie strictement la session admin active
  perform public.require_admin_session(p_token);

  if p_key is null or p_key not in ('banners', 'credit_partners', 'site_settings') then
    return jsonb_build_object('ok', false, 'error', 'invalid_key', 'message', 'Clé de configuration invalide.');
  end if;

  if p_value is null then
    return jsonb_build_object('ok', false, 'error', 'invalid_value', 'message', 'Valeur JSON manquante.');
  end if;

  if p_key in ('banners', 'credit_partners') and jsonb_typeof(p_value) <> 'array' then
    return jsonb_build_object('ok', false, 'error', 'invalid_type', 'message', 'Une liste JSON (array) est attendue pour ' || p_key || '.');
  end if;

  if p_key = 'site_settings' and jsonb_typeof(p_value) <> 'object' then
    return jsonb_build_object('ok', false, 'error', 'invalid_type', 'message', 'Un objet JSON (object) est attendu pour site_settings.');
  end if;

  insert into public.app_config (key, value, updated_at)
  values (p_key, p_value, now())
  on conflict (key) do update
  set
    value = excluded.value,
    updated_at = now()
  returning * into v_row;

  if v_row.key is null then
    return jsonb_build_object('ok', false, 'error', 'save_failed', 'message', 'La configuration n''a pas été enregistrée.');
  end if;

  return jsonb_build_object(
    'ok', true,
    'row', to_jsonb(v_row)
  );
end;
$$;

revoke all on function public.admin_set_app_config(text, text, jsonb) from public;
grant execute on function public.admin_set_app_config(text, text, jsonb) to anon, authenticated;

-- ----------------------------------------------------------------------------
-- 4. MIGRATION DOUCE DES ANCIENNES TABLES (UNIQUEMENT SI LA CLÉ N'EXISTE PAS)
--    Ne remplace jamais une configuration déjà enregistrée dans app_config.
-- ----------------------------------------------------------------------------
do $$
declare
  v_banners jsonb;
  v_credit jsonb;
  v_site jsonb;
begin
  -- 4.1 Bannières & Partenaires
  if not exists (select 1 from public.app_config where key = 'banners') then
    if to_regclass('public.banners') is not null then
      select coalesce(jsonb_agg(to_jsonb(b) order by b.sort_order asc, b.created_at asc), '[]'::jsonb)
        into v_banners
      from public.banners b;
    end if;

    if v_banners is null or jsonb_array_length(v_banners) = 0 then
      v_banners := '[
        {"id":"wave","slot":"gauche","name":"Wave","icon":"💸","tagline":"Envoyez et recevez de l''argent gratuitement, en un instant, partout au Sénégal.","cta":"Télécharger l''app","link":"","img":null,"video":null,"c1":"#00B5E2","c2":"#0071B9","bg_mode":"gradient","sort_order":0,"active":true},
        {"id":"orange","slot":"droit","name":"Orange Money","icon":"📲","tagline":"Payez vos achats et transférez de l''argent, même sans internet.","cta":"Découvrir","link":"","img":null,"video":null,"c1":"#FF8B00","c2":"#E2571B","bg_mode":"gradient","sort_order":1,"active":true},
        {"id":"yobante","slot":"carrousel","name":"Yobante Express","icon":"🚚","tagline":"Livraison rapide et sécurisée de vos colis partout au Sénégal, suivi en temps réel.","cta":"Expédier maintenant","link":"","img":null,"video":null,"c1":"#22B573","c2":"#0B7A44","bg_mode":"gradient","sort_order":2,"active":true},
        {"id":"teranga","slot":"carrousel","name":"Teranga Assurance","icon":"🛡️","tagline":"Assurance auto et habitat dès 25 000 FCFA par an, souscription en ligne.","cta":"Obtenir un devis","link":"","img":null,"video":null,"c1":"#7B3FE4","c2":"#4A22B8","bg_mode":"gradient","sort_order":3,"active":true},
        {"id":"dakarweb","slot":"carrousel","name":"Dakar Web Studio","icon":"💼","tagline":"Créez votre boutique en ligne et vendez davantage vos produits sur Airbubess.","cta":"Créer mon site","link":"","img":null,"video":null,"c1":"#F0326E","c2":"#B0125B","bg_mode":"gradient","sort_order":4,"active":true}
      ]'::jsonb;
    end if;

    insert into public.app_config (key, value, updated_at)
    values ('banners', v_banners, now())
    on conflict (key) do nothing;
  end if;

  -- 4.2 Partenaires Crédit
  if not exists (select 1 from public.app_config where key = 'credit_partners') then
    if to_regclass('public.credit_partners') is not null then
      select coalesce(jsonb_agg(to_jsonb(cp) order by cp.sort_order asc, cp.created_at asc), '[]'::jsonb)
        into v_credit
      from public.credit_partners cp;
    end if;

    if v_credit is null or jsonb_array_length(v_credit) = 0 then
      v_credit := '[
        {"id":"creditsn","name":"Crédit Sénégal","icon":"🏦","img":null,"tagline":"Crédit immobilier et auto aux meilleurs taux, réponse en 48 h.","rate":6.5,"min_amount":500000,"max_amount":50000000,"max_months":84,"cta":"Demander un crédit","link":"","c1":"#1565C0","c2":"#0B7A44","sort_order":0,"active":true},
        {"id":"microfin","name":"MicroFin Afrique","icon":"💰","img":null,"tagline":"Microcrédit rapide de 100 000 à 5 000 000 FCFA, sans garantie.","rate":12,"min_amount":100000,"max_amount":5000000,"max_months":36,"cta":"Obtenir un financement","link":"","c1":"#FF8B00","c2":"#E2571B","sort_order":1,"active":true},
        {"id":"immocredit","name":"Immo Crédit Plus","icon":"🏠","img":null,"tagline":"Financez votre logement dès 7 % par an, jusqu''à 120 mois.","rate":7.2,"min_amount":1000000,"max_amount":75000000,"max_months":120,"cta":"Simuler mon prêt","link":"","c1":"#7B3FE4","c2":"#4A22B8","sort_order":2,"active":true}
      ]'::jsonb;
    end if;

    insert into public.app_config (key, value, updated_at)
    values ('credit_partners', v_credit, now())
    on conflict (key) do nothing;
  end if;

  -- 4.3 Site & Footer + Chaîne YouTube + Paramètres
  if not exists (select 1 from public.app_config where key = 'site_settings') then
    if to_regclass('public.site_settings') is not null then
      select to_jsonb(s) - 'id' - 'updated_at'
        into v_site
      from public.site_settings s
      where s.id = 'default'
      limit 1;
    end if;

    if v_site is null then
      v_site := '{
        "logo_img": null,
        "logo_name": "Airbubess",
        "footer_about": "",
        "footer_contact": "",
        "copyright": "© 2026 Airbubess Sénégal — Tous droits réservés. La plateforme sénégalaise de petites annonces gratuites : immobilier, véhicules, emploi et services.",
        "social": {"facebook":"","x":"","instagram":"","youtube":"","linkedin":"","tiktok":"","whatsapp":""},
        "video_banner": {"active":true,"title":"Découvrez les nouvelles offres en vidéo","subtitle":"Visites, démonstrations et bons plans en vidéo sur YouTube","channels":[],"videos":[]},
        "support_email": "support@airbubess.sn",
        "allow_pro_signup": true,
        "allow_email_login": true
      }'::jsonb;
    end if;

    insert into public.app_config (key, value, updated_at)
    values ('site_settings', v_site, now())
    on conflict (key) do nothing;
  end if;
end $$;

-- Recharge immédiatement le cache de schéma PostgREST
notify pgrst, 'reload schema';
