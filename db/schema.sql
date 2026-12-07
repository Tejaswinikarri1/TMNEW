-- Enquiry storage for PostgreSQL. Run with: npm run db:migrate
-- Safe to run more than once.

CREATE TABLE IF NOT EXISTS enquiries (
  id                   uuid PRIMARY KEY,
  market               text NOT NULL CHECK (market IN ('zambia', 'india')),
  form_type            text NOT NULL,
  name                 text NOT NULL,
  email                text NOT NULL,
  phone                text NOT NULL,
  company              text NOT NULL,
  location             text NOT NULL,
  service_interests    text[] NOT NULL DEFAULT '{}',
  details              jsonb NOT NULL DEFAULT '{}',
  message              text NOT NULL,
  consent_at           timestamptz NOT NULL,
  consent_version      text NOT NULL,
  ip_hash              text NOT NULL,
  status               text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed', 'spam')),
  notification_status  text NOT NULL DEFAULT 'pending' CHECK (notification_status IN ('pending', 'sent', 'failed')),
  created_at           timestamptz NOT NULL DEFAULT now()
);

-- One request per email address. email_key is lower case, without +tags and, for Gmail, without dots.
-- Rows saved before this column existed keep NULL and are not blocked.
ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS email_key text;
CREATE UNIQUE INDEX IF NOT EXISTS enquiries_email_key_uq ON enquiries (email_key) WHERE status <> 'spam';

CREATE INDEX IF NOT EXISTS enquiries_created_idx ON enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS enquiries_ip_idx ON enquiries (ip_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS enquiries_market_status_idx ON enquiries (market, status);

-- Recommended: a separate role for the website that can only insert and update the
-- notification status. Staff read enquiries with a different role.
--
--   CREATE ROLE tm_web LOGIN PASSWORD '...';
--   GRANT INSERT ON enquiries TO tm_web;
--   GRANT SELECT (id, ip_hash, created_at, email_key, status) ON enquiries TO tm_web;
--   GRANT UPDATE (notification_status) ON enquiries TO tm_web;
