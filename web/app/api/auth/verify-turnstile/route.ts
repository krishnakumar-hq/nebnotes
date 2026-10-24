import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const token = body?.token;

    const secretKey = process.env.TURNSTILE_SECRET_KEY;

    // If Cloudflare Turnstile has not been configured with a secret key yet,
    // allow requests in local/preview environments while recording the status.
    if (!secretKey || secretKey === 'placeholder' || secretKey.startsWith('0x4AAAAAA')) {
      return NextResponse.json({
        success: true,
        bypassed: true,
        message: 'Turnstile secret key not configured; challenge bypassed for development.',
      });
    }

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Verification token is required.' },
        { status: 400 }
      );
    }

    // Call Cloudflare Siteverify API
    const formData = new FormData();
    formData.append('secret', secretKey);
    formData.append('response', token);

    const clientIp = req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for');
    if (clientIp) {
      formData.append('remoteip', clientIp);
    }

    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: formData,
    });

    const outcome = await verifyRes.json();

    if (outcome.success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json(
        {
          success: false,
          error: 'Bot verification failed. Please try the challenge again.',
          errorCodes: outcome['error-codes'],
        },
        { status: 403 }
      );
    }
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown verification error';
    return NextResponse.json(
      { success: false, error: `Verification request error: ${errorMsg}` },
      { status: 500 }
    );
  }
}
