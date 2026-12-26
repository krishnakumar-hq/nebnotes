import { getAnalyticsDb } from './analytics/d1Client';

export async function getHiddenCsitSourceIds(): Promise<Set<string>> {
  const db = getAnalyticsDb();
  if (!db) throw new Error('ANALYTICS_DB binding is unavailable.');
  try {
    const result = await db.prepare('SELECT source_id FROM managed_csit_source_links WHERE is_visible=0').all<{ source_id: string }>();
    return new Set((result.results || []).map((row) => row.source_id));
  } catch (error) {
    // No CSIT source links can exist before migration 0015.
    if (error instanceof Error && /no such table:\s*managed_csit_source_links/i.test(error.message)) return new Set();
    throw error;
  }
}
