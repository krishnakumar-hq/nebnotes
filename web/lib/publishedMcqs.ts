export interface PublishedMcqOption {
  key?: string;
  text?: string;
}

export interface PublishedMcqRecord {
  chemistryPresentation?: import('./staticChemistryMcqs').ChemistryPresentation;
  acceptedOptionKeys?: string[] | null;
  id?: string;
  programme?: string;
  grade?: string;
  stream?: string;
  subjectId?: string;
  chapterId?: string;
  topicTitle?: string;
  subtopicTitle?: string;
  courseId?: string;
  unitId?: string;
  semesterNumber?: number;
  questionText?: string;
  options?: PublishedMcqOption[];
  correctOptionKey?: string;
  finalAnswer?: string;
  mcqExplanation?: string;
  ruleCitation?: string;
  marks?: number;
  difficulty?: string;
  curriculumRef?: string;
  status?: string;
}

export interface PublishedMcqFilter {
  programme: 'school' | 'csit';
  grade?: string;
  stream?: string;
  subjectId?: string;
  chapterId?: string;
  courseId?: string;
  unitId?: string;
}

export function filterPublishedMcqs(
  records: PublishedMcqRecord[],
  filter: PublishedMcqFilter
): PublishedMcqRecord[] {
  return records.filter((record) => {
    if (record.status !== 'published') return false;
    if ((record.programme || 'school') !== filter.programme) return false;
    if (filter.programme === 'school') {
      return Boolean(
        filter.grade && filter.subjectId && filter.chapterId &&
        record.grade === filter.grade &&
        record.subjectId === filter.subjectId &&
        record.chapterId === filter.chapterId &&
        (!filter.stream || record.stream === filter.stream)
      );
    }
    return Boolean(
      filter.courseId && filter.unitId &&
      record.courseId === filter.courseId &&
      record.unitId === filter.unitId
    );
  });
}

/** Strict whitelist: never serializes answer keys, final answer, or explanation. */
export function toStudentVisibleMcq(record: PublishedMcqRecord) {
  return {
    id: record.id || '',
    programme: record.programme || 'school',
    grade: record.grade || null,
    stream: record.stream || null,
    subjectId: record.subjectId || null,
    chapterId: record.chapterId || null,
    topicTitle: record.topicTitle || null,
    subtopicTitle: record.subtopicTitle || null,
    courseId: record.courseId || null,
    unitId: record.unitId || null,
    semesterNumber: record.semesterNumber || null,
    questionText: record.questionText || '',
    options: (record.options || []).map((option) => ({
      key: String(option.key || '').toUpperCase(),
      text: String(option.text || ''),
    })),
    marks: Math.max(1, Number(record.marks) || 1),
    difficulty: record.difficulty || 'medium',
    curriculumRef: record.curriculumRef || '',
  };
}

export function buildPublishedMcqAssessmentDefinitions(records: PublishedMcqRecord[]) {
  const groups = new Map<string, {
    subjectId: string;
    chapterId: string;
    programme: 'school' | 'csit';
    grade: string;
    stream: string;
    ids: string[];
  }>();
  for (const record of records) {
    if (record.status !== 'published' || !record.id) continue;
    const programme = (record.programme || 'school') === 'csit' ? 'csit' : 'school';
    const subjectId = String(record.subjectId || record.courseId || '');
    const chapterId = String(record.chapterId || record.unitId || '');
    if (!subjectId || !chapterId) continue;
    const grade = programme === 'school' ? String(record.grade || '') : '';
    const stream = programme === 'school' ? String(record.stream || '') : '';
    const key = programme === 'school'
      ? [programme, grade, stream, subjectId, chapterId].join(':')
      : [programme, subjectId, chapterId].join(':');
    const group = groups.get(key) || { programme, subjectId, chapterId, grade, stream, ids: [] };
    if (!group.ids.includes(record.id)) group.ids.push(record.id);
    groups.set(key, group);
  }

  return Array.from(groups.entries()).map(([key, group]) => ({
    assessmentId: 'published-mcq:' + key,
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
  }));
}
