import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { logSecurityAudit, requirePermission, requireAdminMutation } from '../../../../lib/rbacServer';
import { recordAdminActivity } from '../../../../lib/adminActivity';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { createSecureId } from '../../../../lib/secureIds';


const reviewsLimiter = new BoundedRateLimiter(60_000, 40);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

function isMissingContentSubmissionsTable(error: unknown): boolean {
  const message = (error instanceof Error ? error.message : String(error)).toLowerCase();
  return message.includes('no such table: content_submissions') ||
    message.includes('no such table: main.content_submissions');
}

function makeId(): string {
  return createSecureId('sub');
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
    return NextResponse.json({
      error: 'ANALYTICS_DB is not available to the editorial review API.',
      code: 'ANALYTICS_DB_UNAVAILABLE',
    }, { status: 503, headers: NO_STORE_HEADERS });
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
  } catch (error) {
    if (isMissingContentSubmissionsTable(error)) {
      return NextResponse.json({
        error: 'The editorial submission registry is missing. Apply existing migration 0004_rbac_and_audit_logs.sql to the ANALYTICS_DB database used by this deployment.',
        code: 'CONTENT_REVIEW_MIGRATION_REQUIRED',
        migrationRequired: true,
        requiredMigration: '0004_rbac_and_audit_logs.sql',
      }, { status: 503, headers: NO_STORE_HEADERS });
    }
    console.error('[admin/content-reviews] Failed to read editorial submission registry.', {
      message: error instanceof Error ? error.message.slice(0, 300) : 'Unknown error',
    });
    return NextResponse.json({
      error: 'Editorial submissions could not be loaded from ANALYTICS_DB. No records were changed.',
      code: 'CONTENT_REVIEW_STORAGE_UNAVAILABLE',
    }, { status: 503, headers: NO_STORE_HEADERS });
  }
}

export async function POST(req: NextRequest) {
  // Preserve the original request bytes for server-side operation binding;
  // the handler may parse req.json()/req.text() before the authorization step.
  const reauthRequest = req.clone();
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
    const auth = await requireAdminMutation(reauthRequest, 'content.create', {
      primaryOwnerOnly: true,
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

    const auth = await requireAdminMutation(reauthRequest, requiredPerm, {
      primaryOwnerOnly: true,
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
    const source = raw.source === 'school' ? 'school' : 'submission';
    if (!id || !['approved', 'rejected', 'revision_requested', 'published'].includes(targetStatus)) {
      return NextResponse.json({ error: 'Valid content id and review status are required.' }, { status: 400, headers: NO_STORE_HEADERS });
    }

    const db = getAnalyticsDb();
    if (!db) {
      return NextResponse.json({ error: 'Database unavailable.' }, { status: 503, headers: NO_STORE_HEADERS });
    }

    const nowIso = new Date().toISOString();

    if (source === 'school') {
      const current = await db.prepare('SELECT * FROM managed_site_content WHERE id = ?1 LIMIT 1')
        .bind(id).first<Record<string, unknown>>();
      if (!current) return NextResponse.json({ error: 'Managed content was not found.' }, { status: 404, headers: NO_STORE_HEADERS });
      const currentVersion = Number(current.version);
      if (!Number.isInteger(raw.version) || Number(raw.version) !== currentVersion) {
        return NextResponse.json({ error: 'This content changed after the review list was loaded. Refresh the queue and review the latest version.', code: 'STALE_VERSION' }, { status: 409, headers: NO_STORE_HEADERS });
      }
      if (String(current.status) !== 'needs_review') {
        return NextResponse.json({ error: 'Only content submitted for review can be approved, returned or published.', code: 'EDITORIAL_STATE_CONFLICT' }, { status: 409, headers: NO_STORE_HEADERS });
      }

      let previousMetadata: Record<string, string | number | boolean> = {};
      try {
        const parsed = JSON.parse(String(current.metadata_json || '{}'));
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) previousMetadata = parsed;
      } catch {
        previousMetadata = {};
      }
      const alreadyApproved = previousMetadata._editorialReviewStatus === 'approved';
      if (targetStatus === 'approved' && alreadyApproved) {
        return NextResponse.json({ error: 'This item is already approved and is waiting for the separate Publish action.', code: 'ALREADY_APPROVED' }, { status: 409, headers: NO_STORE_HEADERS });
      }
      if (targetStatus === 'published' && !alreadyApproved) {
        return NextResponse.json({ error: 'Approval is required before publication. Click Approve first, then Publish Now.', code: 'EDITORIAL_APPROVAL_REQUIRED' }, { status: 409, headers: NO_STORE_HEADERS });
      }
      const nextStatus = targetStatus === 'approved' ? 'needs_review'
        : targetStatus === 'published' ? 'published'
        : targetStatus === 'revision_requested' ? 'draft'
        : 'archived';
      const nextMetadata: Record<string, string | number | boolean> = {
        ...previousMetadata,
        _editorialReviewStatus: targetStatus,
        _editorialReviewerUid: auth.uid,
        _editorialReviewedAt: nowIso,
        _editorialReviewComment: comment || '',
        _editorialChecklistScore: typeof raw.checklistScore === 'string' ? raw.checklistScore.slice(0, 20) : '',
      };
      const nextVersion = currentVersion + 1;
      const publishedAt = targetStatus === 'published' ? nowIso : null;
      const historyAction = targetStatus === 'published' ? 'published' : targetStatus === 'rejected' ? 'archived' : 'saved';
      const snapshot = {
        id, contentType: String(current.content_type), destinationType: String(current.destination_type),
        destinationId: String(current.destination_id), title: String(current.title), summary: String(current.summary || ''),
        body: String(current.body), status: nextStatus, version: nextVersion,
        updatedAt: nowIso, updatedBy: auth.email || auth.uid,
        createdAt: String(current.created_at), createdBy: String(current.created_by_email || current.created_by_uid),
        publishedAt, subtype: String(current.subtype || ''), metadata: nextMetadata,
        attachments: JSON.parse(String(current.attachments_json || '[]')),
        blocks: JSON.parse(String(current.blocks_json || '[]')),
      };
      const snapshotJson = JSON.stringify(snapshot);
      const results = await db.batch([
        db.prepare(
          `UPDATE managed_site_content
           SET status = ?1, version = version + 1, updated_by_uid = ?2, updated_by_email = ?3,
               updated_at = ?4, published_at = ?5, metadata_json = ?6
           WHERE id = ?7 AND version = ?8 AND status = 'needs_review'`
        ).bind(nextStatus, auth.uid, auth.email || null, nowIso, publishedAt, JSON.stringify(nextMetadata), id, currentVersion),
        db.prepare(
          `INSERT INTO managed_site_content_history(content_id,version,action,snapshot_json,actor_uid,actor_email,created_at)
           SELECT ?1,?2,?3,?4,?5,?6,?7
           WHERE EXISTS (SELECT 1 FROM managed_site_content WHERE id = ?1 AND version = ?2)`
        ).bind(id, nextVersion, historyAction, snapshotJson, auth.uid, auth.email || null, nowIso),
      ]);
      if (Number((results[0]?.meta as { changes?: number } | undefined)?.changes ?? 0) !== 1) {
        return NextResponse.json({ error: 'This content changed during review. Refresh and retry.', code: 'STALE_VERSION' }, { status: 409, headers: NO_STORE_HEADERS });
      }

      await logSecurityAudit({
        actorUid: auth.uid, actorRole: auth.role,
        action: `managed_site_content_review_${targetStatus}`,
        targetResource: `managed_site_content/${id}`, result: 'success',
        context: { version: nextVersion, status: nextStatus, reviewerComment: comment || '' }, ip,
      });
      await recordAdminActivity({
        sourceTool: 'admin-portal', actorUid: auth.uid, actorLabel: auth.email || auth.uid,
        actionType: targetStatus === 'published' ? 'school_published' : `school_review_${targetStatus}`,
        description: `Editorial decision "${targetStatus}" on "${String(current.title)}" (v${nextVersion})`,
        changedPaths: [`d1://managed_site_content/${id}`], recordId: id,
        recordType: String(current.content_type), subjectOrCourse: String(current.destination_id),
        publicationStatus: nextStatus,
      });
      return NextResponse.json({ ok: true, id, status: targetStatus, publicationStatus: nextStatus, version: nextVersion }, { status: 200, headers: NO_STORE_HEADERS });
    }

    // Generic content_submissions contain review metadata only; they do not contain
    // student-facing content bodies, so approving one must never masquerade as publishing it.
    if (targetStatus === 'published') {
      return NextResponse.json({ error: 'This submission is an editorial tracking record, not a managed student resource. Approve it here, then create or import the actual content in its managed editor before publishing.', code: 'SUBMISSION_HAS_NO_PUBLISHABLE_CONTENT' }, { status: 409, headers: NO_STORE_HEADERS });
    }
    const current = await db.prepare('SELECT status FROM content_submissions WHERE id = ?1 LIMIT 1')
      .bind(id).first<{ status: string }>();
    if (!current) return NextResponse.json({ error: 'Submission was not found.' }, { status: 404, headers: NO_STORE_HEADERS });
    if (!['pending_review', 'revision_requested'].includes(current.status)) {
      return NextResponse.json({ error: 'Only a submission awaiting review can receive a new editorial decision.', code: 'EDITORIAL_STATE_CONFLICT' }, { status: 409, headers: NO_STORE_HEADERS });
    }
    const updated = await db.prepare(
      `UPDATE content_submissions
       SET status = ?1, reviewer_uid = ?2, review_comment = COALESCE(?3, review_comment), updated_at = ?4
       WHERE id = ?5 AND status IN ('pending_review','revision_requested')`
    ).bind(targetStatus, auth.uid, comment, nowIso, id).run();
    if (updated.meta && typeof updated.meta.changes === 'number' && updated.meta.changes !== 1) {
      return NextResponse.json({ error: 'Submission changed during review. Refresh and retry.', code: 'EDITORIAL_STATE_CONFLICT' }, { status: 409, headers: NO_STORE_HEADERS });
    }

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
