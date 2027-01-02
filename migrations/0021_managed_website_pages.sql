-- Versioned, structured content for informational and future public website pages.
-- This is separate from managed_site_content, which remains the learning-resource CMS.
CREATE TABLE IF NOT EXISTS managed_website_pages (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 160),
  description TEXT NOT NULL DEFAULT '' CHECK (length(description) <= 500),
  category TEXT NOT NULL DEFAULT 'general'
    CHECK (category IN ('general','about','contact','legal','help','resources')),
  blocks_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(blocks_json)),
  status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft','needs_review','approved','published','unpublished','archived')),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  created_by_uid TEXT NOT NULL,
  created_by_email TEXT,
  updated_by_uid TEXT NOT NULL,
  updated_by_email TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  published_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_managed_website_pages_status_updated
  ON managed_website_pages(status, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_managed_website_pages_category_status
  ON managed_website_pages(category, status, updated_at DESC);

CREATE TABLE IF NOT EXISTS managed_website_page_history (
  page_id TEXT NOT NULL,
  version INTEGER NOT NULL CHECK (version >= 1),
  action TEXT NOT NULL
    CHECK (action IN ('created','saved','submitted_for_review','approved','published','unpublished','archived','restored')),
  snapshot_json TEXT NOT NULL CHECK (json_valid(snapshot_json)),
  actor_uid TEXT NOT NULL,
  actor_email TEXT,
  created_at TEXT NOT NULL,
  PRIMARY KEY (page_id, version)
);

CREATE INDEX IF NOT EXISTS idx_managed_website_page_history_created
  ON managed_website_page_history(page_id, created_at DESC);
