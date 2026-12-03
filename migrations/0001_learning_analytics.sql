-- NEB Notes Nepal Universal Student Learning Analytics Schema
-- Target: Cloudflare D1 (SQLite) - Free Tier Optimized
-- Timezone policy: Calendar dates (nepal_date) use Asia/Kathmandu (UTC+5:45)

CREATE TABLE IF NOT EXISTS analytics_users (
  student_key TEXT PRIMARY KEY,
  education_level TEXT,
  grade_or_programme TEXT,
  semester INTEGER,
  stream TEXT,
  current_streak INTEGER NOT NULL DEFAULT 0,
  longest_streak INTEGER NOT NULL DEFAULT 0,
  total_active_days INTEGER NOT NULL DEFAULT 0,
  last_study_date TEXT,
  weekly_goal_minutes INTEGER NOT NULL DEFAULT 150,
  monthly_goal_minutes INTEGER NOT NULL DEFAULT 600,
  consent_accepted_at TEXT,
  leaderboard_opt_in INTEGER NOT NULL DEFAULT 0,
  deleted_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS learning_sessions (
  session_id TEXT PRIMARY KEY,
  actor_type TEXT NOT NULL CHECK (actor_type IN ('student', 'anonymous')),
  student_key TEXT,
  platform TEXT NOT NULL DEFAULT 'web',
  is_returning INTEGER NOT NULL DEFAULT 0,
  started_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  active_seconds INTEGER NOT NULL DEFAULT 0,
  page_views INTEGER NOT NULL DEFAULT 0,
  entry_path TEXT,
  education_level TEXT,
  grade_or_programme TEXT,
  semester INTEGER
);

CREATE INDEX IF NOT EXISTS idx_sessions_student ON learning_sessions(student_key, last_seen_at);
CREATE INDEX IF NOT EXISTS idx_sessions_started ON learning_sessions(started_at, actor_type);

CREATE TABLE IF NOT EXISTS learning_events (
  event_id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL,
  student_key TEXT,
  actor_type TEXT NOT NULL CHECK (actor_type IN ('student', 'anonymous')),
  platform TEXT NOT NULL DEFAULT 'web',
  event_type TEXT NOT NULL,
  education_level TEXT,
  grade_or_programme TEXT,
  semester INTEGER,
  subject_id TEXT,
  unit_id TEXT,
  lesson_id TEXT,
  resource_id TEXT,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  progress_percent INTEGER,
  nepal_date TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_events_student_date ON learning_events(student_key, nepal_date);
CREATE INDEX IF NOT EXISTS idx_events_date_type ON learning_events(nepal_date, event_type);
CREATE INDEX IF NOT EXISTS idx_events_subject ON learning_events(subject_id, unit_id, nepal_date);
CREATE INDEX IF NOT EXISTS idx_events_grade ON learning_events(education_level, grade_or_programme, semester);

CREATE TABLE IF NOT EXISTS mcq_attempts (
  attempt_id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL,
  student_key TEXT,
  actor_type TEXT NOT NULL CHECK (actor_type IN ('student', 'anonymous')),
  platform TEXT NOT NULL DEFAULT 'web',
  education_level TEXT NOT NULL,
  grade_or_programme TEXT NOT NULL,
  semester INTEGER,
  subject_id TEXT NOT NULL,
  unit_id TEXT,
  lesson_id TEXT,
  topic_id TEXT,
  question_id TEXT NOT NULL,
  selected_option TEXT NOT NULL,
  correct_option TEXT,
  is_correct INTEGER NOT NULL CHECK (is_correct IN (0, 1)),
  verification_source TEXT NOT NULL DEFAULT 'server_registry',
  time_taken_ms INTEGER NOT NULL DEFAULT 0,
  attempt_number INTEGER NOT NULL DEFAULT 1,
  quiz_session_id TEXT,
  nepal_date TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_mcq_student_created ON mcq_attempts(student_key, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_mcq_question ON mcq_attempts(question_id, is_correct);
CREATE INDEX IF NOT EXISTS idx_mcq_subject_topic ON mcq_attempts(subject_id, topic_id, nepal_date);
CREATE INDEX IF NOT EXISTS idx_mcq_level ON mcq_attempts(education_level, grade_or_programme, semester);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  quiz_attempt_id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL,
  student_key TEXT,
  education_level TEXT NOT NULL,
  grade_or_programme TEXT NOT NULL,
  semester INTEGER,
  subject_id TEXT NOT NULL,
  unit_id TEXT,
  lesson_id TEXT,
  total_questions INTEGER NOT NULL,
  attempted_questions INTEGER NOT NULL,
  skipped_questions INTEGER NOT NULL DEFAULT 0,
  correct_answers INTEGER NOT NULL,
  incorrect_answers INTEGER NOT NULL,
  accuracy_percent REAL NOT NULL,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'completed',
  nepal_date TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_quiz_student ON quiz_attempts(student_key, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quiz_subject ON quiz_attempts(subject_id, nepal_date);

CREATE TABLE IF NOT EXISTS lesson_progress (
  progress_key TEXT PRIMARY KEY,
  student_key TEXT NOT NULL,
  education_level TEXT NOT NULL,
  grade_or_programme TEXT NOT NULL,
  semester INTEGER,
  subject_id TEXT NOT NULL,
  unit_id TEXT,
  lesson_id TEXT NOT NULL,
  max_milestone INTEGER NOT NULL DEFAULT 0,
  completed INTEGER NOT NULL DEFAULT 0,
  bookmarked INTEGER NOT NULL DEFAULT 0,
  revisit_count INTEGER NOT NULL DEFAULT 1,
  active_seconds INTEGER NOT NULL DEFAULT 0,
  last_accessed_at TEXT NOT NULL,
  completed_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_progress_student_subject ON lesson_progress(student_key, subject_id);
CREATE INDEX IF NOT EXISTS idx_progress_lesson ON lesson_progress(lesson_id, completed);

CREATE TABLE IF NOT EXISTS daily_activity (
  daily_key TEXT PRIMARY KEY,
  student_key TEXT NOT NULL,
  nepal_date TEXT NOT NULL,
  active_seconds INTEGER NOT NULL DEFAULT 0,
  mcq_attempted INTEGER NOT NULL DEFAULT 0,
  mcq_correct INTEGER NOT NULL DEFAULT 0,
  lessons_completed INTEGER NOT NULL DEFAULT 0,
  quizzes_completed INTEGER NOT NULL DEFAULT 0,
  meaningful_day INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_daily_student_date ON daily_activity(student_key, nepal_date DESC);
CREATE INDEX IF NOT EXISTS idx_daily_date_meaningful ON daily_activity(nepal_date, meaningful_day);

CREATE TABLE IF NOT EXISTS daily_platform_stats (
  stat_date TEXT PRIMARY KEY,
  total_visits INTEGER NOT NULL DEFAULT 0,
  total_sessions INTEGER NOT NULL DEFAULT 0,
  auth_students_count INTEGER NOT NULL DEFAULT 0,
  anon_sessions_count INTEGER NOT NULL DEFAULT 0,
  returning_sessions INTEGER NOT NULL DEFAULT 0,
  new_sessions INTEGER NOT NULL DEFAULT 0,
  active_seconds_total INTEGER NOT NULL DEFAULT 0,
  mcq_attempts_total INTEGER NOT NULL DEFAULT 0,
  mcq_correct_total INTEGER NOT NULL DEFAULT 0,
  lessons_completed_total INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_audit_logs (
  log_id TEXT PRIMARY KEY,
  admin_key TEXT NOT NULL,
  action TEXT NOT NULL,
  target_key TEXT,
  metadata_json TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_audit_created ON admin_audit_logs(created_at DESC);

CREATE TABLE IF NOT EXISTS d1_usage_counters (
  usage_date TEXT PRIMARY KEY,
  estimated_reads INTEGER NOT NULL DEFAULT 0,
  estimated_writes INTEGER NOT NULL DEFAULT 0,
  worker_requests INTEGER NOT NULL DEFAULT 0,
  failed_events INTEGER NOT NULL DEFAULT 0,
  degraded_mode INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);
