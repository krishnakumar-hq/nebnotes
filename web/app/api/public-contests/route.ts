import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../lib/analytics/d1Client';
import { publicContestFromRow } from '../../../lib/publicContests';
import { BoundedRateLimiter, getClientIp } from '../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 120);
const headers = { 'Cache-Control': 'private, no-store' };

export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers });
  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ error: 'Contest storage is unavailable.' }, { status: 503, headers });
  try {
    const rows = await db.prepare(`SELECT id,title,description,category,eligible_grades_json,eligible_streams_json,
      subject_id,rules,registration_start,registration_end,start_date,end_date,status FROM school_contests
      WHERE status IN ('upcoming','active','completed') ORDER BY start_date DESC LIMIT 200`).all<Record<string, unknown>>();
    return NextResponse.json({ contests: (rows.results || []).map((row) => publicContestFromRow(row)).filter(Boolean) }, { headers });
  } catch {
    return NextResponse.json({ error: 'Contest storage is unavailable. Verify the configured schema.' }, { status: 503, headers });
  }
}
