-- P1: preserve full student contest submissions and their revision history.
-- Additive only; existing contest participants and registration records remain intact.
CREATE TABLE IF NOT EXISTS contest_submissions (
  id TEXT PRIMARY KEY,
  contest_id TEXT NOT NULL,
  student_key TEXT NOT NULL,
  submitted_by_uid TEXT NOT NULL,
  submission_type TEXT NOT NULL CHECK (submission_type IN ('text', 'url')),
  content TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (contest_id, student_key),
  FOREIGN KEY (contest_id) REFERENCES school_contests(id) ON DELETE CASCADE,
  FOREIGN KEY (contest_id, student_key) REFERENCES contest_participants(contest_id, student_key) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_contest_submissions_student
  ON contest_submissions(student_key, updated_at DESC);

CREATE TABLE IF NOT EXISTS contest_submission_history (
  id TEXT PRIMARY KEY,
  contest_id TEXT NOT NULL,
  student_key TEXT NOT NULL,
  version INTEGER NOT NULL CHECK (version >= 1),
  submission_type TEXT NOT NULL CHECK (submission_type IN ('text', 'url')),
  content TEXT NOT NULL,
  submitted_by_uid TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE (contest_id, student_key, version),
  FOREIGN KEY (contest_id, student_key) REFERENCES contest_participants(contest_id, student_key) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_contest_submission_history_lookup
  ON contest_submission_history(contest_id, student_key, version DESC);
