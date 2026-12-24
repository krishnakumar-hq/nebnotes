-- Administrator-controlled visibility overrides for repository-backed records.
-- The source files remain untouched; rows only choose whether a source item is
-- shown to students while a managed replacement is reviewed or published.
CREATE TABLE IF NOT EXISTS managed_static_content_visibility (
  source_identifier TEXT PRIMARY KEY,
  source_content_id TEXT NOT NULL,
  destination_type TEXT NOT NULL CHECK (destination_type IN ('subject', 'chapter')),
  destination_id TEXT NOT NULL,
  is_visible INTEGER NOT NULL DEFAULT 1 CHECK (is_visible IN (0, 1)),
  updated_by_uid TEXT NOT NULL,
  updated_by_email TEXT,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_managed_static_visibility_destination
  ON managed_static_content_visibility(destination_type, destination_id, is_visible);

CREATE TABLE IF NOT EXISTS managed_static_content_visibility_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  source_identifier TEXT NOT NULL,
  source_content_id TEXT NOT NULL,
  previous_visible INTEGER,
  next_visible INTEGER NOT NULL CHECK (next_visible IN (0, 1)),
  actor_uid TEXT NOT NULL,
  actor_email TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_managed_static_visibility_history_source
  ON managed_static_content_visibility_history(source_identifier, id DESC);

-- One managed record may retain a given static source. Keep this invariant
-- across concurrent requests as well as ordinary editor operations.
CREATE UNIQUE INDEX IF NOT EXISTS idx_managed_content_static_source
  ON managed_site_content (json_extract(CASE WHEN json_valid(metadata_json) THEN metadata_json ELSE '{}' END, '$.sourceIdentifier'))
  WHERE json_extract(CASE WHEN json_valid(metadata_json) THEN metadata_json ELSE '{}' END, '$.sourceType') = 'static-json';

CREATE TRIGGER IF NOT EXISTS guard_static_content_publish_insert
BEFORE INSERT ON managed_site_content
WHEN NEW.status = 'published'
  AND json_extract(CASE WHEN json_valid(NEW.metadata_json) THEN NEW.metadata_json ELSE '{}' END, '$.sourceType') = 'static-json'
  AND NOT EXISTS (SELECT 1 FROM managed_static_content_visibility
    WHERE source_identifier = json_extract(NEW.metadata_json, '$.sourceIdentifier') AND is_visible = 0)
BEGIN
  SELECT RAISE(ABORT, 'static source must be hidden before publication');
END;

CREATE TRIGGER IF NOT EXISTS guard_static_content_publish_update
BEFORE UPDATE ON managed_site_content
WHEN NEW.status = 'published'
  AND json_extract(CASE WHEN json_valid(NEW.metadata_json) THEN NEW.metadata_json ELSE '{}' END, '$.sourceType') = 'static-json'
  AND NOT EXISTS (SELECT 1 FROM managed_static_content_visibility
    WHERE source_identifier = json_extract(NEW.metadata_json, '$.sourceIdentifier') AND is_visible = 0)
BEGIN
  SELECT RAISE(ABORT, 'static source must be hidden before publication');
END;

CREATE TRIGGER IF NOT EXISTS guard_static_content_restore
BEFORE UPDATE OF is_visible ON managed_static_content_visibility
WHEN NEW.is_visible = 1 AND EXISTS (SELECT 1 FROM managed_site_content
  WHERE status = 'published'
    AND json_extract(CASE WHEN json_valid(metadata_json) THEN metadata_json ELSE '{}' END, '$.sourceType') = 'static-json'
    AND json_extract(CASE WHEN json_valid(metadata_json) THEN metadata_json ELSE '{}' END, '$.sourceIdentifier') = NEW.source_identifier)
BEGIN
  SELECT RAISE(ABORT, 'unpublish the managed copy before restoring the static source');
END;
