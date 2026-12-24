import { BACHELOR_RESOURCES } from '../shared/data/bachelors/csitResources';
import { SEE_RESOURCE_DOCUMENTS } from '../shared/data/curriculum';
import { CHAPTER_NOTES } from '../shared/data/notes';
import { SOLVED_QUESTIONS } from '../shared/data/questions';
import { ASSIGNMENTS } from '../shared/data/assignments';
import { IMPORTANT_QUESTIONS } from '../shared/data/importantQuestions';
import { MODEL_PAPERS } from '../shared/data/modelPapers';
import { FLASHCARDS } from '../shared/data/flashcards';
import { BACHELOR_RESOURCES } from '../shared/data/bachelors';
import { SERVER_PROTECTED_BACHELOR_RESOURCES } from '../shared/data/bachelors/serverProtectedResources';
import { NOTICES } from '../shared/data/notices';
import { OFFICIAL_RESULTS } from '../shared/data/results';

type RawRecord = Record<string, unknown>;

export type StudioStaticLibraryItem = {
  id: string;
  contentType: string;
  source: 'static' | 'server-static';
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
  _rawRecord: RawRecord;
};

function asText(value: unknown): string {
  return value === null || value === undefined ? '' : String(value);
}

function addRecords(
  rows: readonly unknown[],
  contentType: (record: RawRecord) => string,
  source: 'static' | 'server-static' = 'static',
  title: (record: RawRecord) => string = (record) => asText(record.title || record.questionText || record.id),
  status: (record: RawRecord) => string = (record) => asText(record.status || 'published'),
): void {
  for (const value of rows) {
    if (!value || typeof value !== 'object') continue;
    const record = value as RawRecord;
    const id = asText(record.id).trim();
    if (!id) continue;
    const attachments = Array.isArray(record.attachments) ? record.attachments.length : 0;
    const attachmentCount = attachments
      + Number(Boolean(record.image))
      + Number(Boolean(record.attachmentUrl));
    const item: StudioStaticLibraryItem = {
      id,
      contentType: contentType(record),
      source,
      title: title(record).slice(0, 140),
      grade: asText(record.grade) || undefined,
      stream: asText(record.stream) || undefined,
      subjectId: asText(record.subjectId) || undefined,
      chapterId: asText(record.chapterId) || undefined,
      courseId: asText(record.courseId) || undefined,
      semesterNumber: typeof record.semesterNumber === 'number' ? record.semesterNumber : undefined,
      unitNumber: typeof record.unitNumber === 'number' ? record.unitNumber : undefined,
      status: status(record),
      version: typeof record.version === 'number' && record.version > 0 ? record.version : 1,
      updatedAt: asText(record.updatedAtAD || record.updatedAt || record.lastUpdated || record.createdAt || record.publishedAtISO) || undefined,
      attachmentCount,
      _rawRecord: record,
    };
    items.push(item);
  }
}

const items: StudioStaticLibraryItem[] = [];

addRecords(CHAPTER_NOTES, () => 'note', 'static', (r) => asText(r.title), (r) => asText(r.status || 'published'));
addRecords(SOLVED_QUESTIONS, (r) => asText(r.type) === 'mcq' ? 'mcq' : 'question', 'static', (r) => asText(r.questionText), (r) => asText(r.status || 'published'));
addRecords(ASSIGNMENTS, () => 'assignment', 'static', (r) => asText(r.title), (r) => asText(r.status || 'published'));
addRecords(IMPORTANT_QUESTIONS, () => 'important_question', 'static', (r) => asText(r.questionText), (r) => asText(r.status || 'published'));
addRecords(MODEL_PAPERS, () => 'model_paper', 'static', (r) => asText(r.title));
addRecords(FLASHCARDS, () => 'flashcard', 'static', (r) => asText(r.front));
addRecords(SEE_RESOURCE_DOCUMENTS, () => 'resource_document', 'static', (r) => asText(r.title), (r) => r.isVerified ? 'published' : 'draft');
addRecords(BACHELOR_RESOURCES, (r) => `csit:${asText(r.resourceType)}`, 'static', (r) => asText(r.title), (r) => asText(r.status || 'published'));
addRecords(NOTICES, () => 'notice', 'static', (r) => asText(r.title), (r) => asText(r.status) === 'active' ? 'published' : asText(r.status || 'draft'));
addRecords(OFFICIAL_RESULTS, () => 'result', 'static', (r) => asText(r.title));
addRecords(SERVER_PROTECTED_BACHELOR_RESOURCES, (r) => `csit:${asText(r.resourceType)}`, 'server-static', (r) => asText(r.title), (r) => asText(r.status || 'published'));

export function buildStudioStaticCatalogue(): StudioStaticLibraryItem[] {
  return items;
}

export function findStudioStaticRecord(id: string, contentType: string): { source: string; record: RawRecord } | null {
  const found = items.find((item) => item.id === id && item.contentType === contentType);
  return found ? { source: found.source, record: found._rawRecord } : null;
}

if (process.argv.some((arg) => arg === '--json')) {
  process.stdout.write(JSON.stringify({
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    items,
  }));
}
