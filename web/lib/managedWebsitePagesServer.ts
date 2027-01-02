import { getAnalyticsDb } from './analytics/d1Client';
import {
  normalizeWebsitePageSlug,
  validateManagedWebsitePageBlocks,
  type ManagedWebsitePage,
  type ManagedWebsitePageStatus,
} from '../../shared/data/managedWebsitePages';

interface WebsitePageRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: ManagedWebsitePage['category'];
  blocks_json: string;
  status: ManagedWebsitePageStatus;
  version: number;
  created_at: string;
  updated_at: string;
  created_by_uid: string;
  created_by_email: string | null;
  updated_by_uid: string;
  updated_by_email: string | null;
  published_at: string | null;
}

function toManagedPage(row: WebsitePageRow): ManagedWebsitePage | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(row.blocks_json);
  } catch {
    return null;
  }
  const blocks = validateManagedWebsitePageBlocks(parsed);
  if (!blocks.ok) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    category: row.category,
    blocks: blocks.value,
    status: row.status,
    version: row.version,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    createdBy: row.created_by_email || row.created_by_uid,
    updatedBy: row.updated_by_email || row.updated_by_uid,
    publishedAt: row.published_at,
  };
}

/**
 * Reads only approved, published website-page content. A missing table or D1
 * failure returns null so existing hard-coded public pages can keep rendering.
 * No draft, review, archived or unpublished record is ever returned.
 */
export async function getPublishedManagedWebsitePage(slugValue: string): Promise<ManagedWebsitePage | null> {
  const slug = normalizeWebsitePageSlug(slugValue);
  if (!slug) return null;
  const db = getAnalyticsDb();
  if (!db) return null;
  try {
    const row = await db.prepare(
      `SELECT id,slug,title,description,category,blocks_json,status,version,
        created_at,updated_at,created_by_uid,created_by_email,updated_by_uid,updated_by_email,published_at
       FROM managed_website_pages WHERE slug = ?1 AND status = 'published' LIMIT 1`
    ).bind(slug).first<WebsitePageRow>();
    return row ? toManagedPage(row) : null;
  } catch {
    // The website must remain usable while an additive CMS migration is pending
    // or when the optional CMS table is temporarily unavailable.
    return null;
  }
}
