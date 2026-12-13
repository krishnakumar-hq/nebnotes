-- Persistent, versioned website content managed through server-authorized APIs.
CREATE TABLE IF NOT EXISTS managed_site_content (
  id TEXT PRIMARY KEY,
  content_type TEXT NOT NULL CHECK (content_type IN (
    'note', 'question', 'important_question', 'assignment', 'resource', 'notice', 'result'
  )),
  destination_type TEXT NOT NULL CHECK (destination_type IN ('subject', 'chapter', 'notices', 'results')),
  destination_id TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('draft', 'published', 'unpublished')),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  created_by_uid TEXT NOT NULL,
  created_by_email TEXT,
  updated_by_uid TEXT NOT NULL,
  updated_by_email TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  published_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_managed_content_public_route
  ON managed_site_content(destination_type, destination_id, status, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_managed_content_status
  ON managed_site_content(status, updated_at DESC);

CREATE TABLE IF NOT EXISTS managed_site_content_history (
  content_id TEXT NOT NULL,
  version INTEGER NOT NULL CHECK (version >= 1),
  action TEXT NOT NULL CHECK (action IN ('created', 'saved', 'published', 'unpublished')),
  snapshot_json TEXT NOT NULL,
  actor_uid TEXT NOT NULL,
  actor_email TEXT,
  created_at TEXT NOT NULL,
  PRIMARY KEY (content_id, version)
);

CREATE INDEX IF NOT EXISTS idx_managed_content_history_created
  ON managed_site_content_history(content_id, created_at DESC);

CREATE TABLE IF NOT EXISTS admin_data_source_verifications (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  last_successful_at TEXT,
  last_checked_at TEXT NOT NULL,
  last_status_json TEXT NOT NULL
);
