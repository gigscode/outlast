-- =============================================================
-- Grant service-role explicit bypass on all admin tables
-- Run this in your Supabase SQL Editor
-- =============================================================

-- Service role should bypass RLS by default, but explicit grants
-- ensure no edge-case permission issues on any Supabase plan.

ALTER TABLE outlast_settings   FORCE ROW LEVEL SECURITY;
ALTER TABLE outlast_clients    FORCE ROW LEVEL SECURITY;
ALTER TABLE outlast_sessions   FORCE ROW LEVEL SECURITY;
ALTER TABLE outlast_payments   FORCE ROW LEVEL SECURITY;
ALTER TABLE outlast_enquiries  FORCE ROW LEVEL SECURITY;

-- Allow service_role to do everything on all tables
-- (service_role already bypasses RLS, this makes it explicit)
GRANT ALL ON outlast_settings  TO service_role;
GRANT ALL ON outlast_clients   TO service_role;
GRANT ALL ON outlast_sessions  TO service_role;
GRANT ALL ON outlast_payments  TO service_role;
GRANT ALL ON outlast_enquiries TO service_role;

-- Also ensure authenticated role can read their own session data
-- (used by requireAdmin to verify the logged-in user)
GRANT SELECT ON outlast_settings TO authenticated;
