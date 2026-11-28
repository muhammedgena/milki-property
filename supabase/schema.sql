-- MILKI PROPERTY database foundation
-- Review this file before applying it to a dedicated MILKI PROPERTY Supabase project.
-- This file has NOT been applied to any database.

create extension if not exists pgcrypto;

create table if not exists public.mp_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  phone text,
  role text not null default 'member' check (role in ('member', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.mp_property_listings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 8 and 120),
  description text not null default '' check (char_length(description) <= 5000),
  property_type text not null check (property_type in ('house', 'apartment', 'land', 'commercial')),
  purpose text not null check (purpose in ('sale', 'rent')),
  price numeric(14,2) not null check (price > 0),
  currency text not null default 'ETB' check (currency = 'ETB'),
  city text not null,
  area text,
  address text,
  bedrooms integer check (bedrooms is null or bedrooms >= 0),
  bathrooms integer check (bathrooms is null or bathrooms >= 0),
  area_sqm numeric(12,2) check (area_sqm is null or area_sqm > 0),
  status text not null default 'pending' check (status in ('pending', 'published', 'rejected', 'archived')),
  moderation_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.mp_property_media (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.mp_property_listings(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  storage_path text not null unique,
  media_type text not null default 'image' check (media_type in ('image', 'video')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.mp_property_inquiries (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.mp_property_listings(id) on delete cascade,
  sender_id uuid references auth.users(id) on delete set null,
  sender_name text not null,
  sender_phone text,
  message text not null check (char_length(message) between 5 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists mp_listings_public_search_idx
  on public.mp_property_listings (status, purpose, property_type, city);
create index if not exists mp_listings_owner_idx
  on public.mp_property_listings (owner_id, created_at desc);
create index if not exists mp_media_listing_idx
  on public.mp_property_media (listing_id, sort_order);
create index if not exists mp_inquiries_listing_idx
  on public.mp_property_inquiries (listing_id, created_at desc);

alter table public.mp_profiles enable row level security;
alter table public.mp_property_listings enable row level security;
alter table public.mp_property_media enable row level security;
alter table public.mp_property_inquiries enable row level security;

-- A signed-in user can create and read only their own profile.
drop policy if exists "mp_profiles_select_own" on public.mp_profiles;
create policy "mp_profiles_select_own" on public.mp_profiles
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "mp_profiles_insert_own" on public.mp_profiles;
create policy "mp_profiles_insert_own" on public.mp_profiles
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "mp_profiles_update_own" on public.mp_profiles;
create policy "mp_profiles_update_own" on public.mp_profiles
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Owners can manage their drafts/pending listings. Public visitors see approved listings only.
drop policy if exists "mp_listings_public_read_published" on public.mp_property_listings;
create policy "mp_listings_public_read_published" on public.mp_property_listings
  for select to anon, authenticated using (status = 'published' or (select auth.uid()) = owner_id);
drop policy if exists "mp_listings_insert_own_pending" on public.mp_property_listings;
create policy "mp_listings_insert_own_pending" on public.mp_property_listings
  for insert to authenticated with check ((select auth.uid()) = owner_id and status = 'pending');
drop policy if exists "mp_listings_update_own" on public.mp_property_listings;
create policy "mp_listings_update_own" on public.mp_property_listings
  for update to authenticated using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
drop policy if exists "mp_listings_delete_own" on public.mp_property_listings;
create policy "mp_listings_delete_own" on public.mp_property_listings
  for delete to authenticated using ((select auth.uid()) = owner_id);

-- Prevent owners from self-publishing or changing moderation decisions.
create or replace function public.mp_guard_listing_moderation()
returns trigger
language plpgsql
as $$
begin
  if new.status is distinct from old.status
     and coalesce(current_setting('request.jwt.claim.role', true), '') <> 'service_role' then
    raise exception 'Only the MILKI PROPERTY moderation service can change listing status';
  end if;
  if new.moderation_note is distinct from old.moderation_note
     and coalesce(current_setting('request.jwt.claim.role', true), '') <> 'service_role' then
    raise exception 'Only the MILKI PROPERTY moderation service can change moderation notes';
  end if;
  return new;
end;
$$;
drop trigger if exists mp_listing_moderation_guard on public.mp_property_listings;
create trigger mp_listing_moderation_guard
  before update on public.mp_property_listings
  for each row execute function public.mp_guard_listing_moderation();

drop policy if exists "mp_media_public_read_for_published" on public.mp_property_media;
create policy "mp_media_public_read_for_published" on public.mp_property_media
  for select to anon, authenticated using (
    exists (
      select 1 from public.mp_property_listings l
      where l.id = listing_id and l.status = 'published'
    ) or (select auth.uid()) = owner_id
  );
drop policy if exists "mp_media_owner_insert" on public.mp_property_media;
create policy "mp_media_owner_insert" on public.mp_property_media
  for insert to authenticated with check (
    (select auth.uid()) = owner_id and exists (
      select 1 from public.mp_property_listings l
      where l.id = listing_id and l.owner_id = (select auth.uid())
    )
  );
drop policy if exists "mp_media_owner_delete" on public.mp_property_media;
create policy "mp_media_owner_delete" on public.mp_property_media
  for delete to authenticated using ((select auth.uid()) = owner_id);

-- Inquiries can be submitted by visitors, but only the property owner can read them.
drop policy if exists "mp_inquiries_insert" on public.mp_property_inquiries;
create policy "mp_inquiries_insert" on public.mp_property_inquiries
  for insert to anon, authenticated with check (
    exists (
      select 1 from public.mp_property_listings l
      where l.id = listing_id and l.status = 'published'
    )
  );
drop policy if exists "mp_inquiries_owner_read" on public.mp_property_inquiries;
create policy "mp_inquiries_owner_read" on public.mp_property_inquiries
  for select to authenticated using (
    exists (
      select 1 from public.mp_property_listings l
      where l.id = listing_id and l.owner_id = (select auth.uid())
    )
  );

-- Expose only the operations required by the browser; RLS still governs rows.
grant select on public.mp_property_listings, public.mp_property_media to anon, authenticated;
grant insert, update, delete on public.mp_property_listings to authenticated;
grant select, insert, delete on public.mp_property_media to authenticated;
-- Column-level grants prevent users from assigning themselves the admin role.
revoke insert, update on public.mp_profiles from authenticated;
grant insert (user_id, display_name, phone) on public.mp_profiles to authenticated;
grant update (display_name, phone, updated_at) on public.mp_profiles to authenticated;
grant insert on public.mp_property_inquiries to anon, authenticated;
grant select on public.mp_property_inquiries to authenticated;

-- IMPORTANT:
-- 1. Never put the Supabase service_role/secret key in browser code.
-- 2. Set profile role='admin' only through a trusted, private admin process.
-- 3. Create a private Storage bucket and its owner-scoped policies before enabling uploads.
-- 4. Apply this only to a dedicated MILKI PROPERTY Supabase project, never MILKISHOP.
