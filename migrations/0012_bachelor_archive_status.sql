-- Preserve every CSIT resource while adding reversible archive status.
CREATE TABLE managed_bachelor_content_v2 (
  id TEXT PRIMARY KEY,
  programme_id TEXT NOT NULL,
  curriculum_profile_id TEXT NOT NULL,
  semester_number INTEGER NOT NULL CHECK (semester_number BETWEEN 1 AND 8),
  course_id TEXT NOT NULL,
  course_code TEXT NOT NULL,
  unit_id TEXT,
  unit_number INTEGER CHECK (unit_number IS NULL OR unit_number >= 1),
  resource_type TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL,
  questions_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(questions_json)),
  attachments_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(attachments_json)),
  status TEXT NOT NULL CHECK (status IN ('draft','needs_review','verified','published','unpublished','archived')),
  blocks_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(blocks_json)),
  created_by_uid TEXT NOT NULL,
  created_by_email TEXT,
  updated_by_uid TEXT NOT NULL,
  updated_by_email TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  published_at TEXT,
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1)
);
INSERT INTO managed_bachelor_content_v2 (
 id,programme_id,curriculum_profile_id,semester_number,course_id,course_code,unit_id,unit_number,
 resource_type,title,summary,content,questions_json,attachments_json,status,blocks_json,
 created_by_uid,created_by_email,updated_by_uid,updated_by_email,created_at,updated_at,published_at,version
)
SELECT id,programme_id,curriculum_profile_id,semester_number,course_id,course_code,unit_id,unit_number,
 resource_type,title,summary,content,questions_json,attachments_json,status,blocks_json,
 created_by_uid,created_by_email,updated_by_uid,updated_by_email,created_at,updated_at,published_at,version
FROM managed_bachelor_content;
DROP TABLE managed_bachelor_content;
ALTER TABLE managed_bachelor_content_v2 RENAME TO managed_bachelor_content;
CREATE INDEX IF NOT EXISTS idx_managed_bachelor_scope ON managed_bachelor_content(programme_id,curriculum_profile_id,semester_number,course_id,unit_number);
CREATE INDEX IF NOT EXISTS idx_managed_bachelor_status ON managed_bachelor_content(status,updated_at);
CREATE INDEX IF NOT EXISTS idx_managed_bachelor_type ON managed_bachelor_content(resource_type,updated_at);
CREATE INDEX IF NOT EXISTS idx_managed_bachelor_unit_id ON managed_bachelor_content(unit_id);
CREATE INDEX IF NOT EXISTS idx_managed_bachelor_course_code ON managed_bachelor_content(course_code);
