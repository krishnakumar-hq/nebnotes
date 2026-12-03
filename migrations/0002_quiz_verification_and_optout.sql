-- Additive Migration 0002: Quiz Result Verification, Marks, and Server-Persisted Analytics Opt-Out
-- Preserves all historical records in nebnotes-analytics without dropping or altering existing data.

ALTER TABLE analytics_users ADD COLUMN analytics_opt_out INTEGER NOT NULL DEFAULT 0;

ALTER TABLE quiz_attempts ADD COLUMN quiz_title TEXT;
ALTER TABLE quiz_attempts ADD COLUMN quiz_session_id TEXT;
ALTER TABLE quiz_attempts ADD COLUMN marks_obtained REAL NOT NULL DEFAULT 0;
ALTER TABLE quiz_attempts ADD COLUMN max_marks REAL NOT NULL DEFAULT 0;
ALTER TABLE quiz_attempts ADD COLUMN verification_status TEXT NOT NULL DEFAULT 'unverified_self_reported';
ALTER TABLE quiz_attempts ADD COLUMN verified_questions INTEGER NOT NULL DEFAULT 0;
ALTER TABLE quiz_attempts ADD COLUMN unverified_questions INTEGER NOT NULL DEFAULT 0;

CREATE INDEX IF NOT EXISTS idx_quiz_session ON quiz_attempts(quiz_session_id);
CREATE INDEX IF NOT EXISTS idx_mcq_quiz_session ON mcq_attempts(quiz_session_id);
