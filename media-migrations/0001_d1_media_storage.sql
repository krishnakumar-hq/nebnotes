-- Dedicated Cloudflare D1 binary BLOB media storage schema.
-- Applied ONLY to MEDIA_DB (nebnotes-media-prod and nebnotes-media-preview).
-- Never apply to ANALYTICS_DB.

CREATE TABLE IF NOT EXISTS media_objects (
  id TEXT PRIMARY KEY,
  storage_key TEXT NOT NULL UNIQUE,
  original_filename TEXT NOT NULL,
  safe_filename TEXT NOT NULL,
  content_type TEXT NOT NULL,
  file_extension TEXT NOT NULL,
  kind TEXT NOT NULL,
  total_size INTEGER NOT NULL,
  chunk_count INTEGER NOT NULL,
  chunk_size INTEGER NOT NULL,
  sha256 TEXT NOT NULL DEFAULT '',
  creator_uid TEXT NOT NULL,
  creator_email TEXT,
  upload_status TEXT NOT NULL DEFAULT 'pending',
  publication_status TEXT NOT NULL DEFAULT 'draft',
  content_ref_type TEXT,
  content_ref_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  last_accessed_at TEXT,
  deleted_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_media_objects_creator_status
  ON media_objects (creator_uid, upload_status, deleted_at, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_media_objects_key_status
  ON media_objects (storage_key, upload_status, deleted_at);

CREATE TABLE IF NOT EXISTS media_chunks (
  media_id TEXT NOT NULL,
  chunk_index INTEGER NOT NULL,
  byte_length INTEGER NOT NULL,
  sha256 TEXT NOT NULL,
  data BLOB NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (media_id, chunk_index)
);

CREATE TABLE IF NOT EXISTS media_upload_sessions (
  id TEXT PRIMARY KEY,
  storage_key TEXT NOT NULL UNIQUE,
  creator_uid TEXT NOT NULL,
  expected_size INTEGER NOT NULL,
  expected_chunks INTEGER NOT NULL,
  chunk_size INTEGER NOT NULL,
  reserved_bytes INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_media_upload_sessions_creator_status
  ON media_upload_sessions (creator_uid, status, expires_at);

CREATE TABLE IF NOT EXISTS media_storage_usage (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  quota_bytes INTEGER NOT NULL DEFAULT 419430400,
  used_bytes INTEGER NOT NULL DEFAULT 0,
  reserved_bytes INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

INSERT OR IGNORE INTO media_storage_usage (id, quota_bytes, used_bytes, reserved_bytes, updated_at)
VALUES (1, 419430400, 0, 0, '2026-12-16T00:00:00.000Z');
