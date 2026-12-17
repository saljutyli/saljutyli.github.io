-- Portfolio database: run once in the Supabase SQL editor (safe to run again).
--
-- Model: the whole site content is one JSON document.
--   content_draft     the single draft the dashboard edits (admin only)
--   content_versions  every published version; the public site is built from the latest
--   admins            accounts allowed to use the dashboard
-- Images and CV files go to the public "media" storage bucket; only the admin can upload.
--
-- Writing requires an admin who signed in with the two-step code (aal2).
-- Hiding the dashboard URL is not a security measure: these rules are.

-- Admins ---------------------------------------------------------------------

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
-- No policies on purpose: the table cannot be read or changed through the API.
revoke all on public.admins from anon, authenticated;

-- True only for an admin account that passed the two-step code check.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
     and exists (select 1 from public.admins a where a.user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Draft ----------------------------------------------------------------------

create table if not exists public.content_draft (
  id smallint primary key default 1 check (id = 1),
  content jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.content_draft enable row level security;
revoke all on public.content_draft from anon, authenticated;
grant select, insert, update on public.content_draft to authenticated;

drop policy if exists "admin reads draft" on public.content_draft;
create policy "admin reads draft" on public.content_draft
  for select to authenticated using ((select public.is_admin()));
drop policy if exists "admin creates draft" on public.content_draft;
create policy "admin creates draft" on public.content_draft
  for insert to authenticated with check ((select public.is_admin()));
drop policy if exists "admin edits draft" on public.content_draft;
create policy "admin edits draft" on public.content_draft
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- Published versions -------------------------------------------------------------

create table if not exists public.content_versions (
  id bigint generated always as identity primary key,
  content jsonb not null,
  note text,
  published_at timestamptz not null default now()
);
alter table public.content_versions enable row level security;
revoke all on public.content_versions from anon, authenticated;
grant select on public.content_versions to anon, authenticated;
grant insert on public.content_versions to authenticated;

-- Published content is exactly what the public site shows, so anyone may read it.
drop policy if exists "anyone reads published versions" on public.content_versions;
create policy "anyone reads published versions" on public.content_versions
  for select to anon, authenticated using (true);
drop policy if exists "admin publishes" on public.content_versions;
create policy "admin publishes" on public.content_versions
  for insert to authenticated with check ((select public.is_admin()));
-- No update or delete: every published version is kept, so any of them can be restored.

-- Copies the draft into a new published version and returns its number.
create or replace function public.publish_draft(p_note text default null)
returns bigint
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_id bigint;
begin
  if not public.is_admin() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  insert into public.content_versions (content, note)
    select d.content, p_note from public.content_draft d where d.id = 1
    returning id into v_id;
  if v_id is null then
    raise exception 'there is no draft to publish';
  end if;
  return v_id;
end;
$$;
revoke all on function public.publish_draft(text) from public, anon;
grant execute on function public.publish_draft(text) to authenticated;

-- Files ------------------------------------------------------------------------

-- Public bucket: files are readable by link (the site copies them at build time).
-- SVG is not accepted, since an SVG file can carry scripts.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 10485760, array['image/png', 'image/jpeg', 'image/webp', 'application/pdf'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "admin lists media" on storage.objects;
create policy "admin lists media" on storage.objects
  for select to authenticated using (bucket_id = 'media' and (select public.is_admin()));
drop policy if exists "admin uploads media" on storage.objects;
create policy "admin uploads media" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and (select public.is_admin()));
drop policy if exists "admin replaces media" on storage.objects;
create policy "admin replaces media" on storage.objects
  for update to authenticated using (bucket_id = 'media' and (select public.is_admin()));
drop policy if exists "admin deletes media" on storage.objects;
create policy "admin deletes media" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and (select public.is_admin()));

-- Make your account the admin ------------------------------------------------------
-- 1. Authentication → Users → Add user: your email and a password (type it yourself).
-- 2. Run this line with your email:
--
--   insert into public.admins (user_id) select id from auth.users where email = 'you@example.com' on conflict do nothing;
--
-- 3. Authentication → Sign In / Providers: turn OFF "Allow new users to sign up".
