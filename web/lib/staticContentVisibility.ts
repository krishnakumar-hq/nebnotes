import { getAnalyticsDb } from './analytics/d1Client';
import { EDITOR_SCHOOL_CONTENT_IDS } from '../../shared/data/editorSchoolContentIds.generated';

export function unavailableSchoolVisibilityIds(): Set<string> {
  return new Set(EDITOR_SCHOOL_CONTENT_IDS);
}

// Overrides apply only to repository-backed school records registered by the
// admin API. An absent table leaves the existing static curriculum available.
export async function getHiddenSchoolContentIds(): Promise<Set<string>> {
  const db = getAnalyticsDb();
  if (!db) throw new Error('ANALYTICS_DB binding is unavailable.');
  try {
    const rows = await db.prepare(`SELECT source_content_id FROM managed_static_content_visibility
      WHERE is_visible=0 AND source_identifier NOT LIKE 'bachelors/%'`).all<{ source_content_id: string }>();
    return new Set((rows.results || []).map((row) => row.source_content_id));
  } catch (error) {
    if (error instanceof Error && /no such table.*managed_static_content_visibility/i.test(error.message)) return new Set();
    throw error;
  }
}
