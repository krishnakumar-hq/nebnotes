import { NextRequest, NextResponse } from 'next/server';
import { checkSharedRateLimit } from '../../../lib/sharedRateLimit';
import { getAnalyticsDb } from '../../../lib/analytics/d1Client';
import { readPlatformSettingsGroup } from '../../../lib/platformSettings';
import { FirebaseSessionStatusUnavailableError, verifyFirebaseIdToken } from '../../../lib/firebaseServerAuth';
import { deriveStudentKey } from '../../../lib/analytics/pseudonym';
import { getClientIp } from '../../../lib/securityUtils';
import { readEnvVar } from '../../../lib/edgeEnv';
import { verifyTurnstileToken } from '../../../lib/turnstileServer';
import { deliverSupportEmail } from '../../../lib/supportEmail';


const ALLOWED_FEEDBACK_TYPES = [
  'Website suggestion',
  'Incorrect answer or study material',
  'Missing notes or content',
  'Technical issue',
  'General question',
  'Other',
] as const;

type FeedbackType = (typeof ALLOWED_FEEDBACK_TYPES)[number];

const DEFAULT_RECIPIENT_EMAIL = 'nebnotes1@gmail.com';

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
    const declaredLength = Number(req.headers.get('content-length') || '0');
    if (declaredLength > 12_288) {
      return NextResponse.json({ success: false, error: 'payload_too_large', message: 'The report is too large. Please shorten it and retry.' }, { status: 413 });
    }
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

    let rawText = '';
    const reader = req.body?.getReader();
    if (!reader) {
      return NextResponse.json(
        { success: false, error: 'invalid_json', message: 'A JSON request body is required.' },
        { status: 400 }
      );
    }
    const decoder = new TextDecoder();
    let bodyBytes = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        bodyBytes += value.byteLength;
        if (bodyBytes > 12_288) {
          await reader.cancel().catch(() => undefined);
          return NextResponse.json(
            { success: false, error: 'payload_too_large', message: 'The report is too large. Please shorten it and retry.' },
            { status: 413 }
          );
        }
        rawText += decoder.decode(value, { stream: true });
      }
      rawText += decoder.decode();
    } catch {
      return NextResponse.json(
        { success: false, error: 'invalid_json', message: 'The request body could not be read. Please retry.' },
        { status: 400 }
      );
    }

    let body: unknown = null;
    try {
      body = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { success: false, error: 'invalid_json', message: 'Invalid JSON request body.' },
        { status: 400 }
      );
    }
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
      (raw.honeypot !== undefined && typeof raw.honeypot !== 'string') ||
      (raw.idempotencyKey !== undefined && typeof raw.idempotencyKey !== 'string')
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
    const suppliedRequestKey = typeof raw.idempotencyKey === 'string' ? raw.idempotencyKey.trim() : '';
    if (suppliedRequestKey && !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(suppliedRequestKey)) {
      return NextResponse.json({ success: false, error: 'invalid_idempotency_key', message: 'The support request could not be safely identified. Please retry.' }, { status: 400 });
    }
    const createRequestKey = suppliedRequestKey || crypto.randomUUID();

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

    // Central source of truth: every accepted report is written to D1 and
    // appears in the existing Admin Student Support Centre and notification feed.
    const db = getAnalyticsDb();
    if (!db) {
      return NextResponse.json(
        { success: false, error: 'support_storage_unavailable', message: 'The report service is temporarily unavailable. Please retry shortly.' },
        { status: 503 }
      );
    }

    let studentKey = `guest_${createRequestKey.replace(/-/g, '').toLowerCase()}`;
    let studentLabel = cleanName || 'Website visitor';
    let studentUid: string | null = null;
    let verifiedStudentEmail: string | null = null;
    const authorization = req.headers.get('authorization') || '';
    if (authorization.trim()) {
      const match = authorization.match(/^Bearer\s+([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/);
      if (!match) {
        return NextResponse.json({ success: false, error: 'invalid_session', message: 'Your sign-in session is invalid. Sign in again or submit the report without an account.' }, { status: 401 });
      }
      let identity;
      try {
        identity = await verifyFirebaseIdToken(match[1]);
      } catch (error) {
        if (error instanceof FirebaseSessionStatusUnavailableError) {
          return NextResponse.json({
            success: false,
            error: 'auth_status_unavailable',
            message: 'Sign-in validation is temporarily unavailable. Your session has not been rejected. Please retry.',
          }, { status: 503 });
        }
        return NextResponse.json({
          success: false,
          error: 'invalid_token',
          message: 'Your sign-in session has expired or is no longer valid. Refresh your session and retry.',
        }, { status: 401 });
      }
      if (!identity.emailVerified) {
        return NextResponse.json({ success: false, error: 'email_not_verified', message: 'Verify your account email before sending an authenticated report.' }, { status: 403 });
      }
      // Support and appeal submissions remain available to suspended students.
      // This endpoint records a report; it does not grant access to study APIs.
      try {
        studentKey = await deriveStudentKey(identity.uid, req.headers, req.url);
        studentUid = identity.uid;
        verifiedStudentEmail = identity.emailVerified && typeof identity.email === 'string' && emailRegex.test(identity.email.trim())
          ? identity.email.trim().toLowerCase()
          : null;
      } catch {
        return NextResponse.json({ success: false, error: 'account_reference_unavailable', message: 'Your report could not be linked to your account right now. Please retry or submit without signing in.' }, { status: 503 });
      }
      studentLabel = cleanName || 'Signed-in student';
    }

    const requestSuffix = createRequestKey.replace(/-/g, '').toLowerCase();
    const ticketId = `tkt_${requestSuffix}`;
    const messageId = `msg_${requestSuffix}`;
    const notificationId = `ntf_${requestSuffix}`;
    const studentNotificationId = `sntf_${requestSuffix}`;
    const emailOutboxId = `semail_${requestSuffix}`;
    const now = new Date().toISOString();
    const category = ({
      'Website suggestion': 'website_suggestion',
      'Incorrect answer or study material': 'incorrect_answer',
      'Missing notes or content': 'missing_content',
      'Technical issue': 'technical_issue',
      'General question': 'general_question',
      Other: 'other',
    } as const)[cleanFeedbackType as FeedbackType];
    const severity = cleanFeedbackType === 'Technical issue' || cleanFeedbackType === 'Incorrect answer or study material'
      ? 'warning'
      : 'info';

    try {
      const statements = [
        db.prepare(
          `INSERT OR IGNORE INTO student_support_tickets(
             id,student_key,student_label,subject,category,priority,status,
             assigned_to_uid,assigned_to_email,created_at,updated_at,
             student_email,create_request_key
           ) VALUES(?1,?2,?3,?4,?5,'normal','open',NULL,NULL,?6,?6,?7,?8)`
        ).bind(ticketId, studentKey, studentLabel.slice(0, 120), cleanSubject, category, now, verifiedStudentEmail, createRequestKey),
        db.prepare(
          `INSERT OR IGNORE INTO student_support_messages(
             id,ticket_id,sender_type,sender_uid,sender_label,body,created_at,idempotency_key
           ) VALUES(?1,?2,'student',?3,?4,?5,?6,?7)`
        ).bind(messageId, ticketId, studentUid, studentLabel.slice(0, 120), cleanMessage, now, createRequestKey),
        db.prepare(
          `INSERT OR IGNORE INTO student_support_ticket_history(
             id,ticket_id,actor_uid,actor_type,action,from_status,to_status,message_id,created_at
           ) VALUES(?1,?2,?3,'system','created',NULL,'open',?4,?5)`
        ).bind(`hist_${requestSuffix}`,ticketId,studentUid,messageId,now),
        db.prepare(
          `INSERT OR IGNORE INTO admin_notifications(
             id,category,severity,title,message,target_section,target_id,is_read,created_at
           ) VALUES(?1,'support',?2,?3,?4,'students',?5,0,?6)`
        ).bind(
          notificationId,
          severity,
          `New student report: ${cleanSubject.slice(0, 120)}`,
          `Category: ${cleanFeedbackType}\\nTicket: ${ticketId}\\nFrom: ${studentLabel.slice(0, 120)}\\nOpen Students → Support to read the full report.`,
          ticketId,
          now
        ),
      ];
      if (studentUid) {
        statements.push(db.prepare(
          `INSERT OR IGNORE INTO student_support_notifications(
             id,student_key,ticket_id,event_type,title,message,read_at,created_at
           ) VALUES(?1,?2,?3,'ticket_created','Support request received',?4,NULL,?5)`
        ).bind(studentNotificationId, studentKey, ticketId, `Your support request “${cleanSubject.slice(0, 120)}” was saved. Reference: ${ticketId}.`, now));
      }
      if (verifiedStudentEmail) {
        statements.push(db.prepare(
          `INSERT OR IGNORE INTO support_email_outbox(
             id,event_key,event_type,ticket_id,recipient_email,ticket_status_snapshot,status,attempt_count,created_at,updated_at
           ) VALUES(?1,?2,'ticket_created',?3,?4,'open','pending',0,?5,?5)`
        ).bind(emailOutboxId, `ticket-created/${ticketId}`, ticketId, verifiedStudentEmail, now));
      }
      await db.batch(statements);

      const persistedTicket = await db.prepare(
        'SELECT student_key,subject,category FROM student_support_tickets WHERE id=?1 LIMIT 1'
      ).bind(ticketId).first<{ student_key: string; subject: string; category: string }>();
      const persistedMessage = await db.prepare(
        'SELECT body,ticket_id,sender_type,sender_uid,idempotency_key FROM student_support_messages WHERE id=?1 AND ticket_id=?2 LIMIT 1'
      ).bind(messageId, ticketId).first<{body:string;ticket_id:string;sender_type:string;sender_uid:string|null;idempotency_key:string|null}>();
      if (!persistedTicket || persistedTicket.student_key !== studentKey ||
          persistedTicket.subject !== cleanSubject || persistedTicket.category !== category ||
          !persistedMessage || persistedMessage.body !== cleanMessage ||
          persistedMessage.ticket_id !== ticketId || persistedMessage.sender_type !== 'student' ||
          persistedMessage.sender_uid !== studentUid || persistedMessage.idempotency_key !== createRequestKey) {
        return NextResponse.json({ success: false, error: 'idempotency_conflict', message: 'This support request key was already used for different content or a different account. Start a new request.' }, { status: 409 });
      }
    } catch {
      return NextResponse.json(
        { success: false, error: 'support_persistence_failed', message: 'Your report could not be safely saved. Please retry.' },
        { status: 503 }
      );
    }

    const studentEmailStatus = verifiedStudentEmail
      ? await deliverSupportEmail(db, emailOutboxId)
      : 'not_available';

    // Resolve API secret from process.env (nodejs_compat) or globalThis (worker binding)
    const resendApiKey =
      process.env.RESEND_API_KEY ||
      (typeof globalThis !== 'undefined' ? (globalThis as unknown as Record<string, string>).RESEND_API_KEY : undefined);

    const platformSettings = await readPlatformSettingsGroup(getAnalyticsDb(), 'general', {
      platformName: 'NEB Notes Nepal',
      supportEmail: DEFAULT_RECIPIENT_EMAIL,
      maintenanceMode: false,
    });
    const platformName = typeof platformSettings.platformName === 'string' && platformSettings.platformName.trim().length >= 3
      ? platformSettings.platformName.trim().slice(0, 80) : 'NEB Notes Nepal';
    const recipientEmail = typeof platformSettings.supportEmail === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(platformSettings.supportEmail.trim())
      ? platformSettings.supportEmail.trim() : DEFAULT_RECIPIENT_EMAIL;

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
    const emailText = `${platformName.toUpperCase()} — NEW STUDENT FEEDBACK & SUGGESTION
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
Delivered by ${platformName} feedback system (https://nebnotes.pages.dev)`;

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
      <h2>${escapeHtml(platformName)} — Feedback Submission</h2>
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
      Official recipient: ${escapeHtml(recipientEmail)} | <a href="https://nebnotes.pages.dev" style="color: #0071E3;">NEB Notes Nepal</a>
    </div>
  </div>
</body>
</html>`;

    // D1 is the source of truth. The optional email alert is secondary;
    // its absence or failure never discards a saved support report.
    let notificationEmailSent = false;
    if (resendApiKey) {
      const emailPayload: Record<string, unknown> = {
        from: fromEmail,
        to: [recipientEmail],
        subject: `[NEB Notes - ${cleanFeedbackType}] ${cleanSubject}`,
        text: emailText + `\n\nSupport ticket: ${ticketId}`,
        html: emailHtml,
      };
      if (cleanEmail) emailPayload.reply_to = cleanEmail;
      try {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
            'Idempotency-Key': `nebnotes-support-admin/${ticketId}`,
          },
          body: JSON.stringify(emailPayload),
        });
        notificationEmailSent = resendRes.ok;
        if (!resendRes.ok) {
          const errorData = await resendRes.json().catch(() => ({}));
          console.error('Secondary support email alert failed:', errorData?.message || `HTTP ${resendRes.status}`);
        }
      } catch (error) {
        console.error('Secondary support email alert failed:', error);
      }
    }

    return NextResponse.json({
      success: true,
      ticketId,
      notificationEmailSent,
      studentEmailStatus,
      message: notificationEmailSent
        ? 'Your report has been saved and staff have also received an email alert.'
        : 'Your report has been saved and is visible to staff in the Admin Student Support Centre.',
    }, { status: 201 });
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
