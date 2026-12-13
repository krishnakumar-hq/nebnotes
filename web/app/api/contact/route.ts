import { NextRequest, NextResponse } from 'next/server';
import { checkSharedRateLimit } from '../../../lib/sharedRateLimit';
import { getClientIp } from '../../../lib/securityUtils';
import { readEnvVar } from '../../../lib/edgeEnv';
import { verifyTurnstileToken } from '../../../lib/turnstileServer';

export const runtime = 'edge';

const ALLOWED_FEEDBACK_TYPES = [
  'Website suggestion',
  'Incorrect answer or study material',
  'Missing notes or content',
  'Technical issue',
  'General question',
  'Other',
] as const;

type FeedbackType = (typeof ALLOWED_FEEDBACK_TYPES)[number];

const RECIPIENT_EMAIL = 'nebnotes1@gmail.com';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req.headers);

    let rateLimit;
    try {
      rateLimit = await checkSharedRateLimit({
        scope: 'contact',
        identity: clientIp,
        limit: 5,
        windowMs: 10 * 60 * 1000,
      });
    } catch (error) {
      console.error('Contact shared rate limiter unavailable:', error);
      return NextResponse.json(
        { success: false, error: 'rate_limit_unavailable', message: 'Feedback is temporarily unavailable.' },
        { status: 503 }
      );
    }

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: 'rate_limited',
          message: 'Too many submissions received from this device. Please wait a few minutes before submitting again.',
        },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) } }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, error: 'invalid_json', message: 'Invalid request body.' },
        { status: 400 }
      );
    }

    const raw = body as Record<string, unknown>;
    if (
      (raw.name !== undefined && typeof raw.name !== 'string') ||
      (raw.email !== undefined && typeof raw.email !== 'string') ||
      typeof raw.feedbackType !== 'string' ||
      typeof raw.subject !== 'string' ||
      typeof raw.message !== 'string' ||
      (raw.wantsResponse !== undefined && typeof raw.wantsResponse !== 'boolean') ||
      (raw.honeypot !== undefined && typeof raw.honeypot !== 'string')
    ) {
      return NextResponse.json(
        { success: false, error: 'invalid_fields', message: 'Please check the submitted form fields.' },
        { status: 400 }
      );
    }
    const name = typeof raw.name === 'string' ? raw.name : '';
    const email = typeof raw.email === 'string' ? raw.email : '';
    const feedbackType = typeof raw.feedbackType === 'string' ? raw.feedbackType : '';
    const subject = typeof raw.subject === 'string' ? raw.subject : '';
    const message = typeof raw.message === 'string' ? raw.message : '';
    const wantsResponse = raw.wantsResponse === true;
    const honeypot = typeof raw.honeypot === 'string' ? raw.honeypot : '';
    const turnstileToken = raw.turnstileToken;

    // 1. Honeypot check (Spam bots automatically fill hidden fields)
    if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
      // Silently return success to mislead the spam bot without wasting resources
      return NextResponse.json({ success: true, message: 'Feedback recorded successfully.' });
    }

    // 2. Validate Feedback Type
    const cleanFeedbackType = String(feedbackType).trim();
    if (!ALLOWED_FEEDBACK_TYPES.includes(cleanFeedbackType as FeedbackType)) {
      return NextResponse.json(
        {
          success: false,
          error: 'invalid_category',
          message: 'Please select a valid feedback category from the list.',
        },
        { status: 400 }
      );
    }

    // 3. Validate Subject (strip carriage returns and newlines to prevent email header injection)
    const cleanSubject = String(subject).replace(/[\r\n]+/g, ' ').trim();
    if (cleanSubject.length < 3 || cleanSubject.length > 150) {
      return NextResponse.json(
        {
          success: false,
          error: 'invalid_subject',
          message: 'Subject must be between 3 and 150 characters.',
        },
        { status: 400 }
      );
    }

    // 4. Validate Message
    const cleanMessage = String(message).trim();
    if (cleanMessage.length < 10 || cleanMessage.length > 3000) {
      return NextResponse.json(
        {
          success: false,
          error: 'invalid_message',
          message: 'Message must be between 10 and 3,000 characters.',
        },
        { status: 400 }
      );
    }

    // 5. Validate Name (Optional, max 100 chars)
    const cleanName = String(name).trim().slice(0, 100);

    // 6. Validate Email (Required if wantsResponse is true, or if provided)
    const cleanEmail = String(email).trim().toLowerCase().slice(0, 120);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (wantsResponse && !cleanEmail) {
      return NextResponse.json(
        {
          success: false,
          error: 'email_required',
          message: 'Please provide a valid email address if you would like a reply.',
        },
        { status: 400 }
      );
    }

    if (cleanEmail && !emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        {
          success: false,
          error: 'invalid_email',
          message: 'Please provide a valid email address (e.g. yourname@example.com).',
        },
        { status: 400 }
      );
    }

    // Validate the complete request before making the external Siteverify call.
    const requestHost = req.headers.get('x-forwarded-host') || req.headers.get('host') || new URL(req.url).host;
    const verification = await verifyTurnstileToken({
      token: turnstileToken,
      action: 'contact',
      clientIp,
      requestHost,
      secretKey: readEnvVar('TURNSTILE_SECRET_KEY'),
      allowedHostnamesEnv: readEnvVar('ALLOWED_TURNSTILE_HOSTNAMES'),
      appUrlEnv: readEnvVar('NEXT_PUBLIC_APP_URL'),
    });
    if (!verification.success) {
      return NextResponse.json(
        { success: false, error: 'turnstile_failed', message: verification.error || 'Please complete the security check and try again.' },
        { status: verification.status }
      );
    }

    // Resolve API secret from process.env (nodejs_compat) or globalThis (worker binding)
    const resendApiKey =
      process.env.RESEND_API_KEY ||
      (typeof globalThis !== 'undefined' ? (globalThis as unknown as Record<string, string>).RESEND_API_KEY : undefined);

    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      (typeof globalThis !== 'undefined' ? (globalThis as unknown as Record<string, string>).CONTACT_FROM_EMAIL : undefined) ||
      'NEB Notes Nepal Feedback <onboarding@resend.dev>';

    // Format formatted time in Nepal timezone
    let nepalTimestamp = new Date().toISOString();
    try {
      nepalTimestamp = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kathmandu',
        dateStyle: 'full',
        timeStyle: 'medium',
      }).format(new Date());
    } catch {
      // fallback
    }

    // Construct plain-text email content
    const emailText = `NEB NOTES NEPAL — NEW STUDENT FEEDBACK & SUGGESTION
--------------------------------------------------
Feedback Type : ${cleanFeedbackType}
Subject       : ${cleanSubject}
Submitted At  : ${nepalTimestamp} (Nepal Time)
Sender Name   : ${cleanName || 'Not specified (Anonymous student/visitor)'}
Sender Email  : ${cleanEmail || 'None provided (No reply requested)'}
Reply Wanted  : ${wantsResponse ? 'YES — Student requested a response' : 'NO'}

MESSAGE / SUGGESTION:
--------------------------------------------------
${cleanMessage}
--------------------------------------------------
Delivered by NEB Notes Nepal feedback system (https://nebnotes.pages.dev)`;

    // Construct HTML email content
    const emailHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1D1D1F; background-color: #F5F5F7; margin: 0; padding: 24px; }
    .card { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #E5E5EA; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    .header { background: #0071E3; color: #ffffff; padding: 20px 24px; }
    .header h2 { margin: 0; font-size: 18px; font-weight: 700; }
    .header p { margin: 4px 0 0; font-size: 13px; opacity: 0.9; }
    .body { padding: 24px; }
    .badge { display: inline-block; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; background: #F0F6FE; color: #0071E3; margin-bottom: 16px; }
    .field { margin-bottom: 12px; font-size: 13px; }
    .field strong { color: #86868B; text-transform: uppercase; font-size: 11px; display: block; margin-bottom: 2px; }
    .message-box { background: #F5F5F7; border-radius: 12px; padding: 16px; margin-top: 16px; white-space: pre-wrap; font-size: 14px; color: #1D1D1F; border: 1px solid #E5E5EA; }
    .footer { padding: 16px 24px; background: #FAFAFC; border-top: 1px solid #E5E5EA; font-size: 11px; color: #86868B; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h2>NEB Notes Nepal — Feedback Submission</h2>
      <p>Submitted from website contact form</p>
    </div>
    <div class="body">
      <div class="badge">${escapeHtml(cleanFeedbackType)}</div>
      <div class="field">
        <strong>Subject</strong>
        <div style="font-size: 15px; font-weight: 600;">${escapeHtml(cleanSubject)}</div>
      </div>
      <div class="field">
        <strong>Sender Name</strong>
        <div>${cleanName ? escapeHtml(cleanName) : '<em>Anonymous</em>'}</div>
      </div>
      <div class="field">
        <strong>Sender Email</strong>
        <div>${cleanEmail ? `<a href="mailto:${encodeURIComponent(cleanEmail)}">${escapeHtml(cleanEmail)}</a>` : '<em>Not provided</em>'}</div>
      </div>
      <div class="field">
        <strong>Submitted At</strong>
        <div>${escapeHtml(nepalTimestamp)}</div>
      </div>
      <div class="field">
        <strong>Response Requested?</strong>
        <div>${wantsResponse ? '<strong>Yes</strong> (Reply to ' + escapeHtml(cleanEmail) + ')' : 'No'}</div>
      </div>
      <div class="field">
        <strong>Message / Suggestion</strong>
        <div class="message-box">${escapeHtml(cleanMessage)}</div>
      </div>
    </div>
    <div class="footer">
      Official recipient: ${RECIPIENT_EMAIL} | <a href="https://nebnotes.pages.dev" style="color: #0071E3;">NEB Notes Nepal</a>
    </div>
  </div>
</body>
</html>`;

    // 7. If Resend API Key is NOT configured, return explicit configuration status
    if (!resendApiKey) {
      return NextResponse.json(
        {
          success: false,
          error: 'config_missing',
          message:
            'Email delivery provider is not configured on this environment. Please try again later.',
          recipient: RECIPIENT_EMAIL,
          fallbackMailto: {
            to: RECIPIENT_EMAIL,
            subject: `[NEB Notes - ${cleanFeedbackType}] ${cleanSubject}`,
            body: `Feedback Type: ${cleanFeedbackType}\nFrom: ${cleanName || 'Anonymous'}\n\n${cleanMessage}`,
          },
        },
        { status: 200 }
      );
    }

    // 8. Dispatch email via Resend REST API
    const emailPayload: Record<string, unknown> = {
      from: fromEmail,
      to: [RECIPIENT_EMAIL],
      subject: `[NEB Notes - ${cleanFeedbackType}] ${cleanSubject}`,
      text: emailText,
      html: emailHtml,
    };

    if (cleanEmail) {
      emailPayload.reply_to = cleanEmail;
    }

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailPayload),
    });

    if (!resendRes.ok) {
      const errorData = await resendRes.json().catch(() => ({}));
      const errorMsg = errorData?.message || `HTTP ${resendRes.status}`;
      console.error('Resend delivery failed:', errorMsg);

      return NextResponse.json(
        {
          success: false,
          error: 'upstream_email_failed',
          message: `Email delivery failed: ${errorMsg}. Please try sending directly to ${RECIPIENT_EMAIL}.`,
          fallbackMailto: {
            to: RECIPIENT_EMAIL,
            subject: `[NEB Notes - ${cleanFeedbackType}] ${cleanSubject}`,
            body: cleanMessage,
          },
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Thank you! Your feedback has been delivered to ${RECIPIENT_EMAIL}.`,
    });
  } catch (error: unknown) {
    console.error('Contact route error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'server_error',
        message: 'An unexpected server error occurred while processing your message. Please try again later.',
      },
      { status: 500 }
    );
  }
}
