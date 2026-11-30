-- MILKI PROPERTY: Admin moderation and approval workflow
-- Apply to the dedicated MILKI PROPERTY development branch first.
-- Never run this migration against production until preview verification is complete.

CREATE TABLE IF NOT EXISTS public.mp_admins (
  user_id UUID PRIMARY KEY REFERENCES neon_auth."user"(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_by UUID REFERENCES neon_auth."user"(id) ON DELETE SET NULL
);

ALTER TABLE public.mp_properties
  ADD COLUMN IF NOT EXISTS moderation_note TEXT,
  ADD COLUMN IF NOT EXISTS reviewed_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS reviewed_by UUID REFERENCES neon_auth."user"(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS mp_properties_moderation_idx
  ON public.mp_properties (status, created_at DESC);

-- Bootstrap the existing verified project-owner account as the first admin.
-- This is intentionally scoped to the existing owner account only.
INSERT INTO public.mp_admins (user_id)
SELECT id FROM neon_auth."user"
WHERE lower(email) = lower('genamohammed0423@gmail.com')
ON CONFLICT (user_id) DO NOTHING;
