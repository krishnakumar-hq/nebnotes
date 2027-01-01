import { NextRequest, NextResponse } from 'next/server';
import { CHAPTERS, SUBJECTS } from '../../../../../shared/data/curriculum';
import { CHAPTER_NOTES } from '../../../../../shared/data/notes';
import { SOLVED_QUESTIONS } from '../../../../../shared/data/questions';
import { ASSIGNMENTS } from '../../../../../shared/data/assignments';
import { IMPORTANT_QUESTIONS } from '../../../../../shared/data/importantQuestions';
import { MODEL_PAPERS } from '../../../../../shared/data/modelPapers';
import { FLASHCARDS } from '../../../../../shared/data/flashcards';
import publishedMcqs from '../../../../../shared/data/publishedMcqs.json';
import { STATIC_EDITOR_CONTENT_RECORDS } from '../../../../../shared/data/editorContentCatalog.generated';
import {
  ALL_BACHELOR_COURSES,
  BACHELOR_SEMESTERS,
  CURRICULUM_PROFILES,
} from '../../../../../shared/data/bachelors';
import { BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/csitResources';
import { SERVER_PROTECTED_BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/serverProtectedResources';
import {
  classifyCoverageState,
  mergeCoverageResourceCandidates,
  summarizeCoverageResources,
  type CoverageProgramme,
  type CoverageResourceCandidate,
  type CoverageState,
} from '../../../../lib/contentCoverage';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { requirePermission } from '../../../../lib/rbacServer';
import { getStaticSchoolMcqs } from '../../../../lib/staticSchoolMcqs';
import { readEnvVar } from '../../../../lib/edgeEnv';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';

export const dynamic = 'force-dynamic';

const limiter = new BoundedRateLimiter(60_000, 20);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const MAX_MANAGED_ROWS = 5_000;
const MAX_HISTORY_ROWS = 5_000;
const MAX_LEGACY_FIRESTORE_ROWS = 5_000;
const STALE_AFTER_DAYS = 365;

type UnknownRecord = Record<string, unknown>;
type D1Rows = { results?: UnknownRecord[] };
type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  nullValue?: null;
  timestampValue?: string;
  arrayValue?: { values?: FirestoreValue[] };
  mapValue?: { fields?: Record<string, FirestoreValue> };
};

function record(value: unknown): UnknownRecord {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as UnknownRecord
    : {};
}

function array(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function number(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value
    : typeof value === 'string' && value.trim() && Number.isFinite(Number(value)) ? Number(value)
      : null;
}

function parseObject(value: unknown): UnknownRecord {
  if (typeof value !== 'string' || !value) return {};
  try {
    const parsed: unknown = JSON.parse(value);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as UnknownRecord : {};
  } catch {
    return {};
  }
}

function parseArray(value: unknown): unknown[] {
  if (typeof value !== 'string' || !value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function decodeFirestoreValue(value: FirestoreValue | undefined): unknown {
  if (!value) return undefined;
  if (value.stringValue !== undefined) return value.stringValue;
  if (value.integerValue !== undefined) return Number(value.integerValue);
  if (value.doubleValue !== undefined) return value.doubleValue;
  if (value.booleanValue !== undefined) return value.booleanValue;
  if (value.nullValue !== undefined) return null;
  if (value.timestampValue !== undefined) return value.timestampValue;
  if (value.arrayValue) return (value.arrayValue.values || []).map(decodeFirestoreValue);
  if (value.mapValue) {
    return Object.fromEntries(
      Object.entries(value.mapValue.fields || {}).map(([key, child]) => [key, decodeFirestoreValue(child)]),
    );
  }
  return undefined;
}

function decodeFirestoreDocument(fields: Record<string, FirestoreValue>): UnknownRecord {
  return Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, decodeFirestoreValue(value)]),
  );
}

function cleanSourceText(value: unknown): string | null {
  const result = typeof value === 'number' && Number.isFinite(value) ? String(value) : text(value);
  return result ? result.slice(0, 500) : null;
}

function sourceReferences(value: unknown): UnknownRecord[] {
  return array(value).map(record);
}

function sourceFields(value: unknown) {
  const refs = sourceReferences(value);
  const first = refs.find((item) => text(item.name) || text(item.url)) || {};
  return {
    sourceDocument: cleanSourceText(first.name || first.sourceDocument),
    sourceEdition: cleanSourceText(first.edition || first.year || first.version),
    sourceUrl: cleanSourceText(first.url || first.sourceUrl),
    sourceRetrievedAt: cleanSourceText(first.retrievedAt || first.retrievalDate),
  };
}

function courseCategory(resourceType: unknown): string {
  const type = text(resourceType).toLowerCase();
  if (type === 'notes') return 'notes';
  if (type === 'solved_questions') return 'solved_questions';
  if (type === 'mcqs') return 'mcqs';
  if (type === 'assignments') return 'assignments';
  if (type === 'important_questions') return 'important_questions';
  if (type === 'textbook_questions' || type === 'past_questions') return 'practice_questions';
  if (type === 'numerical' || type === 'numericals') return 'numericals';
  if (type === 'short_answer_questions' || type === 'long_answer_questions') return type;
  if (type === 'practical_lab') return 'practical_lab';
  return 'supporting_sources';
}

function schoolCategory(contentType: unknown, subtype: unknown, metadata: UnknownRecord): string | null {
  const type = text(contentType);
  const subtypeValue = text(subtype).toLowerCase().replace(/[\s-]+/g, '_');
  const metaType = text(metadata.resourceType || metadata.category || metadata.kind).toLowerCase();

  if (type === 'note') return 'notes';
  if (type === 'important_question') return 'important_questions';
  if (type === 'assignment') return 'assignments';
  if (type === 'question') {
    if (subtypeValue === 'mcq' || metaType === 'mcq' || metaType === 'mcqs') return 'mcqs';
    if (metaType === 'numerical' || metaType === 'numericals') return 'numericals';
    return 'practice_questions';
  }
  if (type === 'resource') {
    if (metaType === 'notes') return 'notes';
    if (metaType === 'mcq' || metaType === 'mcqs') return 'mcqs';
    if (metaType === 'numerical' || metaType === 'numericals') return 'numericals';
    if (metaType === 'assignment' || metaType === 'assignments') return 'assignments';
    if (metaType === 'model_paper' || metaType === 'model_papers') return 'model_papers';
    if (metaType === 'solution' || metaType === 'solved_questions') return 'solved_questions';
    return 'supporting_sources';
  }
  return null;
}

function schoolSourceIdentity(id: string): string {
  return 'school:' + id;
}

function csitSourceIdentity(id: string): string {
  return 'csit:' + id;
}

function idFromSourceIdentifier(identifier: string, knownIds: Set<string>): string | null {
  if (!identifier) return null;
  const candidates = [identifier];
  const leaf = identifier.split('/').filter(Boolean).pop() || '';
  candidates.push(leaf, leaf.replace(/\.(?:note|question)\.json$|\.(?:json|md|tsx?)$/i, ''));
  for (const candidate of candidates) {
    if (knownIds.has(candidate)) return candidate;
  }
  for (const knownId of Array.from(knownIds)) {
    if (identifier.endsWith('/' + knownId) || identifier.endsWith('/' + knownId + '.json')) return knownId;
  }
  return null;
}

function isStudentVisible(status: CoverageState, programme: CoverageProgramme): boolean {
  if (programme === 'school') return status === 'published' || status === 'verified';
  return status === 'published' || status === 'verified';
}

function candidate(params: Omit<CoverageResourceCandidate, 'id' | 'canonicalId' | 'programme'> & {
  id: string;
  canonicalId?: string;
  programme: CoverageProgramme;
}): CoverageResourceCandidate {
  return {
    ...params,
    canonicalId: params.canonicalId || (params.programme === 'school'
      ? schoolSourceIdentity(params.id)
      : csitSourceIdentity(params.id)),
  };
}

function resourceHasSolution(resource: UnknownRecord): boolean {
  const finalAnswer = text(resource.finalAnswer || resource.fullVerifiedAnswer || resource.fullSolution || resource.solution || resource.answer);
  return Boolean(finalAnswer);
}

function chapterContext(subjectId: string, chapterId: string | null | undefined) {
  const subject = SUBJECTS.find((item) => item.id === subjectId);
  const chapter = chapterId ? CHAPTERS.find((item) => item.id === chapterId) : undefined;
  return {
    grade: subject ? String(subject.grade) : null,
    stream: subject ? String(subject.stream || 'general') : null,
    subjectId: subject?.id || subjectId || null,
    chapterId: chapter?.id || null,
  };
}

function buildSchoolStaticCandidates(): CoverageResourceCandidate[] {
  const result: CoverageResourceCandidate[] = [];
  const add = (item: UnknownRecord, category: string, isSupportingSource = false) => {
    const id = text(item.id);
    if (!id) return;
    const subjectId = text(item.subjectId);
    const chapterId = text(item.chapterId) || null;
    const context = chapterContext(subjectId, chapterId);
    const state = classifyCoverageState('school', item.status || 'published');
    const refs = sourceFields(item.sourceReferences);
    const isAvailable = isStudentVisible(state, 'school');
    const title = text(item.title || item.questionText || item.name) || id;
    const hasSolution = category === 'mcqs'
      ? Boolean(text(item.correctOptionKey) && text(item.mcqExplanation || item.explanation))
      : resourceHasSolution(item);
    result.push(candidate({
      id,
      canonicalId: schoolSourceIdentity(id),
      programme: 'school',
      title,
      category,
      state,
      source: 'static-school',
      sourceIdentifier: text(item.sourceIdentifier) || null,
      sourcePriority: 1,
      ...context,
      accessLevel: 'public',
      isAvailableToStudents: isSupportingSource ? Boolean(item.isVerified && text(item.sourceUrl)) : isAvailable,
      isVerified: state === 'verified' || item.isVerified === true || Boolean(text(item.verifiedAt)),
      hasSolution,
      isSupportingSource,
      mediaCount: array(item.attachments).length,
      version: number(item.version),
      updatedAt: text(item.lastUpdated || item.updatedAt) || null,
      publishedAt: text(item.publishedAt) || null,
      reviewedAt: text(item.reviewedAt || item.reviewedAtUtc) || null,
      verifiedAt: text(item.verifiedAt) || null,
      ...refs,
    }));
  };

  for (const item of CHAPTER_NOTES as unknown as UnknownRecord[]) add(item, 'notes');
  for (const item of SOLVED_QUESTIONS as unknown as UnknownRecord[]) {
    const type = text(item.type).toLowerCase();
    add(item, type === 'mcq' ? 'mcqs' : type === 'numerical' ? 'numericals' : 'practice_questions');
  }
  for (const item of ASSIGNMENTS as unknown as UnknownRecord[]) {
    const subQuestions = array(item.subQuestions).map(record);
    const allSolved = subQuestions.length > 0 && subQuestions.every((part) => resourceHasSolution(part));
    add({ ...item, finalAnswer: allSolved ? 'complete assignment solutions' : '' }, 'assignments');
  }
  for (const item of IMPORTANT_QUESTIONS as unknown as UnknownRecord[]) add(item, 'important_questions');
  for (const item of MODEL_PAPERS as unknown as UnknownRecord[]) {
    const coverageStatus = text(item.coverageStatus);
    const isSourceOnly = coverageStatus === 'source_only' || array(item.sections).length === 0;
    const sections = array(item.sections).map(record);
    const paperQuestions = sections.flatMap((section) => array(section.questions).map(record));
    const allSolved = paperQuestions.length > 0 && paperQuestions.every((question) => resourceHasSolution(question));
    add({
      ...item,
      status: item.status || 'published',
      finalAnswer: allSolved ? 'complete model paper solutions' : '',
    }, isSourceOnly ? 'supporting_sources' : 'model_papers', isSourceOnly);
  }
  for (const item of FLASHCARDS as unknown as UnknownRecord[]) add(item, 'practice_materials');

  const extraMcqs = [
    ...(publishedMcqs as unknown as UnknownRecord[]),
    ...(getStaticSchoolMcqs() as unknown as UnknownRecord[]),
  ];
  const seenMcqIds = new Set(result.map((item) => item.id));
  for (const item of extraMcqs) {
    const id = text(item.id);
    const subjectId = text(item.subjectId);
    const chapterId = text(item.chapterId) || null;
    const context = chapterContext(subjectId, chapterId);
    const state = classifyCoverageState('school', item.status || 'published');
    if (!id || seenMcqIds.has(id)) continue;
    seenMcqIds.add(id);
    result.push(candidate({
      id,
      canonicalId: schoolSourceIdentity(id),
      programme: 'school',
      title: text(item.title || item.questionText) || id,
      category: 'mcqs',
      state,
      source: 'published-mcqs-json',
      sourcePriority: 1,
      ...context,
      accessLevel: 'public',
      isAvailableToStudents: isStudentVisible(state, 'school'),
      isVerified: state === 'verified' || item.isVerified === true || Boolean(text(item.verifiedAt)),
      hasSolution: Boolean(text(item.correctOptionKey) && text(item.mcqExplanation || item.finalAnswer)),
      isSupportingSource: false,
      updatedAt: text(item.updatedAt) || null,
      publishedAt: text(item.publishedAt) || null,
      ...sourceFields(item.sourceReferences),
    }));
  }

  return result;
}


function buildEditorCatalogCandidates(): {
  school: CoverageResourceCandidate[];
  csit: CoverageResourceCandidate[];
} {
  const school: CoverageResourceCandidate[] = [];
  const csit: CoverageResourceCandidate[] = [];

  for (const entry of STATIC_EDITOR_CONTENT_RECORDS) {
    const item = record(entry.record);
    const id = text(item.id) || text(entry.sourceIdentifier);
    if (!id) continue;

    if (entry.type === 'note' || entry.type === 'question') {
      const subjectId = text(item.subjectId);
      const chapterId = text(item.chapterId) || null;
      const context = chapterContext(subjectId, chapterId);
      const subtype = item.subtype || item.questionType || item.type;
      const category = schoolCategory(entry.type, subtype, {
        ...item,
        resourceType: item.resourceType || item.category || item.kind || item.type,
      });
      if (!category) continue;
      const state = classifyCoverageState('school', item.status);
      const isMcq = category === 'mcqs';
      const attachments = array(item.attachments);
      const blocks = array(item.blocks);
      school.push(candidate({
        id,
        canonicalId: schoolSourceIdentity(id),
        programme: 'school',
        title: text(item.title || item.questionText || item.name) || id,
        category,
        state,
        source: 'static-editor-catalog',
        sourceIdentifier: text(entry.sourceIdentifier) || null,
        sourcePriority: 1,
        ...context,
        grade: context.grade || text(item.grade) || null,
        stream: context.stream || text(item.stream) || null,
        accessLevel: 'public',
        isAvailableToStudents: isStudentVisible(state, 'school'),
        isVerified: state === 'verified' || item.isVerified === true || Boolean(text(item.verifiedAt || item._editorialVerifiedAt)),
        hasSolution: isMcq
          ? Boolean(text(item.correctOptionKey) && text(item.mcqExplanation || item.explanation))
          : resourceHasSolution(item),
        isSupportingSource: false,
        mediaCount: attachments.length + blocks.filter((block) => text(record(block).type) === 'attachment').length,
        version: number(item.version),
        updatedAt: text(item.lastUpdated || item.updatedAt) || null,
        publishedAt: text(item.publishedAt) || null,
        reviewedAt: text(item.reviewedAt || item._editorialReviewedAt) || null,
        verifiedAt: text(item.verifiedAt || item._editorialVerifiedAt) || null,
        ...sourceFields(item.sourceReferences),
      }));
      continue;
    }

    if (entry.type !== 'csit-resource') continue;
    const courseId = text(item.courseId);
    const course = ALL_BACHELOR_COURSES.find((entryCourse) => entryCourse.id === courseId);
    if (!courseId || !course) continue;
    const profile = CURRICULUM_PROFILES.find((profileItem) => profileItem.id === course.curriculumProfileId);
    const unitNumber = number(item.unitNumber);
    const state = classifyCoverageState('csit', item.status);
    const category = courseCategory(item.resourceType);
    const questions = array(item.questions).map(record);
    const attachments = array(item.attachments);
    const blocks = array(item.blocks);
    csit.push(candidate({
      id,
      canonicalId: csitSourceIdentity(id),
      programme: 'csit',
      title: text(item.title) || id,
      category,
      state,
      source: 'static-csit-editor-json',
      sourcePriority: 1,
      semesterNumber: number(item.semesterNumber) ?? course.semesterNumber,
      courseId,
      unitId: text(item.unitId) || null,
      unitNumber,
      accessLevel: unitNumber !== null && unitNumber >= 2 ? 'verified_student' : 'public',
      isAvailableToStudents: isStudentVisible(state, 'csit'),
      isVerified: state === 'verified' || item.isVerified === true || Boolean(text(item.verifiedAt)),
      hasSolution: category === 'solved_questions'
        ? Boolean(text(item.content))
        : questions.some((question) => Boolean(text(question.answer)) || Number.isInteger(question.correctIndex)),
      isSupportingSource: category === 'supporting_sources',
      mediaCount: attachments.length + blocks.filter((block) => text(record(block).type) === 'attachment').length,
      version: number(item.version),
      updatedAt: text(item.updatedAt || item.lastUpdated) || null,
      publishedAt: text(item.publishedAt) || null,
      reviewedAt: text(item.reviewedAt) || null,
      verifiedAt: text(item.verifiedAt) || null,
      sourceDocument: cleanSourceText(item.sourceDocument) || sourceFields(item.sourceReferences).sourceDocument || cleanSourceText(profile?.provenance?.sourceDocument),
      sourceEdition: cleanSourceText(item.sourceEdition) || sourceFields(item.sourceReferences).sourceEdition || cleanSourceText(profile?.curriculumVersion),
      sourceUrl: cleanSourceText(item.sourceUrl) || sourceFields(item.sourceReferences).sourceUrl || cleanSourceText(profile?.provenance?.sourceUrl),
      sourceRetrievedAt: cleanSourceText(item.sourceRetrievedAt) || sourceFields(item.sourceReferences).sourceRetrievedAt,
    }));
  }

  return { school, csit };
}

function schoolD1Candidate(
  row: UnknownRecord,
  hiddenSources: Set<string>,
  knownStaticIds: Set<string>,
) : CoverageResourceCandidate | null {
  const id = text(row.id);
  if (!id) return null;
  const metadata = parseObject(row.metadata_json);
  const category = schoolCategory(row.content_type, row.subtype, metadata);
  if (!category) return null;
  const destinationType = text(row.destination_type);
  const destinationId = text(row.destination_id);
  const chapterId = destinationType === 'chapter' ? destinationId : text(metadata.chapterId) || null;
  const subjectId = destinationType === 'subject' ? destinationId
    : text(metadata.subjectId) || CHAPTERS.find((item) => item.id === chapterId)?.subjectId || '';
  const context = chapterContext(subjectId, chapterId);
  const reviewMarker = metadata._editorialReviewStatus;
  const state = classifyCoverageState('school', row.status, reviewMarker);
  const sourceIdentifier = text(metadata.sourceIdentifier);
  const isStaticAdoption = metadata.sourceType === 'static-json';
  const staticId = isStaticAdoption ? idFromSourceIdentifier(sourceIdentifier, knownStaticIds) : null;
  const canonicalId = staticId
    ? schoolSourceIdentity(staticId)
    : sourceIdentifier && isStaticAdoption
      ? schoolSourceIdentity('source:' + sourceIdentifier)
      : schoolSourceIdentity('d1:' + id);
  const isHidden = hiddenSources.has(sourceIdentifier) || hiddenSources.has(text(row.source_content_id)) ||
    (staticId ? hiddenSources.has(staticId) : false);
  const reviewDate = text(metadata._editorialReviewedAt || metadata.reviewedAt) || null;
  // School D1's existing P2 workflow provides reviewed/approved metadata, not
  // an independent server-controlled verified-answer state. Do not trust an
  // author-supplied metadata flag as proof of verification.
  const verifiedDate: string | null = null;
  const attachments = parseArray(row.attachments_json);
  const blocks = parseArray(row.blocks_json);
  const mediaCount = attachments.length + blocks.filter((block) => {
    const type = text(record(block).type);
    return type === 'attachment';
  }).length;
  const hasSolution = metadata.hasSolution === true ||
    Boolean(text(metadata.fullSolution || metadata.solution || metadata.fullVerifiedAnswer));
  const sourceRef = sourceFields(metadata.sourceReferences);
  return candidate({
    id,
    canonicalId,
    programme: 'school',
    title: text(row.title) || id,
    category,
    state,
    source: 'managed-school-d1',
    sourceIdentifier: sourceIdentifier || null,
    sourcePriority: 3,
    ...context,
    accessLevel: 'public',
    isAvailableToStudents: state === 'published' && !isHidden,
    isVerified: false,
    hasSolution,
    isSupportingSource: category === 'supporting_sources',
    mediaCount,
    version: number(row.version),
    updatedAt: text(row.updated_at) || null,
    publishedAt: text(row.published_at) || null,
    reviewedAt: reviewDate,
    verifiedAt: verifiedDate,
    sourceDocument: cleanSourceText(metadata.sourceDocument) || sourceRef.sourceDocument,
    sourceEdition: cleanSourceText(metadata.sourceEdition) || sourceRef.sourceEdition,
    sourceUrl: cleanSourceText(metadata.sourceUrl) || sourceRef.sourceUrl,
    sourceRetrievedAt: cleanSourceText(metadata.sourceRetrievedAt) || sourceRef.sourceRetrievedAt,
  });
}

function csitStaticCandidates(): CoverageResourceCandidate[] {
  const courses = new Map(ALL_BACHELOR_COURSES.map((course) => [course.id, course]));
  const profile = CURRICULUM_PROFILES.find((item) => item.id === 'csit-2079-grading');
  const provenance = profile?.provenance;
  const resources = [
    ...BACHELOR_RESOURCES.map((item) => ({ ...item, source: 'static-csit-public' })),
    ...SERVER_PROTECTED_BACHELOR_RESOURCES.map((item) => ({ ...item, source: 'static-csit-protected' })),
  ];
  return resources.map((raw) => {
    const item = raw as unknown as UnknownRecord;
    const id = text(item.id);
    const courseId = text(item.courseId);
    const course = courses.get(courseId);
    const unitNumber = number(item.unitNumber);
    const state = classifyCoverageState('csit', item.status);
    const category = courseCategory(item.resourceType);
    const hasSolution = category === 'solved_questions'
      ? Boolean(text(item.content))
      : array(item.questions).some((question) => Boolean(text(record(question).answer)));
    return candidate({
      id,
      canonicalId: csitSourceIdentity(id),
      programme: 'csit',
      title: text(item.title) || id,
      category,
      state,
      source: text(item.source),
      sourceIdentifier: text(item.sourceIdentifier) || id,
      sourcePriority: 1,
      semesterNumber: number(item.semesterNumber) ?? course?.semesterNumber ?? null,
      courseId: courseId || null,
      unitId: text(item.unitId) || course?.units.find((unit) => unit.unitNumber === unitNumber)?.id || null,
      unitNumber,
      accessLevel: unitNumber !== null && unitNumber >= 2 ? 'verified_student' : 'public',
      isAvailableToStudents: isStudentVisible(state, 'csit'),
      isVerified: state === 'verified' || item.isVerified === true || Boolean(text(item.verifiedAt)),
      hasSolution,
      isSupportingSource: category === 'supporting_sources',
      mediaCount: array(item.attachments).length,
      version: number(item.version),
      updatedAt: text(item.updatedAt) || null,
      publishedAt: text(item.publishedAt) || null,
      verifiedAt: text(item.verifiedAt) || null,
      sourceDocument: cleanSourceText(item.sourceDocument) || cleanSourceText(provenance?.sourceDocument),
      sourceEdition: cleanSourceText(item.sourceEdition) || cleanSourceText(profile?.curriculumVersion),
      sourceUrl: cleanSourceText(item.sourceUrl) || cleanSourceText(provenance?.sourceUrl),
      sourceRetrievedAt: cleanSourceText(item.sourceRetrievedAt) || null,
    });
  }).filter((item) => item.id && item.courseId);
}

function csitD1Candidate(
  row: UnknownRecord,
  visibilityByManagedId: Map<string, { sourceId: string; isVisible: boolean }>,
  verifiedAtById: Map<string, string>,
) : CoverageResourceCandidate | null {
  const id = text(row.id);
  const courseId = text(row.course_id);
  if (!id || !courseId) return null;
  const course = ALL_BACHELOR_COURSES.find((item) => item.id === courseId);
  const sourceLink = visibilityByManagedId.get(id);
  const status = classifyCoverageState('csit', row.status);
  const category = courseCategory(row.resource_type);
  const questions = parseArray(row.questions_json).map(record);
  const blocks = parseArray(row.blocks_json);
  const attachments = parseArray(row.attachments_json);
  const metadata = parseObject(row.metadata_json);
  const verifiedAt = verifiedAtById.get(id) || null;
  const courseProfile = CURRICULUM_PROFILES.find((entry) => entry.id === course?.curriculumProfileId);
  const hasSolution = category === 'solved_questions'
    ? Boolean(text(row.content))
    : questions.some((question) => Boolean(text(question.answer)) || Number.isInteger(question.correctIndex));
  const unitNumber = number(row.unit_number);
  return candidate({
    id,
    canonicalId: csitSourceIdentity(sourceLink?.sourceId || id),
    programme: 'csit',
    sourceIdentifier: sourceLink?.sourceId || id,
    title: text(row.title) || id,
    category,
    state: status,
    source: 'managed-csit-d1',
    sourceIdentifier: sourceLink?.sourceId || id,
    sourcePriority: 3,
    semesterNumber: number(row.semester_number) ?? course?.semesterNumber ?? null,
    courseId,
    unitId: text(row.unit_id) || null,
    unitNumber,
    accessLevel: unitNumber !== null && unitNumber >= 2 ? 'verified_student' : 'public',
    isAvailableToStudents: status === 'published' || status === 'verified',
    isVerified: status === 'verified' || Boolean(verifiedAt),
    hasSolution,
    isSupportingSource: category === 'supporting_sources',
    mediaCount: attachments.length + blocks.filter((block) => text(record(block).type) === 'attachment').length,
    version: number(row.version),
    updatedAt: text(row.updated_at) || null,
    publishedAt: text(row.published_at) || null,
    reviewedAt: text(metadata.reviewedAt) || verifiedAt,
    verifiedAt,
    sourceDocument: cleanSourceText(metadata.sourceDocument) || sourceFields(metadata.sourceReferences).sourceDocument || cleanSourceText(courseProfile?.provenance?.sourceDocument),
    sourceEdition: cleanSourceText(metadata.sourceEdition) || sourceFields(metadata.sourceReferences).sourceEdition || cleanSourceText(courseProfile?.curriculumVersion),
    sourceUrl: cleanSourceText(metadata.sourceUrl) || sourceFields(metadata.sourceReferences).sourceUrl || cleanSourceText(courseProfile?.provenance?.sourceUrl),
    sourceRetrievedAt: cleanSourceText(metadata.sourceRetrievedAt) || sourceFields(metadata.sourceReferences).sourceRetrievedAt,
  });
}

function csitFirestoreCandidate(item: UnknownRecord): CoverageResourceCandidate | null {
  const id = text(item.id);
  const courseId = text(item.courseId);
  if (!id || !courseId) return null;
  const course = ALL_BACHELOR_COURSES.find((entry) => entry.id === courseId);
  const status = classifyCoverageState('csit', item.status);
  const unitNumber = number(item.unitNumber);
  const category = courseCategory(item.resourceType);
  const questions = array(item.questions).map(record);
  return candidate({
    id,
    canonicalId: csitSourceIdentity(id),
    programme: 'csit',
    title: text(item.title) || id,
    category,
    state: status,
    source: 'legacy-firestore',
    sourceIdentifier: text(item.sourceIdentifier) || id,
    sourcePriority: 2,
    semesterNumber: number(item.semesterNumber) ?? course?.semesterNumber ?? null,
    courseId,
    unitId: text(item.unitId) || null,
    unitNumber,
    accessLevel: unitNumber !== null && unitNumber >= 2 ? 'verified_student' : 'public',
    isAvailableToStudents: status === 'published' || status === 'verified',
    isVerified: status === 'verified' || Boolean(text(item.verifiedAt)),
    hasSolution: category === 'solved_questions'
      ? Boolean(text(item.content))
      : questions.some((question) => Boolean(text(question.answer)) || Number.isInteger(question.correctIndex)),
    isSupportingSource: category === 'supporting_sources',
    mediaCount: array(item.attachments).length,
    version: number(item.version),
    updatedAt: text(item.updatedAt) || null,
    publishedAt: text(item.publishedAt) || null,
    reviewedAt: text(item.reviewedAt) || null,
    verifiedAt: text(item.verifiedAt) || null,
    sourceDocument: cleanSourceText(item.sourceDocument) || sourceFields(item.sourceReferences).sourceDocument,
    sourceEdition: cleanSourceText(item.sourceEdition) || sourceFields(item.sourceReferences).sourceEdition,
    sourceUrl: cleanSourceText(item.sourceUrl) || sourceFields(item.sourceReferences).sourceUrl,
    sourceRetrievedAt: cleanSourceText(item.sourceRetrievedAt) || sourceFields(item.sourceReferences).sourceRetrievedAt,
  });
}

function summarize(nodes: CoverageResourceCandidate[]) {
  return summarizeCoverageResources(mergeCoverageResourceCandidates(nodes, Date.now(), STALE_AFTER_DAYS));
}

function buildHierarchy(allCandidates: CoverageResourceCandidate[]) {
  const schoolSubjects = SUBJECTS.map((subject) => {
    const subjectResources = allCandidates.filter((item) => item.programme === 'school' && item.subjectId === subject.id);
    const chapters = CHAPTERS.filter((chapter) => chapter.subjectId === subject.id).map((chapter) => {
      const chapterCandidates = subjectResources.filter((item) => item.chapterId === chapter.id);
      const resources = mergeCoverageResourceCandidates(chapterCandidates);
      return {
        id: chapter.id,
        title: chapter.title,
        unitNumber: number(chapter.unitNumber),
        lessonNumber: number(chapter.lessonNumber),
        curriculumRef: text(chapter.curriculumRef) || null,
        summary: summarizeCoverageResources(resources),
        resources,
      };
    });
    const expected = number(subject.totalChapters) || chapters.length;
    return {
      id: subject.id,
      code: subject.code,
      name: subject.name,
      nepaliName: subject.nepaliName,
      grade: String(subject.grade),
      stream: text(subject.stream) || 'general',
      curriculumReference: text(subject.cdcCurriculumCode || subject.nebSubjectCode) || null,
      chapterCount: chapters.length,
      expectedChapterCount: Math.max(chapters.length, expected),
      unmappedChapterCount: Math.max(0, expected - chapters.length),
      summary: summarize(subjectResources),
      resources: mergeCoverageResourceCandidates(subjectResources.filter((item) => !item.chapterId)),
      chapters,
    };
  });

  const semesters = BACHELOR_SEMESTERS.map((semester) => {
    const courses = ALL_BACHELOR_COURSES.filter((course) =>
      course.curriculumProfileId === semester.curriculumProfileId &&
      course.semesterNumber === semester.semesterNumber,
    ).map((course) => {
      const courseResources = allCandidates.filter((item) => item.programme === 'csit' && item.courseId === course.id);
      const units = course.units.map((unit) => {
        const unitResources = courseResources.filter((item) =>
          item.unitId === unit.id || (item.unitNumber !== null && item.unitNumber === unit.unitNumber),
        );
        return {
          id: unit.id,
          title: unit.title,
          unitNumber: unit.unitNumber,
          topicCount: unit.topics.length,
          summary: summarize(unitResources),
          resources: mergeCoverageResourceCandidates(unitResources),
        };
      });
      const courseOnly = courseResources.filter((item) => item.unitId === null && item.unitNumber === null);
      return {
        id: course.id,
        courseCode: course.courseCode,
        title: course.title,
        syllabusStatus: course.syllabusStatus,
        syllabusReference: course.sourcePages || null,
        unitCount: units.length,
        summary: summarize(courseResources),
        resources: mergeCoverageResourceCandidates(courseOnly),
        units,
        managedResourceIds: courseResources
          .filter((item) => item.source === 'managed-csit-d1')
          .map((item) => item.id),
      };
    });
    return {
      id: semester.id,
      semesterNumber: semester.semesterNumber,
      title: semester.title,
      curriculumProfileId: semester.curriculumProfileId,
      courseCount: courses.length,
      summary: summarize(allCandidates.filter((item) =>
        item.programme === 'csit' && item.semesterNumber === semester.semesterNumber,
      )),
      courses,
    };
  });
  return { schoolSubjects, csitSemesters: semesters };
}

async function readFirestoreResources(idToken: string): Promise<{ resources: UnknownRecord[]; limited?: boolean; error?: string }> {
  const projectId = readEnvVar('NEXT_PUBLIC_FIREBASE_PROJECT_ID') || 'nebnotes-nepal';
  const response = await fetch(
    'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(projectId) + '/databases/(default)/documents:runQuery',
    {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + idToken, 'Content-Type': 'application/json' },
      body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'bachelor_content' }], limit: MAX_LEGACY_FIRESTORE_ROWS + 1 } }),
      signal: AbortSignal.timeout(8_000),
    },
  );
  if (!response.ok) return { resources: [], error: 'Firestore legacy CSIT resource source returned HTTP ' + response.status + '.' };
  const rows = await response.json() as Array<{ document?: { fields?: Record<string, FirestoreValue> } }>;
  const resources = rows.flatMap((row) => row.document?.fields ? [decodeFirestoreDocument(row.document.fields)] : []);
  return {
    resources: resources.slice(0, MAX_LEGACY_FIRESTORE_ROWS),
    limited: resources.length > MAX_LEGACY_FIRESTORE_ROWS,
  };
}

export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });
  }

  const auth = await requirePermission(req.headers, 'content.read', {
    primaryOwnerOnly: true,
    auditAction: 'admin_content_coverage_read',
    auditTarget: '/api/admin/content-coverage',
  });
  if (!auth.authorized || !auth.idToken) {
    return NextResponse.json(
      { error: auth.error || 'Forbidden', code: auth.code || 'FORBIDDEN' },
      { status: auth.status, headers: HEADERS },
    );
  }

  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json({ error: 'ANALYTICS_DB is unavailable. Coverage cannot be calculated from live managed content.' }, {
      status: 503, headers: HEADERS,
    });
  }

  try {
    const sourceStatuses: Record<string, { status: 'available' | 'unavailable' | 'limited'; count: number; detail?: string }> = {};
    const warnings: string[] = [];
    const schoolStaticCandidates = buildSchoolStaticCandidates();
    const editorCatalog = buildEditorCatalogCandidates();
    const knownStaticIds = new Set([
      ...schoolStaticCandidates.map((item) => item.id),
      ...editorCatalog.school.map((item) => item.id),
    ]);

    const [schoolRows, csitRows] = await Promise.all([
      db.prepare('SELECT * FROM managed_site_content ORDER BY updated_at DESC LIMIT ?1').bind(MAX_MANAGED_ROWS).all<UnknownRecord>() as Promise<D1Rows>,
      db.prepare('SELECT * FROM managed_bachelor_content ORDER BY updated_at DESC LIMIT ?1').bind(MAX_MANAGED_ROWS).all<UnknownRecord>() as Promise<D1Rows>,
    ]);
    const managedSchoolRows = schoolRows.results || [];
    const managedCsitRows = csitRows.results || [];
    sourceStatuses['managed-school-d1'] = {
      status: managedSchoolRows.length >= MAX_MANAGED_ROWS ? 'limited' : 'available',
      count: managedSchoolRows.length,
      ...(managedSchoolRows.length >= MAX_MANAGED_ROWS ? { detail: 'Result cap reached.' } : {}),
    };
    sourceStatuses['managed-csit-d1'] = {
      status: managedCsitRows.length >= MAX_MANAGED_ROWS ? 'limited' : 'available',
      count: managedCsitRows.length,
      ...(managedCsitRows.length >= MAX_MANAGED_ROWS ? { detail: 'Result cap reached.' } : {}),
    };
    if (managedSchoolRows.length >= MAX_MANAGED_ROWS || managedCsitRows.length >= MAX_MANAGED_ROWS) {
      warnings.push('A managed-resource source reached the ' + MAX_MANAGED_ROWS + ' record safety cap; the displayed snapshot may be incomplete.');
    }

    const optionalSources: Array<{ key: string; sql: string; warning: string }> = [
      { key: 'school-visibility', sql: 'SELECT source_identifier,source_content_id,is_visible FROM managed_static_content_visibility', warning: 'School static-source visibility overrides could not be read.' },
      { key: 'csit-source-links', sql: 'SELECT source_id,managed_id,is_visible FROM managed_csit_source_links', warning: 'CSIT static-source adoption and visibility links could not be read.' },
      { key: 'csit-history', sql: 'SELECT content_id,action,created_at FROM managed_bachelor_content_history ORDER BY created_at DESC LIMIT ' + (MAX_HISTORY_ROWS + 1), warning: 'CSIT verification history could not be read; some verified dates may be missing.' },
      { key: 'package-audit', sql: 'SELECT id,package_sha256,schema_version,record_count,asset_count,status,actor_uid,created_at,updated_at,manifest_json FROM academic_package_imports ORDER BY created_at DESC LIMIT 50', warning: 'Academic package audit records could not be read.' },
      { key: 'curriculum-overrides', sql: 'SELECT id,programme,entry_type,status,title,updated_at FROM managed_curriculum_registry WHERE status = \'published\' LIMIT 1001', warning: 'Published curriculum override titles could not be read.' },
    ];
    const optionalResults = await Promise.all(optionalSources.map(async (source) => {
      try {
        const result = await db.prepare(source.sql).all<UnknownRecord>();
        return { key: source.key, rows: result.results || [], ok: true as const };
      } catch {
        return { key: source.key, rows: [], ok: false as const };
      }
    }));
    const optionalByKey = new Map(optionalResults.map((item) => [item.key, item]));
    for (const result of optionalResults) {
      const cap = result.key === 'csit-history' ? MAX_HISTORY_ROWS
        : result.key === 'curriculum-overrides' ? 1_000 : null;
      const limited = result.ok && cap !== null && result.rows.length > cap;
      sourceStatuses[result.key] = {
        status: !result.ok ? 'unavailable' : limited ? 'limited' : 'available',
        count: limited && cap !== null ? cap : result.rows.length,
        ...(limited ? { detail: 'Result safety cap reached.' } : {}),
      };
      if (limited && result.key === 'csit-history') warnings.push('CSIT verification history reached the ' + MAX_HISTORY_ROWS + ' record safety cap; some verification dates may be missing.');
      if (limited && result.key === 'curriculum-overrides') warnings.push('Published curriculum overrides reached the 1,000 record safety cap; the curriculum override count is partial.');
      if (!result.ok) warnings.push(optionalSources.find((item) => item.key === result.key)?.warning || 'An optional source is unavailable.');
    }

    const schoolVisibility = optionalByKey.get('school-visibility');
    const hiddenSchoolSources = new Set<string>();
    for (const row of schoolVisibility?.rows || []) {
      if (Number(row.is_visible) === 0) {
        hiddenSchoolSources.add(text(row.source_identifier));
        hiddenSchoolSources.add(text(row.source_content_id));
      }
    }
    const schoolCandidates = schoolStaticCandidates.map((item) => {
      const isHidden = hiddenSchoolSources.has(item.id) ||
        hiddenSchoolSources.has(item.canonicalId.replace(/^school:/, ''));
      return isHidden ? { ...item, isAvailableToStudents: false } : item;
    }).concat(editorCatalog.school.map((item) => {
      const isHidden = hiddenSchoolSources.has(item.id) ||
        hiddenSchoolSources.has(item.canonicalId.replace(/^school:/, ''));
      return isHidden ? { ...item, isAvailableToStudents: false } : item;
    })).concat(
      managedSchoolRows.map((row) => schoolD1Candidate(row, hiddenSchoolSources, knownStaticIds))
        .filter((item): item is CoverageResourceCandidate => item !== null),
    );

    const csitLinkRows = optionalByKey.get('csit-source-links')?.rows || [];
    const visibilityByManagedId = new Map<string, { sourceId: string; isVisible: boolean }>();
    const hiddenCsitIds = new Set<string>();
    for (const row of csitLinkRows) {
      const sourceId = text(row.source_id);
      const managedId = text(row.managed_id);
      const link = { sourceId, isVisible: Number(row.is_visible) === 1 };
      if (managedId) visibilityByManagedId.set(managedId, link);
      if (sourceId && !link.isVisible) hiddenCsitIds.add(sourceId);
    }
    const verifiedAtById = new Map<string, string>();
    const latestContentEditAtById = new Map<string, string>();
    for (const row of optionalByKey.get('csit-history')?.rows || []) {
      const id = text(row.content_id);
      const action = text(row.action);
      if (!id) continue;
      if (action === 'verified' && !verifiedAtById.has(id)) verifiedAtById.set(id, text(row.created_at));
      if ((action === 'saved' || action === 'restored') && !latestContentEditAtById.has(id)) {
        latestContentEditAtById.set(id, text(row.created_at));
      }
    }
    for (const [id, editAt] of Array.from(latestContentEditAtById.entries())) {
      const verifiedAt = verifiedAtById.get(id);
      if (verifiedAt && Date.parse(editAt) > Date.parse(verifiedAt)) verifiedAtById.delete(id);
    }

    sourceStatuses['editor-catalog-school'] = { status: 'available', count: editorCatalog.school.length };
    sourceStatuses['editor-catalog-csit'] = { status: 'available', count: editorCatalog.csit.length };
    const csitRegistryCandidates = csitStaticCandidates();
    sourceStatuses['static-csit'].count = csitRegistryCandidates.length;
    const staticCsit = [...csitRegistryCandidates, ...editorCatalog.csit].map((item) =>
      hiddenCsitIds.has(item.id) ? { ...item, isAvailableToStudents: false } : item,
    );
    const managedCsit = managedCsitRows.map((row) => csitD1Candidate(row, visibilityByManagedId, verifiedAtById))
      .filter((item): item is CoverageResourceCandidate => item !== null);

    let firestoreRows: UnknownRecord[] = [];
    try {
      const firestore = await readFirestoreResources(auth.idToken);
      firestoreRows = firestore.resources;
      sourceStatuses['legacy-firestore-csit'] = {
        status: firestore.error ? 'unavailable' : firestore.limited ? 'limited' : 'available',
        count: firestoreRows.length,
        ...(firestore.error ? { detail: firestore.error } : firestore.limited ? { detail: 'Firestore result cap reached.' } : {}),
      };
      if (firestore.error) warnings.push(firestore.error);
      if (firestore.limited) warnings.push('Legacy Firestore CSIT resources reached the ' + MAX_LEGACY_FIRESTORE_ROWS + ' record safety cap; CSIT coverage is partial.');
    } catch (error) {
      const message = error instanceof Error ? error.message.slice(0, 180) : 'Unknown Firestore read error.';
      sourceStatuses['legacy-firestore-csit'] = { status: 'unavailable', count: 0, detail: message };
      warnings.push('Legacy Firestore CSIT resources could not be read. CSIT coverage is partial.');
    }
    const managedCsitCanonicalIds = new Set(managedCsit.map((item) => item.canonicalId));
    const firestoreCsit = firestoreRows.map(csitFirestoreCandidate)
      .filter((item): item is CoverageResourceCandidate => item !== null)
      // The existing CSIT student API gives a managed D1 record precedence even
      // while it is a draft, so an older published Firestore copy cannot reappear.
      .filter((item) => !managedCsitCanonicalIds.has(item.canonicalId));

    const candidates = [...schoolCandidates, ...staticCsit, ...managedCsit, ...firestoreCsit];
    const mergedSchool = mergeCoverageResourceCandidates(candidates.filter((item) => item.programme === 'school'));
    const mergedCsit = mergeCoverageResourceCandidates(candidates.filter((item) => item.programme === 'csit'));
    const hierarchy = buildHierarchy(candidates);

    const packages = optionalByKey.get('package-audit')?.rows || [];
    const packageSummary = {
      total: packages.length,
      staged: packages.filter((row) => text(row.status) === 'staged').length,
      validated: packages.filter((row) => text(row.status) === 'validated').length,
      rejected: packages.filter((row) => text(row.status) === 'rejected').length,
      restored: packages.filter((row) => text(row.status) === 'restored').length,
      latestCreatedAt: packages.map((row) => text(row.created_at)).filter(Boolean).sort().reverse()[0] || null,
      recent: packages.slice(0, 10).map((row) => ({
        id: text(row.id),
        recordCount: number(row.record_count) || 0,
        assetCount: number(row.asset_count) || 0,
        status: text(row.status),
        createdAt: text(row.created_at) || null,
      })),
      note: 'Package imports are editorial audit records. Their record count is not added to learning-resource coverage.',
    };
    const curriculumOverrides = optionalByKey.get('curriculum-overrides')?.rows || [];
    const sourcesComplete = Object.values(sourceStatuses).every((source) => source.status === 'available');
    const anyCapReached = warnings.some((warning) => warning.includes('safety cap'));
    const dataCompleteness = sourcesComplete && !anyCapReached ? 'complete' : 'partial';

    return NextResponse.json({
      generatedAt: new Date().toISOString(),
      staleAfterDays: STALE_AFTER_DAYS,
      dataCompleteness,
      completenessRule: 'A lesson or unit is content-complete only when it has at least one student-available notes resource, at least one student-available practice resource, and at least one student-available solved resource with a non-empty final answer.',
      summary: {
        school: {
          ...summarizeCoverageResources(mergedSchool),
          subjectCount: SUBJECTS.length,
          chapterCount: CHAPTERS.length,
          chaptersWithAvailableMaterials: hierarchy.schoolSubjects.reduce((sum, subject) =>
            sum + subject.chapters.filter((chapter) => chapter.summary.availableResources > 0).length, 0),
          chaptersComplete: hierarchy.schoolSubjects.reduce((sum, subject) =>
            sum + subject.chapters.filter((chapter) => chapter.summary.completeness === 'complete').length, 0),
          unmappedChapterCount: hierarchy.schoolSubjects.reduce((sum, subject) => sum + subject.unmappedChapterCount, 0),
        },
        csit: {
          ...summarizeCoverageResources(mergedCsit),
          programmeCount: 1,
          semesterCount: BACHELOR_SEMESTERS.length,
          courseCount: ALL_BACHELOR_COURSES.length,
          unitCount: ALL_BACHELOR_COURSES.reduce((sum, course) => sum + course.units.length, 0),
          unitsWithAvailableMaterials: hierarchy.csitSemesters.reduce((sum, semester) =>
            sum + semester.courses.reduce((courseSum, course) =>
              courseSum + course.units.filter((unit) => unit.summary.availableResources > 0).length, 0), 0),
          unitsComplete: hierarchy.csitSemesters.reduce((sum, semester) =>
            sum + semester.courses.reduce((courseSum, course) =>
              courseSum + course.units.filter((unit) => unit.summary.completeness === 'complete').length, 0), 0),
          coursesWithAvailableMaterials: hierarchy.csitSemesters.reduce((sum, semester) =>
            sum + semester.courses.filter((course) => course.summary.availableResources > 0).length, 0),
        },
      },
      sourceMap: [
        { id: 'school-static', label: 'School static content registries', data: ['CHAPTER_NOTES', 'SOLVED_QUESTIONS', 'ASSIGNMENTS', 'IMPORTANT_QUESTIONS', 'MODEL_PAPERS', 'FLASHCARDS', 'publishedMcqs.json', 'getStaticSchoolMcqs()'], precedence: 'Deduplicated against managed D1 using source identity where the existing adoption metadata provides a match.' },
        { id: 'editor-catalog-school', label: 'Python Studio school JSON catalogue', data: ['STATIC_EDITOR_CONTENT_RECORDS (note, question)'], precedence: 'Existing JSON records and drafts use their stored status; D1 adoption links use the same source identifier.' },
        { id: 'editor-catalog-csit', label: 'Python Studio CSIT JSON catalogue', data: ['STATIC_EDITOR_CONTENT_RECORDS (csit-resource)'], precedence: 'Static JSON source IDs are consolidated with the existing CSIT resource registries and managed source links.' },
        { id: 'school-d1', label: 'Managed school D1', data: ['managed_site_content'], precedence: 'Managed revisions are preferred for the same static source; only published records are student-available.' },
        { id: 'school-visibility', label: 'School static visibility overlay', data: ['managed_static_content_visibility'], precedence: 'A hidden static copy is excluded from student availability while its managed replacement is active.' },
        { id: 'csit-static', label: 'CSIT static registries', data: ['BACHELOR_RESOURCES', 'SERVER_PROTECTED_BACHELOR_RESOURCES'], precedence: 'Public Unit 1 and server-only Unit 2+ collections remain separate; protected resources are never returned to students by this admin-only API.' },
        { id: 'csit-d1', label: 'Managed CSIT D1', data: ['managed_bachelor_content', 'managed_bachelor_content_history'], precedence: 'D1 revision wins over a linked static source; published and verified statuses remain distinct.' },
        { id: 'csit-firestore', label: 'Legacy CSIT Firestore', data: ['bachelor_content'], precedence: 'Merged by resource ID beneath managed D1; a failed Firestore read marks the snapshot partial.' },
        { id: 'csit-visibility', label: 'CSIT static visibility overlay', data: ['managed_csit_source_links'], precedence: 'An adopted and hidden static source is excluded when the managed record becomes student-visible.' },
        { id: 'curriculum', label: 'Curriculum structure', data: ['SUBJECTS', 'CHAPTERS', 'ALL_BACHELOR_COURSES', 'BACHELOR_SEMESTERS', 'managed_curriculum_registry'], precedence: 'Curriculum and unit entries define denominators only; they are never learning resources.' },
        { id: 'packages', label: 'Academic package audit', data: ['academic_package_imports'], precedence: 'Package records are displayed as audit context and never counted as resources.' },
      ],
      sourceStatuses,
      warnings,
      packages: packageSummary,
      curriculumOverrides: curriculumOverrides.length,
      schoolSubjects: hierarchy.schoolSubjects,
      csitSemesters: hierarchy.csitSemesters,
    }, { headers: HEADERS });
  } catch (error) {
    const message = error instanceof Error ? error.message.slice(0, 200) : 'Unknown coverage read failure.';
    console.error('[admin/content-coverage] Coverage read failed.', { message });
    return NextResponse.json({
      error: 'Live content coverage could not be calculated. No academic records were changed.',
      code: 'CONTENT_COVERAGE_READ_FAILED',
    }, { status: 503, headers: HEADERS });
  }
}
