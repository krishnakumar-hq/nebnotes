import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { recordAdminActivity } from '../../../../lib/adminActivity';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';

export const runtime = 'edge';

const reviewsLimiter = new BoundedRateLimiter(60_000, 40);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

function makeId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `sub_${crypto.randomUUID()}`;
  }
  return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!reviewsLimiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const auth = await requirePermission(req.headers, 'content.read', {
    primaryOwnerOnly: true,
    auditAction: 'content_reviews_list',
    auditTarget: '/api/admin/content-reviews',
  });
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.error || 'Forbidden', code: auth.code },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json({ configured: false, migrationRequired: true, submissions: [] }, { status: 200, headers: NO_STORE_HEADERS });
  }

  try {
    const res = await db
      .prepare(
        `SELECT id, title, education_level, subject_or_course, resource_type, status,
                author_uid, reviewer_uid, review_comment, created_at, updated_at
         FROM content_submissions ORDER BY updated_at DESC LIMIT 100`
      )
      .all<Record<string, unknown>>();

    return NextResponse.json(
      { configured: true, migrationRequired: false, submissions: res.results ?? [] },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { configured: true, migrationRequired: true, submissions: [] },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!reviewsLimiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE_HEADERS });
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400, headers: NO_STORE_HEADERS });
  }

  const raw = body as Record<string, unknown>;
  const action = typeof raw.action === 'string' ? raw.action : 'submit';

  if (action === 'submit') {
    const auth = await requirePermission(req.headers, 'content.create', {
      primaryOwnerOnly: true,
      requireReauth: true,
      auditAction: 'content_submission_create',
      auditTarget: '/api/admin/content-reviews',
    });
    if (!auth.authorized || !auth.uid || !auth.role) {
      return NextResponse.json(
        { error: auth.error || 'Forbidden', code: auth.code },
        { status: auth.status, headers: NO_STORE_HEADERS }
      );
    }

    const title = typeof raw.title === 'string' ? raw.title.trim().slice(0, 200) : '';
    const educationLevel = raw.educationLevel === 'bachelors' ? 'bachelors' : 'school';
    const subjectOrCourse = typeof raw.subjectOrCourse === 'string' ? raw.subjectOrCourse.trim().slice(0, 80) : '';
    const resourceType = typeof raw.resourceType === 'string' ? raw.resourceType.trim().slice(0, 40) : 'notes';
    const status = raw.status === 'draft' ? 'draft' : 'pending_review';

    if (!title || !subjectOrCourse) {
      return NextResponse.json({ error: 'Title and subject/course are required.' }, { status: 400, headers: NO_STORE_HEADERS });
    }

    const db = getAnalyticsDb();
    if (!db) {
      return NextResponse.json({ error: 'Database unavailable.' }, { status: 503, headers: NO_STORE_HEADERS });
    }

    const id = makeId();
    const nowIso = new Date().toISOString();
    await db
      .prepare(
        `INSERT INTO content_submissions (
          id, title, education_level, subject_or_course, resource_type, status, author_uid, created_at, updated_at
        ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?8)`
      )
      .bind(id, title, educationLevel, subjectOrCourse, resourceType, status, auth.uid, nowIso)
      .run();

    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: 'content_submission_create',
      targetResource: `content_submissions/${id}`,
      result: 'success',
      context: { educationLevel, subjectOrCourse, status },
      ip,
    });

    await recordAdminActivity({
      sourceTool: 'admin-portal',
      actorUid: auth.uid,
      actorLabel: auth.email || auth.uid,
      actionType: 'submitted_for_review',
      description: `Submitted "${title}" for editorial review`,
      recordId: id,
      recordType: resourceType,
      subjectOrCourse,
      publicationStatus: status,
    });

    return NextResponse.json({ ok: true, id, status }, { status: 200, headers: NO_STORE_HEADERS });
  }

  if (action === 'review') {
    const targetStatus = typeof raw.status === 'string' ? raw.status : '';
    const requiredPerm = targetStatus === 'published' ? 'content.publish' : 'content.review';

    const auth = await requirePermission(req.headers, requiredPerm, {
      primaryOwnerOnly: true,
      requireReauth: true,
      auditAction: 'content_submission_review',
      auditTarget: '/api/admin/content-reviews',
    });
    if (!auth.authorized || !auth.uid || !auth.role) {
      return NextResponse.json(
        { error: auth.error || 'Forbidden', code: auth.code },
        { status: auth.status, headers: NO_STORE_HEADERS }
      );
    }

    const id = typeof raw.id === 'string' ? raw.id.trim() : '';
    const comment = typeof raw.comment === 'string' ? raw.comment.trim().slice(0, 500) : null;
    if (!id || !['approved', 'rejected', 'revision_requested', 'published'].includes(targetStatus)) {
      return NextResponse.json({ error: 'Valid submission id and review status are required.' }, { status: 400, headers: NO_STORE_HEADERS });
    }

    const db = getAnalyticsDb();
    if (!db) {
      return NextResponse.json({ error: 'Database unavailable.' }, { status: 503, headers: NO_STORE_HEADERS });
    }

    const nowIso = new Date().toISOString();
    await db
      .prepare(
        `UPDATE content_submissions
         SET status = ?1, reviewer_uid = ?2, review_comment = COALESCE(?3, review_comment), updated_at = ?4
         WHERE id = ?5`
      )
      .bind(targetStatus, auth.uid, comment, nowIso, id)
      .run();

    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: `content_submission_${targetStatus}`,
      targetResource: `content_submissions/${id}`,
      result: 'success',
      ip,
    });

    await recordAdminActivity({
      sourceTool: 'admin-portal',
      actorUid: auth.uid,
      actorLabel: auth.email || auth.uid,
      actionType: 'reviewed',
      description: `Editorial decision "${targetStatus}" on ${id}${comment ? `: ${comment.slice(0, 80)}` : ''}`,
      recordId: id,
      recordType: 'content_submission',
      publicationStatus: targetStatus,
    });

    return NextResponse.json({ ok: true, id, status: targetStatus }, { status: 200, headers: NO_STORE_HEADERS });
  }

  return NextResponse.json({ error: 'Unsupported action.' }, { status: 400, headers: NO_STORE_HEADERS });
}
