-- ============================================================================
-- AIRBUBESS — BUCKET STORAGE PUBLIC : ads-photos
-- Exécuter dans Supabase > SQL Editor (idempotent).
-- Permet de stocker les photos d'annonces compressées (< 150 Ko, WebP/JPEG)
-- dans Storage au lieu de chaînes base64 dans public.ads.photos.
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'ads-photos',
  'ads-photos',
  true,
  5242880, -- 5 Mo max par photo (le client compresse déjà sous 150 Ko)
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = true,
    file_size_limit = 5242880,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

drop policy if exists "Lecture publique ads-photos" on storage.objects;
create policy "Lecture publique ads-photos" on storage.objects
  for select
  using (bucket_id = 'ads-photos');

drop policy if exists "Ajout public ads-photos" on storage.objects;
create policy "Ajout public ads-photos" on storage.objects
  for insert
  with check (bucket_id = 'ads-photos');
