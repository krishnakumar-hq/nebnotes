import { adminStorageDiagnostic } from '../../../../lib/adminStorageDiagnostics';
import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { requirePermission, requireAdminMutation, logSecurityAudit } from '../../../../lib/rbacServer';
import { recordAdminActivity } from '../../../../lib/adminActivity';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';


const limiter = new BoundedRateLimiter(60_000, 40);
const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

const VALID_CATEGORIES = ['quiz', 'essay', 'science_olympiad', 'coding', 'math', 'debate', 'general'] as const;
const VALID_STATUSES = ['draft', 'upcoming', 'active', 'completed', 'archived'] as const;
const VALID_REG_STATUSES = ['registered', 'submitted', 'evaluated', 'disqualified'] as const;

function sanitizeText(value: unknown, maxLen: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLen) : '';
}

function parseJsonArray(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const auth = await requirePermission(req.headers, 'content.read', {
    primaryOwnerOnly: true,
    auditAction: 'admin_contests_read',
    auditTarget: '/api/admin/contests',
  });
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: NO_STORE_HEADERS });
  }

  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json({ configured: false, contests: [], participants: [] }, { status: 200, headers: NO_STORE_HEADERS });
  }

  const contestId = req.nextUrl.searchParams.get('contestId');
  const statusFilter = req.nextUrl.searchParams.get('status') || 'all';
  const search = (req.nextUrl.searchParams.get('search') || '').trim().toLowerCase();

  try {
    const rows = await db
      .prepare(
        `SELECT c.*,
                (SELECT COUNT(*) FROM contest_participants p WHERE p.contest_id = c.id) as participant_count,
                (SELECT COUNT(*) FROM contest_participants p WHERE p.contest_id = c.id AND p.is_winner = 1) as winner_count
         FROM school_contests c
         ORDER BY c.start_date DESC, c.updated_at DESC
         LIMIT 200`
      )
      .all<Record<string, unknown>>();

    let contests = (rows.results ?? []).map((r) => ({
      id: String(r.id),
      title: String(r.title),
      description: String(r.description || ''),
      category: String(r.category || 'quiz'),
      eligibleGrades: parseJsonArray(r.eligible_grades_json as string | undefined),
      eligibleStreams: parseJsonArray(r.eligible_streams_json as string | undefined),
      subjectId: r.subject_id ? String(r.subject_id) : null,
      rules: String(r.rules || ''),
      registrationStart: r.registration_start ? String(r.registration_start) : null,
      registrationEnd: r.registration_end ? String(r.registration_end) : null,
      startDate: String(r.start_date),
      endDate: String(r.end_date),
      status: String(r.status),
      participantCount: Number(r.participant_count ?? 0),
      winnerCount: Number(r.winner_count ?? 0),
      createdAt: String(r.created_at),
      updatedAt: String(r.updated_at),
    }));

    if (statusFilter !== 'all') {
      contests = contests.filter((c) => c.status === statusFilter);
    }
    if (search) {
      contests = contests.filter(
        (c) =>
          c.title.toLowerCase().includes(search) ||
          c.description.toLowerCase().includes(search) ||
          c.category.toLowerCase().includes(search)
      );
    }

    let participants: Array<Record<string, unknown>> = [];
    let submissionMigrationPending = false;
    if (contestId) {
      let partRows: { results?: Record<string, unknown>[] };
      try {
        partRows = await db.prepare(
          `SELECT p.*,s.submission_type,s.content AS submission_content,s.version AS submission_version,s.updated_at AS submission_updated_at
           FROM contest_participants p LEFT JOIN contest_submissions s ON s.contest_id=p.contest_id AND s.student_key=p.student_key
           WHERE p.contest_id = ?
           ORDER BY COALESCE(p.rank, 999999) ASC, COALESCE(p.score, -1) DESC, p.created_at ASC LIMIT 300`
        ).bind(contestId).all<Record<string, unknown>>();
      } catch {
        submissionMigrationPending = true;
        partRows = await db.prepare('SELECT * FROM contest_participants WHERE contest_id = ? ORDER BY COALESCE(rank, 999999) ASC, COALESCE(score, -1) DESC, created_at ASC LIMIT 300').bind(contestId).all<Record<string, unknown>>();
      }
      participants = (partRows.results ?? []).map((p) => ({
        id: String(p.id),
        contestId: String(p.contest_id),
        studentKey: String(p.student_key),
        studentLabel: String(p.student_label || p.student_key),
        grade: p.grade ? String(p.grade) : null,
        stream: p.stream ? String(p.stream) : null,
        registrationStatus: String(p.registration_status || 'registered'),
        submissionSummary: String(p.submission_summary || ''),
        submissionType: p.submission_type ? String(p.submission_type) : null,
        submissionContent: p.submission_content ? String(p.submission_content) : '',
        submissionVersion: p.submission_version === null || p.submission_version === undefined ? 0 : Number(p.submission_version),
        submissionUpdatedAt: p.submission_updated_at ? String(p.submission_updated_at) : null,
        score: p.score !== null && p.score !== undefined ? Number(p.score) : null,
        rank: p.rank !== null && p.rank !== undefined ? Number(p.rank) : null,
        isWinner: Boolean(Number(p.is_winner ?? 0)),
        certificateUrl: p.certificate_url ? String(p.certificate_url) : null,
        updatedAt: String(p.updated_at),
      }));
    }

    return NextResponse.json({ configured: true, contests, participants, submissionMigrationPending }, { status: 200, headers: NO_STORE_HEADERS });
  } catch (err) {
    const diagnostic = adminStorageDiagnostic(err, 'Contest');
    return NextResponse.json(diagnostic, { status: 503, headers: NO_STORE_HEADERS });
  }
}

export async function POST(req: NextRequest) {
  // Preserve the original request bytes for server-side operation binding;
  // the handler may parse req.json()/req.text() before the authorization step.
  const reauthRequest = req.clone();
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  const action = sanitizeText(body.action, 40) || 'upsert_contest';
  const auth = await requireAdminMutation(reauthRequest, action === 'upsert_contest' ? 'content.publish' : 'content.edit', {
    primaryOwnerOnly: true,
    auditAction: `admin_contests_${action}`,
    auditTarget: '/api/admin/contests',
  });
  if (!auth.authorized || !auth.uid) {
    return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: NO_STORE_HEADERS });
  }

  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json({ error: 'Analytics D1 database is unavailable.' }, { status: 503, headers: NO_STORE_HEADERS });
  }

  const now = new Date().toISOString();

  try {
    if (action === 'upsert_contest') {
      const id = sanitizeText(body.id, 80) || `cnt_${crypto.randomUUID().slice(0, 12)}`;
      const title = sanitizeText(body.title, 200);
      const description = sanitizeText(body.description, 2000);
      const category = VALID_CATEGORIES.includes(body.category as (typeof VALID_CATEGORIES)[number])
        ? (body.category as string)
        : 'quiz';
      const status = VALID_STATUSES.includes(body.status as (typeof VALID_STATUSES)[number])
        ? (body.status as string)
        : 'draft';
      const startDate = sanitizeText(body.startDate, 32);
      const endDate = sanitizeText(body.endDate, 32);

      if (!title || !startDate || !endDate) {
        return NextResponse.json({ error: 'Title, start date, and end date are required.' }, { status: 400, headers: NO_STORE_HEADERS });
      }
      if (endDate < startDate) {
        return NextResponse.json({ error: 'End date cannot precede start date.' }, { status: 400, headers: NO_STORE_HEADERS });
      }

      const eligibleGrades = Array.isArray(body.eligibleGrades)
        ? body.eligibleGrades.filter((g): g is string => typeof g === 'string').slice(0, 12)
        : [];
      const eligibleStreams = Array.isArray(body.eligibleStreams)
        ? body.eligibleStreams.filter((s): s is string => typeof s === 'string').slice(0, 8)
        : [];
      const subjectId = sanitizeText(body.subjectId, 80) || null;
      const rules = sanitizeText(body.rules, 4000);
      const registrationStart = sanitizeText(body.registrationStart, 32) || null;
      const registrationEnd = sanitizeText(body.registrationEnd, 32) || null;
      const validDate = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value) &&
        Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
      if (!validDate(startDate) || !validDate(endDate) ||
          (registrationStart && !validDate(registrationStart)) || (registrationEnd && !validDate(registrationEnd)) ||
          (registrationStart && registrationEnd && registrationEnd < registrationStart) ||
          (registrationEnd && registrationEnd > endDate)) {
        return NextResponse.json({ error: 'Enter valid dates and a registration window ending no later than the contest.' }, { status: 400, headers: NO_STORE_HEADERS });
      }

      await db
        .prepare(
          `INSERT INTO school_contests (
            id, title, description, category, eligible_grades_json, eligible_streams_json,
            subject_id, rules, registration_start, registration_end, start_date, end_date,
            status, created_by_uid, updated_by_uid, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET
            title = excluded.title,
            description = excluded.description,
            category = excluded.category,
            eligible_grades_json = excluded.eligible_grades_json,
            eligible_streams_json = excluded.eligible_streams_json,
            subject_id = excluded.subject_id,
            rules = excluded.rules,
            registration_start = excluded.registration_start,
            registration_end = excluded.registration_end,
            start_date = excluded.start_date,
            end_date = excluded.end_date,
            status = excluded.status,
            updated_by_uid = excluded.updated_by_uid,
            updated_at = excluded.updated_at`
        )
        .bind(
          id,
          title,
          description,
          category,
          JSON.stringify(eligibleGrades),
          JSON.stringify(eligibleStreams),
          subjectId,
          rules,
          registrationStart,
          registrationEnd,
          startDate,
          endDate,
          status,
          auth.uid,
          auth.uid,
          now,
          now
        )
        .run();

      await logSecurityAudit({
        actorUid: auth.uid,
        actorRole: auth.role || 'SUPER_ADMIN',
        action: 'contest_upserted',
        targetResource: `contest:${id}`,
        result: 'success',
        context: { status, category },
        ip,
      });

      await recordAdminActivity({
        sourceTool: 'admin-portal',
        actorUid: auth.uid,
        actorLabel: auth.email || auth.uid,
        actionType: 'contest_updated',
        description: `Saved school contest "${title}" (${status})`,
        recordId: id,
        recordType: 'school_contest',
        subjectOrCourse: subjectId,
        publicationStatus: status,
      });

      return NextResponse.json({ ok: true, id, status }, { status: 200, headers: NO_STORE_HEADERS });
    }

    if (action === 'upsert_participant') {
      const contestId = sanitizeText(body.contestId, 80);
      const studentKey = sanitizeText(body.studentKey, 120);
      const studentLabel = sanitizeText(body.studentLabel, 120) || studentKey;
      if (!contestId || !studentKey) {
        return NextResponse.json({ error: 'contestId and studentKey are required.' }, { status: 400, headers: NO_STORE_HEADERS });
      }

      const id = sanitizeText(body.id, 80) || `cpart_${crypto.randomUUID().slice(0, 12)}`;
      const grade = sanitizeText(body.grade, 24) || null;
      const stream = sanitizeText(body.stream, 32) || null;
      const registrationStatus = VALID_REG_STATUSES.includes(body.registrationStatus as (typeof VALID_REG_STATUSES)[number])
        ? (body.registrationStatus as string)
        : 'registered';
      const submissionSummary = sanitizeText(body.submissionSummary, 500);
      const score = typeof body.score === 'number' && Number.isFinite(body.score) ? body.score : null;
      const rank = typeof body.rank === 'number' && Number.isInteger(body.rank) && body.rank > 0 ? body.rank : null;
      const isWinner = body.isWinner ? 1 : 0;
      const certificateUrl = sanitizeText(body.certificateUrl, 300) || null;

      await db
        .prepare(
          `INSERT INTO contest_participants (
            id, contest_id, student_key, student_label, grade, stream,
            registration_status, submission_summary, score, rank, is_winner,
            certificate_url, evaluated_by_uid, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(contest_id, student_key) DO UPDATE SET
            student_label = excluded.student_label,
            grade = excluded.grade,
            stream = excluded.stream,
            registration_status = excluded.registration_status,
            submission_summary = excluded.submission_summary,
            score = excluded.score,
            rank = excluded.rank,
            is_winner = excluded.is_winner,
            certificate_url = excluded.certificate_url,
            evaluated_by_uid = excluded.evaluated_by_uid,
            updated_at = excluded.updated_at`
        )
        .bind(
          id,
          contestId,
          studentKey,
          studentLabel,
          grade,
          stream,
          registrationStatus,
          submissionSummary,
          score,
          rank,
          isWinner,
          certificateUrl,
          auth.uid,
          now,
          now
        )
        .run();

      await recordAdminActivity({
        sourceTool: 'admin-portal',
        actorUid: auth.uid,
        actorLabel: auth.email || auth.uid,
        actionType: 'contest_updated',
        description: `Updated contest participant ${studentLabel} (${registrationStatus})`,
        recordId: contestId,
        recordType: 'contest_participant',
      });

      return NextResponse.json({ ok: true, id }, { status: 200, headers: NO_STORE_HEADERS });
    }

    return NextResponse.json({ error: 'Unsupported contest action.' }, { status: 400, headers: NO_STORE_HEADERS });
  } catch (err) {
    const diagnostic = adminStorageDiagnostic(err, 'Contest');
    return NextResponse.json(diagnostic, { status: 503, headers: NO_STORE_HEADERS });
  }
}
