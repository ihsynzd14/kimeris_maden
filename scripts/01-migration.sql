-- ============================================================
-- KIMERIS MADEN CMS — Supabase migration v1
-- Run in Supabase SQL Editor: https://app.supabase.com
-- ============================================================

-- 1. PROFILES table (extends auth.users)
-- ============================================================
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text not null default '',
  role        text not null default 'editor' check (role in ('admin', 'editor')),
  created_at  timestamptz not null default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', 'Admin'));
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Helper functions (security definer avoids RLS recursion on profiles)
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

-- 2. TEXTS table — reusable content blocks
-- ============================================================
create table public.texts (
  id          uuid primary key default gen_random_uuid(),
  key         text not null unique,
  content     text not null default '',
  description text not null default '',
  updated_at  timestamptz not null default now(),
  created_at  timestamptz not null default now()
);

-- 3. IMAGES table
-- ============================================================
create table public.images (
  id           uuid primary key default gen_random_uuid(),
  title        text not null default '',
  alt_text     text not null default '',
  url          text not null,
  storage_path text not null,
  category     text,
  updated_at   timestamptz not null default now(),
  created_at   timestamptz not null default now()
);

-- 4. VIDEOS table
-- ============================================================
create table public.videos (
  id            uuid primary key default gen_random_uuid(),
  title         text not null default '',
  url           text not null,
  storage_path  text,
  thumbnail_url text,
  platform      text not null default 'upload' check (platform in ('upload', 'youtube', 'vimeo')),
  updated_at    timestamptz not null default now(),
  created_at    timestamptz not null default now()
);

-- 5. POSTS table — blog articles
-- ============================================================
create table public.posts (
  id              uuid primary key default gen_random_uuid(),
  title           text not null default '',
  slug            text not null unique,
  excerpt         text not null default '',
  content         jsonb not null default '[]'::jsonb,
  cover_image_url text,
  category        text not null default 'Kurumsal',
  status          text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  author_id       uuid references public.profiles(id) on delete set null,
  published_at    timestamptz,
  updated_at      timestamptz not null default now(),
  created_at      timestamptz not null default now()
);

-- 6. ROW LEVEL SECURITY
-- ============================================================

-- Profiles
alter table public.profiles enable row level security;
create policy "profiles_admin_all" on public.profiles
  for all using (public.is_admin());
create policy "profiles_self_read" on public.profiles
  for select using (auth.uid() = id);

-- Texts — admin/editor write, public read
alter table public.texts enable row level security;
create policy "texts_admin_editor_all" on public.texts
  for all using (public.is_editor());
create policy "texts_public_read" on public.texts
  for select using (true);

-- Images — admin/editor write, public read
alter table public.images enable row level security;
create policy "images_admin_editor_all" on public.images
  for all using (public.is_editor());
create policy "images_public_read" on public.images
  for select using (true);

-- Videos — admin/editor write, public read
alter table public.videos enable row level security;
create policy "videos_admin_editor_all" on public.videos
  for all using (public.is_editor());
create policy "videos_public_read" on public.videos
  for select using (true);

-- Posts — admin/editor write, public sees only published
alter table public.posts enable row level security;
create policy "posts_admin_editor_all" on public.posts
  for all using (public.is_editor());
create policy "posts_public_read" on public.posts
  for select using (status = 'published');

-- 7. STORAGE BUCKETS
-- ============================================================
insert into storage.buckets (id, name, public)
values
  ('images',     'images',     true),
  ('videos',     'videos',     true),
  ('thumbnails', 'thumbnails', true);

-- Upload policy
create policy "storage_admin_editor_insert" on storage.objects
  for insert with check (
    bucket_id in ('images', 'videos', 'thumbnails')
    and public.is_editor()
  );

-- Delete policy
create policy "storage_admin_editor_delete" on storage.objects
  for delete using (
    bucket_id in ('images', 'videos', 'thumbnails')
    and public.is_editor()
  );

-- Public read
create policy "storage_public_read" on storage.objects
  for select using (
    bucket_id in ('images', 'videos', 'thumbnails')
  );

-- 8. INDEXES
-- ============================================================
create index idx_posts_status   on public.posts(status);
create index idx_posts_slug     on public.posts(slug);
create index idx_posts_category on public.posts(category);
create index idx_texts_key      on public.texts(key);

-- 9. Promote first user to admin (run after creating a user via the login page)
-- ============================================================
-- update public.profiles set role = 'admin' where id = 'user-uuid-here';