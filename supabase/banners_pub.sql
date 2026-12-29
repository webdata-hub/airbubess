-- ============================================================================
-- AIRBUBESS — SYSTÈME DE BANNIÈRES PUBLICITAIRES PARTENAIRES (TABLE + STORAGE + RPC)
-- Script autonome et idempotent à exécuter UNE SEULE FOIS dans Supabase SQL Editor.
-- Compatible à la fois avec une base vierge et une base existante (schema.sql).
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. TABLE : public.banners
-- Colonnes demandées : id (uuid), title, image_url, link_url,
-- position ('left' | 'center' | 'right'), is_active, expires_at, clicks_count
-- ----------------------------------------------------------------------------
create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  title text not null default '',
  image_url text,
  link_url text default '',
  position text not null default 'center' check (position in ('left', 'center', 'right')),
  is_active boolean not null default true,
  expires_at timestamptz,
  clicks_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- Migration non destructive si la table legacy public.banners existait déjà (schema.sql)
-- Effectuée via un bloc DO + information_schema pour compatibilité totale avec le parser SQL Supabase.
do $$
begin
  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'title'
  ) then
    execute 'alter table public.banners add column title text';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'image_url'
  ) then
    execute 'alter table public.banners add column image_url text';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'link_url'
  ) then
    execute 'alter table public.banners add column link_url text default ''''';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'position'
  ) then
    execute 'alter table public.banners add column position text';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'is_active'
  ) then
    execute 'alter table public.banners add column is_active boolean default true';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'expires_at'
  ) then
    execute 'alter table public.banners add column expires_at timestamptz';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'clicks_count'
  ) then
    execute 'alter table public.banners add column clicks_count integer default 0';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'created_at'
  ) then
    execute 'alter table public.banners add column created_at timestamptz default now()';
  end if;

  -- Valeurs par défaut uniquement pour les NOUVELLES insertions (ne modifie pas les anciennes lignes démo)
  execute 'alter table public.banners alter column is_active set default true';
  execute 'alter table public.banners alter column clicks_count set default 0';
  execute 'alter table public.banners alter column created_at set default now()';

  -- Rendre les anciennes colonnes legacy (name, slot, active) nullables si elles existent
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'name'
  ) then
    execute 'alter table public.banners alter column name drop not null';
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'slot'
  ) then
    execute 'alter table public.banners alter column slot drop not null';
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'active'
  ) then
    execute 'alter table public.banners alter column active drop not null';
  end if;

  -- Contrainte CHECK sur position ('left', 'center', 'right' — NULL toléré pour anciennes lignes legacy)
  if not exists (
    select 1 from pg_constraint
    where conname = 'banners_position_pub_check'
      and conrelid = 'public.banners'::regclass
  ) then
    alter table public.banners
      add constraint banners_position_pub_check
      check (position is null or position in ('left', 'center', 'right'));
  end if;
end;
$$;

create index if not exists idx_banners_pub_active
  on public.banners (position, is_active, expires_at, created_at desc);

-- ----------------------------------------------------------------------------
-- 2. SÉCURITÉ RLS SUR public.banners
-- Lecture publique uniquement des bannières actives et non expirées.
-- Les écritures passent exclusivement par les RPC admin sécurisées ci-dessous.
-- ----------------------------------------------------------------------------
alter table public.banners enable row level security;
grant select on table public.banners to anon, authenticated;

drop policy if exists "banners_select_public" on public.banners;
drop policy if exists "banners_pub_select_public" on public.banners;
create policy "banners_pub_select_public" on public.banners
  for select
  using (
    position in ('left', 'center', 'right')
    and coalesce(is_active, false) = true
    and (expires_at is null or expires_at > now())
  );

-- ----------------------------------------------------------------------------
-- 3. BUCKET STORAGE PUBLIC : banners
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'banners',
  'banners',
  true,
  5242880, -- 5 Mo max par bannière
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = true,
    file_size_limit = 5242880,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

drop policy if exists "banners_storage_select_public" on storage.objects;
create policy "banners_storage_select_public" on storage.objects
  for select
  using (bucket_id = 'banners');

drop policy if exists "banners_storage_insert_pub" on storage.objects;
create policy "banners_storage_insert_pub" on storage.objects
  for insert
  with check (bucket_id = 'banners');

drop policy if exists "banners_storage_update_pub" on storage.objects;
create policy "banners_storage_update_pub" on storage.objects
  for update
  using (bucket_id = 'banners')
  with check (bucket_id = 'banners');

drop policy if exists "banners_storage_delete_pub" on storage.objects;
create policy "banners_storage_delete_pub" on storage.objects
  for delete
  using (bucket_id = 'banners');

-- ----------------------------------------------------------------------------
-- 4. RPC PUBLIQUE : incrémenter le compteur de clics
-- Compatible que la colonne id soit uuid ou text (comparaison id::text).
-- ----------------------------------------------------------------------------
create or replace function public.increment_banner_click(p_banner_id text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_clicks integer;
begin
  if p_banner_id is null or trim(p_banner_id) = '' then
    return jsonb_build_object('ok', false, 'error', 'invalid_banner_id');
  end if;

  update public.banners
  set clicks_count = coalesce(clicks_count, 0) + 1
  where id::text = trim(p_banner_id)
  returning clicks_count into v_clicks;

  if v_clicks is null then
    return jsonb_build_object('ok', false, 'error', 'not_found');
  end if;

  return jsonb_build_object('ok', true, 'clicks_count', v_clicks);
end;
$$;

revoke all on function public.increment_banner_click(text) from public;
grant execute on function public.increment_banner_click(text) to anon, authenticated;

-- ----------------------------------------------------------------------------
-- 5. RPC ADMIN : lister / créer / activer-désactiver / supprimer
-- Vérifient toutes la session admin via public.require_admin_session(p_token).
-- ----------------------------------------------------------------------------
create or replace function public.admin_list_pub_banners(p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_rows jsonb;
begin
  perform public.require_admin_session(p_token);

  select coalesce(jsonb_agg(
    jsonb_build_object(
      'id', b.id::text,
      'title', coalesce(nullif(b.title, ''), ''),
      'image_url', b.image_url,
      'link_url', coalesce(b.link_url, ''),
      'position', b.position,
      'is_active', coalesce(b.is_active, false),
      'expires_at', b.expires_at,
      'clicks_count', coalesce(b.clicks_count, 0),
      'created_at', b.created_at
    ) order by b.created_at desc nulls last
  ), '[]'::jsonb)
  into v_rows
  from public.banners b
  where b.position in ('left', 'center', 'right');

  return jsonb_build_object('ok', true, 'banners', v_rows);
end;
$$;

revoke all on function public.admin_list_pub_banners(text) from public;
grant execute on function public.admin_list_pub_banners(text) to anon, authenticated;

create or replace function public.admin_create_pub_banner(p_token text, p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_title text;
  v_image_url text;
  v_link_url text;
  v_position text;
  v_is_active boolean;
  v_expires_raw text;
  v_expires_at timestamptz;
  v_new_id text;
  v_has_legacy_name boolean;
  v_has_legacy_slot boolean;
  v_has_legacy_active boolean;
  v_has_legacy_img boolean;
  v_has_legacy_link boolean;
  v_legacy_slot text;
begin
  perform public.require_admin_session(p_token);

  v_title := left(trim(coalesce(p_payload->>'title', '')), 120);
  v_image_url := nullif(trim(coalesce(p_payload->>'image_url', '')), '');
  v_link_url := left(trim(coalesce(p_payload->>'link_url', '')), 600);
  v_position := lower(trim(coalesce(p_payload->>'position', 'center')));
  v_is_active := coalesce((p_payload->>'is_active')::boolean, true);
  v_expires_raw := nullif(trim(coalesce(p_payload->>'expires_at', '')), '');

  if v_title = '' then
    return jsonb_build_object('ok', false, 'error', 'title_required');
  end if;

  if v_position not in ('left', 'center', 'right') then
    return jsonb_build_object('ok', false, 'error', 'invalid_position');
  end if;

  if v_link_url <> '' and v_link_url !~* '^(https?://|mailto:|tel:)' then
    return jsonb_build_object('ok', false, 'error', 'invalid_link_url');
  end if;

  if v_image_url is not null and v_image_url !~* '^(https?://|data:image/)' then
    return jsonb_build_object('ok', false, 'error', 'invalid_image_url');
  end if;

  if v_expires_raw is not null then
    begin
      if v_expires_raw ~ '^\d{4}-\d{2}-\d{2}$' then
        v_expires_at := (v_expires_raw || 'T23:59:59Z')::timestamptz;
      else
        v_expires_at := v_expires_raw::timestamptz;
      end if;
    exception when others then
      return jsonb_build_object('ok', false, 'error', 'invalid_expires_at');
    end;
  else
    v_expires_at := null;
  end if;

  insert into public.banners (title, image_url, link_url, position, is_active, expires_at, clicks_count)
  values (v_title, v_image_url, v_link_url, v_position, v_is_active, v_expires_at, 0)
  returning id::text into v_new_id;

  -- Synchronise aussi les colonnes legacy si elles existent sur la table
  select exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'name'
  ) into v_has_legacy_name;

  select exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'slot'
  ) into v_has_legacy_slot;

  select exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'active'
  ) into v_has_legacy_active;

  select exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'img'
  ) into v_has_legacy_img;

  select exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'link'
  ) into v_has_legacy_link;

  v_legacy_slot := case v_position
    when 'left' then 'gauche'
    when 'right' then 'droit'
    else 'carrousel'
  end;

  if v_has_legacy_name and v_has_legacy_slot and v_has_legacy_active then
    execute 'update public.banners set name = $1, slot = $2, active = $3 where id::text = $4'
      using v_title, v_legacy_slot, v_is_active, v_new_id;
  end if;
  if v_has_legacy_img then
    execute 'update public.banners set img = $1 where id::text = $2'
      using v_image_url, v_new_id;
  end if;
  if v_has_legacy_link then
    execute 'update public.banners set link = $1 where id::text = $2'
      using v_link_url, v_new_id;
  end if;

  return public.admin_list_pub_banners(p_token);
end;
$$;

revoke all on function public.admin_create_pub_banner(text, jsonb) from public;
grant execute on function public.admin_create_pub_banner(text, jsonb) to anon, authenticated;

create or replace function public.admin_toggle_pub_banner(p_token text, p_id text, p_is_active boolean)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_has_legacy_active boolean;
begin
  perform public.require_admin_session(p_token);

  if p_id is null or trim(p_id) = '' then
    return jsonb_build_object('ok', false, 'error', 'invalid_id');
  end if;

  update public.banners
  set is_active = coalesce(p_is_active, false)
  where id::text = trim(p_id);

  select exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'banners' and column_name = 'active'
  ) into v_has_legacy_active;

  if v_has_legacy_active then
    execute 'update public.banners set active = $1 where id::text = $2'
      using coalesce(p_is_active, false), trim(p_id);
  end if;

  return public.admin_list_pub_banners(p_token);
end;
$$;

revoke all on function public.admin_toggle_pub_banner(text, text, boolean) from public;
grant execute on function public.admin_toggle_pub_banner(text, text, boolean) to anon, authenticated;

create or replace function public.admin_delete_pub_banner(p_token text, p_id text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  perform public.require_admin_session(p_token);

  if p_id is null or trim(p_id) = '' then
    return jsonb_build_object('ok', false, 'error', 'invalid_id');
  end if;

  delete from public.banners
  where id::text = trim(p_id);

  return public.admin_list_pub_banners(p_token);
end;
$$;

revoke all on function public.admin_delete_pub_banner(text, text) from public;
grant execute on function public.admin_delete_pub_banner(text, text) to anon, authenticated;
