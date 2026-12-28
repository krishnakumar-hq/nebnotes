-- P2: additive academic registry, package audit and least-privilege custom access.
-- This migration creates metadata tables only. It does not rewrite static curriculum,
-- published content, staff roles, or media objects.
CREATE TABLE IF NOT EXISTS staff_permission_profiles (
  uid TEXT PRIMARY KEY,
  role TEXT NOT NULL,
  permissions_json TEXT NOT NULL CHECK (json_valid(permissions_json) AND json_type(permissions_json) = 'array'),
  updated_by_uid TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (uid) REFERENCES staff_roles(uid) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_staff_permission_profiles_role
  ON staff_permission_profiles(role, updated_at DESC);

CREATE TABLE IF NOT EXISTS staff_permission_profile_history (
  id TEXT PRIMARY KEY,
  target_uid TEXT NOT NULL,
  target_role TEXT NOT NULL,
  permissions_json TEXT NOT NULL CHECK (json_valid(permissions_json) AND json_type(permissions_json) = 'array'),
  actor_uid TEXT NOT NULL,
  actor_role TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_staff_permission_profile_history_target
  ON staff_permission_profile_history(target_uid, created_at DESC);

CREATE TABLE IF NOT EXISTS managed_curriculum_registry (
  id TEXT PRIMARY KEY,
  programme TEXT NOT NULL CHECK (programme IN ('school', 'csit')),
  entry_type TEXT NOT NULL CHECK (entry_type IN ('subject', 'chapter', 'topic', 'course', 'unit')),
  parent_id TEXT,
  grade_id TEXT,
  stream_id TEXT,
  subject_id TEXT,
  chapter_id TEXT,
  semester_number INTEGER CHECK (semester_number IS NULL OR semester_number BETWEEN 1 AND 8),
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 180),
  code TEXT,
  description TEXT NOT NULL DEFAULT '' CHECK (length(description) <= 2000),
  display_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'needs_review', 'published', 'archived')),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  metadata_json TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(metadata_json)),
  created_by_uid TEXT NOT NULL,
  updated_by_uid TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_managed_curriculum_parent
  ON managed_curriculum_registry(programme, parent_id, status, display_order);

CREATE INDEX IF NOT EXISTS idx_managed_curriculum_scope
  ON managed_curriculum_registry(programme, grade_id, stream_id, subject_id, status);

CREATE TABLE IF NOT EXISTS managed_curriculum_registry_history (
  id TEXT PRIMARY KEY,
  registry_id TEXT NOT NULL,
  version INTEGER NOT NULL CHECK (version >= 1),
  action TEXT NOT NULL CHECK (action IN ('created', 'updated', 'submitted', 'published', 'archived')),
  snapshot_json TEXT NOT NULL CHECK (json_valid(snapshot_json)),
  actor_uid TEXT NOT NULL,
  actor_role TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE (registry_id, version)
);

CREATE INDEX IF NOT EXISTS idx_managed_curriculum_history_lookup
  ON managed_curriculum_registry_history(registry_id, version DESC);

CREATE TABLE IF NOT EXISTS academic_package_imports (
  id TEXT PRIMARY KEY,
  package_sha256 TEXT NOT NULL,
  schema_version INTEGER NOT NULL CHECK (schema_version IN (1, 2)),
  record_count INTEGER NOT NULL CHECK (record_count BETWEEN 1 AND 1000),
  asset_count INTEGER NOT NULL CHECK (asset_count BETWEEN 0 AND 1000),
  status TEXT NOT NULL CHECK (status IN ('validated', 'staged', 'rejected', 'restored')),
  manifest_json TEXT NOT NULL CHECK (json_valid(manifest_json)),
  actor_uid TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_academic_package_imports_actor
  ON academic_package_imports(actor_uid, created_at DESC);
