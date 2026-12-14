-- Additive school-content enrichment and admin authentication audit schema.
-- Existing content remains intact; optional columns default to empty metadata.
ALTER TABLE managed_site_content ADD COLUMN subtype TEXT NOT NULL DEFAULT '';
ALTER TABLE managed_site_content ADD COLUMN metadata_json TEXT NOT NULL DEFAULT '{}';
ALTER TABLE managed_site_content ADD COLUMN attachments_json TEXT NOT NULL DEFAULT '[]';

CREATE TABLE IF NOT EXISTS admin_auth_events (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL CHECK (event_type IN ('submission', 'reported_failure', 'authenticated', 'owner_denied')),
  entered_email_hash TEXT NOT NULL,
  auth_uid TEXT,
  identity_trusted INTEGER NOT NULL DEFAULT 0 CHECK(identity_trusted IN (0,1)),
  ip_hash TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_admin_auth_events_time ON admin_auth_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_auth_events_type_time ON admin_auth_events(event_type, created_at DESC);
