import { BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/csitResources';
import { NextRequest, NextResponse } from 'next/server';
import { logSecurityAudit, requirePermission, requireAdminMutation } from '../../../../lib/rbacServer';
import { recordAdminActivity } from '../../../../lib/adminActivity';
import { readEnvVar } from '../../../../lib/edgeEnv';
import { BoundedRateLimiter, getClientIp, sanitizeSafeUrl } from '../../../../lib/securityUtils';
import { ALL_BACHELOR_COURSES } from '../../../../../shared/data/bachelors';
import { SERVER_PROTECTED_BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/serverProtectedResources';
import type { BachelorCourseResource, BachelorResourceType } from '../../../../../shared/types/bachelors';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { safeManagedAttachments } from '../../../../lib/managedContentAttachments';
import { safeManagedContentBlocks } from '../../../../../shared/data/managedContentBlocks';
import { getMediaBucket } from '../../../../lib/mediaBucket';
import { adminStorageDiagnostic } from '../../../../lib/adminStorageDiagnostics';


const ALLOWED_RESOURCE_TYPES: readonly BachelorResourceType[] = [
  'notes',
  'textbook_questions',
  'solved_questions',
  'practical_lab',
  'assignments',
  'mcqs',
  'important_questions',
  'past_questions',
  'resources',
];

const ALLOWED_STATUSES = ['draft', 'needs_review', 'verified', 'published', 'unpublished', 'archived'] as const;

const adminWriteLimiter = new BoundedRateLimiter(60_000, 30);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

type FsValue = { stringValue?: string; integerValue?: string; doubleValue?: number; booleanValue?: boolean; nullValue?: null; arrayValue?: {values?:FsValue[]}; mapValue?:{fields?:Record<string,FsValue>} };
function decodeFs(value: FsValue): unknown {
  if (value.stringValue !== undefined) return value.stringValue;
  if (value.integerValue !== undefined) return Number(value.integerValue);
  if (value.doubleValue !== undefined) return value.doubleValue;
  if (value.booleanValue !== undefined) return value.booleanValue;
  if (value.arrayValue) return (value.arrayValue.values || []).map(decodeFs);
  if (value.mapValue) return Object.fromEntries(Object.entries(value.mapValue.fields || {}).map(([key, val]) => [key, decodeFs(val)]));
  return null;
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!adminWriteLimiter.check(ip)) {
    return NextResponse.json(
      { error: 'Too many requests.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const auth = await requirePermission(req.headers, 'content.read', {
    primaryOwnerOnly: true,
    auditAction: 'bachelor_resources_list',
    auditTarget: '/api/admin/bachelor-resources',
  });
  if (!auth.authorized || !auth.idToken) {
    return NextResponse.json(
      { error: auth.error || 'Unauthorized' },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  const byId = new Map<string, BachelorCourseResource>();
  BACHELOR_RESOURCES.forEach((item) => byId.set(item.id, { ...item, source: 'static' }));
  SERVER_PROTECTED_BACHELOR_RESOURCES.forEach((item) => byId.set(item.id, { ...item, source: 'server-static' }));
  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ error: 'Cloudflare D1 is unavailable. Confirm migration 0006 before managing CSIT records.' }, { status: 503, headers: NO_STORE_HEADERS });
  try {
    const historyFor = new URL(req.url).searchParams.get('historyFor');
    if (historyFor && /^[a-zA-Z0-9_-]{4,96}$/.test(historyFor)) {
      const history = await db.prepare('SELECT version,action,snapshot_json,actor_email,created_at FROM managed_bachelor_content_history WHERE content_id=?1 ORDER BY version DESC LIMIT 100').bind(historyFor).all<Record<string,unknown>>();
      return NextResponse.json({history:history.results || []},{headers:NO_STORE_HEADERS});
    }
    const result = await db.prepare('SELECT * FROM managed_bachelor_content ORDER BY updated_at DESC').all<Record<string, unknown>>();
    for (const row of result.results ?? []) {
      const item: BachelorCourseResource = { id: String(row.id), programmeId: String(row.programme_id), curriculumProfileId: String(row.curriculum_profile_id), semesterNumber: Number(row.semester_number), courseId: String(row.course_id), unitId: row.unit_id ? String(row.unit_id) : undefined, unitNumber: row.unit_number === null ? undefined : Number(row.unit_number), resourceType: row.resource_type as BachelorResourceType, title: String(row.title), summary: String(row.summary || ''), content: String(row.content), questions: JSON.parse(String(row.questions_json || '[]')), attachments: safeManagedAttachments(JSON.parse(String(row.attachments_json || '[]'))), blocks: safeManagedContentBlocks(JSON.parse(String(row.blocks_json || '[]')), safeManagedAttachments(JSON.parse(String(row.attachments_json || '[]'))), String(row.content)), status: String(row.status) as BachelorCourseResource['status'], author: String(row.updated_by_email || row.updated_by_uid), updatedAt: String(row.updated_at), source: 'cloudflare-d1', version: Number(row.version) };
      byId.set(item.id, item);
    }
  } catch {
    return NextResponse.json({ error: 'CSIT content storage is unavailable. Confirm migration 0006.' }, { status: 503, headers: NO_STORE_HEADERS });
  }
  try {
    const projectId = readEnvVar('NEXT_PUBLIC_FIREBASE_PROJECT_ID') || 'nebnotes-nepal';
    const response = await fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents:runQuery`, { method:'POST', headers:{Authorization:`Bearer ${auth.idToken}`,'Content-Type':'application/json'}, body:JSON.stringify({structuredQuery:{from:[{collectionId:'bachelor_content'}]}}) });
    if (response.ok) {
      const rows = await response.json() as Array<{document?:{fields?:Record<string,FsValue>}}>;
      for (const row of rows) {
        const fields = row.document?.fields; if (!fields) continue;
        const item = Object.fromEntries(Object.entries(fields).map(([key,value]) => [key,decodeFs(value)])) as unknown as BachelorCourseResource;
        if (item.id && item.courseId && item.title && byId.get(item.id)?.source !== 'cloudflare-d1') byId.set(item.id,{...item,source:'legacy-firestore'});
      }
    }
  } catch { /* Legacy visibility is best-effort; the D1 and bundled registries remain available. */ }
  // D1 record wins by id even when its draft/unpublished state suppresses a legacy publication.

  return NextResponse.json(
    { resources: Array.from(byId.values()) },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(req: NextRequest) {
  // Preserve the original request bytes for server-side operation binding;
  // the handler may parse req.json()/req.text() before the authorization step.
  const reauthRequest = req.clone();
  const ip = getClientIp(req.headers);
  if (!adminWriteLimiter.check(ip)) {
    return NextResponse.json(
      { error: 'Too many requests.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const raw = body as Record<string, unknown>;
  const requestedStatus = typeof raw.status === 'string' ? raw.status : '';
  const requestedId = typeof raw.id === 'string' ? raw.id.trim() : '';
  const requiredPerm =
    requestedStatus === 'published' || requestedStatus === 'unpublished' || requestedStatus === 'archived'
      ? 'content.publish'
      : requestedStatus === 'verified'
        ? 'content.review'
        : requestedId ? 'content.edit' : 'content.create';

  const auth = await requireAdminMutation(reauthRequest, requiredPerm, {
    primaryOwnerOnly: true,
    auditAction: 'bachelor_resources_upsert',
    auditTarget: '/api/admin/bachelor-resources',
  });
  if (!auth.authorized || !auth.idToken || !auth.uid || !auth.role) {
    return NextResponse.json(
      { error: auth.error || 'Unauthorized', code: auth.code },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }
  const courseId = typeof raw.courseId === 'string' ? raw.courseId.trim() : '';
  const course = ALL_BACHELOR_COURSES.find((c) => c.id === courseId);
  if (!course) {
    return NextResponse.json(
      { error: 'Unknown or invalid courseId.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const resourceType =
    typeof raw.resourceType === 'string' &&
    (ALLOWED_RESOURCE_TYPES as readonly string[]).includes(raw.resourceType)
      ? (raw.resourceType as BachelorResourceType)
      : null;
  if (!resourceType) {
    return NextResponse.json(
      { error: 'Invalid resourceType.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const status =
    typeof raw.status === 'string' &&
    (ALLOWED_STATUSES as readonly string[]).includes(raw.status)
      ? (raw.status as (typeof ALLOWED_STATUSES)[number])
      : null;
  if (!status) {
    return NextResponse.json(
      { error: 'Invalid publication status.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const title = typeof raw.title === 'string' ? raw.title.trim().slice(0, 250) : '';
  const content = typeof raw.content === 'string' ? raw.content.trim().slice(0, 80000) : '';
  if (!title || !content) {
    return NextResponse.json(
      { error: 'Both title and content are required.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  let questions: NonNullable<BachelorCourseResource['questions']> = [];
  if (raw.questions !== undefined) {
    if (!Array.isArray(raw.questions) || raw.questions.length > 200) return NextResponse.json({error:'Questions must be a list of at most 200 items.'},{status:400,headers:NO_STORE_HEADERS});
    for (const value of raw.questions) {
      if (!value || typeof value !== 'object') return NextResponse.json({error:'Invalid structured question.'},{status:400,headers:NO_STORE_HEADERS});
      const q = value as Record<string,unknown>;
      const question = typeof q.question === 'string' ? q.question.trim() : '';
      if (!question || question.length > 5000) return NextResponse.json({error:'Each question needs a prompt of 1–5000 characters.'},{status:400,headers:NO_STORE_HEADERS});
      if (q.answer !== undefined && (typeof q.answer !== 'string' || q.answer.length > 20000)) return NextResponse.json({error:'Question answers must be text up to 20,000 characters.'},{status:400,headers:NO_STORE_HEADERS});
      if (q.options !== undefined && (!Array.isArray(q.options) || q.options.length > 20 || q.options.some((option)=>typeof option !== 'string' || option.length > 1000))) return NextResponse.json({error:'Question options must be text lists with at most 20 entries.'},{status:400,headers:NO_STORE_HEADERS});
      if (q.marks !== undefined && (typeof q.marks !== 'number' || !Number.isFinite(q.marks) || q.marks < 0 || q.marks > 1000)) return NextResponse.json({error:'Question marks must be between 0 and 1000.'},{status:400,headers:NO_STORE_HEADERS});
      if (q.correctIndex !== undefined && (!Number.isInteger(q.correctIndex) || !Array.isArray(q.options) || Number(q.correctIndex) < 0 || Number(q.correctIndex) >= q.options.length)) return NextResponse.json({error:'Correct answer index must reference a supplied option.'},{status:400,headers:NO_STORE_HEADERS});
      questions.push({question,...(typeof q.marks==='number'?{marks:q.marks}:{}),...(typeof q.answer==='string'?{answer:q.answer}:{}),...(Array.isArray(q.options)?{options:q.options as string[]}:{}),...(Number.isInteger(q.correctIndex)?{correctIndex:Number(q.correctIndex)}:{})});
    }
  }

  const summary =
    typeof raw.summary === 'string' && raw.summary.trim()
      ? raw.summary.trim().slice(0, 500)
      : undefined;

  let unitNumber: number | undefined;
  let unitId: string | undefined;
  if (raw.unitNumber !== undefined && raw.unitNumber !== null) {
    if (typeof raw.unitNumber !== 'number' || !Number.isInteger(raw.unitNumber) || raw.unitNumber < 1) {
      return NextResponse.json(
        { error: 'Invalid unitNumber.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    const unitObj = course.units.find((u) => u.unitNumber === raw.unitNumber);
    if (!unitObj) {
      return NextResponse.json(
        { error: 'Selected unit does not belong to this course.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    unitNumber = unitObj.unitNumber;
    unitId = unitObj.id;
  }

  if (Array.isArray(raw.attachments) && raw.attachments.length > 10) return NextResponse.json({ error: 'A CSIT resource may contain at most 10 attachments.' }, { status: 400, headers: NO_STORE_HEADERS });
  const attachments = safeManagedAttachments(raw.attachments ?? []);
  if (Array.isArray(raw.attachments) && attachments.length !== raw.attachments.length) return NextResponse.json({ error: 'One or more attachments contain an invalid URL, media type or storage key.' }, { status: 400, headers: NO_STORE_HEADERS });
  const bucket = getMediaBucket();
  for (const attachment of attachments) {
    if (!attachment.storageKey) continue;
    if (!auth.uid || !attachment.storageKey.startsWith('school/' + auth.uid + '/')) return NextResponse.json({ error: 'This media file is not owned by the authenticated administrator.' }, { status: 403, headers: NO_STORE_HEADERS });
    if (!bucket || !(await bucket.head(attachment.storageKey))) return NextResponse.json({ error: 'An attached media file is missing from D1 managed media storage.' }, { status: 400, headers: NO_STORE_HEADERS });
  }
  const blocks = safeManagedContentBlocks(raw.blocks, attachments, content);
  if (Array.isArray(raw.blocks) && raw.blocks.length > 80) return NextResponse.json({ error: 'A CSIT resource may contain at most 80 ordered blocks.' }, { status: 400, headers: NO_STORE_HEADERS });

  const rawId = typeof raw.id === 'string' ? raw.id.trim() : '';
  const resourceId =
    rawId && /^[a-zA-Z0-9_-]{4,96}$/.test(rawId)
      ? rawId
      : `bch-${course.courseCode.toLowerCase()}-${Date.now()}`;

  const sanitizedResource: BachelorCourseResource = {
    id: resourceId,
    programmeId: course.programmeId,
    curriculumProfileId: course.curriculumProfileId,
    semesterNumber: course.semesterNumber,
    courseId: course.id,
    ...(unitId ? { unitId } : {}),
    ...(unitNumber !== undefined ? { unitNumber } : {}),
    resourceType,
    title,
    ...(summary ? { summary } : {}),
    content,
    ...(attachments.length ? { attachments } : {}),
    blocks,
    status,
    author: auth.email || auth.uid || 'Administrator',
    updatedAt: new Date().toISOString(),
  };

  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ error: 'Cloudflare D1 is unavailable. Confirm migration 0006.' }, { status: 503, headers: NO_STORE_HEADERS });
  const now = new Date().toISOString();
  const makePrimary = raw.makePrimary === true && status === 'published';
  const existing = rawId ? await db.prepare('SELECT version,status,created_at,created_by_uid,created_by_email FROM managed_bachelor_content WHERE id=?1').bind(resourceId).first<{version:number;status:string;created_at:string;created_by_uid:string;created_by_email:string|null}>().catch(() => null) : null;
  const version = Number.isInteger(raw.version) ? Number(raw.version) : undefined;
  if (existing && version !== existing.version) return NextResponse.json({error:'This CSIT item changed. Reload before saving.',code:'STALE_VERSION'}, {status:409,headers:NO_STORE_HEADERS});
  if (status === 'verified' && existing?.status !== 'needs_review') {
    return NextResponse.json({ error: 'Only a submitted CSIT item awaiting review can be approved. Submit the latest draft for review first.', code: 'EDITORIAL_REVIEW_REQUIRED' }, { status: 409, headers: NO_STORE_HEADERS });
  }
  if (status === 'published' && existing?.status !== 'verified') {
    return NextResponse.json({ error: 'This CSIT item must be approved in Editorial Review before it can be published.', code: 'EDITORIAL_APPROVAL_REQUIRED' }, { status: 409, headers: NO_STORE_HEADERS });
  }
  if (existing && (existing.status === 'published' || existing.status === 'verified') && status !== 'published' && status !== 'verified') {
    const transitionAuth = await requirePermission(req.headers, 'content.publish', {
      primaryOwnerOnly: true,
      auditAction: 'bachelor_content_unpublish', auditTarget: '/api/admin/bachelor-resources',
    });
    if (!transitionAuth.authorized || !transitionAuth.idToken) return NextResponse.json(
      { error: transitionAuth.error || 'Publishing permission and recent reauthentication are required to remove this resource from publication.', code: transitionAuth.code },
      { status: transitionAuth.status, headers: NO_STORE_HEADERS }
    );
  }
  if (!existing && version !== undefined) return NextResponse.json({error:'CSIT item was not found.',code:'NOT_FOUND'}, {status:404,headers:NO_STORE_HEADERS});
  const nextVersion = (existing?.version || 0) + 1;
  const publishedAt = status === 'published' ? now : null;
  const snapshot = { ...sanitizedResource, questions, source:'cloudflare-d1', version:nextVersion, createdAt:existing?.created_at || now, publishedAt };
  try {
    const statements = existing ? [
      db.prepare(`UPDATE managed_bachelor_content SET programme_id=?1,curriculum_profile_id=?2,semester_number=?3,course_id=?4,course_code=?5,unit_id=?6,unit_number=?7,resource_type=?8,title=?9,summary=?10,content=?11,questions_json=?12,attachments_json=?13,status=?14,updated_by_uid=?15,updated_by_email=?16,updated_at=?17,published_at=?18,blocks_json=?19,version=version+1 WHERE id=?20 AND version=?21`).bind(sanitizedResource.programmeId,sanitizedResource.curriculumProfileId,sanitizedResource.semesterNumber,sanitizedResource.courseId,course.courseCode,sanitizedResource.unitId || null,sanitizedResource.unitNumber || null,resourceType,title,summary || '',content,JSON.stringify(questions),JSON.stringify(attachments),status,auth.uid,auth.email || null,now,publishedAt,JSON.stringify(blocks),resourceId,version),
    ] : [db.prepare(`INSERT INTO managed_bachelor_content(id,programme_id,curriculum_profile_id,semester_number,course_id,course_code,unit_id,unit_number,resource_type,title,summary,content,questions_json,attachments_json,status,blocks_json,created_by_uid,created_by_email,updated_by_uid,updated_by_email,created_at,updated_at,published_at,version) VALUES(?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15,?16,?17,?18,?17,?18,?19,?19,?20,1)`).bind(resourceId,sanitizedResource.programmeId,sanitizedResource.curriculumProfileId,sanitizedResource.semesterNumber,sanitizedResource.courseId,course.courseCode,sanitizedResource.unitId || null,sanitizedResource.unitNumber || null,resourceType,title,summary || '',content,JSON.stringify(questions),JSON.stringify(attachments),status,JSON.stringify(blocks),auth.uid,auth.email || null,now,publishedAt)];
    const action = raw.restoreVersion === true ? 'restored' : String(status) === 'archived' ? 'archived' : String(existing?.status) === 'archived' && String(status) !== 'archived' ? 'restored' : status === 'published' ? 'published' : status === 'verified' ? 'verified' : status === 'needs_review' ? 'needs_review' : existing ? 'saved' : 'created';
    const history = db.prepare('INSERT INTO managed_bachelor_content_history(content_id,version,action,snapshot_json,actor_uid,actor_email,created_at) VALUES(?1,?2,?3,?4,?5,?6,?7)').bind(resourceId,nextVersion,action,JSON.stringify(snapshot),auth.uid,auth.email || null,now);
    const primaryVisibilityStatements = makePrimary ? [
      db.prepare(
        `INSERT INTO managed_bachelor_content_history(content_id,version,action,snapshot_json,actor_uid,actor_email,created_at)
         SELECT id,version+1,'unpublished',
           json_object(
             'id',id,
             'programmeId',programme_id,
             'curriculumProfileId',curriculum_profile_id,
             'semesterNumber',semester_number,
             'courseId',course_id,
             'unitId',unit_id,
             'unitNumber',unit_number,
             'resourceType',resource_type,
             'title',title,
             'summary',COALESCE(summary,''),
             'content',content,
             'questions',json(CASE WHEN json_valid(questions_json) THEN questions_json ELSE '[]' END),
             'attachments',json(CASE WHEN json_valid(attachments_json) THEN attachments_json ELSE '[]' END),
             'blocks',json(CASE WHEN json_valid(blocks_json) THEN blocks_json ELSE '[]' END),
             'status','unpublished',
             'version',version+1,
             'author',COALESCE(updated_by_email,updated_by_uid),
             'source','cloudflare-d1',
             'updatedAt',?1,
             'createdAt',created_at,
             'publishedAt',NULL
           ),
           ?3,?4,?1
         FROM managed_bachelor_content
         WHERE course_id=?5 AND ((unit_id=?6) OR (unit_id IS NULL AND ?6 IS NULL))
           AND resource_type=?7 AND id!=?8 AND status IN ('published','verified')
           AND EXISTS (
             SELECT 1 FROM managed_bachelor_content
             WHERE id=?8 AND version=?9 AND status IN ('published','verified')
               AND updated_at=?1 AND updated_by_uid=?3
           )`
      ).bind(now, auth.email || auth.uid, auth.uid, auth.email || null, course.id, unitId || null, resourceType, resourceId, nextVersion),
      db.prepare(
        `UPDATE managed_bachelor_content
         SET status='unpublished',version=version+1,updated_at=?1,
             updated_by_uid=?2,updated_by_email=?3,published_at=NULL
         WHERE course_id=?4 AND ((unit_id=?5) OR (unit_id IS NULL AND ?5 IS NULL))
           AND resource_type=?6 AND id!=?7 AND status IN ('published','verified')
           AND EXISTS (
             SELECT 1 FROM managed_bachelor_content
             WHERE id=?7 AND version=?8 AND status IN ('published','verified')
               AND updated_at=?1 AND updated_by_uid=?2
           )`
      ).bind(now, auth.uid, auth.email || null, course.id, unitId || null, resourceType, resourceId, nextVersion),
    ] : [];
    const results = await db.batch([...statements, history, ...primaryVisibilityStatements]);
    if (results.some((r) => !r.success) || (existing && Number((results[0]?.meta as {changes?:number})?.changes || 0) !== 1)) throw new Error('D1 transaction failed');
  } catch (error) {
    if (error instanceof Error && /hide the static CSIT source before publication/i.test(error.message)) {
      return NextResponse.json({ error: 'Hide the original CSIT source before publishing this copy.', code: 'STATIC_SOURCE_VISIBLE' }, { status: 409, headers: NO_STORE_HEADERS });
    }
    return NextResponse.json(adminStorageDiagnostic(error, 'CSIT'), {status:503,headers:NO_STORE_HEADERS});
  }

  await logSecurityAudit({
    actorUid: auth.uid,
    actorRole: auth.role,
    action: `bachelor_content_${raw.restoreVersion === true ? 'restored' : String(status) === 'archived' ? 'archived' : String(existing?.status) === 'archived' && String(status) !== 'archived' ? 'restored' : status === 'published' ? 'published' : status === 'verified' ? 'verified' : status === 'needs_review' ? 'needs_review' : existing ? 'saved' : 'created'}`,
    targetResource: `bachelor_content/${sanitizedResource.id}`,
    result: 'success',
    context: { courseId, unitId: unitId || null, resourceType, status, makePrimary },
    ip,
  });

  await recordAdminActivity({
    sourceTool: 'admin-portal',
    actorUid: auth.uid,
    actorLabel: auth.email || auth.uid,
    actionType: `csit_${status}`,
    description: `CSIT ${resourceType} "${sanitizedResource.title}" (${status})`,
    changedPaths: [`d1://managed_bachelor_content/${sanitizedResource.id}`],
    recordId: sanitizedResource.id,
    recordType: resourceType,
    gradeOrSemester: `Semester ${sanitizedResource.semesterNumber}`,
    subjectOrCourse: course?.courseCode || courseId,
    chapterOrUnit: sanitizedResource.unitNumber ? `Unit ${sanitizedResource.unitNumber}` : null,
    publicationStatus: status,
  });

  return NextResponse.json(
    { success: true, source: 'cloudflare-d1', resource: { ...sanitizedResource, questions, source:'cloudflare-d1', version:nextVersion, blocks } },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function DELETE(req: NextRequest) {
  // Preserve the raw method, query and body for the exact one-use proof binding.
  const reauthRequest = req.clone();
  const ip = getClientIp(req.headers);
  if (!adminWriteLimiter.check(ip)) {
    return NextResponse.json(
      { error: 'Too many requests.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const auth = await requireAdminMutation(reauthRequest, 'content.delete', {
    primaryOwnerOnly: true,
    auditAction: 'bachelor_resources_delete',
    auditTarget: '/api/admin/bachelor-resources',
  });
  if (!auth.authorized || !auth.idToken || !auth.uid || !auth.role) {
    return NextResponse.json(
      { error: auth.error || 'Unauthorized', code: auth.code },
      { status: auth.status, headers: NO_STORE_HEADERS }
    );
  }

  const { searchParams } = new URL(req.url);
  const id = (searchParams.get('id') || '').trim();
  if (!id || !/^[a-zA-Z0-9_-]{4,96}$/.test(id)) {
    return NextResponse.json(
      { error: 'Valid resource id is required.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({error:'Cloudflare D1 is unavailable. Confirm migration 0006.'},{status:503,headers:NO_STORE_HEADERS});
  const existing = await db.prepare('SELECT * FROM managed_bachelor_content WHERE id=?1').bind(id).first<Record<string,unknown>>().catch(() => null);
  if (!existing) return NextResponse.json({error:'Only D1-managed CSIT records can be removed here.'},{status:404,headers:NO_STORE_HEADERS});
  const now = new Date().toISOString();
  const nextVersion = Number(existing.version) + 1;
  const snapshot = { ...existing, status:'unpublished', updated_at:now, version:nextVersion };
  try { await db.batch([
    db.prepare("UPDATE managed_bachelor_content SET status='unpublished',updated_by_uid=?1,updated_by_email=?2,updated_at=?3,published_at=NULL,version=version+1 WHERE id=?4 AND version=?5").bind(auth.uid,auth.email || null,now,id,Number(existing.version)),
    db.prepare('INSERT INTO managed_bachelor_content_history(content_id,version,action,snapshot_json,actor_uid,actor_email,created_at) VALUES(?1,?2,\'unpublished\',?3,?4,?5,?6)').bind(id,nextVersion,JSON.stringify(snapshot),auth.uid,auth.email || null,now)
  ]); } catch { return NextResponse.json({error:'Could not unpublish D1 record.'},{status:503,headers:NO_STORE_HEADERS}); }

  await logSecurityAudit({
    actorUid: auth.uid,
    actorRole: auth.role,
    action: 'content_unpublish',
    targetResource: `bachelor_content/${id}`,
    result: 'success',
    ip,
  });

  await recordAdminActivity({
    sourceTool: 'admin-portal',
    actorUid: auth.uid,
    actorLabel: auth.email || auth.uid,
    actionType: 'csit_unpublished',
    description: `Unpublished CSIT resource ${id}`,
    changedPaths: [`d1://managed_bachelor_content/${id}`],
    recordId: id,
    recordType: 'bachelor_csit',
    publicationStatus: 'unpublished',
  });

  return NextResponse.json({ success: true, id }, { status: 200, headers: NO_STORE_HEADERS });
}
