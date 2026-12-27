import { BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/csitResources';
import { getHiddenCsitSourceIds } from '../../../../lib/csitContentVisibility';
import { NextRequest, NextResponse } from 'next/server';
import { verifyVerifiedStudentRequest } from '../../../../lib/firebaseServerAuth';
import { readEnvVar } from '../../../../lib/edgeEnv';
import { BoundedRateLimiter, getClientIp, sanitizeSafeUrl } from '../../../../lib/securityUtils';
import { ALL_BACHELOR_COURSES } from '../../../../../shared/data/bachelors';
import { SERVER_PROTECTED_BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/serverProtectedResources';
import { filterCourseWideResources } from '../../../../../shared/data/bachelors/resourceAccessPolicy';
import type { BachelorCourseResource, BachelorResourceAttachment, BachelorResourceQuestion } from '../../../../../shared/types/bachelors';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { safeManagedAttachments } from '../../../../lib/managedContentAttachments';
import { safeManagedContentBlocks } from '../../../../../shared/data/managedContentBlocks';


const resourcesReadLimiter = new BoundedRateLimiter(60_000, 120);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

type ResourceWithSource = BachelorCourseResource & { source?: string };

async function fetchManagedResources(courseId: string, profileId?: string): Promise<ResourceWithSource[]> {
  const db = getAnalyticsDb();
  if (!db) throw new Error('D1 binding is unavailable');
  let result;
  try {
    result = await db.prepare('SELECT * FROM managed_bachelor_content WHERE course_id=?1 AND (?2 IS NULL OR curriculum_profile_id=?2) ORDER BY updated_at DESC LIMIT 500')
      .bind(courseId, profileId || null).all<Record<string, unknown>>();
  } catch { throw new Error('Managed CSIT content could not be read'); }
  return (result.results ?? []).map((row) => ({
    id: String(row.id), programmeId: String(row.programme_id), curriculumProfileId: String(row.curriculum_profile_id), semesterNumber: Number(row.semester_number), courseId: String(row.course_id),
    ...(row.unit_id ? { unitId: String(row.unit_id) } : {}), ...(row.unit_number == null ? {} : { unitNumber: Number(row.unit_number) }),
    resourceType: row.resource_type as BachelorCourseResource['resourceType'], title: String(row.title), summary: String(row.summary || ''), content: String(row.content),
    questions: safeJson(String(row.questions_json || '[]')) as BachelorResourceQuestion[], attachments: safeManagedAttachments(safeJson(String(row.attachments_json || '[]'))), blocks: safeManagedContentBlocks(safeJson(String(row.blocks_json || '[]')), safeManagedAttachments(safeJson(String(row.attachments_json || '[]'))), String(row.content)),
    status: String(row.status) as BachelorCourseResource['status'], author: String(row.updated_by_email || row.updated_by_uid), updatedAt: String(row.updated_at), source: 'cloudflare-d1',
  }));
}

function managedContentUnavailable() {
  return NextResponse.json(
    { error: 'Managed CSIT content is temporarily unavailable. Please try again.' },
    { status: 503, headers: NO_STORE_HEADERS }
  );
}

function safeJson(value: string): unknown[] { try { const parsed = JSON.parse(value); return Array.isArray(parsed) ? parsed : []; } catch { return []; } }

function mergeWithD1Precedence(legacy: BachelorCourseResource[], managed: ResourceWithSource[], hidden: Set<string>, unitNumber?: number) {
  const byId = new Map<string, ResourceWithSource>();
  // Include drafts in the suppression set so an older published legacy copy cannot leak.
  for (const item of managed) byId.set(item.id, item);
  for (const item of legacy) if (!hidden.has(item.id) && !byId.has(item.id)) byId.set(item.id, { ...item, source: 'legacy-firestore' });
  return Array.from(byId.values()).filter((item) =>
    (unitNumber === undefined || item.unitNumber === unitNumber) &&
    (item.status === 'published' || item.status === 'verified')
  );
}

type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  nullValue?: null;
  arrayValue?: { values?: FirestoreValue[] };
  mapValue?: { fields?: Record<string, FirestoreValue> };
};

function fromFirestoreValue(val: FirestoreValue | undefined): unknown {
  if (!val) return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return val.doubleValue;
  if ('booleanValue' in val) return val.booleanValue;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    return (val.arrayValue?.values || []).map((v) => fromFirestoreValue(v));
  }
  if ('mapValue' in val) {
    const out: Record<string, unknown> = {};
    const fields = val.mapValue?.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = fromFirestoreValue(v);
    }
    return out;
  }
  return undefined;
}

function sanitizeResource(raw: Partial<BachelorCourseResource>): BachelorCourseResource | null {
  if (!raw.id || !raw.courseId || !raw.title || !raw.content) return null;
  const safeAttachments = Array.isArray(raw.attachments)
    ? raw.attachments
        .map((att) => {
          const url = sanitizeSafeUrl(att?.url, { allowRelative: true });
          return url && att?.label ? { label: String(att.label), url } : null;
        })
        .filter((att): att is NonNullable<typeof att> => att !== null)
    : undefined;

  return {
    ...(raw as BachelorCourseResource),
    ...(safeAttachments && safeAttachments.length > 0
      ? { attachments: safeAttachments }
      : { attachments: undefined }),
  };
}

async function fetchFirestoreCourseResources(
  courseId: string,
  idToken?: string
): Promise<BachelorCourseResource[]> {
  const projectId = readEnvVar('NEXT_PUBLIC_FIREBASE_PROJECT_ID') || 'nebnotes-nepal';
  const queryUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/(default)/documents:runQuery`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (idToken) {
    headers.Authorization = `Bearer ${idToken}`;
  }

  try {
    const res = await fetch(queryUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'bachelor_content' }],
          where: {
            compositeFilter: {
              op: 'AND',
              filters: [
                {
                  fieldFilter: {
                    field: { fieldPath: 'courseId' },
                    op: 'EQUAL',
                    value: { stringValue: courseId },
                  },
                },
                {
                  fieldFilter: {
                    field: { fieldPath: 'status' },
                    op: 'IN',
                    value: {
                      arrayValue: {
                        values: [
                          { stringValue: 'published' },
                          { stringValue: 'verified' },
                        ],
                      },
                    },
                  },
                },
              ],
            },
          },
        },
      }),
    });

    if (!res.ok) return [];
    const rows = (await res.json()) as Array<{
      document?: { fields?: Record<string, FirestoreValue> };
    }>;

    const items: BachelorCourseResource[] = [];
    for (const row of rows) {
      const fields = row.document?.fields;
      if (!fields) continue;
      const obj: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(fields)) {
        obj[k] = fromFirestoreValue(v);
      }
      const clean = sanitizeResource(obj as Partial<BachelorCourseResource>);
      if (clean) items.push(clean);
    }
    return items;
  } catch {
    return [];
  }
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!resourcesReadLimiter.check(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please slow down.' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const { searchParams } = new URL(req.url);
  const courseId = (searchParams.get('courseId') || '').trim();
  const profileId = (searchParams.get('profileId') || '').trim();
  const unitParam = searchParams.get('unitNumber');

  const course = ALL_BACHELOR_COURSES.find((c) => c.id === courseId);
  if (!course) {
    return NextResponse.json(
      { error: 'Unknown or invalid courseId.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  let requestedUnit: number | undefined;
  if (unitParam !== null && unitParam !== '') {
    const parsed = Number(unitParam);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 30) {
      return NextResponse.json(
        { error: 'Invalid unitNumber parameter.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    requestedUnit = parsed;
  }

  let hidden: Set<string>;
  try { hidden = await getHiddenCsitSourceIds(); } catch { return managedContentUnavailable(); }

  // Unit 2 and onward strictly require verified Firebase Auth ID token + email_verified === true
  if (requestedUnit !== undefined && requestedUnit >= 2) {
    const authResult = await verifyVerifiedStudentRequest(req.headers, { requestUrl: req.url });
    if (!authResult.authorized) {
      return NextResponse.json(
        {
          error: authResult.error || 'Verified student account required for Unit 2 and onward.',
          code: authResult.code || 'UNAUTHENTICATED',
        },
        { status: authResult.status, headers: NO_STORE_HEADERS }
      );
    }

    let remoteItems: BachelorCourseResource[];
    let managedItems: ResourceWithSource[];
    try { [remoteItems, managedItems] = await Promise.all([fetchFirestoreCourseResources(courseId, authResult.idToken), fetchManagedResources(courseId, profileId)]); }
    catch { return managedContentUnavailable(); }
    const protectedStatic = SERVER_PROTECTED_BACHELOR_RESOURCES.filter(
      (r) =>
        r.courseId === courseId &&
        (!profileId || r.curriculumProfileId === profileId) &&
        (r.status === 'published' || r.status === 'verified')
    );

    const resources = mergeWithD1Precedence([...protectedStatic, ...remoteItems], managedItems, hidden, requestedUnit);

    return NextResponse.json(
      {
        resources,
        restrictedUnitsLocked: false,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  // Unit 1 only: always free & public
  if (requestedUnit === 1) {
    let remoteItems: BachelorCourseResource[];
    let managedItems: ResourceWithSource[];
    try { [remoteItems, managedItems] = await Promise.all([fetchFirestoreCourseResources(courseId), fetchManagedResources(courseId, profileId)]); }
    catch { return managedContentUnavailable(); }
    const publicStatic = BACHELOR_RESOURCES.filter(
      (r) =>
        r.courseId === courseId &&
        r.unitNumber === 1 &&
        (!profileId || r.curriculumProfileId === profileId) &&
        (r.status === 'published' || r.status === 'verified')
    );
    const resources = mergeWithD1Precedence([...publicStatic, ...remoteItems], managedItems, hidden, 1);

    return NextResponse.json(
      {
        resources,
        restrictedUnitsLocked: false,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  // Course-wide fetch (no unitNumber specified):
  // Only include Unit 2+ if caller has a valid verified token; otherwise return ONLY Unit 1.
  const hasAuthHeader = Boolean(req.headers.get('authorization') || req.headers.get('Authorization'));
  const authResult = hasAuthHeader ? await verifyVerifiedStudentRequest(req.headers, { requestUrl: req.url }) : null;
  const isVerifiedUser = Boolean(authResult?.authorized);

  let remoteItems: BachelorCourseResource[];
  let managedItems: ResourceWithSource[];
  try { [remoteItems, managedItems] = await Promise.all([
    fetchFirestoreCourseResources(courseId, isVerifiedUser ? authResult?.idToken : undefined),
    fetchManagedResources(courseId, profileId),
  ]); } catch { return managedContentUnavailable(); }

  const publicUnit1Static = BACHELOR_RESOURCES.filter(
    (r) =>
      r.courseId === courseId &&
      r.unitNumber === 1 &&
      (!profileId || r.curriculumProfileId === profileId) &&
      (r.status === 'published' || r.status === 'verified')
  );

  const protectedStatic = isVerifiedUser
    ? SERVER_PROTECTED_BACHELOR_RESOURCES.filter(
        (r) =>
          r.courseId === courseId &&
          (!profileId || r.curriculumProfileId === profileId) &&
          (r.status === 'published' || r.status === 'verified')
      )
    : [];

  const byId = new Map<string, BachelorCourseResource>();
  mergeWithD1Precedence(
    filterCourseWideResources([...publicUnit1Static, ...protectedStatic, ...remoteItems], isVerifiedUser),
    managedItems.filter((item) => isVerifiedUser || item.unitNumber === 1), hidden
  ).forEach((item) => byId.set(item.id, item));

  return NextResponse.json(
    {
      resources: Array.from(byId.values()),
      restrictedUnitsLocked: !isVerifiedUser,
      lockReason: !isVerifiedUser ? authResult?.code || 'UNAUTHENTICATED' : undefined,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}
