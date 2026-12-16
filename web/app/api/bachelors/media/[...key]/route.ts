import { NextRequest, NextResponse } from 'next/server';
import { verifyVerifiedStudentRequest } from '../../../../../lib/firebaseServerAuth';
import { getAnalyticsDb } from '../../../../../lib/analytics/d1Client';
import { getMediaBucket } from '../../../../../lib/mediaBucket';

export const runtime = 'edge';
const HEADERS = {
  'Cache-Control': 'private, no-store, no-cache, must-revalidate',
  'X-Content-Type-Options': 'nosniff',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Accept-Ranges': 'bytes',
};

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

function readKey(req: NextRequest): string | null {
  const prefix = '/api/bachelors/media/';
  if (!req.nextUrl.pathname.startsWith(prefix)) return null;
  try {
    const key = req.nextUrl.pathname.slice(prefix.length)
      .split('/').map((part) => decodeURIComponent(part)).join('/');
    return /^school\/[A-Za-z0-9_-]{10,128}\/[a-f0-9-]{36}-[A-Za-z0-9._-]{1,120}$/i.test(key) ? key : null;
  } catch { return null; }
}

function rangeOf(header: string | null, size: number): { offset: number; length: number } | null | 'invalid' {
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
  if (!key) return error('CSIT media not found.', 404);
  const db = getAnalyticsDb();
  const bucket = getMediaBucket();
  if (!db || !bucket) return error('CSIT media storage is unavailable.', 503);

  let reference: { unit_number: number | null } | null;
  try {
    reference = await db.prepare(
      "SELECT unit_number FROM managed_bachelor_content WHERE status IN ('published','verified') " +
      "AND EXISTS (SELECT 1 FROM json_each(COALESCE(attachments_json,'[]')) AS item " +
      "WHERE json_extract(item.value,'$.storageKey')=?1) LIMIT 1"
    ).bind(key).first<{ unit_number: number | null }>();
  } catch {
    return error('CSIT media authorization is temporarily unavailable.', 503);
  }
  if (!reference) return error('CSIT media not found.', 404);

  // Unit 1 is the only public CSIT unit. Course-wide attachments and Unit 2+
  // media require the same verified Firebase identity as the resource API.
  if (reference.unit_number !== 1) {
    const auth = await verifyVerifiedStudentRequest(req.headers);
    if (!auth.authorized) return error(auth.error || 'A verified student account is required.', auth.status || 401);
  }

  try {
    const metadata = await bucket.head(key);
    if (!metadata) return error('CSIT media not found.', 404);
    const contentType = metadata.httpMetadata?.contentType || 'application/octet-stream';
    const allowedInline = /^(image\/(jpeg|png|webp|gif)|video\/(mp4|webm|quicktime)|audio\/(mpeg|mp4|ogg|wav|webm)|application\/pdf|application\/vnd\.openxmlformats-officedocument\.(wordprocessingml\.document|presentationml\.presentation))$/.test(contentType);
    if (!allowedInline) return error('This file type is not available in the inline CSIT reader.', 415);
    const name = key.split('/').pop()?.replace(/^[a-f0-9-]{36}-/i, '') || 'study-media';
    const headers = new Headers(HEADERS);
    headers.set('Content-Type', contentType);
    headers.set('Content-Disposition', 'inline; filename="' + name + '"');
    headers.set('Content-Length', String(metadata.size));
    if (metadata.etag) headers.set('ETag', '"' + metadata.etag + '"');
    if (headOnly) return new Response(null, { status: 200, headers });

    const requested = rangeOf(req.headers.get('range'), metadata.size);
    if (requested === 'invalid') {
      headers.set('Content-Range', 'bytes */' + metadata.size);
      return new Response(null, { status: 416, headers });
    }
    const object = await bucket.get(key, requested ? { range: requested } : undefined);
    if (!object) return error('CSIT media not found.', 404);
    if (requested) {
      headers.set('Content-Range', 'bytes ' + requested.offset + '-' + (requested.offset + requested.length - 1) + '/' + metadata.size);
      headers.set('Content-Length', String(requested.length));
      return new Response(object.body, { status: 206, headers });
    }
    return new Response(object.body, { status: 200, headers });
  } catch {
    return error('CSIT media delivery is temporarily unavailable.', 503);
  }
}

export async function GET(req: NextRequest) { return handle(req); }
export async function HEAD(req: NextRequest) { return handle(req, true); }
