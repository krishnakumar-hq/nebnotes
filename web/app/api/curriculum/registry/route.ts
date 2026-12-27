import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 120);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, public' };

type PublicRegistryRow = {
  id: string;
  programme: string;
  entry_type: string;
  parent_id: string | null;
  grade_id: string | null;
  stream_id: string | null;
  subject_id: string | null;
  chapter_id: string | null;
  semester_number: number | null;
  title: string;
  description: string;
  display_order: number;
  status: string;
  version: number;
  updated_at: string;
};

export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });
  }
  const params = new URL(req.url).searchParams;
  const programme = params.get('programme');
  if (programme && programme !== 'school' && programme !== 'csit') {
    return NextResponse.json({ error: 'Invalid curriculum programme.' }, { status: 400, headers: HEADERS });
  }
  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ items: [], source: 'static-only', managedUnavailable: true }, { headers: HEADERS });
  try {
    const result = await db.prepare(
      `SELECT id, programme, entry_type, parent_id, grade_id, stream_id, subject_id,
              chapter_id, semester_number, title, description, display_order, status,
              version, updated_at
       FROM managed_curriculum_registry
       WHERE status = 'published' AND (?1 IS NULL OR programme = ?1)
       ORDER BY programme ASC, grade_id ASC, semester_number ASC, display_order ASC, title ASC
       LIMIT 1000`
    ).bind(programme).all<PublicRegistryRow>();
    const items = (result.results ?? []).map((row) => ({
      id: row.id,
      programme: row.programme,
      entryType: row.entry_type,
      parentId: row.parent_id,
      gradeId: row.grade_id,
      streamId: row.stream_id,
      subjectId: row.subject_id,
      chapterId: row.chapter_id,
      semesterNumber: row.semester_number,
      title: row.title,
      description: row.description,
      displayOrder: row.display_order,
      status: row.status,
      version: row.version,
      updatedAt: row.updated_at,
    }));
    return NextResponse.json({ items, source: 'published-managed-overrides' }, { headers: HEADERS });
  } catch {
    return NextResponse.json({ items: [], source: 'static-only', managedUnavailable: true }, { headers: HEADERS });
  }
}
