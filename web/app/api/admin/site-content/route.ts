import { getStaticSchoolMcqs, staticSchoolSource } from '../../../../lib/staticSchoolMcqs';
import publishedMcqs from '../../../../../shared/data/publishedMcqs.json';
import { validManagedMcqMetadata } from '../../../../lib/managedSchoolMcqs';
import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { readPlatformSettingsGroup } from '../../../../lib/platformSettings';
import { logSecurityAudit, requirePermission, requireAdminMutation } from '../../../../lib/rbacServer';
import { recordAdminActivity } from '../../../../lib/adminActivity';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { safeManagedAttachments } from '../../../../lib/managedContentAttachments';
import { getMediaBucket } from '../../../../lib/mediaBucket';
import { isManagedContentType, isManagedDestination, type ManagedContentStatus } from '../../../../../shared/data/managedSiteContent';
import { safeManagedContentBlocks } from '../../../../../shared/data/managedContentBlocks';
import { STATIC_EDITOR_CONTENT_RECORDS } from '../../../../../shared/data/editorContentCatalog.generated';


const limiter = new BoundedRateLimiter(60_000, 50);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const STATUSES: readonly ManagedContentStatus[] = ['draft', 'needs_review', 'published', 'unpublished', 'archived'];

type ContentRow = {
  id: string; content_type: string; destination_type: string; destination_id: string;
  title: string; summary: string; body: string; status: ManagedContentStatus; version: number;
  subtype?: string; metadata_json?: string; attachments_json?: string; blocks_json?: string;
  updated_at: string; updated_by_email: string | null; created_at: string;
  created_by_email: string | null; published_at: string | null;
};

function jsonError(error: string, status: number, code?: string) {
  return NextResponse.json({ error, code }, { status, headers: HEADERS });
}

function clientItem(row: ContentRow) {
  return {
    id: row.id, contentType: row.content_type, destinationType: row.destination_type,
    destinationId: row.destination_id, title: row.title, summary: row.summary,
    body: row.body, status: row.status, version: row.version, updatedAt: row.updated_at,
    subtype: row.subtype || '', metadata: safeObject(row.metadata_json), attachments: safeManagedAttachments(parseJson(row.attachments_json)),
    blocks: safeManagedContentBlocks(parseJson(row.blocks_json), safeManagedAttachments(parseJson(row.attachments_json)), row.body),
    updatedBy: row.updated_by_email || 'Administrator', createdAt: row.created_at,
    createdBy: row.created_by_email || 'Administrator', publishedAt: row.published_at,
  };
}

function safeObject(value?: string): Record<string, string | number | boolean> {
  try { const parsed = JSON.parse(value || '{}'); return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}; } catch { return {}; }
}
function parseJson(value?: string): unknown {
  try { return JSON.parse(value || '[]'); } catch { return []; }
}

function itemSnapshot(item: Record<string, unknown>, version: number, uid: string, email: string | undefined, now: string) {
  return JSON.stringify({
    ...item, version, updatedAt: now, updatedBy: email || uid,
    createdAt: item.createdAt || now, createdBy: item.createdBy || email || uid,
  });
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many requests.', 429);
  const auth = await requirePermission(req.headers, 'content.read', {
    primaryOwnerOnly: true,
    auditAction: 'managed_site_content_read', auditTarget: '/api/admin/site-content',
  });
  if (!auth.authorized) return jsonError(auth.error || 'Forbidden', auth.status);
  const db = getAnalyticsDb();
  if (!db) return jsonError('Cloudflare D1 is unavailable.', 503);
  const workflowSettings = await readPlatformSettingsGroup(db, 'workflow', { defaultSortOrder: 'newest-first' });
  const sortDirection = workflowSettings.defaultSortOrder === 'oldest-first' ? 'ASC' : 'DESC';

  try {
    const searchParams = new URL(req.url).searchParams;
    const requestedId = searchParams.get('id');
    if (requestedId) {
      if (!/^[a-zA-Z0-9_-]{6,96}$/.test(requestedId)) return jsonError('Invalid content id.', 400);
      const row = await db.prepare('SELECT * FROM managed_site_content WHERE id = ?1').bind(requestedId).first<ContentRow>();
      if (!row) return jsonError('Content was not found.', 404);
      return NextResponse.json({ item: clientItem(row) }, { headers: HEADERS });
    }

    const historyId = searchParams.get('historyFor');
    if (historyId) {
      const result = await db.prepare(
        `SELECT version, action, snapshot_json, actor_email, created_at
         FROM managed_site_content_history WHERE content_id = ?1 ORDER BY version DESC LIMIT 100`
      ).bind(historyId).all<{ version: number; action: string; snapshot_json: string; actor_email: string | null; created_at: string }>();
      return NextResponse.json({ history: result.results ?? [] }, { headers: HEADERS });
    }

    const type = searchParams.get('type');
    const sourceTool = searchParams.get('sourceTool');
    const rows = sourceTool === 'python-studio-web'
      ? await db.prepare(
          `SELECT * FROM managed_site_content
           WHERE json_extract(CASE WHEN json_valid(metadata_json) THEN metadata_json ELSE '{}' END, '$.sourceTool') = ?1
           ORDER BY updated_at ${sortDirection} LIMIT 250`
        ).bind(sourceTool).all<ContentRow>()
      : type
        ? await db.prepare(
            `SELECT * FROM managed_site_content WHERE content_type = ?1 ORDER BY updated_at ${sortDirection}`
          ).bind(type).all<ContentRow>()
        : await db.prepare(
            `SELECT * FROM managed_site_content ORDER BY updated_at ${sortDirection}`
          ).all<ContentRow>();
    return NextResponse.json({ items: (rows.results ?? []).map(clientItem) }, { headers: HEADERS });
  } catch {
    return jsonError('Content storage is unavailable. Confirm D1 migration 0005 is applied.', 503);
  }
}

export async function POST(req: NextRequest) {
  // Preserve the original request bytes for server-side operation binding;
  // the handler may parse req.json()/req.text() before the authorization step.
  const reauthRequest = req.clone();
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many requests.', 429);
  const raw = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!raw || typeof raw !== 'object') return jsonError('Invalid content payload.', 400);

  const contentType = raw.contentType;
  if (!isManagedContentType(contentType)) return jsonError('Unsupported content type.', 400);
  const destinationType = raw.destinationType;
  const destinationId = raw.destinationId;
  if (!isManagedDestination(contentType, destinationType, destinationId)) {
    return jsonError('The selected content destination is not a registered route for this content type.', 400);
  }
  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  const summary = typeof raw.summary === 'string' ? raw.summary.trim() : '';
  const body = typeof raw.body === 'string' ? raw.body.trim() : '';
  const subtype = typeof raw.subtype === 'string' ? raw.subtype.trim().slice(0, 80) : '';
  const metadata: Record<string, string | number | boolean> = {};
  if (raw.metadata && typeof raw.metadata === 'object' && !Array.isArray(raw.metadata)) {
    for (const [key, value] of Object.entries(raw.metadata as Record<string, unknown>).slice(0, 30)) {
      if (/^[a-zA-Z][a-zA-Z0-9_-]{0,39}$/.test(key) && (typeof value === 'boolean' || (typeof value === 'number' && Number.isFinite(value)) || (typeof value === 'string' && value.length <= (key === 'mcqExplanation' ? 8000 : 500)))) metadata[key] = value;
    }
  }
  // These fields are server-owned. A content author cannot self-approve through metadata.
  for (const key of ['_editorialReviewStatus', '_editorialReviewerUid', '_editorialReviewedAt', '_editorialReviewComment', '_editorialChecklistScore']) {
    delete metadata[key];
  }
  if (raw.attachments !== undefined && !Array.isArray(raw.attachments)) return jsonError('Attachments must be an array.', 400);
  const attachments = Array.isArray(raw.attachments) ? safeManagedAttachments(raw.attachments) : [];
  const blocks = safeManagedContentBlocks(raw.blocks, attachments, body);
  if (Array.isArray(raw.blocks) && raw.blocks.length > 80) return jsonError('Content may contain at most 80 ordered blocks.', 400);
  if (Array.isArray(raw.attachments) && (raw.attachments.length > 20 || attachments.length !== raw.attachments.length)) return jsonError('Attachments must have a label and safe HTTPS, site-relative or managed-media URL; maximum 20.', 400);
  for (const field of ['publishAt', 'expiresAt'] as const) {
    if (field in metadata && (typeof metadata[field] !== 'string' || !Number.isFinite(Date.parse(metadata[field] as string)))) {
      return jsonError('Notice publish and expiry dates must be valid ISO date/time values.', 400, 'INVALID_NOTICE_SCHEDULE');
    }
  }
  if (typeof metadata.publishAt === 'string' && typeof metadata.expiresAt === 'string' &&
      Date.parse(metadata.expiresAt) <= Date.parse(metadata.publishAt)) {
    return jsonError('The notice expiry must be later than its scheduled publication time.', 400, 'INVALID_NOTICE_SCHEDULE');
  }
  if (subtype === 'mcq' && (contentType !== 'question' || destinationType !== 'chapter' || !validManagedMcqMetadata(metadata))) {
    return jsonError('An MCQ requires a chapter, four nonempty options and a correct answer.', 400, 'INVALID_MCQ');
  }
  const status = typeof raw.status === 'string' && STATUSES.includes(raw.status as ManagedContentStatus)
    ? raw.status as ManagedContentStatus
    : null;
  const makePrimary = raw.makePrimary === true;
  const id = typeof raw.id === 'string' ? raw.id.trim() : '';
  const version = raw.version;
  if (!title || title.length > 200 || !body || body.length > 80_000 || summary.length > 800) {
    return jsonError('Title, summary, or body is empty or exceeds its allowed length.', 400);
  }
  if (!status) return jsonError('Invalid publication status.', 400);
  if (status === 'published' && (subtype === 'flashcard' || subtype === 'model-paper')) {
    return jsonError('Flashcards and model papers must be approved in Editorial Review before they can be published.', 409, 'EDITORIAL_APPROVAL_REQUIRED');
  }
  if (id && !/^[a-zA-Z0-9_-]{6,96}$/.test(id)) return jsonError('Invalid stable content id.', 400);
  if (id && (!Number.isInteger(version) || Number(version) < 1)) return jsonError('A current version is required when editing content.', 400);

  const neededPermission = status === 'published' || status === 'unpublished' || status === 'archived'
    ? 'content.publish' as const
    : id ? 'content.edit' as const : 'content.create' as const;
  const auth = await requireAdminMutation(reauthRequest, neededPermission, {
    primaryOwnerOnly: true,
    auditAction: status === 'published' ? 'managed_site_content_publish' : status === 'unpublished' ? 'managed_site_content_unpublish' : status === 'archived' ? 'managed_site_content_archive' : status === 'needs_review' ? 'managed_site_content_submit_review' : 'managed_site_content_save',
    auditTarget: '/api/admin/site-content',
  });
  if (!auth.authorized || !auth.uid || !auth.role) return jsonError(auth.error || 'Forbidden', auth.status, auth.code);
  const managedAttachments = attachments.filter((item) => item.storageKey);
  if (attachments.some((item) => item.url.startsWith('/api/media/') && !item.storageKey)) {
    return jsonError('Managed media references must include a valid storage key. Remove and reattach the file from the media library.', 400);
  }
  if (managedAttachments.some((item) => !item.storageKey?.startsWith('school/' + auth.uid + '/'))) {
    return jsonError('A media attachment does not belong to the current administrator account.', 403, 'MEDIA_OWNER_MISMATCH');
  }
  if (managedAttachments.length) {
    const bucket = getMediaBucket();
    if (!bucket) return jsonError('D1 media storage (MEDIA_DB) is not configured. Managed files cannot be attached or published yet.', 503, 'MEDIA_DB_UNAVAILABLE');
    try {
      const checks = await Promise.all(managedAttachments.map((item) => bucket.head(item.storageKey!)));
      if (checks.some((object) => !object)) return jsonError('One or more attached media files no longer exist. Refresh the media library and attach them again.', 409, 'MEDIA_OBJECT_MISSING');
    } catch {
      return jsonError('The media files could not be verified in D1 media storage. Nothing was published.', 503, 'MEDIA_VERIFY_FAILED');
    }
  }

  const db = getAnalyticsDb();
  if (!db) return jsonError('Cloudflare D1 is unavailable.', 503);

  const now = new Date().toISOString();
  const resourceId = id || `site_${crypto.randomUUID().replace(/-/g, '')}`;
  if (subtype === 'mcq') {
    const index = await db.prepare("SELECT name FROM sqlite_master WHERE type='index' AND name='idx_managed_school_mcq_prompt'").first();
    if (!index) return jsonError('MCQ editing requires schema migration 0016 in this environment.', 503, 'MCQ_MIGRATION_REQUIRED');
    const legacyDuplicate = publishedMcqs.some((item) =>
      item.status === 'published' && item.chapterId === destinationId && item.questionText?.trim() === body
    );
    if (legacyDuplicate) return jsonError('This prompt already exists in the published question bank.', 409, 'DUPLICATE_MCQ');
    const duplicate = await db.prepare("SELECT id FROM managed_site_content WHERE content_type='question' AND subtype='mcq' AND destination_type='chapter' AND destination_id=?1 AND body=?2 AND id<>?3")
      .bind(destinationId, body, id).first();
    if (duplicate) return jsonError('This chapter already contains this MCQ prompt.', 409, 'DUPLICATE_MCQ');
  }
  const previous = id ? await db.prepare(`SELECT * FROM managed_site_content WHERE id = ?1`).bind(id).first<ContentRow>() : null;
  if (id && !previous) return jsonError('Content was not found. Refresh the list and try again.', 404);
  if (previous && previous.version !== Number(version)) return jsonError('This content changed in another session. Reload the latest version before saving.', 409);
  if (subtype === 'mcq') {
    const sameSource = String(metadata.sourceIdentifier || safeObject(previous?.metadata_json).sourceIdentifier || '');
    const duplicateSource = getStaticSchoolMcqs(String(destinationId)).find((item) =>
      item.questionText?.trim() === body && item.id !== sameSource);
    if (duplicateSource) return jsonError('This prompt already exists in the static lesson. Adopt that source instead.', 409, 'DUPLICATE_MCQ');
  }
  const previousMetadata = safeObject(previous?.metadata_json);
  if (previousMetadata.sourceType === 'static-json') {
    metadata.sourceType = 'static-json';
    metadata.sourceIdentifier = previousMetadata.sourceIdentifier;
  }
  if (metadata.sourceType === 'static-json') {
    const source = STATIC_EDITOR_CONTENT_RECORDS.find((entry) => entry.sourceIdentifier === metadata.sourceIdentifier) || staticSchoolSource(String(metadata.sourceIdentifier || ''));
    if (source && staticSchoolSource(source.sourceIdentifier) && (!staticSchoolSource(source.sourceIdentifier)?.adoptable || subtype !== 'mcq')) {
      return jsonError('This static MCQ must retain its question type and have four supported options.', 400, 'INVALID_STATIC_SOURCE');
    }
    if (!source || !['note', 'question'].includes(source.type) || contentType !== source.type ||
        !source.record.chapterId || destinationType !== 'chapter' || destinationId !== source.record.chapterId) {
      return jsonError('The static source or its destination is not supported for adoption.', 400, 'INVALID_STATIC_SOURCE');
    }
    try {
      const existing = await db.prepare(`SELECT id FROM managed_site_content WHERE
        json_extract(CASE WHEN json_valid(metadata_json) THEN metadata_json ELSE '{}' END, '$.sourceType')='static-json' AND
        json_extract(CASE WHEN json_valid(metadata_json) THEN metadata_json ELSE '{}' END, '$.sourceIdentifier')=?1 LIMIT 1`)
        .bind(source.sourceIdentifier).first<{ id: string }>();
      if (existing && existing.id !== id) return NextResponse.json({ error: 'This source already has a managed copy. Open the existing record.', code: 'STATIC_SOURCE_ALREADY_ADOPTED', existingId: existing.id }, { status: 409, headers: HEADERS });
      const guard = await db.prepare("SELECT name FROM sqlite_master WHERE type='index' AND name='idx_managed_content_static_source'").first<{ name: string }>();
      if (!guard) return jsonError('Static adoption requires migration 0014 in this database.', 503, 'STATIC_VISIBILITY_MIGRATION_REQUIRED');
    } catch {
      return jsonError('Could not verify static source adoption in this database.', 503, 'STATIC_SOURCE_CHECK_FAILED');
    }
  }
  if (status === 'published') {
    const sourceIdentifier = typeof metadata.sourceIdentifier === 'string'
      ? metadata.sourceIdentifier
      : typeof previousMetadata.sourceIdentifier === 'string' ? previousMetadata.sourceIdentifier : '';
    const isStaticAdoption = metadata.sourceType === 'static-json' || previousMetadata.sourceType === 'static-json';
    if (isStaticAdoption && sourceIdentifier) {
      try {
        const visibility = await db.prepare(
          `SELECT is_visible FROM managed_static_content_visibility WHERE source_identifier = ?1 LIMIT 1`
        ).bind(sourceIdentifier).first<{ is_visible: number }>();
        if (!visibility || visibility.is_visible !== 0) {
          return jsonError('Hide the original static lesson from students before publishing its managed copy.', 409, 'STATIC_SOURCE_STILL_VISIBLE');
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (/no such table/i.test(message)) {
          return jsonError('Static visibility controls are unavailable until migration 0014 is applied to this database.', 503, 'STATIC_VISIBILITY_MIGRATION_REQUIRED');
        }
        if (/no such column/i.test(message)) {
          return jsonError('The static visibility table exists but its schema is incomplete. Verify migration 0014 in this database.', 503, 'STATIC_VISIBILITY_SCHEMA_INVALID');
        }
        return jsonError('Could not verify the original static lesson visibility. Nothing was published.', 503, 'STATIC_VISIBILITY_CHECK_FAILED');
      }
    }
  }
  if (previous && (previous.status === 'published' || previous.status === 'archived') &&
      !['published', 'unpublished', 'archived'].includes(status)) {
    const transitionAuth = await requirePermission(req.headers, 'content.publish', {
      primaryOwnerOnly: true,
      auditAction: previous.status === 'published' ? 'managed_site_content_unpublish' : 'managed_site_content_restore',
      auditTarget: '/api/admin/site-content',
    });
    if (!transitionAuth.authorized) return jsonError(
      transitionAuth.error || 'Publishing permission and recent reauthentication are required to remove this item from student visibility.',
      transitionAuth.status,
      transitionAuth.code
    );
  }
  if (!previous && id) return jsonError('Content was not found.', 404);

  const nextVersion = (previous?.version ?? 0) + 1;
  const action = !previous
    ? status === 'published' ? 'published' : status === 'unpublished' ? 'unpublished' : status === 'archived' ? 'archived' : status === 'needs_review' ? 'submitted_for_review' : 'created'
    : status === 'archived' ? 'archived' : previous.status === 'archived' && status === 'draft' ? 'restored'
      : status === 'published' ? 'published' : status === 'unpublished' ? 'unpublished' : status === 'needs_review' ? 'submitted_for_review' : 'saved';
  const createdAt = previous?.created_at || now;
  const createdBy = previous?.created_by_email || auth.email || auth.uid;
  const snapshot = {
    id: resourceId, contentType, destinationType, destinationId, title, summary, body, subtype, metadata, attachments, blocks,
    status, createdAt, createdBy,
  };
  const snapshotJson = itemSnapshot(snapshot, nextVersion, auth.uid, auth.email, now);
  const publishedAt = status === 'published' ? (previous?.published_at || now) : null;

  try {
    const primaryVisibilityStatements = status === 'published' && makePrimary && destinationType === 'chapter'
      ? [
          db.prepare(
            `INSERT INTO managed_site_content_history(content_id,version,action,snapshot_json,actor_uid,actor_email,created_at)
             SELECT id,version+1,'unpublished',
               json_object(
                 'id',id,
                 'contentType',content_type,
                 'destinationType',destination_type,
                 'destinationId',destination_id,
                 'title',title,
                 'summary',COALESCE(summary,''),
                 'body',body,
                 'subtype',COALESCE(subtype,''),
                 'metadata',CASE WHEN json_valid(metadata_json) THEN json(metadata_json) ELSE json('{}') END,
                 'attachments',CASE WHEN json_valid(attachments_json) THEN json(attachments_json) ELSE json('[]') END,
                 'blocks',CASE WHEN json_valid(blocks_json) THEN json(blocks_json) ELSE json('[]') END,
                 'status','unpublished',
                 'version',version+1,
                 'updatedAt',?1,
                 'updatedBy',?2,
                 'createdAt',created_at,
                 'createdBy',COALESCE(created_by_email,created_by_uid),
                 'publishedAt',NULL
               ),
               ?3,?4,?1
             FROM managed_site_content
             WHERE destination_type='chapter' AND destination_id=?5 AND content_type=?6
               AND id != ?7 AND status='published'
               AND EXISTS (SELECT 1 FROM managed_site_content WHERE id=?8 AND version=?9
                 AND status='published' AND updated_at=?10 AND updated_by_uid=?11)`
          ).bind(now, auth.email || auth.uid, auth.uid, auth.email || null, destinationId, contentType, resourceId, resourceId, nextVersion, now, auth.uid),
          db.prepare(
            `UPDATE managed_site_content
             SET status='unpublished',version=version+1,updated_at=?1,
                 updated_by_uid=?2,updated_by_email=?3,published_at=NULL
             WHERE destination_type='chapter' AND destination_id=?4 AND content_type=?5
               AND id != ?6 AND status='published'
               AND EXISTS (SELECT 1 FROM managed_site_content WHERE id=?7 AND version=?8
                 AND status='published' AND updated_at=?9 AND updated_by_uid=?10)`
          ).bind(now, auth.uid, auth.email || null, destinationId, contentType, resourceId, resourceId, nextVersion, now, auth.uid),
        ]
      : [];
    let results;
    if (previous) {
      results = await db.batch([
        db.prepare(
          `UPDATE managed_site_content SET content_type=?1,destination_type=?2,destination_id=?3,
           title=?4,summary=?5,body=?6,status=?7,version=version+1,updated_by_uid=?8,
           updated_by_email=?9,updated_at=?10,published_at=?11,subtype=?12,metadata_json=?13,attachments_json=?14,blocks_json=?15 WHERE id=?16 AND version=?17`
        ).bind(contentType, destinationType, destinationId, title, summary, body, status, auth.uid,
          auth.email || null, now, publishedAt, subtype, JSON.stringify(metadata), JSON.stringify(attachments), JSON.stringify(blocks), resourceId, Number(version)),
        db.prepare(
          `INSERT INTO managed_site_content_history(content_id,version,action,snapshot_json,actor_uid,actor_email,created_at)
           SELECT ?1,?2,?3,?4,?5,?6,?7 WHERE EXISTS(
             SELECT 1 FROM managed_site_content WHERE id=?1 AND version=?2
           )`
        ).bind(resourceId, nextVersion, action, snapshotJson, auth.uid, auth.email || null, now),
        ...primaryVisibilityStatements,
      ]);
      if ((results[0]?.meta as { changes?: number } | undefined)?.changes !== 1) {
        return jsonError('Content changed during save. Reload the latest version and retry.', 409);
      }
    } else {
      results = await db.batch([
        db.prepare(
          `INSERT INTO managed_site_content(id,content_type,destination_type,destination_id,title,summary,body,status,version,
           created_by_uid,created_by_email,updated_by_uid,updated_by_email,created_at,updated_at,published_at,subtype,metadata_json,attachments_json,blocks_json)
           VALUES(?1,?2,?3,?4,?5,?6,?7,?8,1,?9,?10,?9,?10,?11,?11,?12,?13,?14,?15,?16)`
        ).bind(resourceId, contentType, destinationType, destinationId, title, summary, body, status,
          auth.uid, auth.email || null, now, publishedAt, subtype, JSON.stringify(metadata), JSON.stringify(attachments), JSON.stringify(blocks)),
        db.prepare(
          `INSERT INTO managed_site_content_history(content_id,version,action,snapshot_json,actor_uid,actor_email,created_at)
           VALUES(?1,1,?2,?3,?4,?5,?6)`
        ).bind(resourceId, action, snapshotJson, auth.uid, auth.email || null, now),
        ...primaryVisibilityStatements,
      ]);
    }

    if (results.some((result) => !result.success)) throw new Error('D1 content batch failed');
    await logSecurityAudit({
      actorUid: auth.uid, actorRole: auth.role, action: `managed_site_content_${action}`,
      targetResource: `managed_site_content/${resourceId}`, result: 'success',
      context: { contentType, destinationType, destinationId, version: nextVersion, status, makePrimary }, ip,
    });
    await recordAdminActivity({
      sourceTool: 'admin-portal',
      actorUid: auth.uid,
      actorLabel: auth.email || auth.uid,
      actionType: `school_${action}`,
      description: `School ${contentType} "${title}" (${status}, v${nextVersion})`,
      changedPaths: [`d1://managed_site_content/${resourceId}`],
      recordId: resourceId,
      recordType: contentType,
      subjectOrCourse: String(destinationId),
      publicationStatus: String(status),
    });
    return NextResponse.json({ item: JSON.parse(snapshotJson) }, { status: 200, headers: HEADERS });
  } catch {
    return jsonError('The content was not saved. Check D1 migrations 0005, 0007 and 0008 and retry.', 503);
  }
}
