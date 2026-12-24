import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { CHAPTERS, GRADES, SUBJECTS } from '../../../../../shared/data/curriculum';
import { ALL_BACHELOR_COURSES, BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors';
import { SERVER_PROTECTED_BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/serverProtectedResources';

/**
 * The desktop Python Studio reads repository-backed TypeScript registries from
 * the checked-out private repository using scripts/export-studio-static-catalog.ts.
 * Returns a source-aware index of static curriculum registries and managed D1
 * records. Static entries are summaries only; editing remains in the relevant
 * managed-content workflow until an explicit adoption operation is available.
 */

const limiter = new BoundedRateLimiter(60_000, 60);
const NO_STORE = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

type StudioLibraryItem = {
  id: string;
  sourceIdentifier: string;
  contentType: string;
  source: 'cloudflare-d1' | 'static-registry' | 'static-server-registry';
  title: string;
  grade?: string;
  stream?: string;
  subjectId?: string;
  chapterId?: string;
  courseId?: string;
  semesterNumber?: number;
  unitNumber?: number;
  status: string;
  version: number;
  updatedAt?: string;
  attachmentCount: number;
  academicPath?: string;
};

function safeParse(raw: unknown, fallback: unknown): unknown {
  if (typeof raw !== 'string') return raw ?? fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? value as Record<string, unknown> : {};
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE });
  }

  const auth = await requirePermission(req.headers, 'content.read', {
    primaryOwnerOnly: true,
    auditAction: 'studio_library_read',
    auditTarget: '/api/admin/studio-library',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: NO_STORE });
  }

  const url = new URL(req.url);
  const action = (url.searchParams.get('action') || 'summary').trim();
  const db = getAnalyticsDb();

  if (action === 'record') {
    const id = (url.searchParams.get('id') || '').trim();
    const type = (url.searchParams.get('type') || '').trim();
    if (!id || !type || id.includes('..') || id.includes('/') || id.includes('\\')) {
      return NextResponse.json({ error: 'Valid id and type are required.' }, { status: 400, headers: NO_STORE });
    }
    if (!db) {
      return NextResponse.json({ error: 'Cloudflare ANALYTICS_DB binding is unavailable.' }, { status: 503, headers: NO_STORE });
    }

    if (type.startsWith('csit:')) {
      const row = await db.prepare('SELECT * FROM managed_bachelor_content WHERE id = ?1').bind(id).first<Record<string, unknown>>().catch(() => null);
      if (row) {
        return NextResponse.json({
          source: 'cloudflare-d1',
          id,
          type,
          record: {
            id: String(row.id),
            programmeId: String(row.programme_id),
            curriculumProfileId: String(row.curriculum_profile_id),
            semesterNumber: Number(row.semester_number),
            courseId: String(row.course_id),
            unitId: row.unit_id ? String(row.unit_id) : undefined,
            unitNumber: row.unit_number === null || row.unit_number === undefined ? undefined : Number(row.unit_number),
            resourceType: String(row.resource_type),
            title: String(row.title),
            summary: String(row.summary || ''),
            content: String(row.content || ''),
            questions: safeParse(row.questions_json, []),
            attachments: safeParse(row.attachments_json, []),
            blocks: safeParse(row.blocks_json, []),
            status: String(row.status),
            version: Number(row.version || 1),
            updatedAt: String(row.updated_at || ''),
            source: 'cloudflare-d1',
          },
        }, { headers: NO_STORE });
      }
    } else if (type === 'calendar') {
      const row = await db.prepare('SELECT * FROM managed_calendar_events WHERE id = ?1').bind(id).first<Record<string, unknown>>().catch(() => null);
      if (row) {
        return NextResponse.json({
          source: 'cloudflare-d1',
          id,
          type,
          record: {
            id: String(row.id),
            title: String(row.title),
            nepaliTitle: String(row.nepali_title || ''),
            description: String(row.description || ''),
            category: String(row.category),
            dateIso: String(row.date_iso),
            endDateIso: row.end_date_iso ? String(row.end_date_iso) : null,
            dateBS: String(row.date_bs || ''),
            applicableGrade: String(row.applicable_grade || 'All'),
            scope: String(row.scope || 'Nationwide'),
            officialSource: String(row.official_source || ''),
            sourceUrl: row.source_url ? String(row.source_url) : '',
            lastVerifiedDate: String(row.last_verified_date || ''),
            verificationStatus: String(row.verification_status || 'official'),
            status: String(row.status),
            version: Number(row.version || 1),
            updatedAt: String(row.updated_at || ''),
          },
        }, { headers: NO_STORE });
      }
    } else {
      const row = await db.prepare('SELECT * FROM managed_site_content WHERE id = ?1').bind(id).first<Record<string, unknown>>().catch(() => null);
      if (row) {
        return NextResponse.json({
          source: 'cloudflare-d1',
          id,
          type,
          record: {
            id: String(row.id),
            contentType: String(row.content_type),
            destinationType: String(row.destination_type),
            destinationId: String(row.destination_id),
            title: String(row.title),
            summary: String(row.summary || ''),
            body: String(row.body || ''),
            status: String(row.status),
            version: Number(row.version || 1),
            subtype: String(row.subtype || ''),
            metadata: safeParse(row.metadata_json, {}),
            attachments: safeParse(row.attachments_json, []),
            blocks: safeParse(row.blocks_json, []),
            createdAt: String(row.created_at || ''),
            updatedAt: String(row.updated_at || ''),
            publishedAt: row.published_at ? String(row.published_at) : null,
          },
        }, { headers: NO_STORE });
      }
    }

    return NextResponse.json({
      error: 'D1 record not found. Repository-backed static records are loaded from the local repository catalogue.',
      code: 'RECORD_NOT_FOUND',
    }, { status: 404, headers: NO_STORE });
  }

  const allItems: StudioLibraryItem[] = [];
  const sources: Record<string, { ok: boolean; count: number; error?: string }> = {
    'static-school-registry': { ok: true, count: GRADES.length + SUBJECTS.length + CHAPTERS.length },
    'static-csit-registry': { ok: true, count: ALL_BACHELOR_COURSES.length + BACHELOR_RESOURCES.length + SERVER_PROTECTED_BACHELOR_RESOURCES.length },
    'd1-site-content': { ok: false, count: 0 },
    'd1-bachelor': { ok: false, count: 0 },
    'd1-calendar': { ok: false, count: 0 },
  };

  if (db) {
    try {
      const siteRows = await db.prepare(
        'SELECT id, content_type, destination_type, destination_id, title, status, version, updated_at, attachments_json, metadata_json FROM managed_site_content ORDER BY updated_at DESC'
      ).all<Record<string, unknown>>();
      const list = siteRows.results ?? [];
      sources['d1-site-content'] = { ok: true, count: list.length };
      for (const row of list) {
        const attachments = safeParse(row.attachments_json, []);
        const metadata = asRecord(safeParse(row.metadata_json, {}));
        allItems.push({
          id: String(row.id),
          sourceIdentifier: String(row.id),
          contentType: String(row.content_type),
          source: 'cloudflare-d1',
          title: String(row.title),
          grade: metadata.grade ? String(metadata.grade) : undefined,
          stream: metadata.stream ? String(metadata.stream) : undefined,
          subjectId: metadata.subjectId ? String(metadata.subjectId) : row.destination_type === 'subject' ? String(row.destination_id) : undefined,
          chapterId: metadata.chapterId ? String(metadata.chapterId) : row.destination_type === 'chapter' ? String(row.destination_id) : undefined,
          status: String(row.status),
          version: Number(row.version || 1),
          updatedAt: String(row.updated_at || ''),
          attachmentCount: Array.isArray(attachments) ? attachments.length : 0,
        });
      }
    } catch {
      sources['d1-site-content'] = { ok: false, count: 0, error: 'D1 managed_site_content unavailable' };
    }

    try {
      const bachelorRows = await db.prepare(
        'SELECT id, course_id, semester_number, unit_number, resource_type, title, status, version, updated_at, attachments_json FROM managed_bachelor_content ORDER BY updated_at DESC'
      ).all<Record<string, unknown>>();
      const list = bachelorRows.results ?? [];
      sources['d1-bachelor'] = { ok: true, count: list.length };
      for (const row of list) {
        const attachments = safeParse(row.attachments_json, []);
        allItems.push({
          id: String(row.id),
          sourceIdentifier: String(row.id),
          contentType: `csit:${String(row.resource_type)}`,
          source: 'cloudflare-d1',
          title: String(row.title),
          courseId: String(row.course_id),
          semesterNumber: Number(row.semester_number),
          unitNumber: row.unit_number === null || row.unit_number === undefined ? undefined : Number(row.unit_number),
          status: String(row.status),
          version: Number(row.version || 1),
          updatedAt: String(row.updated_at || ''),
          attachmentCount: Array.isArray(attachments) ? attachments.length : 0,
        });
      }
    } catch {
      sources['d1-bachelor'] = { ok: false, count: 0, error: 'D1 managed_bachelor_content unavailable' };
    }

    try {
      const calendarRows = await db.prepare(
        'SELECT id, title, category, status, version, updated_at FROM managed_calendar_events ORDER BY date_iso ASC'
      ).all<Record<string, unknown>>();
      const list = calendarRows.results ?? [];
      sources['d1-calendar'] = { ok: true, count: list.length };
      for (const row of list) {
        allItems.push({
          id: String(row.id),
          sourceIdentifier: String(row.id),
          contentType: 'calendar',
          source: 'cloudflare-d1',
          title: `${String(row.title)} (${String(row.category)})`,
          status: String(row.status),
          version: Number(row.version || 1),
          updatedAt: String(row.updated_at || ''),
          attachmentCount: 0,
        });
      }
    } catch {
      sources['d1-calendar'] = { ok: false, count: 0, error: 'D1 managed_calendar_events unavailable' };
    }
  } else {
    const error = 'Cloudflare ANALYTICS_DB binding is unavailable.';
    sources['d1-site-content'].error = error;
    sources['d1-bachelor'].error = error;
    sources['d1-calendar'].error = error;
  }

  for (const grade of GRADES) {
    allItems.push({
      id: `static:grade:${grade.id}`,
      sourceIdentifier: grade.id,
      contentType: 'school-grade',
      source: 'static-registry',
      title: grade.name,
      grade: grade.id,
      status: 'registered',
      version: 1,
      attachmentCount: 0,
      academicPath: `School / ${grade.name}`,
    });
  }

  for (const subject of SUBJECTS) {
    allItems.push({
      id: `static:subject:${subject.id}`,
      sourceIdentifier: subject.id,
      contentType: 'school-subject',
      source: 'static-registry',
      title: subject.name,
      grade: subject.grade,
      stream: subject.stream,
      subjectId: subject.id,
      status: 'registered',
      version: 1,
      attachmentCount: 0,
      academicPath: `School / Grade ${subject.grade} / ${subject.stream || 'General'} / ${subject.name}`,
    });
  }

  for (const chapter of CHAPTERS) {
    const subject = SUBJECTS.find((item) => item.id === chapter.subjectId);
    allItems.push({
      id: `static:chapter:${chapter.id}`,
      sourceIdentifier: chapter.id,
      contentType: 'school-chapter',
      source: 'static-registry',
      title: chapter.title,
      grade: subject?.grade,
      stream: subject?.stream,
      subjectId: chapter.subjectId,
      chapterId: chapter.id,
      status: 'registered',
      version: 1,
      attachmentCount: 0,
      academicPath: `School / Grade ${subject?.grade || '?'} / ${subject?.name || chapter.subjectId} / ${chapter.title}`,
    });
  }

  for (const course of ALL_BACHELOR_COURSES) {
    allItems.push({
      id: `static:csit-course:${course.id}`,
      sourceIdentifier: course.id,
      contentType: 'csit-course',
      source: 'static-registry',
      title: `${course.courseCode} — ${course.title}`,
      courseId: course.id,
      semesterNumber: course.semesterNumber,
      status: 'registered',
      version: 1,
      attachmentCount: 0,
      academicPath: `TU B.Sc. CSIT / Semester ${course.semesterNumber} / ${course.courseCode}`,
    });
  }

  for (const [resources, source] of [
    [BACHELOR_RESOURCES, 'static-registry'],
    [SERVER_PROTECTED_BACHELOR_RESOURCES, 'static-server-registry'],
  ] as const) {
    for (const resource of resources) {
      allItems.push({
        id: `${source}:${resource.id}`,
        sourceIdentifier: resource.id,
        contentType: `csit:${resource.resourceType}`,
        source,
        title: resource.title,
        courseId: resource.courseId,
        semesterNumber: resource.semesterNumber,
        unitNumber: resource.unitNumber,
        status: resource.status,
        version: Number(resource.version || 1),
        updatedAt: resource.updatedAt,
        attachmentCount: resource.attachments?.length || 0,
        academicPath: `TU B.Sc. CSIT / Semester ${resource.semesterNumber} / ${resource.courseId}${resource.unitNumber ? ` / Unit ${resource.unitNumber}` : ''}`,
      });
    }
  }

  const gradeFilter = (url.searchParams.get('grade') || '').trim();
  const streamFilter = (url.searchParams.get('stream') || '').trim();
  const subjectFilter = (url.searchParams.get('subjectId') || '').trim();
  const chapterFilter = (url.searchParams.get('chapterId') || '').trim();
  const semesterFilter = (url.searchParams.get('semesterNumber') || '').trim();
  const courseFilter = (url.searchParams.get('courseId') || '').trim();
  const unitFilter = (url.searchParams.get('unitNumber') || '').trim();
  const typeFilter = (url.searchParams.get('type') || '').trim();
  const statusFilter = (url.searchParams.get('status') || '').trim();
  const sourceFilter = (url.searchParams.get('source') || '').trim();
  const queryFilter = (url.searchParams.get('q') || '').trim().toLowerCase();

  const filtered = allItems.filter((item) => {
    if (gradeFilter && item.grade !== gradeFilter) return false;
    if (streamFilter && item.stream !== streamFilter) return false;
    if (subjectFilter && item.subjectId !== subjectFilter) return false;
    if (chapterFilter && item.chapterId !== chapterFilter) return false;
    if (semesterFilter && String(item.semesterNumber ?? '') !== semesterFilter) return false;
    if (courseFilter && item.courseId !== courseFilter) return false;
    if (unitFilter && String(item.unitNumber ?? '') !== unitFilter) return false;
    if (typeFilter && item.contentType !== typeFilter) return false;
    if (statusFilter && item.status !== statusFilter) return false;
    if (sourceFilter && item.source !== sourceFilter) return false;
    if (queryFilter) {
      const haystack = `${item.id} ${item.title} ${item.contentType} ${item.subjectId || ''} ${item.chapterId || ''} ${item.courseId || ''}`.toLowerCase();
      if (!haystack.includes(queryFilter)) return false;
    }
    return true;
  });

  const counts = {
    total: filtered.length,
    published: filtered.filter((item) => item.status === 'published' || item.status === 'verified').length,
    draft: filtered.filter((item) => item.status === 'draft').length,
    needs_review: filtered.filter((item) => item.status === 'needs_review' || item.status === 'pending_review').length,
    unpublished: filtered.filter((item) => item.status === 'unpublished').length,
    archived: filtered.filter((item) => item.status === 'archived').length,
    expired: filtered.filter((item) => item.status === 'expired').length,
    mcqs: filtered.filter((item) => item.contentType === 'mcq' || item.contentType === 'csit:mcqs').length,
  };

  const cursor = Math.max(0, Number.parseInt(url.searchParams.get('cursor') || '0', 10) || 0);
  const limit = Math.min(200, Math.max(1, Number.parseInt(url.searchParams.get('limit') || '50', 10) || 50));
  const pageItems = filtered.slice(cursor, cursor + limit);
  const nextCursor = cursor + limit < filtered.length ? String(cursor + limit) : null;

  await logSecurityAudit({
    actorUid: auth.uid,
    actorRole: auth.role,
    action: 'studio_library_summary',
    targetResource: '/api/admin/studio-library',
    result: 'success',
    context: { total: filtered.length },
    ip,
  });

  return NextResponse.json({
    sources,
    counts,
    items: pageItems,
    nextCursor,
    totalMatching: filtered.length,
  }, { headers: NO_STORE });
}
