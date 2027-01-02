-- P4 support reliability: idempotent ticket/message writes, student notifications,
-- durable Resend outbox state, and explicit cross-store account-control operations.
ALTER TABLE student_support_tickets ADD COLUMN student_email TEXT;
ALTER TABLE student_support_tickets ADD COLUMN create_request_key TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_support_ticket_create_request
  ON student_support_tickets(student_key, create_request_key)
  WHERE create_request_key IS NOT NULL;

ALTER TABLE student_support_messages ADD COLUMN idempotency_key TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_support_message_idempotency
  ON student_support_messages(idempotency_key)
  WHERE idempotency_key IS NOT NULL;

CREATE TABLE IF NOT EXISTS student_support_notifications (
  id TEXT PRIMARY KEY,
  student_key TEXT NOT NULL,
  ticket_id TEXT NOT NULL,
  event_type TEXT NOT NULL CHECK (event_type IN ('ticket_created', 'staff_reply', 'ticket_resolved', 'ticket_reopened')),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  read_at TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (ticket_id) REFERENCES student_support_tickets(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_student_support_notifications_unread
  ON student_support_notifications(student_key, ticket_id, read_at, created_at DESC);

CREATE TABLE IF NOT EXISTS support_email_outbox (
  id TEXT PRIMARY KEY,
  event_key TEXT NOT NULL UNIQUE,
  event_type TEXT NOT NULL CHECK (event_type IN ('ticket_created', 'staff_reply', 'ticket_resolved')),
  ticket_id TEXT NOT NULL,
  recipient_email TEXT NOT NULL,
  ticket_status_snapshot TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'sent', 'failed')),
  attempt_count INTEGER NOT NULL DEFAULT 0 CHECK (attempt_count >= 0),
  lease_until TEXT,
  provider_message_id TEXT,
  last_error_code TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  sent_at TEXT,
  FOREIGN KEY (ticket_id) REFERENCES student_support_tickets(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_support_email_outbox_pending
  ON support_email_outbox(status, updated_at);

CREATE TABLE IF NOT EXISTS student_account_control_operations (
  idempotency_key TEXT PRIMARY KEY,
  student_key TEXT NOT NULL,
  student_uid TEXT NOT NULL,
  desired_status TEXT NOT NULL CHECK (desired_status IN ('active', 'deactivated', 'deleted')),
  actor_uid TEXT NOT NULL,
  firestore_status TEXT NOT NULL,
  d1_status TEXT NOT NULL,
  phase TEXT NOT NULL CHECK (phase IN ('prepared', 'firestore_written', 'analytics_written', 'complete', 'partial', 'conflict')),
  last_error_code TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_student_account_control_operations_student
  ON student_account_control_operations(student_key, updated_at DESC);

CREATE TABLE IF NOT EXISTS student_support_ticket_history (
  id TEXT PRIMARY KEY,
  ticket_id TEXT NOT NULL,
  actor_uid TEXT,
  actor_type TEXT NOT NULL CHECK (actor_type IN ('student', 'admin', 'system')),
  action TEXT NOT NULL CHECK (action IN ('created', 'replied', 'status_changed', 'reopened', 'resolved', 'closed', 'internal_note')),
  from_status TEXT,
  to_status TEXT,
  message_id TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (ticket_id) REFERENCES student_support_tickets(id) ON DELETE CASCADE,
  FOREIGN KEY (message_id) REFERENCES student_support_messages(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_student_support_ticket_history
  ON student_support_ticket_history(ticket_id, created_at ASC);

CREATE TABLE IF NOT EXISTS student_account_control_conflicts (
  id TEXT PRIMARY KEY,
  requested_student_key TEXT NOT NULL,
  conflicting_student_key TEXT NOT NULL,
  document_path_uid TEXT NOT NULL,
  stored_uid TEXT NOT NULL,
  actor_uid TEXT NOT NULL,
  operation_id TEXT NOT NULL,
  detected_at TEXT NOT NULL,
  resolution_status TEXT NOT NULL DEFAULT 'open' CHECK (resolution_status IN ('open','investigating','resolved'))
);
CREATE INDEX IF NOT EXISTS idx_student_account_control_conflicts_open
  ON student_account_control_conflicts(resolution_status, detected_at DESC);

CREATE UNIQUE INDEX IF NOT EXISTS idx_student_account_control_one_pending_per_student
  ON student_account_control_operations(student_key)
  WHERE phase IN ('prepared','firestore_written','analytics_written','partial');
