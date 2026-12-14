-- Persist per-IP API rate-limit windows used by protected provider endpoints.
CREATE TABLE IF NOT EXISTS api_rate_limits (
  key_hash CHAR(64) PRIMARY KEY,
  window_started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  request_count INTEGER NOT NULL DEFAULT 0 CHECK (request_count >= 0)
);

CREATE INDEX IF NOT EXISTS api_rate_limits_window_idx
  ON api_rate_limits (window_started_at);
