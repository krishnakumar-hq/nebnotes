export type MobileSyncMigration = { version: number; statements: string[] };

const bookmarkPayload = (row: 'NEW' | 'OLD') => [
  "CASE WHEN json_extract(" + row + ".academic_context, '$.track') = 'csit' THEN",
  "  json_object('id', " + row + ".resource_id,",
  "    'programmeId', COALESCE(json_extract(" + row + ".academic_context, '$.programmeId'), 'csit'),",
  "    'curriculumProfileId', COALESCE(json_extract(" + row + ".academic_context, '$.curriculumProfileId'), 'csit-2079-grading'),",
  "    'semesterNumber', COALESCE(json_extract(" + row + ".academic_context, '$.semester'), 1))",
  "ELSE json_object('resourceId', " + row + ".resource_id,",
  "  'resourceType', " + row + ".resource_type, 'title', " + row + ".title,",
  "  'subjectId', COALESCE(json_extract(" + row + ".academic_context, '$.subjectId'), ''),",
  "  'chapterId', COALESCE(json_extract(" + row + ".academic_context, '$.chapterId'), ''),",
  "  'savedAt', " + row + ".added_at) END"
].join("\n");

const bookmarkTrigger = (name: string, event: 'INSERT' | 'DELETE' | 'UPDATE') => {
  const row = event === 'DELETE' ? 'OLD' : 'NEW';
  return [
    "CREATE TRIGGER IF NOT EXISTS " + name,
    event === 'UPDATE' ? "AFTER UPDATE OF resource_type, title, added_at, academic_context ON learning_bookmarks" : "AFTER " + event + " ON learning_bookmarks",
    "WHEN " + row + ".owner_scope LIKE 'user:%'",
    " AND COALESCE((SELECT value FROM learning_sync_meta WHERE key = 'suppress_outbox'), '0') != '1'",
    "BEGIN",
    "  INSERT INTO learning_sync_outbox (operation_id, owner_uid, device_id, domain, entity_type, entity_id, payload_json, deleted, base_revision, created_at)",
    "  SELECT lower(hex(randomblob(16))), substr(" + row + ".owner_scope, 6),",
    "    COALESCE((SELECT value FROM learning_sync_meta WHERE key = 'device_id'), 'installation'),",
    "    CASE WHEN json_extract(" + row + ".academic_context, '$.track') = 'csit' THEN 'csit' ELSE 'school' END,",
    "    CASE WHEN json_extract(" + row + ".academic_context, '$.track') = 'csit' AND " + row + ".resource_type = 'course' THEN 'saved_course'",
    "      WHEN json_extract(" + row + ".academic_context, '$.track') = 'csit' THEN 'saved_resource' ELSE 'bookmark' END,",
    "    " + row + ".resource_id,",
    "    " + bookmarkPayload(row) + ",",
    "    " + (event === 'DELETE' ? '1' : '0') + ",",
    "    COALESCE((SELECT revision FROM learning_sync_records",
    "      WHERE owner_uid = substr(" + row + ".owner_scope, 6)",
    "        AND domain = CASE WHEN json_extract(" + row + ".academic_context, '$.track') = 'csit' THEN 'csit' ELSE 'school' END",
    "        AND entity_type = CASE WHEN json_extract(" + row + ".academic_context, '$.track') = 'csit' AND " + row + ".resource_type = 'course' THEN 'saved_course'",
    "          WHEN json_extract(" + row + ".academic_context, '$.track') = 'csit' THEN 'saved_resource' ELSE 'bookmark' END",
    "        AND entity_id = " + row + ".resource_id), 0), CURRENT_TIMESTAMP;",
    "END"
  ].join("\n");
};

const progressPayload = (row: 'NEW' | 'OLD') => [
  "CASE WHEN " + row + ".resource_type = 'unit' AND json_extract(" + row + ".academic_context, '$.track') = 'csit' THEN",
  "  json_object('id', " + row + ".resource_id,",
  "    'programmeId', COALESCE(json_extract(" + row + ".academic_context, '$.programmeId'), 'csit'),",
  "    'curriculumProfileId', COALESCE(json_extract(" + row + ".academic_context, '$.curriculumProfileId'), 'csit-2079-grading'),",
  "    'semesterNumber', COALESCE(json_extract(" + row + ".academic_context, '$.semester'), 1))",
  "ELSE json_object('chapterId', " + row + ".resource_id,",
  "  'subjectId', COALESCE(json_extract(" + row + ".academic_context, '$.subjectId'), ''),",
  "  'notesRead', json(CASE WHEN " + row + ".is_completed = 1 THEN 'true' ELSE 'false' END), 'questionsAttempted', 0, 'flashcardsMastered', 0,",
  "  'lastStudiedAt', COALESCE(" + row + ".completed_at, " + row + ".updated_at)) END"
].join("\n");

const progressTrigger = (name: string, event: 'INSERT' | 'DELETE' | 'UPDATE') => {
  const row = event === 'DELETE' ? 'OLD' : 'NEW';
  const owner = "substr(" + row + ".owner_scope, 6)";
  const domain = "CASE WHEN " + row + ".resource_type = 'unit' AND json_extract(" + row + ".academic_context, '$.track') = 'csit' THEN 'csit' ELSE 'school' END";
  const entityType = "CASE WHEN " + row + ".resource_type = 'unit' AND json_extract(" + row + ".academic_context, '$.track') = 'csit' THEN 'completed_unit' ELSE 'chapter_progress' END";
  const payload = event === 'DELETE'
    ? progressPayload(row)
    : progressPayload(row);
  return [
    "CREATE TRIGGER IF NOT EXISTS " + name,
    event === 'UPDATE'
      ? "AFTER UPDATE OF is_completed, completed_at, updated_at, academic_context ON learning_progress"
      : "AFTER " + event + " ON learning_progress",
    "WHEN " + row + ".owner_scope LIKE 'user:%'",
    " AND COALESCE((SELECT value FROM learning_sync_meta WHERE key = 'suppress_outbox'), '0') != '1'",
    "BEGIN",
    "  INSERT INTO learning_sync_outbox (operation_id, owner_uid, device_id, domain, entity_type, entity_id, payload_json, deleted, base_revision, created_at)",
    "  SELECT lower(hex(randomblob(16))), " + owner + ",",
    "    COALESCE((SELECT value FROM learning_sync_meta WHERE key = 'device_id'), 'installation'),",
    "    " + domain + ", " + entityType + ", " + row + ".resource_id,",
    "    " + payload + ",",
    "    " + (event === 'DELETE' ? '1' : '0') + ",",
    "    COALESCE((SELECT revision FROM learning_sync_records WHERE owner_uid = " + owner + " AND domain = " + domain + " AND entity_type = " + entityType + " AND entity_id = " + row + ".resource_id), 0),",
    "    CURRENT_TIMESTAMP;",
    "END"
  ].join("\n");
};

export const MOBILE_SYNC_MIGRATIONS: MobileSyncMigration[] = [{
  version: 1,
  statements: [
    "CREATE TABLE IF NOT EXISTS learning_sync_meta (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS learning_sync_outbox (local_sequence INTEGER PRIMARY KEY AUTOINCREMENT, operation_id TEXT NOT NULL UNIQUE, owner_uid TEXT NOT NULL, device_id TEXT NOT NULL, domain TEXT NOT NULL CHECK (domain IN ('school', 'csit')), entity_type TEXT NOT NULL, entity_id TEXT NOT NULL, payload_json TEXT NOT NULL, deleted INTEGER NOT NULL DEFAULT 0 CHECK (deleted IN (0, 1)), base_revision INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL, retry_count INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'conflict', 'failed')), last_error TEXT)",
    "CREATE INDEX IF NOT EXISTS learning_sync_outbox_owner_status ON learning_sync_outbox(owner_uid, status, created_at)",
    "CREATE INDEX IF NOT EXISTS learning_sync_outbox_entity ON learning_sync_outbox(owner_uid, domain, entity_type, entity_id, created_at)",
    "CREATE TABLE IF NOT EXISTS learning_sync_records (owner_uid TEXT NOT NULL, domain TEXT NOT NULL, entity_type TEXT NOT NULL, entity_id TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 0, mutation_id TEXT, deleted INTEGER NOT NULL DEFAULT 0 CHECK (deleted IN (0, 1)), payload_json TEXT NOT NULL DEFAULT '{}', updated_at TEXT, PRIMARY KEY(owner_uid, domain, entity_type, entity_id))",
    "CREATE TABLE IF NOT EXISTS learning_sync_conflicts (operation_id TEXT PRIMARY KEY NOT NULL, owner_uid TEXT NOT NULL, domain TEXT NOT NULL, entity_type TEXT NOT NULL, entity_id TEXT NOT NULL, local_payload_json TEXT NOT NULL, local_deleted INTEGER NOT NULL, remote_payload_json TEXT, remote_deleted INTEGER, remote_revision INTEGER NOT NULL DEFAULT 0, recorded_at TEXT NOT NULL)",
    "INSERT OR IGNORE INTO learning_sync_meta(key, value) VALUES ('suppress_outbox', '0')",
    bookmarkTrigger('learning_sync_bookmarks_insert', 'INSERT'),
    bookmarkTrigger('learning_sync_bookmarks_update', 'UPDATE'),
    bookmarkTrigger('learning_sync_bookmarks_delete', 'DELETE'),
    progressTrigger('learning_sync_progress_insert', 'INSERT'),
    progressTrigger('learning_sync_progress_update', 'UPDATE'),
    progressTrigger('learning_sync_progress_delete', 'DELETE')
  ]
}, {
  // Replace v1 progress triggers so SQLite serializes notesRead as JSON
  // booleans (not integer 0/1), matching the strict Firestore record schema.
  version: 2,
  statements: [
    "DROP TRIGGER IF EXISTS learning_sync_progress_insert",
    "DROP TRIGGER IF EXISTS learning_sync_progress_update",
    "DROP TRIGGER IF EXISTS learning_sync_progress_delete",
    progressTrigger('learning_sync_progress_insert', 'INSERT'),
    progressTrigger('learning_sync_progress_update', 'UPDATE'),
    progressTrigger('learning_sync_progress_delete', 'DELETE')
  ]
}];
