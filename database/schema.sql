-- MILKI PROPERTY: Neon PostgreSQL schema
-- Apply only to the dedicated MILKI PROPERTY Neon database.
-- This migration is separate from MILKISHOP and does not alter its data.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.mp_profiles (
  user_id UUID PRIMARY KEY,
  display_name TEXT NOT NULL DEFAULT '',
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.mp_property_listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL,
  title TEXT NOT NULL CHECK (char_length(title) BETWEEN 8 AND 120),
  description TEXT NOT NULL DEFAULT '' CHECK (char_length(description) <= 5000),
  property_type TEXT NOT NULL CHECK (property_type IN ('house', 'apartment', 'land', 'commercial')),
  purpose TEXT NOT NULL CHECK (purpose IN ('sale', 'rent')),
  price NUMERIC(14,2) NOT NULL CHECK (price > 0),
  currency TEXT NOT NULL DEFAULT 'ETB' CHECK (currency = 'ETB'),
  city TEXT NOT NULL,
  area TEXT,
  address TEXT,
  bedrooms INTEGER CHECK (bedrooms IS NULL OR bedrooms >= 0),
  bathrooms INTEGER CHECK (bathrooms IS NULL OR bathrooms >= 0),
  area_sqm NUMERIC(12,2) CHECK (area_sqm IS NULL OR area_sqm > 0),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'published', 'rejected', 'archived')),
  moderation_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.mp_property_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id UUID NOT NULL REFERENCES public.mp_property_listings(id) ON DELETE CASCADE,
  owner_id UUID NOT NULL,
  storage_path TEXT NOT NULL UNIQUE,
  media_type TEXT NOT NULL DEFAULT 'image' CHECK (media_type IN ('image', 'video')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.mp_property_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id UUID NOT NULL REFERENCES public.mp_property_listings(id) ON DELETE CASCADE,
  sender_name TEXT NOT NULL,
  sender_phone TEXT,
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 5 AND 2000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS mp_listings_public_search_idx
  ON public.mp_property_listings (status, purpose, property_type, city);
CREATE INDEX IF NOT EXISTS mp_listings_owner_idx
  ON public.mp_property_listings (owner_id, created_at DESC);
CREATE INDEX IF NOT EXISTS mp_media_listing_idx
  ON public.mp_property_media (listing_id, sort_order);
CREATE INDEX IF NOT EXISTS mp_inquiries_listing_idx
  ON public.mp_property_inquiries (listing_id, created_at DESC);

-- No browser-facing DB credentials. All database access is server-side.
-- Keep all new listings pending until real authentication and admin moderation
-- are implemented. Never let a public request set status='published'.
