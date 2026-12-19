-- Additive Migration 0013: School Contests, Unified Activity Tracking & Account Status
-- Preserves all existing analytics, RBAC, and managed content tables in nebnotes-analytics.

ALTER TABLE analytics_users ADD COLUMN account_status TEXT NOT NULL DEFAULT 'active';

CREATE TABLE IF NOT EXISTS school_contests (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'quiz' CHECK (
    category IN ('quiz', 'essay', 'science_olympiad', 'coding', 'math', 'debate', 'general')
  ),
  eligible_grades_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(eligible_grades_json)),
  eligible_streams_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(eligible_streams_json)),
  subject_id TEXT,
  rules TEXT NOT NULL DEFAULT '',
  registration_start TEXT,
  registration_end TEXT,
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (
    status IN ('draft', 'upcoming', 'active', 'completed', 'archived')
  ),
  created_by_uid TEXT NOT NULL,
  updated_by_uid TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_school_contests_status ON school_contests(status, start_date DESC);

CREATE TABLE IF NOT EXISTS contest_participants (
  id TEXT PRIMARY KEY,
  contest_id TEXT NOT NULL,
  student_key TEXT NOT NULL,
  student_label TEXT NOT NULL DEFAULT '',
  grade TEXT,
  stream TEXT,
  registration_status TEXT NOT NULL DEFAULT 'registered' CHECK (
    registration_status IN ('registered', 'submitted', 'evaluated', 'disqualified')
  ),
  submission_summary TEXT NOT NULL DEFAULT '',
  score REAL,
  rank INTEGER,
  is_winner INTEGER NOT NULL DEFAULT 0 CHECK (is_winner IN (0, 1)),
  certificate_url TEXT,
  evaluated_by_uid TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(contest_id, student_key)
);

CREATE INDEX IF NOT EXISTS idx_contest_participants_contest ON contest_participants(contest_id, rank ASC, score DESC);

CREATE TABLE IF NOT EXISTS admin_activity_events (
  id TEXT PRIMARY KEY,
  source_tool TEXT NOT NULL DEFAULT 'admin-portal',
  actor_uid TEXT,
  actor_label TEXT NOT NULL,
  action_type TEXT NOT NULL,
  description TEXT NOT NULL,
  repository TEXT NOT NULL DEFAULT 'krishnakumar-hq/nebnotes',
  branch TEXT,
  commit_sha TEXT,
  pr_number INTEGER,
  pr_url TEXT,
  changed_paths_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(changed_paths_json)),
  record_id TEXT,
  record_type TEXT,
  grade_or_semester TEXT,
  subject_or_course TEXT,
  chapter_or_unit TEXT,
  previous_summary TEXT,
  new_summary TEXT,
  diff_summary TEXT,
  publication_status TEXT,
  build_status TEXT,
  deployment_status TEXT,
  deployment_url TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_admin_activity_created ON admin_activity_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_activity_source ON admin_activity_events(source_tool, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_activity_record ON admin_activity_events(record_id, created_at DESC);
