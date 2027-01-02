import { BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/csitResources';
import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { logSecurityAudit, requirePermission, requireAdminMutation } from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { CHAPTERS, GRADES, SUBJECTS } from '../../../../../shared/data/curriculum';
import { ALL_BACHELOR_COURSES } from '../../../../../shared/data/bachelors';
import { SERVER_PROTECTED_BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/serverProtectedResources';
import { getStaticSchoolMcqs, staticSchoolSource } from '../../../../lib/staticSchoolMcqs';
import { STATIC_EDITOR_CONTENT_RECORDS } from '../../../../../shared/data/editorContentCatalog.generated';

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
  subtype?: string;
  source: 'cloudflare-d1' | 'static-registry' | 'static-server-registry' | 'static-json';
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
  duplicateCandidates?: string[];
  publicVisible?: boolean;
  managedCopyId?: string;
  adoptable?: boolean;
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

export async function POST(req: NextRequest) {
  // Preserve the original request bytes for server-side operation binding;
  // the handler may parse req.json()/req.text() before the authorization step.
  const reauthRequest = req.clone();
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: NO_STORE });
  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!body || body.action !== 'visibility') {
    return NextResponse.json({ error: 'Unsupported library action.' }, { status: 400, headers: NO_STORE });
  }
  const sourceIdentifier = typeof body.sourceIdentifier === 'string' ? body.sourceIdentifier : '';
  const visible = body.visible;
  const sourceRecord = STATIC_EDITOR_CONTENT_RECORDS.find((item) => item.sourceIdentifier === sourceIdentifier) || staticSchoolSource(sourceIdentifier);
  if (!sourceRecord || !['note', 'question'].includes(sourceRecord.type) || typeof visible !== 'boolean') {
    return NextResponse.json({ error: 'A registered static source and visibility value are required.' }, { status: 400, headers: NO_STORE });
  }
  const record = sourceRecord.record;
  const destinationId = typeof record.chapterId === 'string' ? record.chapterId : typeof record.subjectId === 'string' ? record.subjectId : '';
  const destinationType = typeof record.chapterId === 'string' ? 'chapter' : 'subject';
  if (!destinationId || destinationType !== 'chapter' || !CHAPTERS.some((chapter) => chapter.id === destinationId)) return NextResponse.json({ error: 'The source has no registered chapter destination.' }, { status: 400, headers: NO_STORE });
  const auth = await requireAdminMutation(reauthRequest, 'content.publish', {
    primaryOwnerOnly: true,
    auditAction: visible ? 'static_content_show' : 'static_content_hide',
    auditTarget: '/api/admin/studio-library',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: NO_STORE });
  }
  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ error: 'ANALYTICS_DB binding is unavailable.', code: 'ANALYTICS_DB_UNAVAILABLE' }, { status: 503, headers: NO_STORE });
  const recordId = String(record.id || sourceIdentifier);
  const now = new Date().toISOString();
  try {
    await db.batch([
      db.prepare(`INSERT INTO managed_static_content_visibility_history(source_identifier,source_content_id,previous_visible,next_visible,actor_uid,actor_email,created_at)
        VALUES(?1,?2,(SELECT is_visible FROM managed_static_content_visibility WHERE source_identifier=?1),?3,?4,?5,?6)`)
        .bind(sourceIdentifier, recordId, visible ? 1 : 0, auth.uid, auth.email || null, now),
      db.prepare(`INSERT INTO managed_static_content_visibility(source_identifier,source_content_id,destination_type,destination_id,is_visible,updated_by_uid,updated_by_email,updated_at)
        VALUES(?1,?2,?3,?4,?5,?6,?7,?8)
        ON CONFLICT(source_identifier) DO UPDATE SET source_content_id=excluded.source_content_id,destination_type=excluded.destination_type,destination_id=excluded.destination_id,is_visible=excluded.is_visible,updated_by_uid=excluded.updated_by_uid,updated_by_email=excluded.updated_by_email,updated_at=excluded.updated_at`)
        .bind(sourceIdentifier, recordId, destinationType, destinationId, visible ? 1 : 0, auth.uid, auth.email || null, now),
    ]);
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    const missingTable = /no such table/i.test(message);
    if (/no such column/i.test(message)) return NextResponse.json({ error: 'The visibility schema is incomplete. Verify migration 0014 in the configured database.', code: 'STATIC_VISIBILITY_SCHEMA_INVALID' }, { status: 503, headers: NO_STORE });
    if (/unpublish the managed copy/i.test(message)) return NextResponse.json({ error: 'Unpublish the managed copy before restoring the static source.', code: 'MANAGED_COPY_PUBLISHED' }, { status: 409, headers: NO_STORE });
    return NextResponse.json({ error: missingTable ? 'Static visibility tables are not present in this database. Verify migration status for the configured ANALYTICS_DB.' : 'Static visibility update failed in the configured ANALYTICS_DB.', code: missingTable ? 'STATIC_VISIBILITY_MIGRATION_REQUIRED' : 'STATIC_VISIBILITY_WRITE_FAILED' }, { status: 503, headers: NO_STORE });
  }
  await logSecurityAudit({ actorUid: auth.uid, actorRole: auth.role, action: visible ? 'static_content_show' : 'static_content_hide', targetResource: '/api/admin/studio-library', result: 'success', context: { sourceIdentifier, sourceContentId: recordId }, ip });
  return NextResponse.json({ ok: true, sourceIdentifier, visible, updatedAt: now }, { headers: NO_STORE });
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
  const searchTextById = new Map<string, string>();
  const needsContentSearch = Boolean(url.searchParams.get('q')?.trim());
  if (action === 'visibility-history') {
    const sourceIdentifier = url.searchParams.get('sourceIdentifier') || '';
    if (!STATIC_EDITOR_CONTENT_RECORDS.some((item) => item.sourceIdentifier === sourceIdentifier) && !staticSchoolSource(sourceIdentifier)) {
      return NextResponse.json({ error: 'Static source not found.' }, { status: 404, headers: NO_STORE });
    }
    if (!db) return NextResponse.json({ error: 'Content storage is unavailable.' }, { status: 503, headers: NO_STORE });
    try {
      const rows = await db.prepare('SELECT previous_visible,next_visible,created_at FROM managed_static_content_visibility_history WHERE source_identifier=?1 ORDER BY id DESC LIMIT 100')
        .bind(sourceIdentifier).all();
      return NextResponse.json({ history: rows.results || [] }, { headers: NO_STORE });
    } catch {
      return NextResponse.json({ error: 'Visibility history is unavailable. Verify migration 0014.' }, { status: 503, headers: NO_STORE });
    }
  }

  if (action === 'record') {
    const id = (url.searchParams.get('id') || '').trim();
    const type = (url.searchParams.get('type') || '').trim();
    const source = (url.searchParams.get('source') || 'cloudflare-d1').trim();
    const sourceIdentifier = (url.searchParams.get('sourceIdentifier') || '').trim();
    if (!id || !type || id.includes('..') || id.includes('/') || id.includes('\\')) {
      return NextResponse.json({ error: 'Valid id and type are required.' }, { status: 400, headers: NO_STORE });
    }
    if (source === 'static-json') {
      const item = STATIC_EDITOR_CONTENT_RECORDS.find((entry) => entry.sourceIdentifier === sourceIdentifier) || staticSchoolSource(sourceIdentifier);
      if (!item || id !== `static-json:${String(item.record.id || item.sourceIdentifier)}`) {
        return NextResponse.json({ error: 'Static source record was not found.', code: 'RECORD_NOT_FOUND' }, { status: 404, headers: NO_STORE });
      }
      let publicVisible: boolean | null = null;
      if (db) {
        try {
          const row = await db.prepare('SELECT is_visible FROM managed_static_content_visibility WHERE source_identifier=?1').bind(sourceIdentifier).first<{ is_visible: number }>();
          publicVisible = row ? Number(row.is_visible) === 1 : true;
        } catch { /* missing override table is reported by System Health and shown as unknown here */ }
      }
      return NextResponse.json({ source, id, type, sourceIdentifier, record: item.record, publicVisible }, { headers: NO_STORE });
    }
    if ((source === 'static-registry' || source === 'static-server-registry') && type.startsWith('csit:')) {
      const registry = source === 'static-registry' ? BACHELOR_RESOURCES : SERVER_PROTECTED_BACHELOR_RESOURCES;
      const item = registry.find((entry) => entry.id === sourceIdentifier && id === source + ':' + entry.id && type === 'csit:' + entry.resourceType);
      if (!item) return NextResponse.json({ error: 'CSIT source record not found.' }, { status: 404, headers: NO_STORE });
      return NextResponse.json({ source, id, type, record: item }, { headers: NO_STORE });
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
  const managedSourceById = new Map<string, string>();
  const sources: Record<string, { ok: boolean; count: number; error?: string }> = {
    'static-editor-json': { ok: true, count: STATIC_EDITOR_CONTENT_RECORDS.length + getStaticSchoolMcqs().length },
    'static-school-registry': { ok: true, count: GRADES.length + SUBJECTS.length + CHAPTERS.length },
    'static-csit-registry': { ok: true, count: ALL_BACHELOR_COURSES.length + BACHELOR_RESOURCES.length + SERVER_PROTECTED_BACHELOR_RESOURCES.length },
    'd1-site-content': { ok: false, count: 0 },
    'd1-bachelor': { ok: false, count: 0 },
    'd1-calendar': { ok: false, count: 0 },
    'static-visibility-overrides': { ok: false, count: 0 },
  };

  if (db) {
    try {
      const siteRows = await db.prepare(
        'SELECT id, content_type, subtype, destination_type, destination_id, title, status, version, updated_at, attachments_json, metadata_json' + (needsContentSearch ? ', summary, body, blocks_json' : '') + ' FROM managed_site_content ORDER BY updated_at DESC'
      ).all<Record<string, unknown>>();
      const list = siteRows.results ?? [];
      sources['d1-site-content'] = { ok: true, count: list.length };
      for (const row of list) {
        if (needsContentSearch) searchTextById.set(String(row.id), [row.summary, row.body, row.blocks_json].join(' ').toLowerCase());
        const attachments = safeParse(row.attachments_json, []);
        const metadata = asRecord(safeParse(row.metadata_json, {}));
        if (metadata.sourceType === 'static-json' && typeof metadata.sourceIdentifier === 'string') {
          managedSourceById.set(String(row.id), metadata.sourceIdentifier);
        }
        const chapterId = row.destination_type === 'chapter' ? String(row.destination_id) : metadata.chapterId ? String(metadata.chapterId) : undefined;
        const chapter = CHAPTERS.find((entry) => entry.id === chapterId);
        const subjectId = chapter?.subjectId || (row.destination_type === 'subject' ? String(row.destination_id) : metadata.subjectId ? String(metadata.subjectId) : undefined);
        const subject = SUBJECTS.find((entry) => entry.id === subjectId);
        allItems.push({
          id: String(row.id),
          sourceIdentifier: String(row.id),
          contentType: String(row.content_type),
          subtype: String(row.subtype || ''),
          source: 'cloudflare-d1',
          title: String(row.title),
          grade: subject?.grade || (metadata.grade ? String(metadata.grade) : undefined),
          stream: subject?.stream || (metadata.stream ? String(metadata.stream) : undefined),
          subjectId,
          chapterId,
          academicPath: subject ? `School / Grade ${subject.grade} / ${subject.name}${chapter ? ` / ${chapter.title}` : ''}` : undefined,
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
        'SELECT id, course_id, semester_number, unit_number, resource_type, title, status, version, updated_at, attachments_json' + (needsContentSearch ? ', summary, content, questions_json, blocks_json' : '') + ' FROM managed_bachelor_content ORDER BY updated_at DESC'
      ).all<Record<string, unknown>>();
      const list = bachelorRows.results ?? [];
      sources['d1-bachelor'] = { ok: true, count: list.length };
      for (const row of list) {
        if (needsContentSearch) searchTextById.set(String(row.id), [row.summary, row.content, row.questions_json, row.blocks_json].join(' ').toLowerCase());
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
    sources['static-visibility-overrides'].error = error;
  }

  const visibilityBySource = new Map<string, boolean>();
  if (db) {
    try {
      const rows = await db.prepare('SELECT source_identifier,is_visible FROM managed_static_content_visibility').all<{ source_identifier: string; is_visible: number }>();
      for (const row of rows.results || []) visibilityBySource.set(row.source_identifier, Number(row.is_visible) === 1);
      sources['static-visibility-overrides'] = { ok: true, count: visibilityBySource.size };
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      sources['static-visibility-overrides'] = { ok: false, count: 0, error: /no such table/i.test(message) ? 'Visibility table is missing; verify migration 0014 in this database.' : 'Visibility query failed in the configured ANALYTICS_DB.' };
    }
  }

  const csitLinks = new Map<string, { managed_id: string; is_visible: number }>();
  let csitVisibilityKnown = false;
  if (db) {
    try {
      const links = await db.prepare('SELECT source_id,managed_id,is_visible FROM managed_csit_source_links')
        .all<{ source_id: string; managed_id: string; is_visible: number }>();
      for (const link of links.results || []) csitLinks.set(link.source_id, link);
      csitVisibilityKnown = true;
    } catch (error) {
      if (error instanceof Error && /no such table:\s*managed_csit_source_links/i.test(error.message)) csitVisibilityKnown = true;
    }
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
      const link = csitLinks.get(resource.id);
      allItems.push({
        id: `${source}:${resource.id}`,
        sourceIdentifier: resource.id,
        contentType: `csit:${resource.resourceType}`,
        publicVisible: csitVisibilityKnown ? !link || link.is_visible === 1 : undefined,
        managedCopyId: link?.managed_id,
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

  for (const mcq of getStaticSchoolMcqs()) {
    const sourceIdentifier = String(mcq.id);
    const id = 'static-json:' + sourceIdentifier;
    if (needsContentSearch) searchTextById.set(id, JSON.stringify(mcq).toLowerCase());
    allItems.push({
      id, sourceIdentifier, source: 'static-json', contentType: 'question', subtype: 'mcq',
      title: String(mcq.questionText || '').slice(0, 200), grade: mcq.grade, stream: mcq.stream,
      subjectId: mcq.subjectId, chapterId: mcq.chapterId, status: 'published', version: 1, attachmentCount: 0,
      academicPath: 'School / Grade ' + String(mcq.grade || '11') + ' / ' + String(mcq.subjectId === 'g11-sci-chem' ? 'Chemistry' : mcq.subjectId === 'g11-sci-math' ? 'Mathematics' : mcq.subjectId === 'g11-sci-cs' ? 'Computer Science' : 'Physics') + ' / ' + String(mcq.topicTitle || mcq.chapterId),
      adoptable: 'sourceAdoptable' in mcq ? Boolean(mcq.sourceAdoptable) : Boolean(staticSchoolSource(sourceIdentifier)?.adoptable),
      publicVisible: sources['static-visibility-overrides'].ok ? visibilityBySource.get(sourceIdentifier) ?? true : undefined,
    });
  }

  for (const entry of STATIC_EDITOR_CONTENT_RECORDS) {
    const record = entry.record;
    const id = String(record.id || entry.sourceIdentifier);
    const contentType = entry.type === 'csit-resource'
      ? `csit:${String(record.resourceType || 'resource')}`
      : entry.type === 'question' ? 'question'
        : entry.type === 'note' ? 'note' : String(record.contentType || 'resource');
    const subjectId = typeof record.subjectId === 'string' ? record.subjectId : undefined;
    const chapterId = typeof record.chapterId === 'string' ? record.chapterId : undefined;
    const courseId = typeof record.courseId === 'string' ? record.courseId : undefined;
    const grade = typeof record.grade === 'string' ? record.grade : undefined;
    const semesterNumber = Number.isFinite(Number(record.semesterNumber)) ? Number(record.semesterNumber) : undefined;
    const unitNumber = Number.isFinite(Number(record.unitNumber)) ? Number(record.unitNumber) : undefined;
    const title = String(record.title || record.questionText || record.resourceTitle || id);
    const academicPath = courseId
      ? `TU B.Sc. CSIT / Semester ${semesterNumber ?? '?'} / ${courseId}${unitNumber ? ` / Unit ${unitNumber}` : ''}`
      : `School / Grade ${grade || '?'} / ${subjectId || 'Unmapped subject'}${chapterId ? ` / ${chapterId}` : ''}`;
    if (needsContentSearch) searchTextById.set('static-json:' + id, JSON.stringify(record).toLowerCase());
    allItems.push({
      id: `static-json:${id}`,
      sourceIdentifier: entry.sourceIdentifier,
      contentType,
      source: 'static-json',
      title,
      grade,
      stream: typeof record.stream === 'string' ? record.stream : undefined,
      subjectId,
      chapterId,
      courseId,
      semesterNumber,
      unitNumber,
      status: typeof record.status === 'string' ? record.status : 'registered',
      version: Number(record.version || 1),
      updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : typeof record.lastUpdated === 'string' ? record.lastUpdated : undefined,
      attachmentCount: Array.isArray(record.attachments) ? record.attachments.length : 0,
      academicPath,
      publicVisible: sources['static-visibility-overrides'].ok && ['note', 'question'].includes(contentType) && chapterId
        ? visibilityBySource.get(entry.sourceIdentifier) ?? true
        : undefined,
    });
  }

  // Title, destination and type are used only to surface candidates for human review.
  // No candidate is automatically merged, hidden, or deleted.
  const duplicateGroups = new Map<string, StudioLibraryItem[]>();
  for (const item of allItems) {
    if (!['note', 'question', 'important_question'].includes(item.contentType)) continue;
    const destination = item.chapterId || item.subjectId;
    if (!destination) continue;
    const normalizedTitle = item.title.normalize('NFKC').toLocaleLowerCase().trim().replace(/\s+/g, ' ');
    if (!normalizedTitle) continue;
    const key = `${item.contentType}:${destination}:${normalizedTitle}`;
    duplicateGroups.set(key, [...(duplicateGroups.get(key) || []), item]);
  }
  duplicateGroups.forEach((group) => {
    if (new Set(group.map((item) => item.source)).size < 2) return;
    const ids = group.map((item) => item.id);
    for (const item of group) item.duplicateCandidates = ids.filter((id) => id !== item.id);
  });
  // Source associations identify a copy even after either title is edited.
  managedSourceById.forEach((sourceIdentifier, managedId) => {
    const managed = allItems.find((item) => item.source === 'cloudflare-d1' && item.id === managedId);
    const original = allItems.find((item) => item.source === 'static-json' && item.sourceIdentifier === sourceIdentifier);
    if (managed && original) {
      original.managedCopyId = managed.id;
      managed.duplicateCandidates = Array.from(new Set([...(managed.duplicateCandidates || []), original.id]));
      original.duplicateCandidates = Array.from(new Set([...(original.duplicateCandidates || []), managed.id]));
    }
  });

  for (const item of allItems) {
    if (!item.managedCopyId) continue;
    const managed = allItems.find((candidate) => candidate.source === 'cloudflare-d1' && candidate.id === item.managedCopyId);
    if (managed) {
      item.duplicateCandidates = Array.from(new Set([...(item.duplicateCandidates || []), managed.id]));
      managed.duplicateCandidates = Array.from(new Set([...(managed.duplicateCandidates || []), item.id]));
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
  const sort = (url.searchParams.get('sort') || 'updated-desc').trim();
  const statusFilter = (url.searchParams.get('status') || '').trim();
  const sourceFilter = (url.searchParams.get('source') || '').trim();
  const visibilityFilter = (url.searchParams.get('visibility') || '').trim();
  const queryFilter = (url.searchParams.get('q') || '').trim().toLowerCase();

  const filtered = allItems.filter((item) => {
    if (gradeFilter && item.grade !== gradeFilter) return false;
    if (streamFilter && item.stream !== streamFilter) return false;
    if (subjectFilter && item.subjectId !== subjectFilter) return false;
    if (chapterFilter && item.chapterId !== chapterFilter) return false;
    if (semesterFilter && String(item.semesterNumber ?? '') !== semesterFilter) return false;
    if (courseFilter && item.courseId !== courseFilter) return false;
    if (unitFilter && String(item.unitNumber ?? '') !== unitFilter) return false;
    if (typeFilter && (typeFilter === 'mcq' ? item.subtype !== 'mcq' : item.contentType !== typeFilter)) return false;
    if (statusFilter && item.status !== statusFilter) return false;
    if (sourceFilter && item.source !== sourceFilter) return false;
    if (visibilityFilter === 'visible' && item.publicVisible !== true) return false;
    if (visibilityFilter === 'hidden' && item.publicVisible !== false) return false;
    if (queryFilter) {
      const haystack = `${item.id} ${item.sourceIdentifier} ${item.title} ${item.academicPath || ''} ${item.contentType} ${item.subjectId || ''} ${item.chapterId || ''} ${item.courseId || ''} ${searchTextById.get(item.id) || ''}`.toLowerCase();
      if (!haystack.includes(queryFilter)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => {
    if (sort === 'title-asc') return a.title.localeCompare(b.title, undefined, { sensitivity: 'base' });
    if (sort === 'title-desc') return b.title.localeCompare(a.title, undefined, { sensitivity: 'base' });
    return String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')) || a.title.localeCompare(b.title, undefined, { sensitivity: 'base' });
  });

  const counts = {
    total: filtered.length,
    published: filtered.filter((item) => item.status === 'published' || item.status === 'verified').length,
    draft: filtered.filter((item) => item.status === 'draft').length,
    needs_review: filtered.filter((item) => item.status === 'needs_review' || item.status === 'pending_review').length,
    unpublished: filtered.filter((item) => item.status === 'unpublished').length,
    archived: filtered.filter((item) => item.status === 'archived').length,
    expired: filtered.filter((item) => item.status === 'expired').length,
    mcqs: filtered.filter((item) => item.subtype === 'mcq' || item.contentType === 'csit:mcqs').length,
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
