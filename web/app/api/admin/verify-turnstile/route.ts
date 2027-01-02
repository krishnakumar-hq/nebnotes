import { NextRequest, NextResponse } from 'next/server';
import { readEnvVar } from '../../../../lib/edgeEnv';
import { getClientIp } from '../../../../lib/securityUtils';
import { checkSharedRateLimit } from '../../../../lib/sharedRateLimit';
import { verifyTurnstileToken } from '../../../../lib/turnstileServer';

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 20;
const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

function sameOriginRequest(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  return !origin || origin === new URL(req.url).origin;
}

/**
 * Pre-authentication anti-bot check for the Admin Portal only.
 * It does not establish an administrator session; Firebase sign-in and
 * /api/admin/verify still enforce the primary-owner identity.
 */
export async function POST(req: NextRequest) {
  if (!sameOriginRequest(req)) {
    return NextResponse.json(
      { success: false, error: 'Cross-origin security verification rejected.' },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const clientIp = getClientIp(req.headers);
    let rateLimit;
    try {
      rateLimit = await checkSharedRateLimit({
        scope: 'admin-turnstile-verification',
        identity: clientIp,
        limit: RATE_MAX_REQUESTS,
        windowMs: RATE_WINDOW_MS,
      });
    } catch (error) {
      console.error('Admin Turnstile shared rate limiter unavailable:', error);
      return NextResponse.json(
        { success: false, error: 'Security verification is temporarily unavailable.' },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: 'Too many security verification attempts. Please wait a minute and try again.',
        },
        {
          status: 429,
          headers: {
            ...NO_STORE_HEADERS,
            'Retry-After': String(rateLimit.retryAfterSeconds),
          },
        }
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
    if (typeof token !== 'string' || !token.trim() || bodyObj.action !== 'login') {
      return NextResponse.json(
        { success: false, error: 'A valid Admin Login security challenge is required.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const email = typeof bodyObj.email === 'string' ? bodyObj.email.trim().toLowerCase() : '';
    if (email && (email.length > 254 || !email.includes('@'))) {
      return NextResponse.json({ success: false, error: 'Invalid security verification request.' }, { status: 400, headers: NO_STORE_HEADERS });
    }
    try {
      // This endpoint is reached before the Firebase client SDK sign-in call,
      // so it can throttle application-controlled sign-in starts, not observe
      // the eventual password result. The identity bucket includes the
      // Cloudflare IP to avoid locking the same account for users on other IPs.
      const [identityAttempt, ipAttempts] = await Promise.all([
        email
          ? checkSharedRateLimit({
              scope: 'admin-login-start-identity-ip',
              identity: `${clientIp}:${email}`,
              limit: 5,
              windowMs: 15 * 60_000,
            })
          : Promise.resolve({ allowed: true, retryAfterSeconds: 1 }),
        checkSharedRateLimit({
          scope: 'admin-login-start-ip',
          identity: clientIp,
          limit: 20,
          windowMs: 15 * 60_000,
        }),
      ]);
      if (!identityAttempt.allowed || !ipAttempts.allowed) {
        const retryAfter = Math.max(identityAttempt.retryAfterSeconds, ipAttempts.retryAfterSeconds);
        return NextResponse.json(
          { success: false, error: 'Too many sign-in attempts. Please wait before trying again.' },
          { status: 429, headers: { ...NO_STORE_HEADERS, 'Retry-After': String(retryAfter) } }
        );
      }
    } catch {
      return NextResponse.json(
        { success: false, error: 'Security verification is temporarily unavailable.' },
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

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
      action: 'login',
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
      { success: false, error: 'Security verification request encountered an error.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
