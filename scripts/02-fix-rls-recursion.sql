-- ============================================================
-- FIX v2 — RLS infinite recursion on profiles
-- Run this in Supabase SQL Editor AFTER 01-migration.sql.
-- ============================================================

-- Helper functions (security definer bypasses RLS, breaks recursion)
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.is_editor()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'editor')
  );
$$;

-- Profiles
drop policy if exists "profiles_admin_all" on public.profiles;
create policy "profiles_admin_all" on public.profiles
  for all using (public.is_admin());

drop policy if exists "profiles_self_read" on public.profiles;
create policy "profiles_self_read" on public.profiles
  for select using (auth.uid() = id);

-- Texts
drop policy if exists "texts_admin_editor_all" on public.texts;
create policy "texts_admin_editor_all" on public.texts
  for all using (public.is_editor());

-- Images
drop policy if exists "images_admin_editor_all" on public.images;
create policy "images_admin_editor_all" on public.images
  for all using (public.is_editor());

-- Videos
drop policy if exists "videos_admin_editor_all" on public.videos;
create policy "videos_admin_editor_all" on public.videos
  for all using (public.is_editor());

-- Posts
drop policy if exists "posts_admin_editor_all" on public.posts;
create policy "posts_admin_editor_all" on public.posts
  for all using (public.is_editor());

-- Storage policies
drop policy if exists "storage_admin_editor_insert" on storage.objects;
create policy "storage_admin_editor_insert" on storage.objects
  for insert with check (
    bucket_id in ('images', 'videos', 'thumbnails')
    and public.is_editor()
  );

drop policy if exists "storage_admin_editor_delete" on storage.objects;
create policy "storage_admin_editor_delete" on storage.objects
  for delete using (
    bucket_id in ('images', 'videos', 'thumbnails')
    and public.is_editor()
  );
