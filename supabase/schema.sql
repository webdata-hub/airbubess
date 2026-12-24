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

-- Migration idempotente si la table profiles existait déjà avec moins de colonnes
alter table public.profiles add column if not exists name text not null default 'Nouvel utilisateur';
alter table public.profiles add column if not exists phone text default '';
alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists type text not null default 'particulier';
alter table public.profiles add column if not exists role text not null default 'user';
alter table public.profiles add column if not exists blocked boolean not null default false;
alter table public.profiles add column if not exists shop_desc text default '';
alter table public.profiles add column if not exists vitrine_pack_on boolean not null default true;
alter table public.profiles add column if not exists vitrine_shares integer not null default 0;
alter table public.profiles add column if not exists created_at timestamptz not null default now();
alter table public.profiles add column if not exists updated_at timestamptz not null default now();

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

-- Migration idempotente si la table ads existait déjà avec moins de colonnes
alter table public.ads add column if not exists title text not null default '';
alter table public.ads add column if not exists description text not null default '';
alter table public.ads add column if not exists price bigint not null default 0;
alter table public.ads add column if not exists gratuit boolean not null default false;
alter table public.ads add column if not exists category text not null default '';
alter table public.ads add column if not exists subcategory text not null default '';
alter table public.ads add column if not exists region text not null default '';
alter table public.ads add column if not exists ville text not null default '';
alter table public.ads add column if not exists quartier text not null default '';
alter table public.ads add column if not exists photos jsonb not null default '[]'::jsonb;
alter table public.ads add column if not exists seller_id uuid references public.profiles(id) on delete cascade;
alter table public.ads add column if not exists status text not null default 'En_attente';
alter table public.ads add column if not exists refusal_reason text;
alter table public.ads add column if not exists badges jsonb not null default '[]'::jsonb;
alter table public.ads add column if not exists views integer not null default 0;
alter table public.ads add column if not exists attrs jsonb not null default '{}'::jsonb;
alter table public.ads add column if not exists created_at timestamptz not null default now();
alter table public.ads add column if not exists updated_at timestamptz not null default now();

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
  copyright text not null default '© 2026 Airbubess Sénégal — Tous droits réservés. La plateforme sénégalaise de petites annonces gratuites : immobilier, véhicules, emploi et services.',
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

-- Empêche un utilisateur non-admin de modifier le statut de modération, le motif ou les vues d'une annonce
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
  perform set_config('app.admin_rpc', 'on', true);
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

-- DROITS DE BASE (GRANT) pour PostgREST
grant usage on schema public to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select on public.ads to anon;
grant select, insert, update, delete on public.ads to authenticated;

-- PROFILES (données privées protégées : email, role, blocked réservés au propriétaire ou à l'admin)
drop policy if exists "profiles_select_public" on public.profiles;
drop policy if exists "profiles_select_self_or_admin" on public.profiles;
create policy "profiles_select_self_or_admin" on public.profiles
  for select to authenticated using (auth.uid() = id or public.is_admin());

-- Vue publique des vendeurs (sans email ni indicateurs internes)
drop view if exists public.public_profiles;
create view public.public_profiles as
  select id, name, phone, type, shop_desc, vitrine_pack_on, vitrine_shares, created_at
  from public.profiles
  where blocked = false;

grant select on public.public_profiles to anon, authenticated;

drop policy if exists "profiles_insert_self" on public.profiles;
create policy "profiles_insert_self" on public.profiles
  for insert to authenticated with check (auth.uid() = id and role = 'user' and blocked = false);

drop policy if exists "profiles_update_self_or_admin" on public.profiles;
create policy "profiles_update_self_or_admin" on public.profiles
  for update to authenticated using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

drop policy if exists "profiles_delete_admin" on public.profiles;
create policy "profiles_delete_admin" on public.profiles
  for delete to authenticated using (public.is_admin());

-- ADS
drop policy if exists "ads_select_public_or_owner_or_admin" on public.ads;
drop policy if exists "Enable read access for all users" on public.ads;
create policy "ads_select_public_or_owner_or_admin" on public.ads
  for select to anon, authenticated
  using (status = 'Validee' or seller_id = auth.uid() or public.is_admin());

drop policy if exists "ads_insert_owner" on public.ads;
drop policy if exists "Enable insert for authenticated users only" on public.ads;
drop policy if exists "Allow insert for authenticated users" on public.ads;
create policy "ads_insert_owner" on public.ads
  for insert to authenticated
  with check (
    auth.uid() = seller_id
    and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.blocked = true)
    and (status in ('En_attente', 'Validee') or public.is_admin())
  );

drop policy if exists "ads_update_owner_or_admin" on public.ads;
create policy "ads_update_owner_or_admin" on public.ads
  for update to authenticated
  using (seller_id = auth.uid() or public.is_admin())
  with check (seller_id = auth.uid() or public.is_admin());

drop policy if exists "ads_delete_owner_or_admin" on public.ads;
create policy "ads_delete_owner_or_admin" on public.ads
  for delete to authenticated
  using (seller_id = auth.uid() or public.is_admin());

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
-- 11. ESPACE ADMINISTRATEUR SÉCURISÉ PAR RPC (SANS EMAIL / SANS SUPABASE AUTH)
-- ============================================================================

-- Identifiants administrateur (mot de passe haché bcrypt uniquement, jamais en clair)
create table if not exists public.admin_credentials (
  id text primary key default 'primary',
  login text not null unique,
  password_hash text not null,
  display_name text not null default 'Administrateur',
  failed_attempts integer not null default 0 check (failed_attempts >= 0),
  locked_until timestamptz,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_admin_credentials_updated_at on public.admin_credentials;
create trigger trg_admin_credentials_updated_at
  before update on public.admin_credentials
  for each row execute function public.set_updated_at();

alter table public.admin_credentials enable row level security;
revoke all on table public.admin_credentials from public, anon, authenticated;

-- Sessions administrateur actives (seule l'empreinte SHA-256 du jeton est stockée)
create table if not exists public.admin_sessions (
  token_hash text primary key,
  admin_id text not null references public.admin_credentials(id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);

create index if not exists idx_admin_sessions_expires on public.admin_sessions (expires_at);
alter table public.admin_sessions enable row level security;
revoke all on table public.admin_sessions from public, anon, authenticated;

-- Helper interne : vérifie le jeton de session (NON exposé à anon/authenticated)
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

-- 11.1 Connexion administrateur par identifiant + mot de passe (5 essais / 15 min)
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
  where lower(login) = v_login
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

  if v_row.password_hash is null or v_row.password_hash <> crypt(p_password, v_row.password_hash) then
    v_next := coalesce(v_row.failed_attempts, 0) + 1;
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
  v_expires := now() + interval '8 hours';

  insert into public.admin_sessions (token_hash, admin_id, expires_at)
  values (v_token_hash, v_row.id, v_expires);

  return jsonb_build_object(
    'ok', true,
    'token', v_token,
    'expires_at', v_expires,
    'admin', jsonb_build_object(
      'id', v_row.id,
      'login', v_row.login,
      'name', v_row.display_name
    )
  );
end;
$$;

revoke all on function public.admin_login(text, text) from public;
grant execute on function public.admin_login(text, text) to anon, authenticated;

-- 11.2 Vérification de la session administrateur
create or replace function public.admin_verify_session(p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_hash text;
  v_row record;
begin
  if p_token is null or char_length(trim(p_token)) < 32 then
    return jsonb_build_object('ok', false, 'error', 'unauthorized');
  end if;

  v_hash := encode(digest(trim(p_token), 'sha256'), 'hex');

  select s.expires_at, c.id, c.login, c.display_name
  into v_row
  from public.admin_sessions s
  join public.admin_credentials c on c.id = s.admin_id
  where s.token_hash = v_hash
    and s.expires_at > now();

  if not found then
    return jsonb_build_object('ok', false, 'error', 'unauthorized');
  end if;

  return jsonb_build_object(
    'ok', true,
    'expires_at', v_row.expires_at,
    'admin', jsonb_build_object(
      'id', v_row.id,
      'login', v_row.login,
      'name', v_row.display_name
    )
  );
end;
$$;

revoke all on function public.admin_verify_session(text) from public;
grant execute on function public.admin_verify_session(text) to anon, authenticated;

-- 11.3 Déconnexion administrateur
create or replace function public.admin_logout(p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_hash text;
begin
  if p_token is not null and char_length(trim(p_token)) >= 32 then
    v_hash := encode(digest(trim(p_token), 'sha256'), 'hex');
    delete from public.admin_sessions where token_hash = v_hash;
  end if;
  return jsonb_build_object('ok', true);
end;
$$;

revoke all on function public.admin_logout(text) from public;
grant execute on function public.admin_logout(text) to anon, authenticated;

-- 11.4 Chargement global du tableau de bord administrateur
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

-- 11.5 Modération et badges des annonces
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

-- 11.6 Traitement des signalements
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

-- 11.7 Gestion des utilisateurs (hors comptes role='admin')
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
    end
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

-- 11.8 Gestion des bannières publicitaires / partenaires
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

  -- Mise à jour rapide d'affichage sans repasser tout l'objet
  if v_id is not null and (p_banner ? 'active') and not (p_banner ? 'name') then
    update public.banners
    set active = (p_banner->>'active')::boolean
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
      video = case when p_banner ? 'video' then nullif(p_banner->>'video', '') else video end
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
      update public.banners set sort_order = v_idx where id = v_bid;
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
    end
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

-- 11.9 Gestion des partenaires crédit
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

  -- Mise à jour rapide d'activation sans repasser tout l'objet
  if v_id is not null and (p_partner ? 'active') and not (p_partner ? 'name') then
    update public.credit_partners
    set active = (p_partner->>'active')::boolean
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
      img = case when p_partner ? 'img' then nullif(p_partner->>'img', '') else img end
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
      update public.credit_partners set sort_order = v_idx where id = v_cid;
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

-- 11.10 Mise à jour des paramètres globaux du site (identité, footer, YouTube)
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
    end
  where id = 'default'
  returning * into v_row;

  return jsonb_build_object('ok', true, 'site_settings', to_jsonb(v_row));
end;
$$;

revoke all on function public.admin_update_site_settings(text, jsonb) from public;
grant execute on function public.admin_update_site_settings(text, jsonb) to anon, authenticated;

-- 11.11 Initialisation du compte administrateur (remplacez les valeurs avant d'exécuter)
-- Le mot de passe est immédiatement haché par bcrypt (cost 12) côté PostgreSQL.
do $$
begin
  perform set_config('search_path', 'public, extensions', true);
  insert into public.admin_credentials (id, login, password_hash, display_name)
  values (
    'primary',
    lower('REMPLACEZ_PAR_VOTRE_IDENTIFIANT'),
    crypt('REMPLACEZ_PAR_VOTRE_MOT_DE_PASSE', gen_salt('bf', 12)),
    'Administrateur'
  )
  on conflict (id) do update
  set
    login = excluded.login,
    password_hash = excluded.password_hash,
    display_name = excluded.display_name,
    failed_attempts = 0,
    locked_until = null,
    updated_at = now();
end $$;

-- 11.12 Table unique de configuration globale (app_config) + RPC admin_set_app_config
create table if not exists public.app_config (
  key text primary key check (key in ('banners', 'credit_partners', 'site_settings')),
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.app_config enable row level security;
revoke insert, update, delete, truncate on table public.app_config from public, anon, authenticated;
grant select on table public.app_config to anon, authenticated;

drop policy if exists "app_config_select_public" on public.app_config;
create policy "app_config_select_public"
  on public.app_config
  for select
  to anon, authenticated
  using (true);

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

  return jsonb_build_object('ok', true, 'row', to_jsonb(v_row));
end;
$$;

revoke all on function public.admin_set_app_config(text, text, jsonb) from public;
grant execute on function public.admin_set_app_config(text, text, jsonb) to anon, authenticated;

-- Recharge immédiatement le cache de schéma PostgREST pour exposer les fonctions RPC
notify pgrst, 'reload schema';

