-- ============================================================================
-- AIRBUBESS — TABLE DES SIGNALEMENTS (ad_reports) + POLITIQUES RLS & RPC ADMIN
-- Exécuter dans Supabase > SQL Editor (idempotent).
-- Permet aux visiteurs de signaler une annonce dans public.ad_reports
-- (ad_id, reason, details) et à l'administrateur de lire / ignorer / supprimer.
-- ============================================================================

create table if not exists public.ad_reports (
  id uuid primary key default gen_random_uuid(),
  ad_id text not null references public.ads(id) on delete cascade,
  reason text not null check (char_length(reason) between 2 and 160),
  details text default '' check (char_length(details) <= 2000),
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_ad_reports_resolved on public.ad_reports (resolved, created_at desc);
create index if not exists idx_ad_reports_ad_id on public.ad_reports (ad_id);

alter table public.ad_reports enable row level security;

drop policy if exists "ad_reports_insert_any" on public.ad_reports;
create policy "ad_reports_insert_any" on public.ad_reports
  for insert
  with check (true);

drop policy if exists "ad_reports_select_admin" on public.ad_reports;
create policy "ad_reports_select_admin" on public.ad_reports
  for select
  using (public.is_admin());

drop policy if exists "ad_reports_update_admin" on public.ad_reports;
create policy "ad_reports_update_admin" on public.ad_reports
  for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "ad_reports_delete_admin" on public.ad_reports;
create policy "ad_reports_delete_admin" on public.ad_reports
  for delete
  using (public.is_admin());

-- RPC sécurisées pour l'espace Admin (jeton admin Airbubess)
create or replace function public.admin_list_ad_reports(p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.verify_admin_token(p_token) then
    return jsonb_build_object('ok', false, 'error', 'unauthorized');
  end if;

  return jsonb_build_object(
    'ok', true,
    'reports', coalesce((
      select jsonb_agg(row_to_json(r) order by r.created_at desc)
      from (
        select id, ad_id, reason, details, resolved, created_at
        from public.ad_reports
        where resolved = false
        order by created_at desc
        limit 200
      ) r
    ), '[]'::jsonb)
  );
end;
$$;

create or replace function public.admin_resolve_ad_report(p_token text, p_report_id uuid, p_resolved boolean default true)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.verify_admin_token(p_token) then
    return jsonb_build_object('ok', false, 'error', 'unauthorized');
  end if;

  update public.ad_reports
  set resolved = coalesce(p_resolved, true)
  where id = p_report_id;

  return jsonb_build_object('ok', true);
end;
$$;

grant execute on function public.admin_list_ad_reports(text) to anon, authenticated;
grant execute on function public.admin_resolve_ad_report(text, uuid, boolean) to anon, authenticated;
