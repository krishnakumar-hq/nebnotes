export interface OfflineLibraryMigration {
  version: number;
  sql: string;
}

export const OFFLINE_LIBRARY_MIGRATIONS: OfflineLibraryMigration[] = [
  {
    version: 1,
    sql: [
      'CREATE TABLE IF NOT EXISTS offline_downloads (',
      '  resource_id TEXT PRIMARY KEY NOT NULL,',
      "  track TEXT NOT NULL CHECK (track IN ('school', 'csit')),",
      '  title TEXT NOT NULL,',
      "  format TEXT NOT NULL CHECK (format IN ('pdf', 'markdown')),",
      '  mime_type TEXT NOT NULL,',
      '  subject_id TEXT NOT NULL,',
      '  subject_name TEXT NOT NULL,',
      '  grade TEXT,',
      '  stream TEXT,',
      '  semester INTEGER,',
      '  course_id TEXT,',
      '  course_name TEXT,',
      '  unit_id TEXT,',
      '  unit_number INTEGER,',
      '  chapter_id TEXT,',
      '  source_url TEXT NOT NULL,',
      '  source_version TEXT NOT NULL,',
      '  expected_file_size INTEGER,',
      "  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'queued', 'downloading', 'completed', 'failed', 'cancelled')),",
      '  local_file_name TEXT,',
      '  local_version TEXT,',
      '  downloaded_bytes INTEGER NOT NULL DEFAULT 0,',
      '  total_bytes INTEGER,',
      '  file_size INTEGER NOT NULL DEFAULT 0,',
      '  checksum_md5 TEXT,',
      '  downloaded_at TEXT,',
      '  validated_at TEXT,',
      '  last_error TEXT,',
      '  temp_file_name TEXT,',
      '  created_at TEXT NOT NULL,',
      '  updated_at TEXT NOT NULL',
      ');',
      'CREATE INDEX IF NOT EXISTS offline_downloads_track_grade ON offline_downloads(track, grade, subject_id);',
      'CREATE INDEX IF NOT EXISTS offline_downloads_track_semester ON offline_downloads(track, semester, course_id);',
      'CREATE INDEX IF NOT EXISTS offline_downloads_status ON offline_downloads(status);',
    ].join('\n'),
  },
];

export const OFFLINE_LIBRARY_DATABASE_VERSION =
  OFFLINE_LIBRARY_MIGRATIONS[OFFLINE_LIBRARY_MIGRATIONS.length - 1]?.version ?? 0;
