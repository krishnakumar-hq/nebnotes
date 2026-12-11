import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminRequest } from '../../../../lib/firebaseServerAuth';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';

export const runtime = 'edge';

const adminVerifyLimiter = new BoundedRateLimiter(60_000, 30);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

async function handleVerify(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!adminVerifyLimiter.check(ip)) {
    return NextResponse.json(
      { authorized: false, error: 'Too many verification requests. Please wait a moment.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const auth = await verifyAdminRequest(req.headers);
  if (!auth.authorized) {
    return NextResponse.json(
      { authorized: false, error: auth.error || 'Unauthorized' },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(
    {
      authorized: true,
      uid: auth.uid,
      email: auth.email,
      role: 'admin',
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function GET(req: NextRequest) {
  return handleVerify(req);
}

export async function POST(req: NextRequest) {
  return handleVerify(req);
}
