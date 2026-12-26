import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../lib/analytics/d1Client';
import { BoundedRateLimiter, getClientIp } from '../../../lib/securityUtils';
import { CHAPTERS, SUBJECTS } from '../../../../shared/data/curriculum';
import { safeManagedAttachments } from '../../../lib/managedContentAttachments';
import type { ManagedContentAttachment } from '../../../../shared/data/managedSiteContent';
import { safeManagedContentBlocks } from '../../../../shared/data/managedContentBlocks';
import { getHiddenSchoolContentIds } from '../../../lib/staticContentVisibility';


const limiter = new BoundedRateLimiter(60_000, 120);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, public' };
const DESTINATIONS = new Set(['subject', 'chapter', 'notices', 'results']);

function logD1Failure(operation: string, error: unknown) {
  if (process.env.NEB_RUNTIME_DIAGNOSTICS !== '1') return;
  const value = error instanceof Error ? error : new Error('Unknown database error');
  const safeMessage = value.message
    .replace(/AIza[0-9A-Za-z_-]{30,}/g, '[redacted]')
    .replace(/Bearer\s+\S+/gi, 'Bearer [redacted]')
    .replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[redacted-email]')
    .slice(0, 240);
  console.error(JSON.stringify({ tag: 'NEB_NOTES_D1_FAILURE', operation, errorName: value.name, errorMessage: safeMessage }));
}

export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });
  }
  const params = new URL(req.url).searchParams;
  if (params.get('visibility') === 'school') {
    try {
      return NextResponse.json({ hiddenStaticContentIds: Array.from(await getHiddenSchoolContentIds()) }, { headers: HEADERS });
    } catch (error) {
      logD1Failure('school-visibility', error);
      return NextResponse.json({ error: 'Content visibility is temporarily unavailable.' }, { status: 503, headers: HEADERS });
    }
  }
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
    let hiddenStaticContentIds: string[] = [];
    try {
      const visibility = await db.prepare(
        'SELECT source_content_id FROM managed_static_content_visibility WHERE destination_type=?1 AND destination_id=?2 AND is_visible=0'
      ).bind(destinationType, destinationId).all<{ source_content_id: string }>();
      hiddenStaticContentIds = (visibility.results || []).map((row) => row.source_content_id);
    } catch (error) {
      // Migration 0014 is additive. Keep static content visible until an override
      // table exists; do not mistake an unavailable override for a hide request.
      logD1Failure('public-content-static-visibility', error);
      if (!(error instanceof Error && /no such table.*managed_static_content_visibility/i.test(error.message))) {
        return NextResponse.json({ items: [], unavailable: true }, { status: 503, headers: HEADERS });
      }
    }
    const sql = (includeBlocks: boolean, includeDisplayOrder: boolean) => `SELECT id, content_type AS contentType, subtype, metadata_json AS metadataJson, attachments_json AS attachmentsJson${includeBlocks ? ', blocks_json AS blocksJson' : ''}, destination_type AS destinationType,
       destination_id AS destinationId, title, summary, body, status, version,
       updated_at AS updatedAt, published_at AS publishedAt${includeDisplayOrder ? ', display_order AS displayOrder' : ''}
       FROM managed_site_content WHERE destination_type=?1 AND destination_id=?2
       AND status='published' ORDER BY ${includeDisplayOrder ? 'display_order ASC, ' : ''}COALESCE(published_at, updated_at) DESC LIMIT 200`;
    let rows: Record<string, unknown>[];
    try {
      const result = await db.prepare(sql(true, true)).bind(destinationType, destinationId).all<Record<string, unknown>>();
      rows = result.results ?? [];
    } catch (error) {
      logD1Failure('public-content-ordered-blocks', error);
      try {
        const result = await db.prepare(sql(true, false)).bind(destinationType, destinationId).all<Record<string, unknown>>();
        rows = result.results ?? [];
      } catch (innerError) {
        logD1Failure('public-content-base-schema', innerError);
        const result = await db.prepare(sql(false, false)).bind(destinationType, destinationId).all<Record<string, unknown>>();
        rows = result.results ?? [];
      }
    }
    const now = Date.now();
    const items = rows.flatMap((row) => {
      // MCQ keys are only available to the server-side grading endpoint.
      if (row.subtype === 'mcq') return [];
      let metadata: Record<string, string | number | boolean> = {};
      let attachments: ManagedContentAttachment[] = [];
      try {
        const value = JSON.parse(String(row.metadataJson || '{}'));
        if (value && typeof value === 'object' && !Array.isArray(value)) {
          for (const [key, entry] of Object.entries(value as Record<string, unknown>).slice(0, 30)) {
            if (key.startsWith('mcq')) continue;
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
    return NextResponse.json({ items, source: 'cloudflare-d1', hiddenStaticContentIds }, { headers: HEADERS });
  } catch (error) {
    logD1Failure('public-content', error);
    return NextResponse.json({ items: [], source: 'static-only', unavailable: true }, { headers: HEADERS });
  }
}
