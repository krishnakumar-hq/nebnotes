import { NextRequest, NextResponse } from 'next/server';
import {
  FirebaseSessionStatusUnavailableError,
  verifyFirebaseIdToken,
} from '../../../../lib/firebaseServerAuth';
import { deriveStudentKey } from '../../../../lib/analytics/pseudonym';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';

const bootstrapLimiter = new BoundedRateLimiter(60_000, 40);
const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: NO_STORE_HEADERS });
}

/**
 * Before a missing Firebase profile may be created with accountStatus='active',
 * confirm that the matching server-side student record is not suspended or
 * deleted. A missing D1 row follows the existing new/untouched-account policy;
 * an existing restrictive row always wins.
 */
export async function GET(req: NextRequest) {
  if (!bootstrapLimiter.check(getClientIp(req.headers))) {
    return error('Too many requests. Please retry shortly.', 429);
  }

  const authorization = req.headers.get('authorization') || '';
  const bearer = authorization.match(/^Bearer\s+([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/);
  if (!bearer) return error('Authentication required.', 401);

  let identity: Awaited<ReturnType<typeof verifyFirebaseIdToken>>;
  try {
    identity = await verifyFirebaseIdToken(bearer[1]);
  } catch (err) {
    if (err instanceof FirebaseSessionStatusUnavailableError) {
      return error('Student account status could not be confirmed. Please retry shortly.', 503);
    }
    return error('Your authentication session is invalid or expired. Please sign in again.', 401);
  }

  let studentKey: string;
  try {
    studentKey = await deriveStudentKey(identity.uid, req.headers, req.url);
  } catch {
    return error('Student account status could not be confirmed. Please retry shortly.', 503);
  }

  const db = getAnalyticsDb();
  if (!db) return error('Student account status could not be confirmed. Please retry shortly.', 503);

  try {
    const row = await db
      .prepare('SELECT account_status, deleted_at FROM analytics_users WHERE student_key = ?1 LIMIT 1')
      .bind(studentKey)
      .first<{ account_status?: string | null; deleted_at?: string | null }>();

    if (row) {
      if (row.deleted_at !== null && row.deleted_at !== undefined) {
        return error('Access to this student account has been suspended. Contact NEB Notes Nepal support.', 403);
      }
      if (typeof row.account_status !== 'string' || !row.account_status.trim()) {
        return error('Student account status is invalid and cannot be confirmed.', 503);
      }
      if (row.account_status !== 'active') {
        if (['deactivated', 'deleted', 'suspended'].includes(row.account_status)) {
          return error('Access to this student account has been suspended. Contact NEB Notes Nepal support.', 403);
        }
        return error('Student account status is invalid and cannot be confirmed.', 503);
      }
    }

    return NextResponse.json({ allowed: true }, { status: 200, headers: NO_STORE_HEADERS });
  } catch {
    return error('Student account status could not be confirmed. Please retry shortly.', 503);
  }
}
