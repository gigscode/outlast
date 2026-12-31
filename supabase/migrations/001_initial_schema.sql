-- =============================================================
-- Outlast — Initial Schema Migration
-- Run this in your Supabase SQL editor or via supabase db push
-- =============================================================

-- -------------------------
-- Custom types
-- -------------------------
CREATE TYPE enquiry_status AS ENUM (
  'new', 'reviewing', 'suitable', 'unsuitable', 'invited', 'converted', 'closed'
);

CREATE TYPE service_type AS ENUM (
  'checkup_call', 'six_week_sprint'
);

CREATE TYPE currency_type AS ENUM (
  'NGN', 'USD'
);

CREATE TYPE engagement_status AS ENUM (
  'awaiting_payment', 'onboarding', 'in_progress',
  'awaiting_revision', 'completed', 'cancelled'
);

CREATE TYPE payment_status AS ENUM (
  'pending', 'pending_verification', 'verified', 'failed', 'refunded'
);

CREATE TYPE session_status AS ENUM (
  'pending', 'scheduled', 'completed', 'rescheduled', 'cancelled'
);

CREATE TYPE payment_stage AS ENUM (
  'full', 'deposit_60', 'balance_40'
);

-- -------------------------
-- outlast_enquiries
-- -------------------------
CREATE TABLE outlast_enquiries (
  id                        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name                 TEXT NOT NULL,
  email                     TEXT NOT NULL,
  country                   TEXT NOT NULL,
  currency                  currency_type NOT NULL,
  interested_service        service_type NOT NULL,
  current_situation         TEXT,
  main_difficulty           TEXT,
  desired_support           TEXT,
  referral_source           TEXT,
  coaching_scope_acknowledged BOOLEAN NOT NULL DEFAULT false,
  enquiry_status            enquiry_status NOT NULL DEFAULT 'new',
  admin_notes               TEXT,
  created_at                TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at                TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_outlast_enquiries_email  ON outlast_enquiries (lower(email));
CREATE INDEX idx_outlast_enquiries_status ON outlast_enquiries (enquiry_status);
CREATE INDEX idx_outlast_enquiries_created ON outlast_enquiries (created_at DESC);

-- -------------------------
-- outlast_clients
-- -------------------------
CREATE TABLE outlast_clients (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id          UUID REFERENCES outlast_enquiries(id) ON DELETE SET NULL,
  full_name           TEXT NOT NULL,
  email               TEXT NOT NULL,
  country             TEXT NOT NULL,
  currency            currency_type NOT NULL,
  service_type        service_type NOT NULL,
  agreed_price        INTEGER NOT NULL CHECK (agreed_price >= 0),
  checkup_credit      INTEGER NOT NULL DEFAULT 0 CHECK (checkup_credit >= 0),
  amount_paid         INTEGER NOT NULL DEFAULT 0 CHECK (amount_paid >= 0),
  outstanding_balance INTEGER GENERATED ALWAYS AS (agreed_price - checkup_credit - amount_paid) STORED,
  payment_status      payment_status NOT NULL DEFAULT 'pending',
  engagement_status   engagement_status NOT NULL DEFAULT 'awaiting_payment',
  start_date          DATE,
  expected_end_date   DATE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_outlast_clients_email  ON outlast_clients (lower(email));
CREATE INDEX idx_outlast_clients_status ON outlast_clients (engagement_status);

-- -------------------------
-- outlast_sessions
-- -------------------------
CREATE TABLE outlast_sessions (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id           UUID NOT NULL REFERENCES outlast_clients(id) ON DELETE CASCADE,
  week_number         SMALLINT CHECK (week_number BETWEEN 1 AND 6),
  session_title       TEXT NOT NULL,
  scheduled_at        TIMESTAMPTZ,
  session_status      session_status NOT NULL DEFAULT 'pending',
  private_admin_notes TEXT,
  client_action       TEXT,
  completed_at        TIMESTAMPTZ,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_outlast_sessions_client ON outlast_sessions (client_id);

-- -------------------------
-- outlast_payments
-- -------------------------
CREATE TABLE outlast_payments (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id         UUID NOT NULL REFERENCES outlast_clients(id) ON DELETE CASCADE,
  amount            INTEGER NOT NULL CHECK (amount > 0),
  currency          currency_type NOT NULL,
  payment_stage     payment_stage NOT NULL,
  payment_reference TEXT,
  payment_method    TEXT,
  payment_status    payment_status NOT NULL DEFAULT 'pending',
  verified_by       TEXT,
  paid_at           TIMESTAMPTZ,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_outlast_payments_client ON outlast_payments (client_id);

-- -------------------------
-- outlast_settings
-- Stores key-value business configuration.
-- Only admins can update via service-role.
-- -------------------------
CREATE TABLE outlast_settings (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key         TEXT UNIQUE NOT NULL,
  value       JSONB NOT NULL,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_by  TEXT
);

-- Seed default settings
INSERT INTO outlast_settings (key, value) VALUES
  ('founding_slots_ngn', '3'::jsonb),
  ('founding_slots_usd', '3'::jsonb),
  ('founding_slots_ngn_used', '0'::jsonb),
  ('founding_slots_usd_used', '0'::jsonb),
  ('checkup_price_ngn', '50000'::jsonb),
  ('checkup_price_usd', '150'::jsonb),
  ('sprint_founding_price_ngn', '300000'::jsonb),
  ('sprint_standard_price_ngn', '400000'::jsonb),
  ('sprint_founding_price_usd', '1200'::jsonb),
  ('sprint_standard_price_usd', '1500'::jsonb),
  ('payment_instructions_ngn', '"Payment instructions will be provided after your enquiry is reviewed."'::jsonb),
  ('payment_instructions_usd', '"Payment instructions will be provided after your enquiry is reviewed."'::jsonb),
  ('checkup_service_active', 'true'::jsonb),
  ('sprint_service_active', 'true'::jsonb);

-- -------------------------
-- updated_at trigger function
-- -------------------------
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_enquiries_updated_at
  BEFORE UPDATE ON outlast_enquiries
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER set_clients_updated_at
  BEFORE UPDATE ON outlast_clients
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- -------------------------
-- Row Level Security
-- -------------------------
ALTER TABLE outlast_enquiries  ENABLE ROW LEVEL SECURITY;
ALTER TABLE outlast_clients    ENABLE ROW LEVEL SECURITY;
ALTER TABLE outlast_sessions   ENABLE ROW LEVEL SECURITY;
ALTER TABLE outlast_payments   ENABLE ROW LEVEL SECURITY;
ALTER TABLE outlast_settings   ENABLE ROW LEVEL SECURITY;

-- Public can INSERT enquiries only
CREATE POLICY "public_insert_enquiry"
  ON outlast_enquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Nobody can read enquiries via anon
CREATE POLICY "no_public_read_enquiries"
  ON outlast_enquiries FOR SELECT
  TO anon
  USING (false);

-- Clients, sessions, payments, settings: no public read or write
CREATE POLICY "no_public_read_clients"
  ON outlast_clients FOR SELECT TO anon USING (false);

CREATE POLICY "no_public_read_sessions"
  ON outlast_sessions FOR SELECT TO anon USING (false);

CREATE POLICY "no_public_read_payments"
  ON outlast_payments FOR SELECT TO anon USING (false);

CREATE POLICY "no_public_read_settings"
  ON outlast_settings FOR SELECT TO anon USING (false);

-- NOTE: All admin operations use the service-role key server-side,
-- which bypasses RLS entirely. These policies protect the anon key.
