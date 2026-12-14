import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { getMediaBucket } from '../../../../lib/mediaBucket';

export const runtime = 'edge';

const CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=0, s-maxage=0, must-revalidate',
  'X-Content-Type-Options': 'nosniff',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Accept-Ranges': 'bytes',
};

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

function readKey(req: NextRequest): string | null {
  const prefix = '/api/media/';
  const pathname = req.nextUrl.pathname;
  if (!pathname.startsWith(prefix)) return null;
  try {
    const key = pathname.slice(prefix.length).split('/').map((segment) => decodeURIComponent(segment)).join('/');
    return /^school\/[A-Za-z0-9_-]{10,128}\/[a-f0-9-]{36}-[A-Za-z0-9._-]{1,120}$/i.test(key) ? key : null;
  } catch {
    return null;
  }
}

function parseRange(header: string | null, size: number): { offset: number; length: number } | null | 'invalid' {
  if (!header) return null;
  const match = header.match(/^bytes=(\d*)-(\d*)$/);
  if (!match || (!match[1] && !match[2])) return 'invalid';
  if (!match[1]) {
    const suffix = Number(match[2]);
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return 'invalid';
    const length = Math.min(size, suffix);
    return { offset: size - length, length };
  }
  const offset = Number(match[1]);
  const end = match[2] ? Number(match[2]) : size - 1;
  if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(end) || offset < 0 || end < offset || offset >= size) return 'invalid';
  const safeEnd = Math.min(end, size - 1);
  return { offset, length: safeEnd - offset + 1 };
}

async function handle(req: NextRequest, headOnly = false) {
  const key = readKey(req);
  if (!key) return jsonError('Media file not found.', 404);
  const bucket = getMediaBucket();
  if (!bucket) return jsonError('Media storage is not configured.', 503);

  const db = getAnalyticsDb();
  if (!db) return jsonError('Published media storage is unavailable.', 503);
  try {
    const publishedReference = await db.prepare(
      "SELECT id FROM managed_site_content
       WHERE status='published'
         AND EXISTS (
           SELECT 1 FROM json_each(COALESCE(attachments_json,'[]')) AS attachment
           WHERE json_extract(attachment.value,'$.storageKey') = ?1
         )
         AND json_valid(COALESCE(metadata_json,'{}'))=1
         AND (
           content_type!='notice'
           OR (
             (json_extract(COALESCE(metadata_json,'{}'),'$.publishAt') IS NULL OR datetime(json_extract(metadata_json,'$.publishAt')) <= datetime('now'))
             AND (json_extract(COALESCE(metadata_json,'{}'),'$.expiresAt') IS NULL OR datetime(json_extract(metadata_json,'$.expiresAt')) > datetime('now'))
           )
         )
       LIMIT 1"
    ).bind(key).first<{ id: string }>();
    if (!publishedReference) return jsonError('Media file not found.', 404);
  } catch {
    // Fail closed. Draft or detached files must never become public on a D1 outage.
    return jsonError('Published media verification is temporarily unavailable.', 503);
  }

  try {
    const metadata = await bucket.head(key);
    if (!metadata) return jsonError('Media file not found.', 404);
    const contentType = metadata.httpMetadata?.contentType || 'application/octet-stream';
    const allowedInline = /^(image\/(jpeg|png|webp|gif)|video\/(mp4|webm|quicktime)|audio\/(mpeg|mp4|ogg|wav|webm)|application\/pdf)$/.test(contentType);
    const filename = key.split('/').pop()?.replace(/^[a-f0-9-]{36}-/i, '') || 'media-file';
    const headers = new Headers(CACHE_HEADERS);
    headers.set('Content-Type', contentType);
    headers.set('Content-Disposition', allowedInline ? 'inline; filename="' + filename + '"' : 'attachment; filename="' + filename + '"');
    if (metadata.etag) headers.set('ETag', '"' + metadata.etag + '"');
    headers.set('Content-Length', String(metadata.size));
    if (req.headers.get('if-none-match') && metadata.etag && req.headers.get('if-none-match')?.replace(/"/g, '') === metadata.etag) {
      return new Response(null, { status: 304, headers });
    }
    if (headOnly) return new Response(null, { status: 200, headers });

    const range = parseRange(req.headers.get('range'), metadata.size);
    if (range === 'invalid') {
      headers.set('Content-Range', 'bytes */' + metadata.size);
      return new Response(null, { status: 416, headers });
    }
    const object = await bucket.get(key, range ? { range } : undefined);
    if (!object) return jsonError('Media file not found.', 404);
    if (range) {
      headers.set('Content-Range', 'bytes ' + range.offset + '-' + (range.offset + range.length - 1) + '/' + metadata.size);
      headers.set('Content-Length', String(range.length));
      return new Response(object.body, { status: 206, headers });
    }
    return new Response(object.body, { status: 200, headers });
  } catch {
    return jsonError('Media delivery is temporarily unavailable.', 503);
  }
}

export async function GET(req: NextRequest) {
  return handle(req, false);
}

export async function HEAD(req: NextRequest) {
  return handle(req, true);
}
