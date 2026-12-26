create table public.user_settings (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  locale text not null default 'en' check (locale in ('en','bn')),
  created_at timestamptz not null default now()
);
alter table public.user_settings enable row level security;
revoke all on public.user_settings from public, anon, authenticated;
grant select, insert, update, delete on public.user_settings to authenticated;
create policy settings_select on public.user_settings for select to authenticated using ((select auth.uid()) = owner_id);
create policy settings_insert on public.user_settings for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy settings_update on public.user_settings for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy settings_delete on public.user_settings for delete to authenticated using ((select auth.uid()) = owner_id);
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create table private.audit_logs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  event text not null check (event in ('account_created','settings_changed','account_deleted')),
  outcome text not null check (outcome in ('success','failure')),
  created_at timestamptz not null default now()
);
alter table private.audit_logs enable row level security;
revoke all on private.audit_logs from public, anon, authenticated;
