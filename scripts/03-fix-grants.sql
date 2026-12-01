-- ============================================================
-- KIMERIS MADEN CMS — FIX v3: missing table grants
-- Run this in Supabase SQL Editor AFTER 01-migration.sql.
--
-- Symptom: REST returns 42501 "permission denied for table ..."
-- for anon, authenticated AND service_role on every public
-- table. /admin then loops with 307 between /admin and
-- /admin/login because AdminSidebar cannot read its profile.
--
-- Cause: 01-migration.sql creates tables and RLS policies but
-- never grants table privileges. Supabase default privileges
-- only apply to tables created by the postgres role; if the
-- migration ran under another owner, the API roles (anon,
-- authenticated, service_role) received no grants at all and
-- RLS is never even reached.
--
-- Note: tables created later under the same owner need the
-- same grants again, or fix the owner's default privileges.
-- ============================================================

-- 1. Table privileges for the PostgREST roles
-- ============================================================
grant select, insert, update, delete
  on all tables in schema public
  to anon, authenticated, service_role;

-- 2. Sequences backing id defaults (inserts need USAGE+SELECT)
-- ============================================================
grant usage, select
  on all sequences in schema public
  to anon, authenticated, service_role;

-- 3. Functions referenced by RLS policies
-- ============================================================
grant execute
  on function public.is_admin(), public.is_editor()
  to anon, authenticated, service_role;

-- 4. Verify: each row should come back as true
-- ============================================================
-- select
--   has_table_privilege('anon', 'public.profiles', 'SELECT')          as anon_profiles,
--   has_table_privilege('authenticated', 'public.profiles', 'SELECT') as auth_profiles,
--   has_table_privilege('service_role', 'public.profiles', 'SELECT')  as svc_profiles;
