import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const token = body?.token;

    const secretKey =
      process.env.TURNSTILE_SECRET_KEY ||
      (typeof globalThis !== 'undefined' ? (globalThis as unknown as Record<string, string>).TURNSTILE_SECRET_KEY : undefined);

    // In production, strictly fail closed if the secret key is missing or unconfigured
    if (!secretKey || secretKey === 'placeholder' || secretKey.trim().length === 0) {
      if (process.env.NODE_ENV === 'production') {
        return NextResponse.json(
          { success: false, error: 'Security bot verification is unavailable. Please try again later.' },
          { status: 503 }
        );
      }
      // Non-production local/test development bypass
      return NextResponse.json({
        success: true,
        bypassed: true,
        message: 'Turnstile challenge bypassed for non-production development.',
      });
    }

    if (!token || typeof token !== 'string' || token.trim().length === 0 || token.length > 2048) {
      return NextResponse.json(
        { success: false, error: 'Valid verification token is required.' },
        { status: 400 }
      );
    }

    // Call Cloudflare Siteverify API with a 10s timeout
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    const formData = new FormData();
    formData.append('secret', secretKey);
    formData.append('response', token.trim());

    const clientIp = req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    if (clientIp) {
      formData.append('remoteip', clientIp);
    }

    let verifyRes: Response;
    try {
      verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        body: formData,
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!verifyRes.ok) {
      return NextResponse.json(
        { success: false, error: 'Unable to reach security verification servers. Please try again.' },
        { status: 502 }
      );
    }

    const outcome = await verifyRes.json();

    if (outcome.success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json(
        {
          success: false,
          error: 'Bot verification failed. Please try the challenge again.',
          errorCodes: outcome['error-codes'] || [],
        },
        { status: 403 }
      );
    }
  } catch (err: unknown) {
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    return NextResponse.json(
      {
        success: false,
        error: isTimeout
          ? 'Security verification server timed out. Please retry.'
          : 'Security verification request encountered an error.',
      },
      { status: isTimeout ? 504 : 500 }
    );
  }
}
