-- ============================================================================
-- AIRBUBESS — COLONNES MODE & ACCESSOIRES SUR public.ads
-- Script idempotent compatible avec le parser SQL de Supabase (bloc DO $$).
-- Ajoute : couleur, matiere, marque, genre (+ etat, livraison_disponible, whatsapp si absentes).
-- ============================================================================

do $$
begin
  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'ads' and column_name = 'couleur'
  ) then
    execute 'alter table public.ads add column couleur text';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'ads' and column_name = 'matiere'
  ) then
    execute 'alter table public.ads add column matiere text';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'ads' and column_name = 'marque'
  ) then
    execute 'alter table public.ads add column marque text';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'ads' and column_name = 'genre'
  ) then
    execute 'alter table public.ads add column genre text';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'ads' and column_name = 'etat'
  ) then
    execute 'alter table public.ads add column etat text';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'ads' and column_name = 'livraison_disponible'
  ) then
    execute 'alter table public.ads add column livraison_disponible boolean default false';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'ads' and column_name = 'whatsapp'
  ) then
    execute 'alter table public.ads add column whatsapp text';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'ads' and column_name = 'details'
  ) then
    execute 'alter table public.ads add column details jsonb default ''{}''::jsonb';
  end if;
end;
$$;
