import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { deriveStudentKey } from '../../../../lib/analytics/pseudonym';
import { verifyActiveStudentAccount, verifyFirebaseIdToken } from '../../../../lib/firebaseServerAuth';
import { createAdminNotification } from '../../../../lib/adminNotifications';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { contestStatusOnDate, nepalToday } from '../../../../lib/publicContests';

const limiter = new BoundedRateLimiter(60_000, 40);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

function parseArray(value: unknown): string[] {
  try {
    const parsed = JSON.parse(String(value || '[]'));
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch { return []; }
}
function normaliseGrade(value: unknown): string {
  const match = String(value || '').match(/(?:grade\s*)?(\d{1,2})/i);
  return match && Number(match[1]) >= 6 && Number(match[1]) <= 12 ? String(Number(match[1])) : '';
}
function normaliseStream(value: unknown): string {
  return String(value || '').trim().toLowerCase().replace(/\s+/g, '_');
}
function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: HEADERS });
}

async function authenticate(req: NextRequest) {
  const match = (req.headers.get('authorization') || '').match(/^Bearer\s+([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/);
  if (!match) return { ok: false as const, response: jsonError('Sign in to register or submit for a contest.', 401) };
  try {
    const verified = await verifyFirebaseIdToken(match[1]);
    if (!verified.emailVerified) return { ok: false as const, response: jsonError('Verify your email before entering a contest.', 403) };
    const access = await verifyActiveStudentAccount(verified.uid, req.headers, req.url);
    if (!access.authorized || !access.studentKey) return { ok: false as const, response: jsonError(access.error || 'Your student account is not currently eligible to participate.', access.status) };
    const studentKey = await deriveStudentKey(verified.uid, req.headers, req.url);
    return { ok: true as const, uid: verified.uid, studentKey };
  } catch {
    return { ok: false as const, response: jsonError('Your sign-in session could not be confirmed. Please sign in again.', 401) };
  }
}

export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) return jsonError('Too many requests.', 429);
  const auth = await authenticate(req);
  if (!auth.ok) return auth.response;
  const db = getAnalyticsDb();
  if (!db) return jsonError('Contest storage is unavailable.', 503);
  try {
    let rows: { results?: Record<string, unknown>[] };
    let submissionMigrationPending = false;
    try {
      rows = await db.prepare(
        'SELECT p.contest_id,p.registration_status,p.submission_summary,s.submission_type,s.content,s.version,s.updated_at ' +
        'FROM contest_participants p LEFT JOIN contest_submissions s ON s.contest_id=p.contest_id AND s.student_key=p.student_key ' +
        'WHERE p.student_key=?1 ORDER BY p.updated_at DESC LIMIT 100'
      ).bind(auth.studentKey).all<Record<string, unknown>>();
    } catch {
      submissionMigrationPending = true;
      rows = await db.prepare('SELECT contest_id,registration_status,submission_summary FROM contest_participants WHERE student_key=?1 ORDER BY updated_at DESC LIMIT 100').bind(auth.studentKey).all<Record<string, unknown>>();
    }
    const participations = (rows.results || []).map((row) => ({
      contestId: String(row.contest_id), registrationStatus: String(row.registration_status), submissionSummary: String(row.submission_summary || ''),
      submissionType: row.submission_type ? String(row.submission_type) : null, submissionContent: row.content ? String(row.content) : '',
      submissionVersion: row.version === null || row.version === undefined ? 0 : Number(row.version), submissionUpdatedAt: row.updated_at ? String(row.updated_at) : null,
    }));
    return NextResponse.json({ participations, submissionMigrationPending }, { headers: HEADERS });
  } catch { return jsonError('Contest registrations are temporarily unavailable. Please retry later.', 503); }
}
export async function POST(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) return jsonError('Too many requests.', 429);
  const auth = await authenticate(req);
  if (!auth.ok) return auth.response;
  const db = getAnalyticsDb();
  if (!db) return jsonError('Contest storage is unavailable.', 503);

  const raw = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!raw || Array.isArray(raw)) return jsonError('Invalid request body.', 400);
  const action = raw.action === 'register' || raw.action === 'submit' ? raw.action : '';
  const contestId = typeof raw.contestId === 'string' ? raw.contestId.trim() : '';
  if (!action || !/^[a-zA-Z0-9_-]{6,80}$/.test(contestId)) return jsonError('A valid contest and action are required.', 400);

  try {
    const contest = await db.prepare(
      'SELECT id,title,eligible_grades_json,eligible_streams_json,registration_start,registration_end,start_date,end_date,status ' +
      'FROM school_contests WHERE id=?1 LIMIT 1'
    ).bind(contestId).first<Record<string, unknown>>();
    if (!contest || !['upcoming', 'active'].includes(String(contest.status))) return jsonError('This contest is not open for student participation.', 409);

    const today = nepalToday();
    const startDate = String(contest.start_date || '');
    const endDate = String(contest.end_date || '');
    const effectiveStatus = contestStatusOnDate(String(contest.status), startDate, endDate, today);
    const profile = await db.prepare(
      'SELECT grade_or_programme,stream FROM analytics_users WHERE student_key=?1 LIMIT 1'
    ).bind(auth.studentKey).first<{ grade_or_programme?: string | null; stream?: string | null }>();
    const eligibleGrades = parseArray(contest.eligible_grades_json);
    const eligibleStreams = parseArray(contest.eligible_streams_json);
    const studentGrade = normaliseGrade(profile?.grade_or_programme);
    const studentStream = normaliseStream(profile?.stream);
    if (eligibleGrades.length && (!studentGrade || !eligibleGrades.map(normaliseGrade).includes(studentGrade))) {
      return jsonError('Your current grade is not recorded as eligible for this contest. Complete your student profile or contact support.', 403);
    }
    if (eligibleStreams.length && (!studentStream || !eligibleStreams.map(normaliseStream).includes(studentStream))) {
      return jsonError('Your current stream is not recorded as eligible for this contest. Complete your student profile or contact support.', 403);
    }

    const existing = await db.prepare(
      'SELECT id,registration_status FROM contest_participants WHERE contest_id=?1 AND student_key=?2 LIMIT 1'
    ).bind(contestId, auth.studentKey).first<{ id: string; registration_status: string }>();

    if (action === 'register') {
      const registrationStart = contest.registration_start ? String(contest.registration_start) : '';
      const registrationEnd = contest.registration_end ? String(contest.registration_end) : startDate;
      if ((registrationStart && today < registrationStart) || (registrationEnd && today > registrationEnd)) {
        return jsonError('The registration window for this contest is closed.', 409);
      }
      if (existing?.registration_status === 'disqualified') return jsonError('This registration has been disqualified. Contact the contest administrator.', 403);
      if (existing) return NextResponse.json({ ok: true, alreadyRegistered: true, registrationStatus: existing.registration_status }, { headers: HEADERS });

      const now = new Date().toISOString();
      const id = 'cpart_' + crypto.randomUUID().replace(/-/g, '').slice(0, 12);
      await db.prepare(
        'INSERT INTO contest_participants(id,contest_id,student_key,student_label,grade,stream,registration_status,created_at,updated_at) ' +
        "VALUES(?1,?2,?3,'Signed-in student',?4,?5,'registered',?6,?6) ON CONFLICT(contest_id,student_key) DO NOTHING"
      ).bind(id, contestId, auth.studentKey, studentGrade || null, studentStream || null, now).run();

      const created = await db.prepare(
        'SELECT registration_status FROM contest_participants WHERE contest_id=?1 AND student_key=?2 LIMIT 1'
      ).bind(contestId, auth.studentKey).first<{ registration_status: string }>();
      if (!created || created.registration_status === 'disqualified') return jsonError('Your registration could not be completed.', 409);
      await createAdminNotification(db, {
        category: 'general',
        severity: 'info',
        title: 'New contest registration',
        message: 'A student registered for "' + String(contest.title) + '". Review the participant list in School Contests.',
        targetSection: 'contests',
        targetId: contestId,
      });
      return NextResponse.json({ ok: true, alreadyRegistered: false, registrationStatus: created.registration_status }, { headers: HEADERS });
    }

    if (today < startDate || today > endDate || effectiveStatus !== 'active') {
      return jsonError('Submissions are accepted only while the contest is active and within its published dates.', 409);
    }
    if (!existing) return jsonError('Register for this contest before submitting your work.', 409);
    if (existing.registration_status === 'disqualified') return jsonError('This registration cannot submit because it has been disqualified.', 403);

    const submissionType = raw.submissionType === 'url' ? 'url' : raw.submissionType === 'text' ? 'text' : '';
    const content = typeof raw.content === 'string' ? raw.content.trim() : '';
    if (!submissionType || content.length < 10 || content.length > 10000) {
      return jsonError('Submit text or a URL containing 10 to 10,000 characters.', 400);
    }
    if (submissionType === 'url') {
      try {
        const url = new URL(content);
        if (url.protocol !== 'https:' || url.username || url.password) throw new Error('unsafe');
      } catch {
        return jsonError('Submission links must be valid HTTPS URLs without embedded credentials.', 400);
      }
    }

    const now = new Date().toISOString();
    const submissionId = 'sub_' + crypto.randomUUID().replace(/-/g, '');
    const historyId = 'subh_' + crypto.randomUUID().replace(/-/g, '');
    const summary = content.replace(/\s+/g, ' ').slice(0, 500);
    await db.batch([
      db.prepare(
        'INSERT INTO contest_submissions(id,contest_id,student_key,submitted_by_uid,submission_type,content,version,created_at,updated_at) ' +
        'VALUES(?1,?2,?3,?4,?5,?6,1,?7,?7) ON CONFLICT(contest_id,student_key) DO UPDATE SET ' +
        'submitted_by_uid=excluded.submitted_by_uid,submission_type=excluded.submission_type,content=excluded.content,' +
        'version=contest_submissions.version+1,updated_at=excluded.updated_at'
      ).bind(submissionId, contestId, auth.studentKey, auth.uid, submissionType, content, now),
      db.prepare(
        'INSERT INTO contest_submission_history(id,contest_id,student_key,version,submission_type,content,submitted_by_uid,created_at) ' +
        'SELECT ?1,contest_id,student_key,version,submission_type,content,submitted_by_uid,updated_at ' +
        'FROM contest_submissions WHERE contest_id=?2 AND student_key=?3'
      ).bind(historyId, contestId, auth.studentKey),
      db.prepare(
        "UPDATE contest_participants SET registration_status='submitted',submission_summary=?1,updated_at=?2 " +
        'WHERE contest_id=?3 AND student_key=?4'
      ).bind(summary, now, contestId, auth.studentKey),
    ]);
    const submission = await db.prepare(
      'SELECT version FROM contest_submissions WHERE contest_id=?1 AND student_key=?2 LIMIT 1'
    ).bind(contestId, auth.studentKey).first<{ version: number }>();
    await createAdminNotification(db, {
      category: 'general',
      severity: 'info',
      title: 'New contest submission',
      message: 'A student submitted work for "' + String(contest.title) + '". Review the submission in School Contests.',
      targetSection: 'contests',
      targetId: contestId,
    });
    return NextResponse.json({ ok: true, version: Number(submission?.version || 1) }, { headers: HEADERS });
  } catch {
    return jsonError('Contest registration or submission storage is unavailable. Confirm migrations 0013 and 0018 are applied.', 503);
  }
}
