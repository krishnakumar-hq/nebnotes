import { NextRequest, NextResponse } from 'next/server';
import {
  CSIT_COURSES_SEM_1_TO_4,
} from '../../../../../shared/data/bachelors/csitCoursesSem1to4';
import {
  CSIT_COURSES_SEM_5_TO_6,
} from '../../../../../shared/data/bachelors/csitCoursesSem5to6';
import {
  CSIT_COURSES_SEM_7_TO_8,
} from '../../../../../shared/data/bachelors/csitCoursesSem7to8';
import { CHAPTERS, SUBJECTS } from '../../../../../shared/data/curriculum';
import { getAnalyticsDb } from '../../../../../lib/analytics/d1Client';
import { createSecureId } from '../../../../../lib/secureIds';
import { logSecurityAudit, requirePermission } from '../../../../../lib/rbacServer';
import { recordAdminActivity } from '../../../../../lib/adminActivity';
import { BoundedRateLimiter, getClientIp } from '../../../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 30);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const PUBLIC_STATUSES = new Set(['draft', 'needs_review', 'published', 'archived']);
const COURSES = [
  ...CSIT_COURSES_SEM_1_TO_4,
  ...CSIT_COURSES_SEM_5_TO_6,
  ...CSIT_COURSES_SEM_7_TO_8,
];

type RegistryProgramme = 'school' | 'csit';
type RegistryType = 'subject' | 'chapter' | 'course' | 'unit';
type RegistryStatus = 'draft' | 'needs_review' | 'published' | 'archived';
type RegistrySource = {
  id: string;
  programme: RegistryProgramme;
  entryType: RegistryType;
  parentId: string | null;
  gradeId: string | null;
  streamId: string | null;
  subjectId: string | null;
  chapterId: string | null;
  semesterNumber: number | null;
  sourceTitle: string;
  sourceDescription: string;
};

type RegistryRow = {
  id: string;
  programme: RegistryProgramme;
  entry_type: RegistryType;
  parent_id: string | null;
  grade_id: string | null;
  stream_id: string | null;
  subject_id: string | null;
  chapter_id: string | null;
  semester_number: number | null;
  title: string;
  code: string | null;
  description: string;
  display_order: number;
  status: RegistryStatus;
  version: number;
  metadata_json: string;
  created_at: string;
  updated_at: string;
};

function jsonError(error: string, status: number, code?: string) {
  return NextResponse.json({ error, ...(code ? { code } : {}) }, { status, headers: HEADERS });
}

function resolveStaticSource(programme: unknown, entryType: unknown, id: string): RegistrySource | null {
  if (programme === 'school' && entryType === 'subject') {
    const subject = SUBJECTS.find((item) => item.id === id);
    if (!subject) return null;
    return {
      id, programme, entryType,
      parentId: null,
      gradeId: String(subject.grade),
      streamId: subject.stream || 'general',
      subjectId: subject.id,
      chapterId: null,
      semesterNumber: null,
      sourceTitle: subject.name,
      sourceDescription: typeof subject.description === 'string' ? subject.description : '',
    };
  }
  if (programme === 'school' && entryType === 'chapter') {
    const chapter = CHAPTERS.find((item) => item.id === id);
    if (!chapter) return null;
    const subject = SUBJECTS.find((item) => item.id === chapter.subjectId);
    if (!subject) return null;
    return {
      id, programme, entryType,
      parentId: subject.id,
      gradeId: String(subject.grade),
      streamId: subject.stream || 'general',
      subjectId: subject.id,
      chapterId: chapter.id,
      semesterNumber: null,
      sourceTitle: chapter.title,
      sourceDescription: '',
    };
  }
  if (programme === 'csit' && entryType === 'course') {
    const course = COURSES.find((item) => item.id === id);
    if (!course) return null;
    return {
      id, programme, entryType,
      parentId: null,
      gradeId: null,
      streamId: null,
      subjectId: course.id,
      chapterId: null,
      semesterNumber: course.semesterNumber,
      sourceTitle: course.title,
      sourceDescription: course.description || '',
    };
  }
  if (programme === 'csit' && entryType === 'unit') {
    const course = COURSES.find((item) => item.units.some((unit) => unit.id === id));
    const unit = course?.units.find((item) => item.id === id);
    if (!course || !unit) return null;
    return {
      id, programme, entryType,
      parentId: course.id,
      gradeId: null,
      streamId: null,
      subjectId: course.id,
      chapterId: unit.id,
      semesterNumber: course.semesterNumber,
      sourceTitle: unit.title,
      sourceDescription: '',
    };
  }
  return null;
}

function clientItem(row: RegistryRow) {
  let sourceTitle = '';
  try {
    const metadata = JSON.parse(row.metadata_json) as Record<string, unknown>;
    sourceTitle = typeof metadata.sourceTitle === 'string' ? metadata.sourceTitle : '';
  } catch {
    sourceTitle = '';
  }
  return {
    id: row.id,
    programme: row.programme,
    entryType: row.entry_type,
    parentId: row.parent_id,
    gradeId: row.grade_id,
    streamId: row.stream_id,
    subjectId: row.subject_id,
    chapterId: row.chapter_id,
    semesterNumber: row.semester_number,
    title: row.title,
    sourceTitle,
    description: row.description,
    displayOrder: row.display_order,
    status: row.status,
    version: row.version,
    updatedAt: row.updated_at,
  };
}

async function hashPayload(value: {
  registryId: string;
  programme: RegistryProgramme;
  entryType: RegistryType;
  title: string;
  description: string;
  displayOrder: number;
  status: RegistryStatus;
  version: number;
}): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(value)));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) return jsonError('Too many requests.', 429);
  const auth = await requirePermission(req.headers, 'content.read', {
    primaryOwnerOnly: true,
    auditAction: 'curriculum_registry_read',
    auditTarget: '/api/admin/curriculum-registry',
  });
  if (!auth.authorized) return jsonError(auth.error || 'Forbidden', auth.status, auth.code);
  const db = getAnalyticsDb();
  if (!db) return jsonError('The curriculum registry database is unavailable.', 503);
  try {
    const result = await db.prepare(
      'SELECT * FROM managed_curriculum_registry ORDER BY programme ASC, grade_id ASC, semester_number ASC, display_order ASC, title ASC LIMIT 1000'
    ).all<RegistryRow>();
    return NextResponse.json({ items: (result.results ?? []).map(clientItem) }, { headers: HEADERS });
  } catch {
    return jsonError('The managed curriculum registry is unavailable. Confirm migration 0019 is applied.', 503, 'CURRICULUM_REGISTRY_STORAGE_UNAVAILABLE');
  }
}

export async function POST(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) return jsonError('Too many curriculum registry changes.', 429);
  const raw = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!raw || Array.isArray(raw)) return jsonError('A valid curriculum registry payload is required.', 400);

  const registryId = typeof raw.registryId === 'string' ? raw.registryId.trim() : '';
  const programme = raw.programme;
  const entryType = raw.entryType;
  const source = resolveStaticSource(programme, entryType, registryId);
  if (!source) return jsonError('Choose an existing registered school or TU B.Sc. CSIT curriculum item. New source identifiers are not accepted in this workflow.', 400, 'UNKNOWN_CURRICULUM_SOURCE');

  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  const description = typeof raw.description === 'string' ? raw.description.trim() : '';
  const displayOrder = Number(raw.displayOrder);
  const status = raw.status;
  const version = raw.version;
  if (!title || title.length > 180 || description.length > 2_000) return jsonError('Title must be 1–180 characters and description must be 2,000 characters or fewer.', 400);
  if (!Number.isInteger(displayOrder) || displayOrder < 0 || displayOrder > 10_000) return jsonError('Display order must be an integer from 0 to 10,000.', 400);
  if (typeof status !== 'string' || !PUBLIC_STATUSES.has(status)) return jsonError('Invalid registry status.', 400);
  if (version !== undefined && (!Number.isInteger(version) || Number(version) < 0)) return jsonError('Invalid registry version.', 400);

  const normalized = {
    registryId,
    programme: source.programme,
    entryType: source.entryType,
    title,
    description,
    displayOrder,
    status: status as RegistryStatus,
    version: Number(version ?? 0),
  };
  const publishOrArchive = normalized.status === 'published' || normalized.status === 'archived';
  const auth = await requirePermission(req.headers, publishOrArchive ? 'content.publish' : 'content.edit', {
    primaryOwnerOnly: true,
    requireReauthProof: publishOrArchive,
    reauthBinding: publishOrArchive ? {
      action: 'curriculum_registry_status_change',
      resourceType: 'curriculum_registry_entry',
      resourceId: registryId,
      payloadHash: await hashPayload(normalized),
    } : undefined,
    auditAction: publishOrArchive ? 'curriculum_registry_status_change' : 'curriculum_registry_save',
    auditTarget: '/api/admin/curriculum-registry',
  });
  if (!auth.authorized || !auth.uid || !auth.role) return jsonError(auth.error || 'Forbidden', auth.status, auth.code);

  const db = getAnalyticsDb();
  if (!db) return jsonError('The curriculum registry database is unavailable.', 503);
  try {
    const previous = await db.prepare('SELECT version FROM managed_curriculum_registry WHERE id = ?1')
      .bind(registryId).first<{ version: number }>();
    if (previous && Number(version ?? 0) !== previous.version) {
      return jsonError('This curriculum entry changed in another session. Reload it before saving.', 409, 'CURRICULUM_VERSION_CONFLICT');
    }
    if (!previous && Number(version ?? 0) !== 0) return jsonError('This curriculum entry does not have the requested version.', 409);

    const now = new Date().toISOString();
    const nextVersion = (previous?.version || 0) + 1;
    const snapshot = {
      id: registryId,
      programme: source.programme,
      entryType: source.entryType,
      parentId: source.parentId,
      gradeId: source.gradeId,
      streamId: source.streamId,
      subjectId: source.subjectId,
      chapterId: source.chapterId,
      semesterNumber: source.semesterNumber,
      title,
      sourceTitle: source.sourceTitle,
      description,
      displayOrder,
      status: normalized.status,
      version: nextVersion,
    };
    const metadata = JSON.stringify({ sourceTitle: source.sourceTitle, sourceDescription: source.sourceDescription });
    const historyId = createSecureId('curh');
    const action = !previous ? 'created'
      : status === 'published' ? 'published'
      : status === 'archived' ? 'archived'
      : status === 'needs_review' ? 'submitted'
      : 'updated';

    let results;
    if (previous) {
      results = await db.batch([
        db.prepare(
          `UPDATE managed_curriculum_registry SET
             programme = ?1, entry_type = ?2, parent_id = ?3, grade_id = ?4, stream_id = ?5,
             subject_id = ?6, chapter_id = ?7, semester_number = ?8, title = ?9, description = ?10,
             display_order = ?11, status = ?12, version = ?13, metadata_json = ?14,
             updated_by_uid = ?15, updated_at = ?16
           WHERE id = ?17 AND version = ?18`
        ).bind(source.programme, source.entryType, source.parentId, source.gradeId, source.streamId,
          source.subjectId, source.chapterId, source.semesterNumber, title, description,
          displayOrder, status, nextVersion, metadata, auth.uid, now, registryId, previous.version),
        db.prepare(
          `INSERT INTO managed_curriculum_registry_history
             (id, registry_id, version, action, snapshot_json, actor_uid, actor_role, created_at)
           SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8
           WHERE EXISTS (SELECT 1 FROM managed_curriculum_registry WHERE id = ?2 AND version = ?3)`
        ).bind(historyId, registryId, nextVersion, action, JSON.stringify(snapshot), auth.uid, auth.role, now),
      ]);
      if (!results[0]?.meta || Number(results[0].meta.changes || 0) !== 1) {
        return jsonError('This curriculum entry changed in another session. Reload it before saving.', 409, 'CURRICULUM_VERSION_CONFLICT');
      }
    } else {
      results = await db.batch([
        db.prepare(
          `INSERT INTO managed_curriculum_registry
             (id, programme, entry_type, parent_id, grade_id, stream_id, subject_id, chapter_id,
              semester_number, title, code, description, display_order, status, version, metadata_json,
              created_by_uid, updated_by_uid, created_at, updated_at)
           VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, NULL, ?11, ?12, ?13, ?14, ?15, ?16, ?16, ?17, ?17)`
        ).bind(registryId, source.programme, source.entryType, source.parentId, source.gradeId, source.streamId,
          source.subjectId, source.chapterId, source.semesterNumber, title, description, displayOrder,
          status, nextVersion, metadata, auth.uid, now),
        db.prepare(
          `INSERT INTO managed_curriculum_registry_history
             (id, registry_id, version, action, snapshot_json, actor_uid, actor_role, created_at)
           VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)`
        ).bind(historyId, registryId, nextVersion, action, JSON.stringify(snapshot), auth.uid, auth.role, now),
      ]);
    }

    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: `curriculum_registry_${action}`,
      targetResource: `managed_curriculum_registry/${registryId}`,
      result: 'success',
      context: { programme: source.programme, entryType: source.entryType, status, version: nextVersion },
      ip: getClientIp(req.headers),
    });
    await recordAdminActivity({
      sourceTool: 'admin-portal',
      actorUid: auth.uid,
      actorLabel: auth.email || auth.uid,
      actionType: `curriculum_registry_${action}`,
      description: `Curriculum registry ${action}: ${title} (${registryId})`,
      recordId: registryId,
      recordType: 'curriculum_registry',
      gradeOrSemester: source.gradeId ? `Grade ${source.gradeId}` : source.semesterNumber ? `Semester ${source.semesterNumber}` : null,
      subjectOrCourse: source.subjectId,
      chapterOrUnit: source.chapterId,
      publicationStatus: status,
    });
    return NextResponse.json({ ok: true, item: snapshot }, { headers: HEADERS });
  } catch {
    return jsonError('The curriculum registry change was not saved. Confirm migration 0019 and retry.', 503, 'CURRICULUM_REGISTRY_SAVE_FAILED');
  }
}
