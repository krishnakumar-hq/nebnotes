import { NextRequest, NextResponse } from 'next/server';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { readEnvVar } from '../../../../lib/edgeEnv';
import { BoundedRateLimiter, getClientIp, sanitizeSafeUrl } from '../../../../lib/securityUtils';
import { ALL_BACHELOR_COURSES, BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors';
import { SERVER_PROTECTED_BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/serverProtectedResources';
import type { BachelorCourseResource, BachelorResourceType } from '../../../../../shared/types/bachelors';

export const runtime = 'edge';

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

const ALLOWED_STATUSES = ['draft', 'needs_review', 'verified', 'published'] as const;

const adminWriteLimiter = new BoundedRateLimiter(60_000, 30);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

function toFirestoreValue(val: unknown): Record<string, unknown> {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'string') return { stringValue: val };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  }
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map((item) => toFirestoreValue(item)) } };
  }
  if (typeof val === 'object') {
    const fields: Record<string, Record<string, unknown>> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      if (v !== undefined) {
        fields[k] = toFirestoreValue(v);
      }
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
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
  [...BACHELOR_RESOURCES, ...SERVER_PROTECTED_BACHELOR_RESOURCES].forEach((item) =>
    byId.set(item.id, item)
  );

  return NextResponse.json(
    { resources: Array.from(byId.values()) },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(req: NextRequest) {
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
  const requiredPerm =
    requestedStatus === 'published' || requestedStatus === 'verified'
      ? 'content.publish'
      : 'content.create';

  const auth = await requirePermission(req.headers, requiredPerm, {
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

  let attachments: BachelorCourseResource['attachments'] | undefined;
  if (Array.isArray(raw.attachments) && raw.attachments.length > 0) {
    const cleanedAttachments: NonNullable<BachelorCourseResource['attachments']> = [];
    for (const att of raw.attachments.slice(0, 10)) {
      if (!att || typeof att !== 'object') continue;
      const aObj = att as Record<string, unknown>;
      const label = typeof aObj.label === 'string' ? aObj.label.trim().slice(0, 120) : '';
      const safeUrl = sanitizeSafeUrl(aObj.url, { allowRelative: true });
      if (!label || !safeUrl) {
        return NextResponse.json(
          { error: 'Attachment URL must be a valid http(s) or relative path.' },
          { status: 400, headers: NO_STORE_HEADERS }
        );
      }
      cleanedAttachments.push({ label, url: safeUrl });
    }
    if (cleanedAttachments.length > 0) attachments = cleanedAttachments;
  }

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
    ...(attachments ? { attachments } : {}),
    status,
    author: auth.email || auth.uid || 'Administrator',
    updatedAt: new Date().toISOString(),
  };

  const projectId = readEnvVar('NEXT_PUBLIC_FIREBASE_PROJECT_ID') || 'nebnotes-nepal';
  const firestoreUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/(default)/documents/bachelor_content/${encodeURIComponent(resourceId)}`;

  const fields: Record<string, Record<string, unknown>> = {};
  for (const [k, v] of Object.entries(sanitizedResource)) {
    if (v !== undefined) {
      fields[k] = toFirestoreValue(v);
    }
  }

  const fsRes = await fetch(firestoreUrl, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${auth.idToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ fields }),
  });

  if (!fsRes.ok) {
    return NextResponse.json(
      { error: 'Failed to persist resource in Firestore.' },
      { status: fsRes.status === 403 ? 403 : 502, headers: NO_STORE_HEADERS }
    );
  }

  await logSecurityAudit({
    actorUid: auth.uid,
    actorRole: auth.role,
    action: status === 'published' ? 'content_publish' : 'content_save',
    targetResource: `bachelor_content/${sanitizedResource.id}`,
    result: 'success',
    context: { courseId, resourceType, status },
    ip,
  });

  return NextResponse.json(
    { success: true, resource: sanitizedResource },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function DELETE(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!adminWriteLimiter.check(ip)) {
    return NextResponse.json(
      { error: 'Too many requests.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const auth = await requirePermission(req.headers, 'content.delete', {
    primaryOwnerOnly: true,
    requireReauth: true,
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

  const projectId = readEnvVar('NEXT_PUBLIC_FIREBASE_PROJECT_ID') || 'nebnotes-nepal';
  const firestoreUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/(default)/documents/bachelor_content/${encodeURIComponent(id)}`;

  const fsRes = await fetch(firestoreUrl, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${auth.idToken}`,
    },
  });

  if (!fsRes.ok) {
    return NextResponse.json(
      { error: 'Failed to delete resource in Firestore.' },
      { status: fsRes.status === 403 ? 403 : 502, headers: NO_STORE_HEADERS }
    );
  }

  await logSecurityAudit({
    actorUid: auth.uid,
    actorRole: auth.role,
    action: 'content_delete',
    targetResource: `bachelor_content/${id}`,
    result: 'success',
    ip,
  });

  return NextResponse.json({ success: true, id }, { status: 200, headers: NO_STORE_HEADERS });
}
