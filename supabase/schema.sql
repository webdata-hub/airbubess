-- ============================================================================
-- AIRBUBESS — Schéma SQL complet pour Supabase (PostgreSQL)
-- Copiez et exécutez ce script dans Supabase > SQL Editor > New query > Run
-- ============================================================================

-- Extension utile pour les UUID
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. TABLE : profiles (liée à auth.users de Supabase)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default 'Nouvel utilisateur',
  phone text default '',
  email text unique,
  type text not null default 'particulier' check (type in ('particulier', 'pro')),
  role text not null default 'user' check (role in ('user', 'admin')),
  blocked boolean not null default false,
  shop_desc text default '',
  vitrine_pack_on boolean not null default true,
  vitrine_shares integer not null default 0 check (vitrine_shares >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 2. TABLE : ads (petites annonces)
-- ----------------------------------------------------------------------------
create table if not exists public.ads (
  id text primary key default ('ad_' || replace(gen_random_uuid()::text, '-', '')),
  title text not null check (char_length(title) between 2 and 160),
  description text not null default '' check (char_length(description) <= 5000),
  price bigint not null default 0 check (price >= 0),
  gratuit boolean not null default false,
  category text not null,
  subcategory text not null,
  region text not null,
  ville text not null,
  quartier text not null,
  photos jsonb not null default '[]'::jsonb,
  seller_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'En_attente' check (status in ('En_attente', 'Validee', 'Refusee')),
  refusal_reason text,
  badges jsonb not null default '[]'::jsonb,
  views integer not null default 0 check (views >= 0),
  attrs jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_ads_status_created on public.ads (status, created_at desc);
create index if not exists idx_ads_category on public.ads (category, subcategory);
create index if not exists idx_ads_region on public.ads (region);
create index if not exists idx_ads_seller on public.ads (seller_id);

-- ----------------------------------------------------------------------------
-- 3. TABLE : favorites (favoris par utilisateur)
-- ----------------------------------------------------------------------------
create table if not exists public.favorites (
  user_id uuid not null references public.profiles(id) on delete cascade,
  ad_id text not null references public.ads(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, ad_id)
);

-- ----------------------------------------------------------------------------
-- 4. TABLE : conversations (fils de messagerie)
-- ----------------------------------------------------------------------------
create table if not exists public.conversations (
  id text primary key default ('c_' || replace(gen_random_uuid()::text, '-', '')),
  ad_id text references public.ads(id) on delete set null,
  ad_title text not null default '',
  buyer_id uuid not null references public.profiles(id) on delete cascade,
  seller_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_conversations_buyer on public.conversations (buyer_id, updated_at desc);
create index if not exists idx_conversations_seller on public.conversations (seller_id, updated_at desc);
create unique index if not exists idx_conversations_unique_ad_buyer on public.conversations (ad_id, buyer_id) where ad_id is not null;

-- ----------------------------------------------------------------------------
-- 5. TABLE : messages (messages d'une conversation)
-- ----------------------------------------------------------------------------
create table if not exists public.messages (
  id text primary key default ('m_' || replace(gen_random_uuid()::text, '-', '')),
  conversation_id text not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  sender_name text not null default '',
  recipient_id uuid references public.profiles(id) on delete set null,
  text text not null check (char_length(text) between 1 and 2000),
  kind text not null default 'message' check (kind in ('contact', 'message')),
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_messages_conv_created on public.messages (conversation_id, created_at asc);

-- ----------------------------------------------------------------------------
-- 6. TABLE : notifications (alertes temps réel utilisateur)
-- ----------------------------------------------------------------------------
create table if not exists public.notifications (
  id text primary key default ('n_' || replace(gen_random_uuid()::text, '-', '')),
  user_id uuid not null references public.profiles(id) on delete cascade,
  from_id uuid references public.profiles(id) on delete set null,
  from_name text not null default '',
  ad_id text references public.ads(id) on delete set null,
  ad_title text not null default '',
  conv_id text references public.conversations(id) on delete cascade,
  text text not null default '',
  kind text not null default 'message' check (kind in ('contact', 'message')),
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_notifications_user_created on public.notifications (user_id, created_at desc);

-- ----------------------------------------------------------------------------
-- 7. TABLE : reports (signalements d'annonces)
-- ----------------------------------------------------------------------------
create table if not exists public.reports (
  id text primary key default ('rep_' || replace(gen_random_uuid()::text, '-', '')),
  ad_id text references public.ads(id) on delete cascade,
  reporter_id uuid references public.profiles(id) on delete set null,
  reporter_name text not null default 'Utilisateur anonyme',
  reason text not null check (char_length(reason) between 2 and 160),
  message text not null default '' check (char_length(message) <= 1500),
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_reports_resolved on public.reports (resolved, created_at desc);

-- ----------------------------------------------------------------------------
-- 8. TABLE : banners (bannières publicitaires / partenaires)
-- ----------------------------------------------------------------------------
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

-- ----------------------------------------------------------------------------
-- 9. TABLE : credit_partners (partenaires du simulateur de crédit)
-- ----------------------------------------------------------------------------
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

-- ----------------------------------------------------------------------------
-- 10. TABLE : site_settings (identité du site, footer, YouTube, paramètres)
-- ----------------------------------------------------------------------------
create table if not exists public.site_settings (
  id text primary key default 'default' check (id = 'default'),
  logo_img text,
  logo_name text not null default 'Airbubess',
  footer_about text not null default '',
  footer_contact text not null default '',
  copyright text not null default '© 2026 Airbubess — Tous droits réservés.',
  social jsonb not null default '{"facebook":"","x":"","instagram":"","youtube":"","linkedin":"","tiktok":"","whatsapp":""}'::jsonb,
  video_banner jsonb not null default '{"active":true,"title":"Découvrez les nouvelles offres en vidéo","subtitle":"Visites, démonstrations et bons plans en vidéo sur YouTube","channels":[],"videos":[]}'::jsonb,
  support_email text not null default 'support@airbubess.sn',
  allow_pro_signup boolean not null default true,
  allow_email_login boolean not null default true,
  updated_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- FONCTIONS & TRIGGERS
-- ----------------------------------------------------------------------------

-- Mise à jour automatique de updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists trg_ads_updated_at on public.ads;
create trigger trg_ads_updated_at
  before update on public.ads
  for each row execute function public.set_updated_at();

drop trigger if exists trg_conversations_updated_at on public.conversations;
create trigger trg_conversations_updated_at
  before update on public.conversations
  for each row execute function public.set_updated_at();

drop trigger if exists trg_banners_updated_at on public.banners;
create trigger trg_banners_updated_at
  before update on public.banners
  for each row execute function public.set_updated_at();

drop trigger if exists trg_credit_partners_updated_at on public.credit_partners;
create trigger trg_credit_partners_updated_at
  before update on public.credit_partners
  for each row execute function public.set_updated_at();

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- Helper RLS pour vérifier si l'utilisateur courant est admin (évite la récursion RLS)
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

-- Empêche un utilisateur non-admin de modifier son propre role ou son statut blocked
create or replace function public.protect_profile_privileges()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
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

-- Création automatique d'un profil à chaque inscription Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, name, phone, type, role)
  values (
    new.id,
    new.email,
    coalesce(nullif(trim(new.raw_user_meta_data->>'name'), ''), split_part(coalesce(new.email, 'utilisateur'), '@', 1)),
    coalesce(new.raw_user_meta_data->>'phone', ''),
    case when (new.raw_user_meta_data->>'type') = 'pro' then 'pro' else 'particulier' end,
    'user'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Incrément sécurisé du compteur de vues d'une annonce validée
create or replace function public.increment_ad_views(p_ad_id text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_views integer;
begin
  update public.ads
  set views = views + 1
  where id = p_ad_id and status = 'Validee'
  returning views into v_views;
  return coalesce(v_views, 0);
end;
$$;

grant execute on function public.increment_ad_views(text) to anon, authenticated;

-- ----------------------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS)
-- ----------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.ads enable row level security;
alter table public.favorites enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;
alter table public.reports enable row level security;
alter table public.banners enable row level security;
alter table public.credit_partners enable row level security;
alter table public.site_settings enable row level security;

-- PROFILES (données privées protégées : email, role, blocked réservés au propriétaire ou à l'admin)
drop policy if exists "profiles_select_public" on public.profiles;
drop policy if exists "profiles_select_self_or_admin" on public.profiles;
create policy "profiles_select_self_or_admin" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

-- Vue publique des vendeurs (sans email ni indicateurs internes)
drop view if exists public.public_profiles;
create view public.public_profiles as
  select id, name, phone, type, shop_desc, vitrine_pack_on, vitrine_shares, created_at
  from public.profiles
  where blocked = false;

grant select on public.public_profiles to anon, authenticated;

drop policy if exists "profiles_insert_self" on public.profiles;
create policy "profiles_insert_self" on public.profiles
  for insert with check (auth.uid() = id and role = 'user' and blocked = false);

drop policy if exists "profiles_update_self_or_admin" on public.profiles;
create policy "profiles_update_self_or_admin" on public.profiles
  for update using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

drop policy if exists "profiles_delete_admin" on public.profiles;
create policy "profiles_delete_admin" on public.profiles
  for delete using (public.is_admin());

-- ADS
drop policy if exists "ads_select_public_or_owner_or_admin" on public.ads;
create policy "ads_select_public_or_owner_or_admin" on public.ads
  for select using (status = 'Validee' or seller_id = auth.uid() or public.is_admin());

drop policy if exists "ads_insert_owner" on public.ads;
create policy "ads_insert_owner" on public.ads
  for insert with check (
    auth.uid() = seller_id
    and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.blocked = true)
    and (status = 'En_attente' or public.is_admin())
  );

drop policy if exists "ads_update_owner_or_admin" on public.ads;
create policy "ads_update_owner_or_admin" on public.ads
  for update using (seller_id = auth.uid() or public.is_admin())
  with check (seller_id = auth.uid() or public.is_admin());

drop policy if exists "ads_delete_owner_or_admin" on public.ads;
create policy "ads_delete_owner_or_admin" on public.ads
  for delete using (seller_id = auth.uid() or public.is_admin());

-- FAVORITES
drop policy if exists "favorites_all_self" on public.favorites;
create policy "favorites_all_self" on public.favorites
  for all using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- CONVERSATIONS
drop policy if exists "conversations_select_participants_or_admin" on public.conversations;
create policy "conversations_select_participants_or_admin" on public.conversations
  for select using (buyer_id = auth.uid() or seller_id = auth.uid() or public.is_admin());

drop policy if exists "conversations_insert_buyer" on public.conversations;
create policy "conversations_insert_buyer" on public.conversations
  for insert with check (buyer_id = auth.uid());

drop policy if exists "conversations_update_participants_or_admin" on public.conversations;
create policy "conversations_update_participants_or_admin" on public.conversations
  for update using (buyer_id = auth.uid() or seller_id = auth.uid() or public.is_admin())
  with check (buyer_id = auth.uid() or seller_id = auth.uid() or public.is_admin());

drop policy if exists "conversations_delete_admin" on public.conversations;
create policy "conversations_delete_admin" on public.conversations
  for delete using (public.is_admin());

-- MESSAGES
drop policy if exists "messages_select_participants_or_admin" on public.messages;
create policy "messages_select_participants_or_admin" on public.messages
  for select using (
    public.is_admin() or exists (
      select 1 from public.conversations c
      where c.id = messages.conversation_id
        and (c.buyer_id = auth.uid() or c.seller_id = auth.uid())
    )
  );

drop policy if exists "messages_insert_participant" on public.messages;
create policy "messages_insert_participant" on public.messages
  for insert with check (
    sender_id = auth.uid() and exists (
      select 1 from public.conversations c
      where c.id = messages.conversation_id
        and (c.buyer_id = auth.uid() or c.seller_id = auth.uid())
    )
  );

drop policy if exists "messages_update_recipient_or_admin" on public.messages;
create policy "messages_update_recipient_or_admin" on public.messages
  for update using (recipient_id = auth.uid() or public.is_admin())
  with check (recipient_id = auth.uid() or public.is_admin());

-- NOTIFICATIONS
drop policy if exists "notifications_select_owner_or_admin" on public.notifications;
create policy "notifications_select_owner_or_admin" on public.notifications
  for select using (user_id = auth.uid() or public.is_admin());

drop policy if exists "notifications_insert_authenticated" on public.notifications;
create policy "notifications_insert_authenticated" on public.notifications
  for insert with check (auth.uid() = from_id or public.is_admin());

drop policy if exists "notifications_update_owner_or_admin" on public.notifications;
create policy "notifications_update_owner_or_admin" on public.notifications
  for update using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

drop policy if exists "notifications_delete_owner_or_admin" on public.notifications;
create policy "notifications_delete_owner_or_admin" on public.notifications
  for delete using (user_id = auth.uid() or public.is_admin());

-- REPORTS
drop policy if exists "reports_select_admin" on public.reports;
create policy "reports_select_admin" on public.reports
  for select using (public.is_admin());

drop policy if exists "reports_insert_any" on public.reports;
create policy "reports_insert_any" on public.reports
  for insert with check (true);

drop policy if exists "reports_update_admin" on public.reports;
create policy "reports_update_admin" on public.reports
  for update using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "reports_delete_admin" on public.reports;
create policy "reports_delete_admin" on public.reports
  for delete using (public.is_admin());

-- BANNERS
drop policy if exists "banners_select_public" on public.banners;
create policy "banners_select_public" on public.banners
  for select using (active = true or public.is_admin());

drop policy if exists "banners_admin_write" on public.banners;
create policy "banners_admin_write" on public.banners
  for all using (public.is_admin())
  with check (public.is_admin());

-- CREDIT PARTNERS
drop policy if exists "credit_partners_select_public" on public.credit_partners;
create policy "credit_partners_select_public" on public.credit_partners
  for select using (active = true or public.is_admin());

drop policy if exists "credit_partners_admin_write" on public.credit_partners;
create policy "credit_partners_admin_write" on public.credit_partners
  for all using (public.is_admin())
  with check (public.is_admin());

-- SITE SETTINGS
drop policy if exists "site_settings_select_public" on public.site_settings;
create policy "site_settings_select_public" on public.site_settings
  for select using (true);

drop policy if exists "site_settings_admin_write" on public.site_settings;
create policy "site_settings_admin_write" on public.site_settings
  for all using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- DONNÉES INITIALES (idempotent)
-- ----------------------------------------------------------------------------
insert into public.site_settings (id) values ('default')
on conflict (id) do nothing;

insert into public.banners (id, slot, name, icon, tagline, cta, c1, c2, bg_mode, sort_order, active)
values
  ('wave', 'gauche', 'Wave', '💸', 'Envoyez et recevez de l''argent gratuitement, en un instant, partout au Sénégal.', 'Télécharger l''app', '#00B5E2', '#0071B9', 'gradient', 0, true),
  ('orange', 'droit', 'Orange Money', '📲', 'Payez vos achats et transférez de l''argent, même sans internet.', 'Découvrir', '#FF8B00', '#E2571B', 'gradient', 1, true),
  ('yobante', 'carrousel', 'Yobante Express', '🚚', 'Livraison rapide et sécurisée de vos colis partout au Sénégal, suivi en temps réel.', 'Expédier maintenant', '#22B573', '#0B7A44', 'gradient', 2, true),
  ('teranga', 'carrousel', 'Teranga Assurance', '🛡️', 'Assurance auto et habitat dès 25 000 FCFA par an, souscription en ligne.', 'Obtenir un devis', '#7B3FE4', '#4A22B8', 'gradient', 3, true),
  ('dakarweb', 'carrousel', 'Dakar Web Studio', '💼', 'Créez votre boutique en ligne et vendez davantage vos produits sur Airbubess.', 'Créer mon site', '#F0326E', '#B0125B', 'gradient', 4, true)
on conflict (id) do nothing;

insert into public.credit_partners (id, name, icon, tagline, rate, min_amount, max_amount, max_months, cta, c1, c2, sort_order, active)
values
  ('creditsn', 'Crédit Sénégal', '🏦', 'Crédit immobilier et auto aux meilleurs taux, réponse en 48 h.', 6.50, 500000, 50000000, 84, 'Demander un crédit', '#1565C0', '#0B7A44', 0, true),
  ('microfin', 'MicroFin Afrique', '💰', 'Microcrédit rapide de 100 000 à 5 000 000 FCFA, sans garantie.', 12.00, 100000, 5000000, 36, 'Obtenir un financement', '#FF8B00', '#E2571B', 1, true),
  ('immocredit', 'Immo Crédit Plus', '🏠', 'Financez votre logement dès 7 % par an, jusqu''à 120 mois.', 7.20, 1000000, 75000000, 120, 'Simuler mon prêt', '#7B3FE4', '#4A22B8', 2, true)
on conflict (id) do nothing;

-- ============================================================================
-- PROMOUVOIR VOTRE COMPTE ADMINISTRATEUR
-- 1. Créez d'abord votre compte dans Authentication > Users (ou via l'app) :
--      - soit avec l'email : adairbubess.sn2026@airbubess.sn
--        (lié automatiquement à l'identifiant ADairbubess.sn2026),
--      - soit avec votre propre email (et définissez VITE_ADMIN_EMAIL dans
--        Netlify / Secrets pour pouvoir utiliser aussi ADairbubess.sn2026).
-- 2. Exécutez ensuite la ligne ci-dessous avec cet email :
--
-- update public.profiles
-- set role = 'admin'
-- where email = 'adairbubess.sn2026@airbubess.sn';
-- ============================================================================
