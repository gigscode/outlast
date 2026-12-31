-- =============================================================
-- Explicit RLS policies for all admin-only tables
-- Run this in your Supabase SQL Editor after migration 001
-- =============================================================

-- outlast_settings: full access for service_role
CREATE POLICY "service_role_all_settings"
  ON outlast_settings
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- outlast_clients: full access for service_role
CREATE POLICY "service_role_all_clients"
  ON outlast_clients
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- outlast_sessions: full access for service_role
CREATE POLICY "service_role_all_sessions"
  ON outlast_sessions
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- outlast_payments: full access for service_role
CREATE POLICY "service_role_all_payments"
  ON outlast_payments
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- outlast_enquiries: service_role can read and update (public can still insert via existing policy)
CREATE POLICY "service_role_all_enquiries"
  ON outlast_enquiries
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
