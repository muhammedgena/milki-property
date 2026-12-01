-- MILKI PROPERTY: Neon PostgreSQL initial schema
-- Run this file once in the dedicated MILKI PROPERTY Neon database.
-- This does not modify MILKISHOP or any Supabase project.

CREATE TABLE IF NOT EXISTS public.mp_properties (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title VARCHAR(120) NOT NULL CHECK (char_length(title) BETWEEN 8 AND 120),
  description TEXT NOT NULL DEFAULT '' CHECK (char_length(description) <= 5000),
  property_type TEXT NOT NULL CHECK (property_type IN ('house','apartment','land','commercial','vehicle')),
  purpose TEXT NOT NULL CHECK (purpose IN ('sale','rent')),
  price NUMERIC(14,2) NOT NULL CHECK (price > 0),
  currency CHAR(3) NOT NULL DEFAULT 'ETB' CHECK (currency = 'ETB'),
  city TEXT NOT NULL,
  area TEXT,
  bedrooms INTEGER CHECK (bedrooms IS NULL OR bedrooms >= 0),
  bathrooms INTEGER CHECK (bathrooms IS NULL OR bathrooms >= 0),
  area_sqm NUMERIC(12,2) CHECK (area_sqm IS NULL OR area_sqm > 0),
  image_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','published','rejected','archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS mp_properties_public_idx
  ON public.mp_properties (status, purpose, property_type, city, created_at DESC);

-- Public website API uses read-only SELECT queries for published listings.
-- Keep DATABASE_URL server-side in Vercel. Never expose it in browser code.
-- Add property submission, owner accounts and admin moderation only after
-- authentication and role-based authorization have been implemented.

-- Owner identity fields for authenticated property submissions.
ALTER TABLE public.mp_properties ADD COLUMN IF NOT EXISTS owner_id TEXT;
ALTER TABLE public.mp_properties ADD COLUMN IF NOT EXISTS contact_phone TEXT;
CREATE INDEX IF NOT EXISTS mp_properties_owner_idx ON public.mp_properties (owner_id, created_at DESC);


-- Vehicle marketplace fields (sale and rental use the existing purpose column).
ALTER TABLE public.mp_properties ADD COLUMN IF NOT EXISTS vehicle_make TEXT;
ALTER TABLE public.mp_properties ADD COLUMN IF NOT EXISTS vehicle_model TEXT;
ALTER TABLE public.mp_properties ADD COLUMN IF NOT EXISTS vehicle_year INTEGER;
ALTER TABLE public.mp_properties ADD COLUMN IF NOT EXISTS vehicle_transmission TEXT;
ALTER TABLE public.mp_properties ADD COLUMN IF NOT EXISTS vehicle_fuel TEXT;
ALTER TABLE public.mp_properties ADD COLUMN IF NOT EXISTS vehicle_mileage_km INTEGER;

-- Property photos and videos are stored in the branch-aware Neon Object Storage bucket.
CREATE TABLE IF NOT EXISTS public.mp_property_media (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  property_id BIGINT NOT NULL REFERENCES public.mp_properties(id) ON DELETE CASCADE,
  owner_id TEXT NOT NULL,
  media_type TEXT NOT NULL CHECK (media_type IN ('photo','video')),
  object_key TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL,
  size_bytes BIGINT NOT NULL CHECK (size_bytes > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS mp_property_media_property_idx
  ON public.mp_property_media (property_id, created_at);
