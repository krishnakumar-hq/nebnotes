import { NextRequest, NextResponse } from 'next/server';
import { getMediaStorage } from '../../../../lib/mediaBucket';

const NO_STORE = {
  'Cache-Control': 'private, max-age=900, must-revalidate',
  'X-Content-Type-Options': 'nosniff',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Content-Disposition': 'inline; filename="profile-picture"',
};

function readOwnedImageKey(req: NextRequest): string | null {
  const prefix = '/api/profile-picture/';
  if (!req.nextUrl.pathname.startsWith(prefix)) return null;
  try {
    const parts = req.nextUrl.pathname.slice(prefix.length).split('/').map((part) => decodeURIComponent(part));
    if (parts.length !== 2) return null;
    const [uid, filename] = parts;
    if (!/^[A-Za-z0-9_-]{10,128}$/.test(uid)) return null;
    if (!/^[a-f0-9-]{36}-avatar\.(jpg|png|webp)$/i.test(filename)) return null;
    return 'profile-media/' + uid + '/' + filename;
  } catch {
    return null;
  }
}

async function handle(req: NextRequest, headOnly = false) {
  const key = readOwnedImageKey(req);
  if (!key) return NextResponse.json({ error: 'Profile picture not found.' }, { status: 404, headers: { 'Cache-Control': 'no-store' } });

  const storage = getMediaStorage();
  if (!storage) return NextResponse.json({ error: 'Profile image storage is unavailable.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });

  try {
    const metadata = await storage.head(key);
    if (!metadata) return NextResponse.json({ error: 'Profile picture not found.' }, { status: 404, headers: { 'Cache-Control': 'no-store' } });
    const contentType = metadata.httpMetadata?.contentType || '';
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(contentType) || metadata.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'Profile image metadata is invalid.' }, { status: 415, headers: { 'Cache-Control': 'no-store' } });
    }

    const headers = new Headers(NO_STORE);
    headers.set('Content-Type', contentType);
    headers.set('Content-Length', String(metadata.size));
    if (metadata.etag) headers.set('ETag', '"' + metadata.etag + '"');
    if (headOnly) return new Response(null, { status: 200, headers });

    const object = await storage.get(key);
    if (!object) return NextResponse.json({ error: 'Profile picture not found.' }, { status: 404, headers: { 'Cache-Control': 'no-store' } });
    return new Response(object.body, { status: 200, headers });
  } catch {
    return NextResponse.json({ error: 'Profile image delivery is temporarily unavailable.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}

export async function GET(req: NextRequest) { return handle(req, false); }
export async function HEAD(req: NextRequest) { return handle(req, true); }
