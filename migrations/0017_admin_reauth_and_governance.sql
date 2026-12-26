-- Migration 0017: Operation-bound reauthentication proofs, Student Support Centre,
-- Admin Notifications, Platform Settings, and Content Display Ordering.

CREATE TABLE IF NOT EXISTS admin_reauth_challenges (
  id TEXT PRIMARY KEY,
  uid TEXT NOT NULL,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT NOT NULL,
  payload_hash TEXT NOT NULL,
  baseline_auth_time INTEGER NOT NULL DEFAULT 0,
  issued_at_sec INTEGER NOT NULL,
  challenge_expires_at INTEGER NOT NULL,
  used_at INTEGER,
  proof_token_hash TEXT,
  proof_expires_at INTEGER,
  consumed_at INTEGER,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_admin_reauth_uid_exp
  ON admin_reauth_challenges(uid, challenge_expires_at);

CREATE UNIQUE INDEX IF NOT EXISTS idx_admin_reauth_proof_hash
  ON admin_reauth_challenges(proof_token_hash)
  WHERE proof_token_hash IS NOT NULL;

CREATE TABLE IF NOT EXISTS student_support_tickets (
  id TEXT PRIMARY KEY,
  student_key TEXT NOT NULL,
  student_label TEXT NOT NULL,
  subject TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  priority TEXT NOT NULL DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'escalated', 'resolved', 'closed')),
  assigned_to_uid TEXT,
  assigned_to_email TEXT,
  escalated_reason TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  resolved_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_support_tickets_status_updated
  ON student_support_tickets(status, updated_at DESC);

CREATE TABLE IF NOT EXISTS student_support_messages (
  id TEXT PRIMARY KEY,
  ticket_id TEXT NOT NULL,
  sender_type TEXT NOT NULL CHECK (sender_type IN ('student', 'admin', 'internal_note')),
  sender_uid TEXT,
  sender_label TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (ticket_id) REFERENCES student_support_tickets(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_support_messages_ticket
  ON student_support_messages(ticket_id, created_at ASC);

CREATE TABLE IF NOT EXISTS admin_notifications (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL CHECK (category IN ('editorial', 'support', 'security', 'system', 'import', 'admin_invite', 'general')),
  severity TEXT NOT NULL DEFAULT 'info' CHECK (severity IN ('info', 'warning', 'critical')),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  target_section TEXT,
  target_id TEXT,
  is_read INTEGER NOT NULL DEFAULT 0,
  read_at TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_admin_notifications_read_created
  ON admin_notifications(is_read, created_at DESC);

CREATE TABLE IF NOT EXISTS platform_settings (
  setting_key TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  value_json TEXT NOT NULL,
  updated_by_uid TEXT NOT NULL,
  updated_by_email TEXT,
  updated_at TEXT NOT NULL
);

ALTER TABLE managed_site_content ADD COLUMN display_order INTEGER NOT NULL DEFAULT 0;
ALTER TABLE managed_bachelor_content ADD COLUMN display_order INTEGER NOT NULL DEFAULT 0;
