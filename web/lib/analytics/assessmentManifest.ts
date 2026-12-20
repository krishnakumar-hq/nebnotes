import { MCQ_ANSWER_KEY_MAP } from '../../../shared/data/mcqAnswerKeyMap';
import { SOLVED_QUESTIONS } from '../../../shared/data/questions';
import publishedMcqs from '../../../shared/data/publishedMcqs.json';

export interface AuthoritativeAssessmentDefinition {
  assessmentId: string;
  title: string;
  subjectId: string;
  chapterId: string | null;
  expectedQuestionIds: string[];
  expectedQuestionSet: Set<string>;
  totalQuestions: number;
  maxMarks: number;
  marksPerCorrect: number;
  negativeMarks: number;
  skippedMarks: number;
}

const subjectMcqGroups = new Map<string, string[]>();
const chapterMcqGroups = new Map<string, { subjectId: string; chapterId: string; ids: string[] }>();

for (const q of SOLVED_QUESTIONS) {
  if (q.type !== 'mcq' || !Array.isArray(q.options) || q.options.length === 0) {
    continue;
  }
  if (!q.id || !q.subjectId) continue;

  const subjectIds = subjectMcqGroups.get(q.subjectId) || [];
  if (!subjectIds.includes(q.id)) {
    subjectIds.push(q.id);
    subjectMcqGroups.set(q.subjectId, subjectIds);
  }

  if (q.chapterId) {
    const chKey = `${q.subjectId}:${q.chapterId}`;
    const existing = chapterMcqGroups.get(chKey) || {
      subjectId: q.subjectId,
      chapterId: q.chapterId,
      ids: [],
    };
    if (!existing.ids.includes(q.id)) {
      existing.ids.push(q.id);
      chapterMcqGroups.set(chKey, existing);
    }
  }
}

const ASSESSMENT_MANIFEST = new Map<string, AuthoritativeAssessmentDefinition>();

// Studio-published MCQs use a dedicated assessment namespace, keeping their
// authoritative totals separate from legacy question banks.
const publishedGroups = new Map<string, {
  programme: string;
  subjectId: string;
  chapterId: string;
  ids: string[];
}>();
for (const item of publishedMcqs as Array<Record<string, unknown>>) {
  if (item.status !== 'published') continue;
  const id = typeof item.id === 'string' ? item.id : '';
  const programme = item.programme === 'csit' ? 'csit' : 'school';
  const subjectId = String(item.subjectId || item.courseId || '');
  const chapterId = String(item.chapterId || item.unitId || '');
  if (!id || !subjectId || !chapterId) continue;
  const key = programme + ':' + subjectId + ':' + chapterId;
  const group = publishedGroups.get(key) || { programme, subjectId, chapterId, ids: [] };
  if (!group.ids.includes(id)) group.ids.push(id);
  publishedGroups.set(key, group);
}
for (const [groupKey, group] of publishedGroups) {
  if (group.ids.length === 0) continue;
  const assessmentId = 'published-mcq:' + groupKey;
  ASSESSMENT_MANIFEST.set(assessmentId, {
    assessmentId,
    title: 'Published MCQs · ' + group.subjectId + ' · ' + group.chapterId,
    subjectId: group.subjectId,
    chapterId: group.chapterId,
    expectedQuestionIds: group.ids,
    expectedQuestionSet: new Set(group.ids),
    totalQuestions: group.ids.length,
    maxMarks: group.ids.length,
    marksPerCorrect: 1,
    negativeMarks: 0,
    skippedMarks: 0,
  });
}

for (const [subjectId, ids] of Array.from(subjectMcqGroups.entries())) {
  if (ids.length === 0) continue;
  const assessmentId = `study-tools:${subjectId}`;
  ASSESSMENT_MANIFEST.set(assessmentId, {
    assessmentId,
    title: `${subjectId} Practice Quiz`,
    subjectId,
    chapterId: null,
    expectedQuestionIds: ids,
    expectedQuestionSet: new Set(ids),
    totalQuestions: ids.length,
    maxMarks: ids.length,
    marksPerCorrect: 1,
    negativeMarks: 0,
    skippedMarks: 0,
  });
}

for (const [chKey, entry] of Array.from(chapterMcqGroups.entries())) {
  if (entry.ids.length === 0) continue;
  const assessmentId = `chapter-quiz:${chKey}`;
  ASSESSMENT_MANIFEST.set(assessmentId, {
    assessmentId,
    title: `${entry.subjectId} ${entry.chapterId} Quiz`,
    subjectId: entry.subjectId,
    chapterId: entry.chapterId,
    expectedQuestionIds: entry.ids,
    expectedQuestionSet: new Set(entry.ids),
    totalQuestions: entry.ids.length,
    maxMarks: entry.ids.length,
    marksPerCorrect: 1,
    negativeMarks: 0,
    skippedMarks: 0,
  });
}

// Register unit-quiz assessments from server-verified MCQ_ANSWER_KEY_MAP groups
const unitKeyGroups = new Map<string, { subjectId: string; unitKey: string; ids: string[] }>();
for (const qId of Object.keys(MCQ_ANSWER_KEY_MAP)) {
  const m = qId.match(/^(chem-u\d+|phy-c\d+|math-c\d+|comp-u\d+|csc\d+-u\d+|mth\d+-u\d+)/);
  if (!m) continue;
  const unitKey = m[1];
  const subjectId = unitKey.startsWith('chem-')
    ? 'chemistry'
    : unitKey.startsWith('phy-')
      ? 'physics'
      : unitKey.startsWith('math-')
        ? 'mathematics'
        : unitKey.startsWith('comp-')
          ? 'computer'
          : unitKey.split('-')[0];
  const groupKey = `${subjectId}:${unitKey}`;
  const entry = unitKeyGroups.get(groupKey) || { subjectId, unitKey, ids: [] };
  entry.ids.push(qId);
  unitKeyGroups.set(groupKey, entry);
}

for (const [groupKey, entry] of Array.from(unitKeyGroups.entries())) {
  if (entry.ids.length === 0) continue;
  const assessmentId = `unit-quiz:${groupKey}`;
  ASSESSMENT_MANIFEST.set(assessmentId, {
    assessmentId,
    title: `${entry.subjectId} ${entry.unitKey} Quiz`,
    subjectId: entry.subjectId,
    chapterId: entry.unitKey,
    expectedQuestionIds: entry.ids,
    expectedQuestionSet: new Set(entry.ids),
    totalQuestions: entry.ids.length,
    maxMarks: entry.ids.length,
    marksPerCorrect: 1,
    negativeMarks: 0,
    skippedMarks: 0,
  });
}

export function resolveAssessmentDefinition(
  assessmentId?: string | null
): AuthoritativeAssessmentDefinition | null {
  if (!assessmentId || typeof assessmentId !== 'string') return null;
  const trimmed = assessmentId.trim();
  if (!trimmed) return null;
  return ASSESSMENT_MANIFEST.get(trimmed) || null;
}

export function listAssessmentIds(): string[] {
  return Array.from(ASSESSMENT_MANIFEST.keys());
}
