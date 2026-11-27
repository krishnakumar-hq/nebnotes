import { NextRequest, NextResponse } from 'next/server';
import { getOptionalRequestContext } from '@cloudflare/next-on-pages';
import { verifyTurnstileToken } from '../../../../lib/turnstileServer';

export const runtime = 'edge';

function readEnvVar(name: string): string | undefined {
  try {
    const ctx = getOptionalRequestContext();
    const envObj = ctx?.env as unknown as Record<string, unknown> | undefined;
    const val = envObj?.[name];
    if (typeof val === 'string' && val.trim().length > 0) {
      return val;
    }
  } catch {
    // getOptionalRequestContext throws in Node.js runtime (local dev/tests)
  }

  if (typeof process !== 'undefined' && process.env?.[name]) {
    return process.env[name];
  }

  if (typeof globalThis !== 'undefined') {
    const gVal = (globalThis as unknown as Record<string, unknown>)[name];
    if (typeof gVal === 'string') return gVal;
  }

  return undefined;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid verification request.' },
        { status: 400 }
      );
    }

    const { token, action } = body as { token?: unknown; action?: unknown };

    const clientIp =
      req.headers.get('cf-connecting-ip') ||
      req.headers.get('x-forwarded-for');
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
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      {
        success: false,
        error: result.error || 'Bot verification failed. Please try again.',
        ...(result.errorCodes ? { errorCodes: result.errorCodes } : {}),
      },
      { status: result.status }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: 'Security verification request encountered an error.',
      },
      { status: 500 }
    );
  }
}
