export interface LearningMigration {
  version: number;
  sql: string;
}

/**
 * Local-only learning data schema. It intentionally contains no Firebase UID
 * supplied by callers as an authority; the repository chooses the active
 * owner scope after the Firebase session and student profile are verified.
 */
export const LEARNING_MIGRATIONS: LearningMigration[] = [
  {
    version: 1,
    sql: `
      CREATE TABLE IF NOT EXISTS learning_bookmarks (
        owner_scope TEXT NOT NULL,
        id TEXT NOT NULL,
        resource_id TEXT NOT NULL,
        resource_type TEXT NOT NULL,
        title TEXT NOT NULL,
        added_at TEXT NOT NULL,
        academic_context TEXT NOT NULL DEFAULT '{}',
        PRIMARY KEY (owner_scope, resource_id)
      );

      CREATE TABLE IF NOT EXISTS learning_progress (
        owner_scope TEXT NOT NULL,
        resource_type TEXT NOT NULL CHECK (resource_type IN ('chapter', 'unit')),
        resource_id TEXT NOT NULL,
        title TEXT NOT NULL,
        is_completed INTEGER NOT NULL DEFAULT 0 CHECK (is_completed IN (0, 1)),
        completed_at TEXT,
        updated_at TEXT NOT NULL,
        academic_context TEXT NOT NULL DEFAULT '{}',
        PRIMARY KEY (owner_scope, resource_type, resource_id)
      );

      CREATE TABLE IF NOT EXISTS learning_last_opened (
        owner_scope TEXT PRIMARY KEY NOT NULL,
        resource_id TEXT NOT NULL,
        resource_type TEXT NOT NULL,
        title TEXT NOT NULL,
        opened_at TEXT NOT NULL,
        academic_context TEXT NOT NULL DEFAULT '{}'
      );

      CREATE TABLE IF NOT EXISTS guest_merge_markers (
        user_uid TEXT PRIMARY KEY NOT NULL,
        decision TEXT NOT NULL CHECK (decision IN ('pending', 'declined', 'merged')),
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS learning_bookmarks_owner_added
        ON learning_bookmarks(owner_scope, added_at DESC);
      CREATE INDEX IF NOT EXISTS learning_progress_owner_completed
        ON learning_progress(owner_scope, is_completed, updated_at DESC);
    `,
  },
];

export const LEARNING_DATABASE_VERSION =
  LEARNING_MIGRATIONS[LEARNING_MIGRATIONS.length - 1]?.version ?? 0;
