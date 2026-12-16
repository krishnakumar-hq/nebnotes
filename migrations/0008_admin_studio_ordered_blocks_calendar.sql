-- Ordered publishing blocks and administrator-managed calendar events.
ALTER TABLE managed_site_content ADD COLUMN blocks_json TEXT NOT NULL DEFAULT '[]';
CREATE TABLE IF NOT EXISTS managed_calendar_events (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  nepali_title TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL CHECK (category IN ('Board Examinations','Public Holidays','Academic Deadlines','Results','School Events')),
  date_iso TEXT NOT NULL,
  end_date_iso TEXT,
  date_bs TEXT NOT NULL DEFAULT '',
  applicable_grade TEXT NOT NULL DEFAULT 'All',
  scope TEXT NOT NULL DEFAULT 'Nationwide',
  official_source TEXT NOT NULL DEFAULT 'NEB Notes Nepal',
  source_url TEXT,
  verification_status TEXT NOT NULL DEFAULT 'unverified' CHECK (verification_status IN ('official','cross_checked','provisional','unverified')),
  status TEXT NOT NULL CHECK (status IN ('draft','published','archived')),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  created_by_uid TEXT NOT NULL,
  created_by_email TEXT,
  updated_by_uid TEXT NOT NULL,
  updated_by_email TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  published_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_managed_calendar_public ON managed_calendar_events(status,date_iso,end_date_iso);
CREATE INDEX IF NOT EXISTS idx_managed_calendar_updated ON managed_calendar_events(updated_at DESC);
CREATE TABLE IF NOT EXISTS managed_calendar_event_history (
  event_id TEXT NOT NULL,
  version INTEGER NOT NULL CHECK (version >= 1),
  action TEXT NOT NULL CHECK (action IN ('created','saved','published','archived')),
  snapshot_json TEXT NOT NULL,
  actor_uid TEXT NOT NULL,
  actor_email TEXT,
  created_at TEXT NOT NULL,
  PRIMARY KEY (event_id,version)
);
CREATE INDEX IF NOT EXISTS idx_managed_calendar_history ON managed_calendar_event_history(event_id,created_at DESC);
