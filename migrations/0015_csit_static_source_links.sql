-- Source identities remain in the registry. Only the visibility overlay changes.
CREATE TABLE IF NOT EXISTS managed_csit_source_links (
  source_id TEXT PRIMARY KEY,
  managed_id TEXT NOT NULL UNIQUE REFERENCES managed_bachelor_content(id),
  is_visible INTEGER NOT NULL DEFAULT 1 CHECK (is_visible IN (0, 1)),
  updated_by_uid TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS managed_csit_visibility_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  source_id TEXT NOT NULL,
  previous_visible INTEGER NOT NULL CHECK (previous_visible IN (0, 1)),
  next_visible INTEGER NOT NULL CHECK (next_visible IN (0, 1)),
  actor_uid TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TRIGGER IF NOT EXISTS guard_csit_source_publish
BEFORE UPDATE OF status ON managed_bachelor_content
WHEN NEW.status IN ('published', 'verified') AND EXISTS (
  SELECT 1 FROM managed_csit_source_links WHERE managed_id = NEW.id AND is_visible = 1
)
BEGIN
  SELECT RAISE(ABORT, 'hide the static CSIT source before publication');
END;
CREATE TRIGGER IF NOT EXISTS guard_csit_source_restore
BEFORE UPDATE OF is_visible ON managed_csit_source_links
WHEN NEW.is_visible = 1 AND EXISTS (
  SELECT 1 FROM managed_bachelor_content WHERE id = NEW.managed_id AND status IN ('published', 'verified')
)
BEGIN
  SELECT RAISE(ABORT, 'unpublish the managed CSIT copy before restoring its source');
END;
CREATE TRIGGER IF NOT EXISTS guard_csit_source_location
BEFORE UPDATE OF course_id, curriculum_profile_id, unit_number, unit_id ON managed_bachelor_content
WHEN EXISTS (SELECT 1 FROM managed_csit_source_links WHERE managed_id = OLD.id)
  AND (NEW.course_id IS NOT OLD.course_id OR NEW.curriculum_profile_id IS NOT OLD.curriculum_profile_id
    OR NEW.unit_number IS NOT OLD.unit_number OR NEW.unit_id IS NOT OLD.unit_id)
BEGIN
  SELECT RAISE(ABORT, 'an adopted CSIT source must retain its original academic location');
END;
