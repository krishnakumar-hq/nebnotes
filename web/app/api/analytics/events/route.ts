import { NextRequest, NextResponse } from 'next/server';
import { verifyFirebaseIdToken, verifyActiveStudentAccount } from '../../../../lib/firebaseServerAuth';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { getAnalyticsPepper } from '../../../../lib/analytics/d1Client';
import { ingestAnalyticsBatch } from '../../../../lib/analytics/service';
import type { AnalyticsBatchPayload } from '../../../../lib/analytics/types';


const eventsLimiter = new BoundedRateLimiter(60_000, 120);
const MAX_PAYLOAD_BYTES = 65_536;

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!eventsLimiter.check(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Too many analytics requests. Please slow down.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const contentLength = Number(req.headers.get('content-length') || '0');
  if (contentLength > MAX_PAYLOAD_BYTES) {
    return NextResponse.json(
      { ok: false, error: 'Analytics payload too large.' },
      { status: 413, headers: NO_STORE_HEADERS }
    );
  }

  let rawText = '';
  try {
    rawText = await req.text();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to read request body.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (rawText.length > MAX_PAYLOAD_BYTES) {
    return NextResponse.json(
      { ok: false, error: 'Analytics payload exceeds size limit.' },
      { status: 413, headers: NO_STORE_HEADERS }
    );
  }

  let body: AnalyticsBatchPayload;
  try {
    body = JSON.parse(rawText) as AnalyticsBatchPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Malformed JSON payload.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (!body || typeof body !== 'object' || typeof body.sessionId !== 'string') {
    return NextResponse.json(
      { ok: false, error: 'Missing required sessionId.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  let authStudent: { studentKey: string } | null = null;
  const authHeader = req.headers.get('authorization') || req.headers.get('Authorization') || '';
  if (authHeader.trim()) {
    const match = authHeader.match(/^Bearer\s+([A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+)$/);
    if (!match) {
      return NextResponse.json(
        { ok: false, error: 'Invalid authorization header format.' },
        { status: 401, headers: NO_STORE_HEADERS }
      );
    }
    // Avoid expensive Firebase signature verification when authenticated analytics
    // cannot be enabled because its required pseudonym secret is not configured.
    try {
      getAnalyticsPepper(req.headers, req.url);
    } catch {
      return NextResponse.json(
        { ok: false, error: 'Authenticated analytics is not configured.' },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }
    try {
      const verified = await verifyFirebaseIdToken(match[1]);
      const accountAccess = await verifyActiveStudentAccount(verified.uid, req.headers, req.url);
      if (!accountAccess.authorized || !accountAccess.studentKey) {
        return NextResponse.json(
          { ok: false, error: accountAccess.error || 'Student account access is unavailable.', code: accountAccess.code },
          { status: accountAccess.status, headers: NO_STORE_HEADERS }
        );
      }
      authStudent = { studentKey: accountAccess.studentKey };
    } catch (err: unknown) {
      const reason = err instanceof Error ? err.message : '';
      const isSecretMissing = reason.includes('ANALYTICS_PSEUDONYM_PEPPER');
      return NextResponse.json(
        { ok: false, error: isSecretMissing
          ? 'Authenticated analytics is not configured.'
          : 'Your sign-in session is invalid, expired, or revoked. Please sign in again.' },
        { status: isSecretMissing ? 503 : 401, headers: NO_STORE_HEADERS }
      );
    }
  }

  try {
    const result = await ingestAnalyticsBatch(body, authStudent);
    return NextResponse.json(result, { status: 200, headers: NO_STORE_HEADERS });
  } catch (err: unknown) {
    const isDbMissing = err instanceof Error && err.name === 'AnalyticsDatabaseUnavailableError';
    return NextResponse.json(
      { ok: false, error: isDbMissing
        ? 'Learning analytics storage is temporarily unavailable.'
        : 'The learning event could not be recorded. Please try again.' },
      { status: isDbMissing ? 503 : 400, headers: NO_STORE_HEADERS }
    );
  }
}
