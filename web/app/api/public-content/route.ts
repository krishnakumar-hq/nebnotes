import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../lib/analytics/d1Client';
import { BoundedRateLimiter, getClientIp } from '../../../lib/securityUtils';
import { CHAPTERS, SUBJECTS } from '../../../../shared/data/curriculum';

export const runtime = 'edge';

const limiter = new BoundedRateLimiter(60_000, 120);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, public' };
const DESTINATIONS = new Set(['subject', 'chapter', 'notices', 'results']);

export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });
  }
  const params = new URL(req.url).searchParams;
  const destinationType = params.get('destinationType') || '';
  const destinationId = params.get('destinationId') || '';
  if (!DESTINATIONS.has(destinationType) || !destinationId || destinationId.length > 128) {
    return NextResponse.json({ error: 'A valid content destination is required.' }, { status: 400, headers: HEADERS });
  }
  const valid = destinationType === 'subject'
    ? SUBJECTS.some((subject) => subject.id === destinationId)
    : destinationType === 'chapter'
      ? CHAPTERS.some((chapter) => chapter.id === destinationId)
      : destinationType === 'notices'
        ? destinationId === 'notice-board'
        : destinationId === 'results-board';
  if (!valid) return NextResponse.json({ error: 'Unknown content destination.' }, { status: 404, headers: HEADERS });

  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ items: [], source: 'static-only', unavailable: true }, { headers: HEADERS });
  try {
    const result = await db.prepare(
      `SELECT id, content_type AS contentType, subtype, metadata_json AS metadataJson, attachments_json AS attachmentsJson, destination_type AS destinationType,
       destination_id AS destinationId, title, summary, body, status, version,
       updated_at AS updatedAt, published_at AS publishedAt
       FROM managed_site_content WHERE destination_type=?1 AND destination_id=?2
       AND status='published' ORDER BY updated_at DESC LIMIT 200`
    ).bind(destinationType, destinationId).all<Record<string, unknown>>();
    const items = (result.results ?? []).map((row) => {
      let metadata = {}; let attachments = [];
      try { const value = JSON.parse(String(row.metadataJson || '{}')); if (value && typeof value === 'object' && !Array.isArray(value)) metadata = value; } catch { /* malformed metadata is omitted */ }
      try { const value = JSON.parse(String(row.attachmentsJson || '[]')); if (Array.isArray(value)) attachments = value.slice(0, 20); } catch { /* malformed attachments are omitted */ }
      const { metadataJson: _metadataJson, attachmentsJson: _attachmentsJson, ...item } = row;
      return { ...item, metadata, attachments };
    });
    return NextResponse.json({ items, source: 'cloudflare-d1' }, { headers: HEADERS });
  } catch {
    // Static content remains available until migration 0005 is applied.
    return NextResponse.json({ items: [], source: 'static-only', unavailable: true }, { headers: HEADERS });
  }
}
