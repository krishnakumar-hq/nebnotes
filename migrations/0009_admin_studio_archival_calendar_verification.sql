-- Add explicit archival and calendar verification dates without dropping saved content.
ALTER TABLE managed_calendar_events ADD COLUMN last_verified_date TEXT NOT NULL DEFAULT '';

CREATE TABLE managed_site_content_v2 (
  id TEXT PRIMARY KEY,
  content_type TEXT NOT NULL CHECK (content_type IN ('note','question','important_question','assignment','resource','notice','result')),
  destination_type TEXT NOT NULL CHECK (destination_type IN ('subject','chapter','notices','results')),
  destination_id TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('draft','published','unpublished','archived')),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  created_by_uid TEXT NOT NULL,
  created_by_email TEXT,
  updated_by_uid TEXT NOT NULL,
  updated_by_email TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  published_at TEXT,
  subtype TEXT NOT NULL DEFAULT '',
  metadata_json TEXT NOT NULL DEFAULT '{}',
  attachments_json TEXT NOT NULL DEFAULT '[]',
  blocks_json TEXT NOT NULL DEFAULT '[]'
);
INSERT INTO managed_site_content_v2 (
  id,content_type,destination_type,destination_id,title,summary,body,status,version,
  created_by_uid,created_by_email,updated_by_uid,updated_by_email,created_at,updated_at,published_at,
  subtype,metadata_json,attachments_json,blocks_json
)
SELECT id,content_type,destination_type,destination_id,title,summary,body,status,version,
  created_by_uid,created_by_email,updated_by_uid,updated_by_email,created_at,updated_at,published_at,
  subtype,metadata_json,attachments_json,blocks_json
FROM managed_site_content;

CREATE TABLE managed_site_content_history_v2 (
  content_id TEXT NOT NULL,
  version INTEGER NOT NULL CHECK (version >= 1),
  action TEXT NOT NULL CHECK (action IN ('created','saved','published','unpublished','archived','restored')),
  snapshot_json TEXT NOT NULL,
  actor_uid TEXT NOT NULL,
  actor_email TEXT,
  created_at TEXT NOT NULL,
  PRIMARY KEY (content_id,version)
);
INSERT INTO managed_site_content_history_v2(content_id,version,action,snapshot_json,actor_uid,actor_email,created_at)
SELECT content_id,version,action,snapshot_json,actor_uid,actor_email,created_at
FROM managed_site_content_history;

DROP TABLE managed_site_content;
ALTER TABLE managed_site_content_v2 RENAME TO managed_site_content;
DROP TABLE managed_site_content_history;
ALTER TABLE managed_site_content_history_v2 RENAME TO managed_site_content_history;

CREATE INDEX IF NOT EXISTS idx_managed_content_public_route
  ON managed_site_content(destination_type,destination_id,status,updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_managed_content_status
  ON managed_site_content(status,updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_managed_content_history_created
  ON managed_site_content_history(content_id,created_at DESC);
