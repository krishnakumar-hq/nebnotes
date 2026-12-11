CREATE TABLE IF NOT EXISTS api_rate_limit_windows (
  bucket_key TEXT PRIMARY KEY NOT NULL,
  window_start_ms INTEGER NOT NULL,
  request_count INTEGER NOT NULL CHECK (request_count > 0),
  expires_at_ms INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_api_rate_limit_windows_expiration
  ON api_rate_limit_windows(expires_at_ms);
