-- MILKI PROPERTY: Neon PostgreSQL initial schema
-- Run this file once in the dedicated MILKI PROPERTY Neon database.
-- This does not modify MILKISHOP or any Supabase project.

CREATE TABLE IF NOT EXISTS public.mp_properties (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title VARCHAR(120) NOT NULL CHECK (char_length(title) BETWEEN 8 AND 120),
  description TEXT NOT NULL DEFAULT '' CHECK (char_length(description) <= 5000),
  property_type TEXT NOT NULL CHECK (property_type IN ('house','apartment','land','commercial')),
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
