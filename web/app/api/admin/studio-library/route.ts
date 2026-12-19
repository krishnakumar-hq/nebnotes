import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { GRADES, STREAMS, SUBJECTS, CHAPTERS, SEE_RESOURCE_DOCUMENTS } from '../../../../../shared/data/curriculum';
import { CHAPTER_NOTES } from '../../../../../shared/data/notes';
import { SOLVED_QUESTIONS } from '../../../../../shared/data/questions';
import { ASSIGNMENTS } from '../../../../../shared/data/assignments';
import { IMPORTANT_QUESTIONS } from '../../../../../shared/data/importantQuestions';
import { MODEL_PAPERS } from '../../../../../shared/data/modelPapers';
import { FLASHCARDS } from '../../../../../shared/data/flashcards';
import { ALL_BACHELOR_COURSES, BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors';
import { SERVER_PROTECTED_BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/serverProtectedResources';
import { NOTICES } from '../../../../../shared/data/notices';
import { OFFICIAL_RESULTS } from '../../../../../shared/data/results';

export const runtime = 'edge';

const limiter = new BoundedRateLimiter(60_000, 60);
const NO_STORE = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

type StudioLibraryItem = {
  id: string;
  contentType: string;
  source: 'static' | 'server-static' | 'cloudflare-d1';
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
};

function buildStaticCatalogue(): StudioLibraryItem[] {
  const items: StudioLibraryItem[] = [];
  for (const n of CHAPTER_NOTES) {
    items.push({
      id: n.id,
      contentType: 'note',
      source: 'static',
      title: n.title,
      grade: n.grade,
      stream: n.stream,
      subjectId: n.subjectId,
      chapterId: n.chapterId,
      status: n.status || 'published',
      version: n.version || 1,
      updatedAt: n.lastUpdated,
      attachmentCount: 0,
    });
  }
  for (const q of SOLVED_QUESTIONS) {
    items.push({
      id: q.id,
      contentType: q.type === 'mcq' ? 'mcq' : 'question',
      source: 'static',
      title: q.questionText.slice(0, 140),
      grade: q.grade,
      stream: q.stream,
      subjectId: q.subjectId,
      chapterId: q.chapterId,
      status: q.status || 'published',
      version: 1,
      attachmentCount: 0,
    });
  }
  for (const a of ASSIGNMENTS) {
    items.push({
      id: a.id,
      contentType: 'assignment',
      source: 'static',
      title: a.title,
      grade: a.grade,
      stream: a.stream,
      subjectId: a.subjectId,
      chapterId: a.chapterId,
      status: a.status || 'published',
      version: 1,
      updatedAt: a.createdAt,
      attachmentCount: 0,
    });
  }
  for (const iq of IMPORTANT_QUESTIONS) {
    items.push({
      id: iq.id,
      contentType: 'important_question',
      source: 'static',
      title: iq.questionText.slice(0, 140),
      grade: iq.grade,
      stream: iq.stream,
      subjectId: iq.subjectId,
      chapterId: iq.chapterId,
      status: iq.status || 'published',
      version: 1,
      attachmentCount: 0,
    });
  }
  for (const mp of MODEL_PAPERS) {
    items.push({
      id: mp.id,
      contentType: 'model_paper',
      source: 'static',
      title: mp.title,
      grade: mp.grade,
      stream: mp.stream,
      subjectId: mp.subjectId,
      status: 'published',
      version: 1,
      attachmentCount: 0,
    });
  }
  for (const fc of FLASHCARDS) {
    items.push({
      id: fc.id,
      contentType: 'flashcard',
      source: 'static',
      title: fc.front.slice(0, 140),
      grade: fc.grade,
      subjectId: fc.subjectId,
      chapterId: fc.chapterId,
      status: 'published',
      version: 1,
      attachmentCount: 0,
    });
  }
  for (const doc of SEE_RESOURCE_DOCUMENTS) {
    items.push({
      id: doc.id,
      contentType: 'resource_document',
      source: 'static',
      title: doc.title,
      subjectId: doc.subjectId,
      chapterId: doc.chapterId,
      status: doc.isVerified ? 'published' : 'draft',
      version: 1,
      updatedAt: doc.updatedAt || doc.createdAt,
      attachmentCount: 0,
    });
  }
  for (const b of BACHELOR_RESOURCES) {
    items.push({
      id: b.id,
      contentType: `csit:${b.resourceType}`,
      source: 'static',
      title: b.title,
      courseId: b.courseId,
      semesterNumber: b.semesterNumber,
      unitNumber: b.unitNumber,
      status: b.status || 'published',
      version: b.version || 1,
      updatedAt: b.updatedAt,
      attachmentCount: Array.isArray(b.attachments) ? b.attachments.length : 0,
    });
  }
  for (const notice of NOTICES) {
    items.push({
      id: notice.id,
      contentType: 'notice',
      source: 'static',
      title: notice.title,
      status: notice.status === 'active' ? 'published' : notice.status,
      version: 1,
      updatedAt: notice.updatedAtAD || notice.publishedAtISO,
      attachmentCount: Number(Boolean(notice.image)) + Number(Boolean(notice.attachmentUrl)),
    });
  }
  for (const result of OFFICIAL_RESULTS) {
    items.push({
      id: result.id,
      contentType: 'result',
      source: 'static',
      title: result.title,
      grade: result.grade,
      status: 'published',
      version: 1,
      updatedAt: result.publishedDateAD,
      attachmentCount: 0,
    });
  }
  for (const b of SERVER_PROTECTED_BACHELOR_RESOURCES) {
    items.push({
      id: b.id,
      contentType: `csit:${b.resourceType}`,
      source: 'server-static',
      title: b.title,
      courseId: b.courseId,
      semesterNumber: b.semesterNumber,
      unitNumber: b.unitNumber,
      status: b.status || 'published',
      version: b.version || 1,
      updatedAt: b.updatedAt,
      attachmentCount: Array.isArray(b.attachments) ? b.attachments.length : 0,
    });
  }
  return items;
}

function findStaticRecord(id: string, type: string): { source: string; record: unknown } | null {
  if (type === 'note') {
    const found = CHAPTER_NOTES.find((n) => n.id === id);
    return found ? { source: 'static', record: found } : null;
  }
  if (type === 'mcq' || type === 'question') {
    const found = SOLVED_QUESTIONS.find((q) => q.id === id);
    return found ? { source: 'static', record: found } : null;
  }
  if (type === 'assignment') {
    const found = ASSIGNMENTS.find((a) => a.id === id);
    return found ? { source: 'static', record: found } : null;
  }
  if (type === 'important_question') {
    const found = IMPORTANT_QUESTIONS.find((iq) => iq.id === id);
    return found ? { source: 'static', record: found } : null;
  }
  if (type === 'model_paper') {
    const found = MODEL_PAPERS.find((mp) => mp.id === id);
    return found ? { source: 'static', record: found } : null;
  }
  if (type === 'flashcard') {
    const found = FLASHCARDS.find((fc) => fc.id === id);
    return found ? { source: 'static', record: found } : null;
  }
  if (type === 'resource_document') {
    const found = SEE_RESOURCE_DOCUMENTS.find((d) => d.id === id);
    return found ? { source: 'static', record: found } : null;
  }
  if (type === 'notice') {
    const found = NOTICES.find((n) => n.id === id);
    return found ? { source: 'static', record: found } : null;
  }
  if (type === 'result') {
    const found = OFFICIAL_RESULTS.find((r) => r.id === id);
    return found ? { source: 'static', record: found } : null;
  }
  if (type.startsWith('csit:')) {
    const prot = SERVER_PROTECTED_BACHELOR_RESOURCES.find((b) => b.id === id);
    if (prot) return { source: 'server-static', record: prot };
    const pub = BACHELOR_RESOURCES.find((b) => b.id === id);
    return pub ? { source: 'static', record: pub } : null;
  }
  return null;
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
    const safeParse = (raw: unknown, fallback: unknown) => {
      if (typeof raw !== 'string') return raw ?? fallback;
      try { return JSON.parse(raw); } catch { return fallback; }
    };
    if (db) {
      if (type.startsWith('csit:')) {
        const row = await db.prepare('SELECT * FROM managed_bachelor_content WHERE id = ?1').bind(id).first<Record<string, unknown>>().catch(() => null);
        if (row) {
          const attachments = safeParse(row.attachments_json, []);
          const blocks = safeParse(row.blocks_json, []);
          const questions = safeParse(row.questions_json, []);
          return NextResponse.json({
            source: 'cloudflare-d1', id, type,
            record: {
              id: String(row.id), programmeId: String(row.programme_id), curriculumProfileId: String(row.curriculum_profile_id),
              semesterNumber: Number(row.semester_number), courseId: String(row.course_id),
              unitId: row.unit_id ? String(row.unit_id) : undefined,
              unitNumber: row.unit_number === null || row.unit_number === undefined ? undefined : Number(row.unit_number),
              resourceType: String(row.resource_type), title: String(row.title), summary: String(row.summary || ''),
              content: String(row.content || ''), questions, attachments, blocks,
              status: String(row.status), version: Number(row.version || 1),
              updatedAt: String(row.updated_at || ''), source: 'cloudflare-d1',
            },
          }, { headers: NO_STORE });
        }
      } else if (type === 'calendar') {
        const row = await db.prepare('SELECT * FROM managed_calendar_events WHERE id = ?1').bind(id).first<Record<string, unknown>>().catch(() => null);
        if (row) {
          return NextResponse.json({
            source: 'cloudflare-d1', id, type,
            record: {
              id: String(row.id), title: String(row.title), nepaliTitle: String(row.nepali_title || ''),
              description: String(row.description || ''), category: String(row.category),
              dateIso: String(row.date_iso), endDateIso: row.end_date_iso ? String(row.end_date_iso) : null,
              dateBS: String(row.date_bs || ''), applicableGrade: String(row.applicable_grade || 'All'),
              scope: String(row.scope || 'Nationwide'), officialSource: String(row.official_source || ''),
              sourceUrl: row.source_url ? String(row.source_url) : '', lastVerifiedDate: String(row.last_verified_date || ''),
              verificationStatus: String(row.verification_status || 'official'), status: String(row.status),
              version: Number(row.version || 1), updatedAt: String(row.updated_at || ''),
            },
          }, { headers: NO_STORE });
        }
      } else {
        const row = await db.prepare('SELECT * FROM managed_site_content WHERE id = ?1').bind(id).first<Record<string, unknown>>().catch(() => null);
        if (row) {
          return NextResponse.json({
            source: 'cloudflare-d1', id, type,
            record: {
              id: String(row.id), contentType: String(row.content_type), destinationType: String(row.destination_type),
              destinationId: String(row.destination_id), title: String(row.title), summary: String(row.summary || ''),
              body: String(row.body || ''), status: String(row.status), version: Number(row.version || 1),
              subtype: String(row.subtype || ''), metadata: safeParse(row.metadata_json, {}),
              attachments: safeParse(row.attachments_json, []), blocks: safeParse(row.blocks_json, []),
              createdAt: String(row.created_at || ''), updatedAt: String(row.updated_at || ''),
              publishedAt: row.published_at ? String(row.published_at) : null,
            },
          }, { headers: NO_STORE });
        }
      }
    }
    const staticFound = findStaticRecord(id, type);
    if (!staticFound) {
      return NextResponse.json({ error: 'Record not found.' }, { status: 404, headers: NO_STORE });
    }
    return NextResponse.json({ source: staticFound.source, id, type, record: staticFound.record }, { headers: NO_STORE });
  }

  const allItems = buildStaticCatalogue();
  const sources: Record<string, { ok: boolean; count: number; error?: string }> = {
    'static-school': { ok: true, count: allItems.filter((i) => !i.contentType.startsWith('csit:')).length },
    'static-csit': { ok: true, count: allItems.filter((i) => i.contentType.startsWith('csit:')).length },
    'd1-site-content': { ok: false, count: 0 },
    'd1-bachelor': { ok: false, count: 0 },
    'd1-calendar': { ok: false, count: 0 },
  };

  if (db) {
    try {
      const siteRows = await db.prepare('SELECT id, content_type, destination_type, destination_id, title, status, version, updated_at, attachments_json FROM managed_site_content ORDER BY updated_at DESC').all<Record<string, unknown>>();
      const list = siteRows.results ?? [];
      sources['d1-site-content'] = { ok: true, count: list.length };
      for (const row of list) {
        const attachments = (() => { try { return JSON.parse(String(row.attachments_json || '[]')); } catch { return []; } })();
        allItems.push({
          id: String(row.id),
          contentType: String(row.content_type),
          source: 'cloudflare-d1',
          title: String(row.title),
          subjectId: row.destination_type === 'subject' ? String(row.destination_id) : undefined,
          chapterId: row.destination_type === 'chapter' ? String(row.destination_id) : undefined,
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
      const bachRows = await db.prepare('SELECT id, course_id, semester_number, unit_number, resource_type, title, status, version, updated_at, attachments_json FROM managed_bachelor_content ORDER BY updated_at DESC').all<Record<string, unknown>>();
      const list = bachRows.results ?? [];
      sources['d1-bachelor'] = { ok: true, count: list.length };
      for (const row of list) {
        const attachments = (() => { try { return JSON.parse(String(row.attachments_json || '[]')); } catch { return []; } })();
        allItems.push({
          id: String(row.id),
          contentType: `csit:${String(row.resource_type)}`,
          source: 'cloudflare-d1',
          title: String(row.title),
          courseId: String(row.course_id),
          semesterNumber: Number(row.semester_number),
          unitNumber: row.unit_number === null ? undefined : Number(row.unit_number),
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
      const calRows = await db.prepare('SELECT id, title, category, status, version, updated_at FROM managed_calendar_events ORDER BY date_iso ASC').all<Record<string, unknown>>();
      const list = calRows.results ?? [];
      sources['d1-calendar'] = { ok: true, count: list.length };
      for (const row of list) {
        allItems.push({
          id: String(row.id),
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
    const err = 'Cloudflare ANALYTICS_DB binding is unavailable.';
    sources['d1-site-content'].error = err;
    sources['d1-bachelor'].error = err;
    sources['d1-calendar'].error = err;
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
      const hay = `${item.id} ${item.title} ${item.contentType} ${item.subjectId || ''} ${item.chapterId || ''} ${item.courseId || ''}`.toLowerCase();
      if (!hay.includes(queryFilter)) return false;
    }
    return true;
  });

  const counts = {
    total: filtered.length,
    published: filtered.filter((i) => i.status === 'published' || i.status === 'verified').length,
    draft: filtered.filter((i) => i.status === 'draft').length,
    needs_review: filtered.filter((i) => i.status === 'needs_review' || i.status === 'pending_review').length,
    unpublished: filtered.filter((i) => i.status === 'unpublished').length,
    archived: filtered.filter((i) => i.status === 'archived').length,
    expired: filtered.filter((i) => i.status === 'expired').length,
    mcqs: filtered.filter((i) => i.contentType === 'mcq' || i.contentType === 'csit:mcqs').length,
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
    curriculum: { grades: GRADES, streams: STREAMS, subjects: SUBJECTS, chapters: CHAPTERS, courses: ALL_BACHELOR_COURSES },
    sources,
    counts,
    items: pageItems,
    nextCursor,
    totalMatching: filtered.length,
  }, { headers: NO_STORE });
}
