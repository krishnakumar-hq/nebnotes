-- Additive Migration 0004: Enterprise RBAC, Staff Role Governance, Audit Logs, and Editorial Review Queue
-- Preserves all existing analytics tables and data in nebnotes-analytics.

CREATE TABLE IF NOT EXISTS staff_roles (
  uid TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  display_name TEXT,
  role TEXT NOT NULL CHECK (
    role IN (
      'SUPER_ADMIN',
      'CONTENT_ADMIN',
      'CONTENT_EDITOR',
      'REVIEWER',
      'ANALYTICS_ADMIN',
      'SUPPORT_ADMIN',
      'DEVELOPER'
    )
  ),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'revoked')),
  assigned_by_uid TEXT,
  assigned_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  last_verified_at TEXT,
  notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_staff_roles_email ON staff_roles(email);
CREATE INDEX IF NOT EXISTS idx_staff_roles_role_status ON staff_roles(role, status);

CREATE TABLE IF NOT EXISTS staff_role_history (
  id TEXT PRIMARY KEY,
  target_uid TEXT NOT NULL,
  target_email TEXT NOT NULL,
  previous_role TEXT,
  new_role TEXT NOT NULL,
  action TEXT NOT NULL CHECK (action IN ('assigned', 'updated', 'revoked', 'reactivated')),
  actor_uid TEXT NOT NULL,
  actor_role TEXT NOT NULL,
  reason TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_staff_role_history_target ON staff_role_history(target_uid, created_at DESC);

CREATE TABLE IF NOT EXISTS security_audit_logs (
  id TEXT PRIMARY KEY,
  actor_uid TEXT NOT NULL,
  actor_role TEXT NOT NULL,
  action TEXT NOT NULL,
  target_resource TEXT NOT NULL,
  result TEXT NOT NULL CHECK (result IN ('success', 'denied', 'error')),
  context_json TEXT,
  ip_hash TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_security_audit_logs_created ON security_audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_security_audit_logs_actor ON security_audit_logs(actor_uid, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_security_audit_logs_action ON security_audit_logs(action, created_at DESC);

CREATE TABLE IF NOT EXISTS content_submissions (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  education_level TEXT NOT NULL CHECK (education_level IN ('school', 'bachelors')),
  subject_or_course TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  status TEXT NOT NULL CHECK (
    status IN ('draft', 'pending_review', 'approved', 'rejected', 'revision_requested', 'published')
  ),
  author_uid TEXT NOT NULL,
  reviewer_uid TEXT,
  review_comment TEXT,
  payload_json TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_content_submissions_status ON content_submissions(status, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_content_submissions_author ON content_submissions(author_uid, updated_at DESC);
