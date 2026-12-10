import { NextRequest, NextResponse } from 'next/server';
import { verifyVerifiedStudentRequest } from '../../../../lib/firebaseServerAuth';
import { readEnvVar } from '../../../../lib/edgeEnv';
import { BoundedRateLimiter, getClientIp, sanitizeSafeUrl } from '../../../../lib/securityUtils';
import { ALL_BACHELOR_COURSES, BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors';
import { SERVER_PROTECTED_BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/serverProtectedResources';
import type { BachelorCourseResource } from '../../../../../shared/types/bachelors';

export const runtime = 'edge';

const resourcesReadLimiter = new BoundedRateLimiter(60_000, 120);

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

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

  // Unit 2 and onward strictly require verified Firebase Auth ID token + email_verified === true
  if (requestedUnit !== undefined && requestedUnit >= 2) {
    const authResult = await verifyVerifiedStudentRequest(req.headers);
    if (!authResult.authorized) {
      return NextResponse.json(
        {
          error: authResult.error || 'Verified student account required for Unit 2 and onward.',
          code: authResult.code || 'UNAUTHENTICATED',
        },
        { status: authResult.status, headers: NO_STORE_HEADERS }
      );
    }

    const remoteItems = await fetchFirestoreCourseResources(courseId, authResult.idToken);
    const protectedStatic = SERVER_PROTECTED_BACHELOR_RESOURCES.filter(
      (r) =>
        r.courseId === courseId &&
        (!profileId || r.curriculumProfileId === profileId) &&
        (r.status === 'published' || r.status === 'verified')
    );

    const byId = new Map<string, BachelorCourseResource>();
    [...protectedStatic, ...remoteItems].forEach((item) => {
      if (item.unitNumber === requestedUnit) {
        byId.set(item.id, item);
      }
    });

    return NextResponse.json(
      {
        resources: Array.from(byId.values()),
        restrictedUnitsLocked: false,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  // Unit 1 only: always free & public
  if (requestedUnit === 1) {
    const remoteItems = await fetchFirestoreCourseResources(courseId);
    const publicStatic = BACHELOR_RESOURCES.filter(
      (r) =>
        r.courseId === courseId &&
        r.unitNumber === 1 &&
        (!profileId || r.curriculumProfileId === profileId) &&
        (r.status === 'published' || r.status === 'verified')
    );
    const byId = new Map<string, BachelorCourseResource>();
    [...publicStatic, ...remoteItems].forEach((item) => {
      if (item.unitNumber === 1) {
        byId.set(item.id, item);
      }
    });

    return NextResponse.json(
      {
        resources: Array.from(byId.values()),
        restrictedUnitsLocked: false,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  // Course-wide fetch (no unitNumber specified):
  // Only include Unit 2+ if caller has a valid verified token; otherwise return ONLY Unit 1.
  const hasAuthHeader = Boolean(req.headers.get('authorization') || req.headers.get('Authorization'));
  const authResult = hasAuthHeader ? await verifyVerifiedStudentRequest(req.headers) : null;
  const isVerifiedUser = Boolean(authResult?.authorized);

  const remoteItems = await fetchFirestoreCourseResources(
    courseId,
    isVerifiedUser ? authResult?.idToken : undefined
  );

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

  const publicCsc115Practicals =
    courseId === 'csit-2079-csc115'
      ? SERVER_PROTECTED_BACHELOR_RESOURCES.filter(
          (r) =>
            r.id === 'csit-2079-csc115-practical-lab-reports' &&
            r.courseId === courseId &&
            (!profileId || r.curriculumProfileId === profileId) &&
            r.resourceType === 'practical_lab' &&
            (r.status === 'published' || r.status === 'verified')
        )
      : [];
  const publicPracticalIds = new Set(publicCsc115Practicals.map((r) => r.id));

  const byId = new Map<string, BachelorCourseResource>();
  [...publicUnit1Static, ...protectedStatic, ...remoteItems, ...publicCsc115Practicals].forEach((item) => {
    // Only the explicit CSC115 practical collection is public apart from Unit 1.
    if (!isVerifiedUser && item.unitNumber !== 1 && !publicPracticalIds.has(item.id)) return;
    byId.set(item.id, item);
  });

  return NextResponse.json(
    {
      resources: Array.from(byId.values()),
      restrictedUnitsLocked: !isVerifiedUser,
      lockReason: !isVerifiedUser ? authResult?.code || 'UNAUTHENTICATED' : undefined,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}
