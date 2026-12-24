-- ============================================================================
-- AIRBUBESS — Script SQL complet & unique des fonctions RPC d'administration
-- (SECURITY DEFINER + colonnes manquantes + droits GRANT + politiques publiques)
--
-- Exécutez ce script entier dans Supabase > SQL Editor > New query > Run.
-- Sûr à réexécuter : il NE supprime PAS vos données et NE réinitialise PAS
-- votre compte administrateur existant dans public.admin_credentials.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. TABLES & COLONNES (migrations idempotentes)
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

alter table if exists public.ads add column if not exists status text not null default 'En_attente';
alter table if exists public.ads add column if not exists refusal_reason text;
alter table if exists public.ads add column if not exists badges jsonb not null default '[]'::jsonb;
alter table if exists public.ads add column if not exists views integer not null default 0;
alter table if exists public.ads add column if not exists attrs jsonb not null default '{}'::jsonb;
alter table if exists public.ads add column if not exists photos jsonb not null default '[]'::jsonb;
alter table if exists public.ads add column if not exists updated_at timestamptz not null default now();

-- Répare proprement la contrainte CHECK sur public.ads.status
do $$
declare
  v_con record;
begin
  for v_con in
    select conname
    from pg_constraint
    where conrelid = 'public.ads'::regclass
      and contype = 'c'
      and pg_get_constraintdef(oid) ilike '%status%'
  loop
    execute format('alter table public.ads drop constraint if exists %I', v_con.conname);
  end loop;
end $$;

update public.ads set status = 'En_attente'
where status is null or status not in ('En_attente', 'Validee', 'Refusee');

alter table public.ads alter column status set default 'En_attente';
alter table public.ads alter column status set not null;
alter table public.ads add constraint ads_status_check
  check (status in ('En_attente', 'Validee', 'Refusee'));

create table if not exists public.reports (
  id text primary key default ('rep_' || replace(gen_random_uuid()::text, '-', '')),
  ad_id text references public.ads(id) on delete cascade,
  reporter_id uuid references public.profiles(id) on delete set null,
  reporter_name text not null default 'Utilisateur anonyme',
  reason text not null default 'Autre',
  message text not null default '',
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.reports add column if not exists resolved boolean not null default false;

create table if not exists public.banners (
  id text primary key default ('b_' || replace(gen_random_uuid()::text, '-', '')),
  slot text not null default 'carrousel' check (slot in ('gauche', 'droit', 'carrousel')),
  name text not null,
  icon text default '✨',
  tagline text default '',
  cta text default 'Découvrir',
  link text default '',
  img text,
  video text,
  c1 text default '#1565C0',
  c2 text default '#0B7A44',
  bg_mode text not null default 'gradient' check (bg_mode in ('gradient', 'media')),
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.banners add column if not exists slot text not null default 'carrousel';
alter table public.banners add column if not exists icon text default '✨';
alter table public.banners add column if not exists tagline text default '';
alter table public.banners add column if not exists cta text default 'Découvrir';
alter table public.banners add column if not exists link text default '';
alter table public.banners add column if not exists img text;
alter table public.banners add column if not exists video text;
alter table public.banners add column if not exists c1 text default '#1565C0';
alter table public.banners add column if not exists c2 text default '#0B7A44';
alter table public.banners add column if not exists bg_mode text not null default 'gradient';
alter table public.banners add column if not exists sort_order integer not null default 0;
alter table public.banners add column if not exists active boolean not null default true;
alter table public.banners add column if not exists created_at timestamptz not null default now();
alter table public.banners add column if not exists updated_at timestamptz not null default now();

create table if not exists public.credit_partners (
  id text primary key default ('cp_' || replace(gen_random_uuid()::text, '-', '')),
  name text not null,
  icon text default '🏦',
  img text,
  tagline text default '',
  rate numeric(5,2) not null default 7.0,
  min_amount bigint not null default 100000,
  max_amount bigint not null default 50000000,
  max_months integer not null default 84,
  cta text default 'Demander un crédit',
  link text default '',
  c1 text default '#1565C0',
  c2 text default '#0B7A44',
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.credit_partners add column if not exists icon text default '🏦';
alter table public.credit_partners add column if not exists img text;
alter table public.credit_partners add column if not exists tagline text default '';
alter table public.credit_partners add column if not exists rate numeric(5,2) not null default 7.0;
alter table public.credit_partners add column if not exists min_amount bigint not null default 100000;
alter table public.credit_partners add column if not exists max_amount bigint not null default 50000000;
alter table public.credit_partners add column if not exists max_months integer not null default 84;
alter table public.credit_partners add column if not exists cta text default 'Demander un crédit';
alter table public.credit_partners add column if not exists link text default '';
alter table public.credit_partners add column if not exists c1 text default '#1565C0';
alter table public.credit_partners add column if not exists c2 text default '#0B7A44';
alter table public.credit_partners add column if not exists sort_order integer not null default 0;
alter table public.credit_partners add column if not exists active boolean not null default true;
alter table public.credit_partners add column if not exists created_at timestamptz not null default now();
alter table public.credit_partners add column if not exists updated_at timestamptz not null default now();

create table if not exists public.site_settings (
  id text primary key default 'default' check (id = 'default'),
  logo_img text,
  logo_name text not null default 'Airbubess',
  footer_about text not null default '',
  footer_contact text not null default '',
  copyright text not null default '© 2026 Airbubess Sénégal — Tous droits réservés. La plateforme sénégalaise de petites annonces gratuites : immobilier, véhicules, emploi et services.',
  social jsonb not null default '{"facebook":"","x":"","instagram":"","youtube":"","linkedin":"","tiktok":"","whatsapp":""}'::jsonb,
  video_banner jsonb not null default '{"active":true,"title":"Découvrez les nouvelles offres en vidéo","subtitle":"Visites, démonstrations et bons plans en vidéo sur YouTube","channels":[],"videos":[]}'::jsonb,
  support_email text not null default 'support@airbubess.sn',
  allow_pro_signup boolean not null default true,
  allow_email_login boolean not null default true,
  updated_at timestamptz not null default now()
);
alter table public.site_settings add column if not exists logo_img text;
alter table public.site_settings add column if not exists logo_name text not null default 'Airbubess';
alter table public.site_settings add column if not exists footer_about text not null default '';
alter table public.site_settings add column if not exists footer_contact text not null default '';
alter table public.site_settings add column if not exists copyright text not null default '© 2026 Airbubess Sénégal — Tous droits réservés. La plateforme sénégalaise de petites annonces gratuites : immobilier, véhicules, emploi et services.';
alter table public.site_settings add column if not exists social jsonb not null default '{"facebook":"","x":"","instagram":"","youtube":"","linkedin":"","tiktok":"","whatsapp":""}'::jsonb;
alter table public.site_settings add column if not exists video_banner jsonb not null default '{"active":true,"title":"Découvrez les nouvelles offres en vidéo","subtitle":"Visites, démonstrations et bons plans en vidéo sur YouTube","channels":[],"videos":[]}'::jsonb;
alter table public.site_settings add column if not exists support_email text not null default 'support@airbubess.sn';
alter table public.site_settings add column if not exists allow_pro_signup boolean not null default true;
alter table public.site_settings add column if not exists allow_email_login boolean not null default true;
alter table public.site_settings add column if not exists updated_at timestamptz not null default now();

insert into public.site_settings (id) values ('default') on conflict (id) do nothing;

-- ----------------------------------------------------------------------------
-- 2. DROITS DE LECTURE PUBLIQUE (pour que l'accueil affiche immédiatement
--    les annonces approuvées, bannières, partenaires crédit et footer)
-- ----------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.ads, public.banners, public.credit_partners, public.site_settings to anon, authenticated;
grant select, insert, update, delete on public.ads to authenticated;
grant select, insert, update on public.profiles to authenticated;

alter table public.ads enable row level security;
alter table public.banners enable row level security;
alter table public.credit_partners enable row level security;
alter table public.site_settings enable row level security;

-- Helper RLS pour vérifier un éventuel admin authentifié (évite toute erreur si absent)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
      and blocked = false
  );
$$;

drop policy if exists "ads_select_public_or_owner_or_admin" on public.ads;
create policy "ads_select_public_or_owner_or_admin" on public.ads
  for select to anon, authenticated
  using (status = 'Validee' or seller_id = auth.uid() or public.is_admin());

drop policy if exists "banners_select_public" on public.banners;
create policy "banners_select_public" on public.banners
  for select to anon, authenticated
  using (active = true or public.is_admin());

drop policy if exists "credit_partners_select_public" on public.credit_partners;
create policy "credit_partners_select_public" on public.credit_partners
  for select to anon, authenticated
  using (active = true or public.is_admin());

drop policy if exists "site_settings_select_public" on public.site_settings;
create policy "site_settings_select_public" on public.site_settings
  for select to anon, authenticated
  using (true);

-- ----------------------------------------------------------------------------
-- 3. TRIGGERS DE PROTECTION (laissent passer les RPC via app.admin_rpc = 'on')
-- ----------------------------------------------------------------------------
create or replace function public.protect_profile_privileges()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if current_setting('app.admin_rpc', true) = 'on' then
    return new;
  end if;
  if not public.is_admin() then
    new.role := old.role;
    new.blocked := old.blocked;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_protect_profile_privileges on public.profiles;
create trigger trg_protect_profile_privileges
  before update on public.profiles
  for each row execute function public.protect_profile_privileges();

create or replace function public.protect_ad_moderation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if current_setting('app.admin_rpc', true) = 'on' or public.is_admin() then
    return new;
  end if;
  new.status := old.status;
  new.refusal_reason := old.refusal_reason;
  new.views := old.views;
  return new;
end;
$$;

drop trigger if exists trg_protect_ad_moderation on public.ads;
create trigger trg_protect_ad_moderation
  before update on public.ads
  for each row execute function public.protect_ad_moderation();

-- ----------------------------------------------------------------------------
-- 4. VÉRIFICATION DE SESSION ADMIN (interne, non exposée publiquement)
-- ----------------------------------------------------------------------------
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
-- 5. TOUTES LES FONCTIONS RPC D'ADMINISTRATION (SECURITY DEFINER)
-- ----------------------------------------------------------------------------

-- 5.1 admin_login
create or replace function public.admin_login(p_login text, p_password text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_login text := lower(trim(coalesce(p_login, '')));
  v_row public.admin_credentials%rowtype;
  v_token text;
  v_token_hash text;
  v_expires timestamptz;
  v_next integer;
begin
  delete from public.admin_sessions where expires_at <= now();

  if v_login = '' or coalesce(p_password, '') = '' then
    return jsonb_build_object('ok', false, 'error', 'invalid_credentials');
  end if;

  select * into v_row
  from public.admin_credentials
  where id = 'primary'
  for update;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'invalid_credentials');
  end if;

  if v_row.locked_until is not null and v_row.locked_until > now() then
    return jsonb_build_object(
      'ok', false,
      'error', 'locked',
      'locked_until', v_row.locked_until
    );
  end if;

  if lower(v_row.login) <> v_login or crypt(p_password, v_row.password_hash) <> v_row.password_hash then
    v_next := v_row.failed_attempts + 1;
    if v_next >= 5 then
      update public.admin_credentials
      set failed_attempts = 0,
          locked_until = now() + interval '15 minutes'
      where id = v_row.id;

      return jsonb_build_object(
        'ok', false,
        'error', 'locked',
        'locked_until', now() + interval '15 minutes'
      );
    else
      update public.admin_credentials
      set failed_attempts = v_next,
          locked_until = null
      where id = v_row.id;

      return jsonb_build_object(
        'ok', false,
        'error', 'invalid_credentials',
        'remaining', 5 - v_next
      );
    end if;
  end if;

  update public.admin_credentials
  set failed_attempts = 0,
      locked_until = null
  where id = v_row.id;

  v_token := encode(gen_random_bytes(32), 'hex');
  v_token_hash := encode(digest(v_token, 'sha256'), 'hex');
  v_expires := now() + interval '12 hours';

  insert into public.admin_sessions (token_hash, admin_id, expires_at)
  values (v_token_hash, v_row.id, v_expires);

  return jsonb_build_object(
    'ok', true,
    'token', v_token,
    'expires_at', v_expires,
    'admin', jsonb_build_object(
      'login', v_row.login,
      'display_name', v_row.display_name
    )
  );
end;
$$;
revoke all on function public.admin_login(text, text) from public;
grant execute on function public.admin_login(text, text) to anon, authenticated;

-- 5.2 admin_verify_session
create or replace function public.admin_verify_session(p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_admin_id text;
  v_row public.admin_credentials%rowtype;
  v_expires timestamptz;
begin
  if p_token is null or char_length(trim(p_token)) < 32 then
    return jsonb_build_object('ok', false);
  end if;

  select s.admin_id, s.expires_at
    into v_admin_id, v_expires
  from public.admin_sessions s
  where s.token_hash = encode(digest(trim(p_token), 'sha256'), 'hex')
    and s.expires_at > now();

  if v_admin_id is null then
    return jsonb_build_object('ok', false);
  end if;

  select * into v_row from public.admin_credentials where id = v_admin_id;
  if not found then
    return jsonb_build_object('ok', false);
  end if;

  return jsonb_build_object(
    'ok', true,
    'expires_at', v_expires,
    'admin', jsonb_build_object(
      'login', v_row.login,
      'display_name', v_row.display_name
    )
  );
end;
$$;
revoke all on function public.admin_verify_session(text) from public;
grant execute on function public.admin_verify_session(text) to anon, authenticated;

-- 5.3 admin_logout
create or replace function public.admin_logout(p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  if p_token is not null and char_length(trim(p_token)) >= 32 then
    delete from public.admin_sessions
    where token_hash = encode(digest(trim(p_token), 'sha256'), 'hex');
  end if;
  return jsonb_build_object('ok', true);
end;
$$;
revoke all on function public.admin_logout(text) from public;
grant execute on function public.admin_logout(text) to anon, authenticated;

-- 5.4 admin_get_overview
create or replace function public.admin_get_overview(p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  perform public.require_admin_session(p_token);

  return jsonb_build_object(
    'ok', true,
    'users', coalesce((
      select jsonb_agg(to_jsonb(p) order by p.created_at desc)
      from (select * from public.profiles order by created_at desc limit 300) p
    ), '[]'::jsonb),
    'ads', coalesce((
      select jsonb_agg(to_jsonb(a) order by a.created_at desc)
      from (select * from public.ads order by created_at desc limit 400) a
    ), '[]'::jsonb),
    'reports', coalesce((
      select jsonb_agg(to_jsonb(r) order by r.created_at desc)
      from (select * from public.reports order by created_at desc limit 200) r
    ), '[]'::jsonb),
    'banners', coalesce((
      select jsonb_agg(to_jsonb(b) order by b.sort_order asc, b.created_at asc)
      from public.banners b
    ), '[]'::jsonb),
    'credit_partners', coalesce((
      select jsonb_agg(to_jsonb(cp) order by cp.sort_order asc, cp.created_at asc)
      from public.credit_partners cp
    ), '[]'::jsonb),
    'site_settings', (
      select to_jsonb(s) from public.site_settings s where s.id = 'default'
    ),
    'conversations', coalesce((
      select jsonb_agg(to_jsonb(c) order by c.updated_at desc)
      from (select * from public.conversations order by updated_at desc limit 100) c
    ), '[]'::jsonb),
    'messages', coalesce((
      select jsonb_agg(to_jsonb(m) order by m.created_at asc)
      from (
        select * from public.messages
        where conversation_id in (
          select id from public.conversations order by updated_at desc limit 100
        )
        order by created_at asc
      ) m
    ), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.admin_get_overview(text) from public;
grant execute on function public.admin_get_overview(text) to anon, authenticated;

-- 5.5 admin_update_ad (Approuver, Refuser, Badges Premium/Urgent)
create or replace function public.admin_update_ad(p_token text, p_ad_id text, p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_row public.ads%rowtype;
  v_req_status text;
begin
  perform public.require_admin_session(p_token);
  perform set_config('app.admin_rpc', 'on', true);

  if p_payload is not null and p_payload ? 'status' then
    v_req_status := trim(coalesce(p_payload->>'status', ''));
    if v_req_status not in ('En_attente', 'Validee', 'Refusee') then
      return jsonb_build_object(
        'ok', false,
        'error', 'invalid_status',
        'message', 'Statut invalide : ' || v_req_status
      );
    end if;
  end if;

  update public.ads
  set
    status = case
      when v_req_status is not null then v_req_status
      else status
    end,
    refusal_reason = case
      when p_payload ? 'refusal_reason'
        then nullif(left(coalesce(p_payload->>'refusal_reason', ''), 500), '')
      else refusal_reason
    end,
    badges = case
      when p_payload ? 'badges' and jsonb_typeof(p_payload->'badges') = 'array'
        then p_payload->'badges'
      else badges
    end,
    created_at = case
      when coalesce((p_payload->>'renew')::boolean, false) = true
        then now()
      else created_at
    end,
    updated_at = now()
  where id = p_ad_id
  returning * into v_row;

  if not found then
    return jsonb_build_object(
      'ok', false,
      'error', 'not_found',
      'message', 'Annonce introuvable : ' || coalesce(p_ad_id, '')
    );
  end if;

  if v_req_status is not null and v_row.status is distinct from v_req_status then
    return jsonb_build_object(
      'ok', false,
      'error', 'status_not_updated',
      'message', 'Le statut est resté ' || coalesce(v_row.status, 'NULL') || ' au lieu de ' || v_req_status,
      'ad', to_jsonb(v_row)
    );
  end if;

  return jsonb_build_object('ok', true, 'ad', to_jsonb(v_row));
end;
$$;
revoke all on function public.admin_update_ad(text, text, jsonb) from public;
grant execute on function public.admin_update_ad(text, text, jsonb) to anon, authenticated;

-- 5.6 admin_delete_ad
create or replace function public.admin_delete_ad(p_token text, p_ad_id text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  perform public.require_admin_session(p_token);
  delete from public.ads where id = p_ad_id;
  return jsonb_build_object('ok', true);
end;
$$;
revoke all on function public.admin_delete_ad(text, text) from public;
grant execute on function public.admin_delete_ad(text, text) to anon, authenticated;

-- 5.7 admin_resolve_report
create or replace function public.admin_resolve_report(p_token text, p_report_id text, p_resolved boolean default true)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  perform public.require_admin_session(p_token);
  update public.reports set resolved = coalesce(p_resolved, true) where id = p_report_id;
  return jsonb_build_object('ok', true);
end;
$$;
revoke all on function public.admin_resolve_report(text, text, boolean) from public;
grant execute on function public.admin_resolve_report(text, text, boolean) to anon, authenticated;

-- 5.8 admin_update_user & admin_delete_user
create or replace function public.admin_update_user(p_token text, p_user_id uuid, p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_row public.profiles%rowtype;
begin
  perform public.require_admin_session(p_token);
  perform set_config('app.admin_rpc', 'on', true);

  update public.profiles
  set
    blocked = case
      when p_payload ? 'blocked' and jsonb_typeof(p_payload->'blocked') = 'boolean'
        then (p_payload->>'blocked')::boolean
      else blocked
    end,
    type = case
      when p_payload ? 'type' and (p_payload->>'type') in ('particulier', 'pro')
        then p_payload->>'type'
      else type
    end,
    updated_at = now()
  where id = p_user_id
    and role <> 'admin'
  returning * into v_row;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'not_found');
  end if;

  return jsonb_build_object('ok', true, 'user', to_jsonb(v_row));
end;
$$;
revoke all on function public.admin_update_user(text, uuid, jsonb) from public;
grant execute on function public.admin_update_user(text, uuid, jsonb) to anon, authenticated;

create or replace function public.admin_delete_user(p_token text, p_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  perform public.require_admin_session(p_token);
  delete from public.profiles where id = p_user_id and role <> 'admin';
  return jsonb_build_object('ok', true);
end;
$$;
revoke all on function public.admin_delete_user(text, uuid) from public;
grant execute on function public.admin_delete_user(text, uuid) to anon, authenticated;

-- 5.9 Bannières : admin_upsert_banner, admin_delete_banner, admin_reorder_banners, admin_bulk_update_banners
create or replace function public.admin_upsert_banner(p_token text, p_banner jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_id text;
  v_slot text;
  v_bg_mode text;
  v_name text;
begin
  perform public.require_admin_session(p_token);

  v_id := nullif(trim(coalesce(p_banner->>'id', '')), '');

  if v_id is not null and (p_banner ? 'active') and not (p_banner ? 'name') then
    update public.banners
    set active = (p_banner->>'active')::boolean,
        updated_at = now()
    where id = v_id;

    return jsonb_build_object(
      'ok', true,
      'banners', coalesce((
        select jsonb_agg(to_jsonb(b) order by b.sort_order asc, b.created_at asc)
        from public.banners b
      ), '[]'::jsonb)
    );
  end if;

  v_name := left(trim(coalesce(p_banner->>'name', '')), 120);
  if v_name = '' then
    return jsonb_build_object('ok', false, 'error', 'name_required');
  end if;

  v_slot := case
    when (p_banner->>'slot') in ('gauche', 'droit', 'carrousel') then p_banner->>'slot'
    else 'carrousel'
  end;
  v_bg_mode := case when (p_banner->>'bg_mode') = 'media' then 'media' else 'gradient' end;

  if v_id is not null and exists (select 1 from public.banners where id = v_id) then
    update public.banners
    set
      slot = v_slot,
      name = v_name,
      icon = left(coalesce(p_banner->>'icon', icon), 16),
      tagline = left(coalesce(p_banner->>'tagline', tagline), 300),
      cta = left(coalesce(p_banner->>'cta', cta), 80),
      link = left(coalesce(p_banner->>'link', link), 500),
      c1 = left(coalesce(p_banner->>'c1', c1), 20),
      c2 = left(coalesce(p_banner->>'c2', c2), 20),
      bg_mode = v_bg_mode,
      active = case
        when p_banner ? 'active' and jsonb_typeof(p_banner->'active') = 'boolean'
          then (p_banner->>'active')::boolean
        else active
      end,
      img = case when p_banner ? 'img' then nullif(p_banner->>'img', '') else img end,
      video = case when p_banner ? 'video' then nullif(p_banner->>'video', '') else video end,
      updated_at = now()
    where id = v_id;
  else
    if v_id is null then
      v_id := 'b_' || replace(gen_random_uuid()::text, '-', '');
    end if;
    insert into public.banners (id, slot, name, icon, tagline, cta, link, img, video, c1, c2, bg_mode, sort_order, active)
    values (
      v_id,
      v_slot,
      v_name,
      left(coalesce(p_banner->>'icon', ''), 16),
      left(coalesce(p_banner->>'tagline', ''), 300),
      left(coalesce(p_banner->>'cta', 'Découvrir'), 80),
      left(coalesce(p_banner->>'link', ''), 500),
      nullif(coalesce(p_banner->>'img', ''), ''),
      nullif(coalesce(p_banner->>'video', ''), ''),
      left(coalesce(p_banner->>'c1', '#1565C0'), 20),
      left(coalesce(p_banner->>'c2', '#0B7A44'), 20),
      v_bg_mode,
      coalesce((select max(sort_order) + 1 from public.banners), 0),
      coalesce((p_banner->>'active')::boolean, true)
    );
  end if;

  return jsonb_build_object(
    'ok', true,
    'banners', coalesce((
      select jsonb_agg(to_jsonb(b) order by b.sort_order asc, b.created_at asc)
      from public.banners b
    ), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.admin_upsert_banner(text, jsonb) from public;
grant execute on function public.admin_upsert_banner(text, jsonb) to anon, authenticated;

create or replace function public.admin_delete_banner(p_token text, p_id text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  perform public.require_admin_session(p_token);
  delete from public.banners where id = p_id;
  return jsonb_build_object(
    'ok', true,
    'banners', coalesce((
      select jsonb_agg(to_jsonb(b) order by b.sort_order asc, b.created_at asc)
      from public.banners b
    ), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.admin_delete_banner(text, text) from public;
grant execute on function public.admin_delete_banner(text, text) to anon, authenticated;

create or replace function public.admin_reorder_banners(p_token text, p_order jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_idx integer := 0;
  v_bid text;
begin
  perform public.require_admin_session(p_token);

  if jsonb_typeof(p_order) = 'array' then
    for v_bid in select jsonb_array_elements_text(p_order) loop
      update public.banners set sort_order = v_idx, updated_at = now() where id = v_bid;
      v_idx := v_idx + 1;
    end loop;
  end if;

  return jsonb_build_object(
    'ok', true,
    'banners', coalesce((
      select jsonb_agg(to_jsonb(b) order by b.sort_order asc, b.created_at asc)
      from public.banners b
    ), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.admin_reorder_banners(text, jsonb) from public;
grant execute on function public.admin_reorder_banners(text, jsonb) to anon, authenticated;

create or replace function public.admin_bulk_update_banners(p_token text, p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  perform public.require_admin_session(p_token);

  update public.banners
  set
    c1 = case when p_payload ? 'c1' and coalesce(p_payload->>'c1', '') <> '' then left(p_payload->>'c1', 20) else c1 end,
    c2 = case when p_payload ? 'c2' and coalesce(p_payload->>'c2', '') <> '' then left(p_payload->>'c2', 20) else c2 end,
    bg_mode = case
      when p_payload ? 'bg_mode' and (p_payload->>'bg_mode') in ('gradient', 'media')
        then p_payload->>'bg_mode'
      else bg_mode
    end,
    updated_at = now()
  where true;

  return jsonb_build_object(
    'ok', true,
    'banners', coalesce((
      select jsonb_agg(to_jsonb(b) order by b.sort_order asc, b.created_at asc)
      from public.banners b
    ), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.admin_bulk_update_banners(text, jsonb) from public;
grant execute on function public.admin_bulk_update_banners(text, jsonb) to anon, authenticated;

-- 5.10 Partenaires crédit
create or replace function public.admin_upsert_credit_partner(p_token text, p_partner jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_id text;
  v_name text;
begin
  perform public.require_admin_session(p_token);

  v_id := nullif(trim(coalesce(p_partner->>'id', '')), '');

  if v_id is not null and (p_partner ? 'active') and not (p_partner ? 'name') then
    update public.credit_partners
    set active = (p_partner->>'active')::boolean,
        updated_at = now()
    where id = v_id;

    return jsonb_build_object(
      'ok', true,
      'credit_partners', coalesce((
        select jsonb_agg(to_jsonb(cp) order by cp.sort_order asc, cp.created_at asc)
        from public.credit_partners cp
      ), '[]'::jsonb)
    );
  end if;

  v_name := left(trim(coalesce(p_partner->>'name', '')), 120);
  if v_name = '' then
    return jsonb_build_object('ok', false, 'error', 'name_required');
  end if;

  if v_id is not null and exists (select 1 from public.credit_partners where id = v_id) then
    update public.credit_partners
    set
      name = v_name,
      icon = left(coalesce(p_partner->>'icon', icon), 16),
      tagline = left(coalesce(p_partner->>'tagline', tagline), 300),
      rate = coalesce((p_partner->>'rate')::numeric(5,2), rate),
      min_amount = greatest(0, coalesce((p_partner->>'min_amount')::bigint, min_amount)),
      max_amount = greatest(0, coalesce((p_partner->>'max_amount')::bigint, max_amount)),
      max_months = greatest(1, coalesce((p_partner->>'max_months')::integer, max_months)),
      cta = left(coalesce(p_partner->>'cta', cta), 80),
      link = left(coalesce(p_partner->>'link', link), 500),
      c1 = left(coalesce(p_partner->>'c1', c1), 20),
      c2 = left(coalesce(p_partner->>'c2', c2), 20),
      active = case
        when p_partner ? 'active' and jsonb_typeof(p_partner->'active') = 'boolean'
          then (p_partner->>'active')::boolean
        else active
      end,
      img = case when p_partner ? 'img' then nullif(p_partner->>'img', '') else img end,
      updated_at = now()
    where id = v_id;
  else
    if v_id is null then
      v_id := 'cp_' || replace(gen_random_uuid()::text, '-', '');
    end if;
    insert into public.credit_partners (id, name, icon, img, tagline, rate, min_amount, max_amount, max_months, cta, link, c1, c2, sort_order, active)
    values (
      v_id,
      v_name,
      left(coalesce(p_partner->>'icon', '🏦'), 16),
      nullif(coalesce(p_partner->>'img', ''), ''),
      left(coalesce(p_partner->>'tagline', ''), 300),
      coalesce((p_partner->>'rate')::numeric(5,2), 7.0),
      greatest(0, coalesce((p_partner->>'min_amount')::bigint, 100000)),
      greatest(0, coalesce((p_partner->>'max_amount')::bigint, 50000000)),
      greatest(1, coalesce((p_partner->>'max_months')::integer, 60)),
      left(coalesce(p_partner->>'cta', 'Demander un crédit'), 80),
      left(coalesce(p_partner->>'link', ''), 500),
      left(coalesce(p_partner->>'c1', '#1565C0'), 20),
      left(coalesce(p_partner->>'c2', '#0B7A44'), 20),
      coalesce((select max(sort_order) + 1 from public.credit_partners), 0),
      coalesce((p_partner->>'active')::boolean, true)
    );
  end if;

  return jsonb_build_object(
    'ok', true,
    'credit_partners', coalesce((
      select jsonb_agg(to_jsonb(cp) order by cp.sort_order asc, cp.created_at asc)
      from public.credit_partners cp
    ), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.admin_upsert_credit_partner(text, jsonb) from public;
grant execute on function public.admin_upsert_credit_partner(text, jsonb) to anon, authenticated;

create or replace function public.admin_delete_credit_partner(p_token text, p_id text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  perform public.require_admin_session(p_token);
  delete from public.credit_partners where id = p_id;
  return jsonb_build_object(
    'ok', true,
    'credit_partners', coalesce((
      select jsonb_agg(to_jsonb(cp) order by cp.sort_order asc, cp.created_at asc)
      from public.credit_partners cp
    ), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.admin_delete_credit_partner(text, text) from public;
grant execute on function public.admin_delete_credit_partner(text, text) to anon, authenticated;

create or replace function public.admin_reorder_credit_partners(p_token text, p_order jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_idx integer := 0;
  v_cid text;
begin
  perform public.require_admin_session(p_token);

  if jsonb_typeof(p_order) = 'array' then
    for v_cid in select jsonb_array_elements_text(p_order) loop
      update public.credit_partners set sort_order = v_idx, updated_at = now() where id = v_cid;
      v_idx := v_idx + 1;
    end loop;
  end if;

  return jsonb_build_object(
    'ok', true,
    'credit_partners', coalesce((
      select jsonb_agg(to_jsonb(cp) order by cp.sort_order asc, cp.created_at asc)
      from public.credit_partners cp
    ), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.admin_reorder_credit_partners(text, jsonb) from public;
grant execute on function public.admin_reorder_credit_partners(text, jsonb) to anon, authenticated;

-- 5.11 Site & Footer / YouTube / Paramètres : admin_update_site_settings
create or replace function public.admin_update_site_settings(p_token text, p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_row public.site_settings%rowtype;
begin
  perform public.require_admin_session(p_token);

  insert into public.site_settings (id) values ('default')
  on conflict (id) do nothing;

  update public.site_settings
  set
    logo_name = case when p_payload ? 'logo_name' then left(coalesce(p_payload->>'logo_name', logo_name), 60) else logo_name end,
    logo_img = case when p_payload ? 'logo_img' then nullif(p_payload->>'logo_img', '') else logo_img end,
    footer_about = case when p_payload ? 'footer_about' then left(coalesce(p_payload->>'footer_about', ''), 600) else footer_about end,
    footer_contact = case when p_payload ? 'footer_contact' then left(coalesce(p_payload->>'footer_contact', ''), 400) else footer_contact end,
    copyright = case when p_payload ? 'copyright' then left(coalesce(p_payload->>'copyright', ''), 200) else copyright end,
    social = case when p_payload ? 'social' and jsonb_typeof(p_payload->'social') = 'object' then p_payload->'social' else social end,
    video_banner = case when p_payload ? 'video_banner' and jsonb_typeof(p_payload->'video_banner') = 'object' then p_payload->'video_banner' else video_banner end,
    support_email = case when p_payload ? 'support_email' then left(coalesce(p_payload->>'support_email', ''), 120) else support_email end,
    allow_pro_signup = case
      when p_payload ? 'allow_pro_signup' and jsonb_typeof(p_payload->'allow_pro_signup') = 'boolean'
        then (p_payload->>'allow_pro_signup')::boolean
      else allow_pro_signup
    end,
    allow_email_login = case
      when p_payload ? 'allow_email_login' and jsonb_typeof(p_payload->'allow_email_login') = 'boolean'
        then (p_payload->>'allow_email_login')::boolean
      else allow_email_login
    end,
    updated_at = now()
  where id = 'default'
  returning * into v_row;

  return jsonb_build_object('ok', true, 'site_settings', to_jsonb(v_row));
end;
$$;
revoke all on function public.admin_update_site_settings(text, jsonb) from public;
grant execute on function public.admin_update_site_settings(text, jsonb) to anon, authenticated;

-- 5.12 Compteur de vues public
create or replace function public.increment_ad_views(p_ad_id text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_views integer;
begin
  perform set_config('app.admin_rpc', 'on', true);
  update public.ads
  set views = views + 1
  where id = p_ad_id and status = 'Validee'
  returning views into v_views;
  return coalesce(v_views, 0);
end;
$$;
grant execute on function public.increment_ad_views(text) to anon, authenticated;

-- Recharge immédiatement le cache de schéma PostgREST
notify pgrst, 'reload schema';
