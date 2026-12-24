import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../lib/analytics/d1Client';
import { BoundedRateLimiter, getClientIp } from '../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 120);
const HEADERS = { 'Cache-Control': 'no-store, max-age=0, must-revalidate', 'X-Content-Type-Options': 'nosniff' };
function logD1Failure(error: unknown) {
  if (process.env.NEB_RUNTIME_DIAGNOSTICS !== '1') return;
  const value = error instanceof Error ? error : new Error('Unknown database error');
  console.error(JSON.stringify({ tag: 'NEB_NOTES_D1_FAILURE', operation: 'public-calendar-events', errorName: value.name, errorMessage: value.message.slice(0, 240) }));
}
function validDate(value: string | null): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00.000Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });
  const params = new URL(req.url).searchParams;
  const from = params.get('from');
  const to = params.get('to');
  if (!validDate(from) || !validDate(to) || to < from || (Date.parse(to) - Date.parse(from)) > 370 * 86_400_000) {
    return NextResponse.json({ error: 'A valid calendar date range of up to 370 days is required.' }, { status: 400, headers: HEADERS });
  }
  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ events: [], source: 'static-only', unavailable: true }, { headers: HEADERS });
  try {
    const result = await db.prepare(
      'SELECT id,title,nepali_title AS nepaliTitle,description,category,date_iso AS dateIso,end_date_iso AS endDateIso,date_bs AS dateBS,applicable_grade AS applicableGrade,scope,official_source AS officialSource,source_url AS sourceUrl,last_verified_date AS lastVerifiedDate,verification_status AS verificationStatus FROM managed_calendar_events WHERE status=?1 AND date_iso<=?2 AND COALESCE(end_date_iso,date_iso)>=?3 ORDER BY date_iso ASC LIMIT 500'
    ).bind('published', to, from).all();
    return NextResponse.json({ events: result.results || [], source: 'cloudflare-d1' }, { headers: HEADERS });
  } catch (error) {
    logD1Failure(error);
    return NextResponse.json({ events: [], source: 'static-only', unavailable: true }, { headers: HEADERS });
  }
}
