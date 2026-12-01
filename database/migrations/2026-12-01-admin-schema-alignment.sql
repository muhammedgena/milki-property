-- MILKI PROPERTY: align admin moderation API with the Neon schema.
-- Apply this migration to the MILKI PROPERTY preview database only after reviewing it.
-- Safe to re-run: columns and table are created idempotently.
-- This migration does not modify production or MILKISHOP.

ALTER TABLE public.mp_properties
  ADD COLUMN IF NOT EXISTS moderation_note TEXT,
  ADD COLUMN IF NOT EXISTS reviewed_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS reviewed_by UUID;

CREATE TABLE IF NOT EXISTS public.mp_admins (
  user_id UUID PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS mp_properties_review_idx
  ON public.mp_properties (status, created_at DESC);

-- Grant administrator access to the designated owner account if it already
-- exists in Neon Auth. If the account has not signed up yet, this inserts no
-- row; run the INSERT below after the owner completes registration.
INSERT INTO public.mp_admins (user_id)
SELECT id::uuid
FROM neon_auth."user"
WHERE lower(email) = lower('genamohammed0423@gmail.com')
ON CONFLICT (user_id) DO NOTHING;

-- If the owner registers after this migration, run:
-- INSERT INTO public.mp_admins (user_id)
-- SELECT id::uuid
-- FROM neon_auth."user"
-- WHERE lower(email) = lower('genamohammed0423@gmail.com')
-- ON CONFLICT (user_id) DO NOTHING;
