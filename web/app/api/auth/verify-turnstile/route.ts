import { NextRequest, NextResponse } from 'next/server';
import { readEnvVar } from '../../../../lib/edgeEnv';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { verifyTurnstileToken } from '../../../../lib/turnstileServer';

export const runtime = 'edge';

const turnstileLimiter = new BoundedRateLimiter(60_000, 20);
const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req.headers);
    if (!turnstileLimiter.check(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Too many security verification attempts. Please wait a minute and try again.',
        },
        { status: 429, headers: NO_STORE_HEADERS }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, error: 'Invalid verification request.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const bodyObj = body as Record<string, unknown>;
    const token = bodyObj.token ?? bodyObj['cf-turnstile-response'];
    const action = bodyObj.action;

    const requestHost =
      req.headers.get('x-forwarded-host') ||
      req.headers.get('host') ||
      (() => {
        try {
          return new URL(req.url).host;
        } catch {
          return null;
        }
      })();

    const result = await verifyTurnstileToken({
      token,
      action,
      clientIp,
      requestHost,
      secretKey: readEnvVar('TURNSTILE_SECRET_KEY'),
      allowedHostnamesEnv: readEnvVar('ALLOWED_TURNSTILE_HOSTNAMES'),
      appUrlEnv: readEnvVar('NEXT_PUBLIC_APP_URL'),
    });

    if (result.success) {
      return NextResponse.json({ success: true }, { headers: NO_STORE_HEADERS });
    }

    return NextResponse.json(
      {
        success: false,
        error: result.error || 'Bot verification failed. Please try again.',
        ...(result.errorCodes ? { errorCodes: result.errorCodes } : {}),
      },
      { status: result.status, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: 'Security verification request encountered an error.',
      },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
