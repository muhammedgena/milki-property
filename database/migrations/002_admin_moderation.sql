-- MILKI PROPERTY: admin moderation prerequisites
-- Apply manually to the MILKI PROPERTY Neon database after reviewing the target branch.
-- This migration is intentionally NOT executed against any database by this commit.

ALTER TABLE public.mp_properties
  ADD COLUMN IF NOT EXISTS moderation_note TEXT,
  ADD COLUMN IF NOT EXISTS reviewed_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS reviewed_by UUID;

CREATE TABLE IF NOT EXISTS public.mp_admins (
  user_id UUID PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS mp_properties_review_queue_idx
  ON public.mp_properties (status, created_at DESC);

-- Grant an administrator only after confirming the exact Neon Auth user UUID.
-- Example (replace the UUID with the verified user's UUID):
-- INSERT INTO public.mp_admins (user_id) VALUES ('00000000-0000-0000-0000-000000000000')
-- ON CONFLICT (user_id) DO NOTHING;

-- No email address, password, or auth user is created by this migration.
-- The admin API checks a verified Neon Auth JWT and requires its sub UUID
-- to exist in public.mp_admins before allowing access or moderation.
