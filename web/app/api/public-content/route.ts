import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../lib/analytics/d1Client';
import { BoundedRateLimiter, getClientIp } from '../../../lib/securityUtils';
import { CHAPTERS, SUBJECTS } from '../../../../shared/data/curriculum';
import { safeManagedAttachments } from '../../../lib/managedContentAttachments';
import type { ManagedContentAttachment } from '../../../../shared/data/managedSiteContent';
import { safeManagedContentBlocks } from '../../../../shared/data/managedContentBlocks';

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
      `SELECT id, content_type AS contentType, subtype, metadata_json AS metadataJson, attachments_json AS attachmentsJson, blocks_json AS blocksJson, destination_type AS destinationType,
       destination_id AS destinationId, title, summary, body, status, version,
       updated_at AS updatedAt, published_at AS publishedAt
       FROM managed_site_content WHERE destination_type=?1 AND destination_id=?2
       AND status='published' ORDER BY updated_at DESC LIMIT 200`
    ).bind(destinationType, destinationId).all<Record<string, unknown>>();
    const now = Date.now();
    const items = (result.results ?? []).flatMap((row) => {
      let metadata: Record<string, string | number | boolean> = {};
      let attachments: ManagedContentAttachment[] = [];
      try {
        const value = JSON.parse(String(row.metadataJson || '{}'));
        if (value && typeof value === 'object' && !Array.isArray(value)) {
          for (const [key, entry] of Object.entries(value as Record<string, unknown>).slice(0, 30)) {
            if (/^[a-zA-Z][a-zA-Z0-9_-]{0,39}$/.test(key) &&
              (typeof entry === 'boolean' || (typeof entry === 'number' && Number.isFinite(entry)) ||
                (typeof entry === 'string' && entry.length <= 500))) {
              metadata[key] = entry;
            }
          }
        }
      } catch { /* malformed metadata is omitted */ }
      try {
        attachments = safeManagedAttachments(JSON.parse(String(row.attachmentsJson || '[]')));
      } catch { /* malformed attachment data is omitted */ }

      // Notices can be scheduled and expired without changing the persistent draft.
      if (row.contentType === 'notice') {
        const publishAt = typeof metadata.publishAt === 'string' ? Date.parse(metadata.publishAt) : Number.NaN;
        const expiresAt = typeof metadata.expiresAt === 'string' ? Date.parse(metadata.expiresAt) : Number.NaN;
        if (Number.isFinite(publishAt) && publishAt > now) return [];
        if (Number.isFinite(expiresAt) && expiresAt <= now) return [];
      }

      const blocks = safeManagedContentBlocks(row.blocksJson ? JSON.parse(String(row.blocksJson)) : null, attachments, String(row.body || ''));
      const { metadataJson: _metadataJson, attachmentsJson: _attachmentsJson, blocksJson: _blocksJson, ...item } = row;
      return [{ ...item, metadata, attachments, blocks }];
    });
    return NextResponse.json({ items, source: 'cloudflare-d1' }, { headers: HEADERS });
  } catch {
    // Static content remains available until migration 0005 is applied.
    return NextResponse.json({ items: [], source: 'static-only', unavailable: true }, { headers: HEADERS });
  }
}
