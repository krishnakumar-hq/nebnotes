import type { GradeId, StreamId, Subject } from './types';

export type SubjectCategoryFilter = 'all' | 'compulsory' | 'stream_core' | 'elective';

const SUBJECT_ID_ALIASES: Readonly<Record<string, string>> = {
  'g11-mgmt-cs': 'g11-sci-cs',
  'g11-cs': 'g11-sci-cs',
};

export function findSubjectForAcademicScope(
  subjects: readonly Subject[],
  subjectId: string,
): Subject | undefined {
  const canonicalId = SUBJECT_ID_ALIASES[subjectId] || subjectId;
  return subjects.find((subject) => subject.id === canonicalId);
}

export const HIGHER_SECONDARY_STREAMS: readonly Exclude<StreamId, 'general'>[] = [
  'science',
  'management',
  'humanities',
  'education',
  'law',
];

const STREAM_LABELS: Record<StreamId, string> = {
  general: 'General / Compulsory',
  science: 'Science',
  management: 'Management',
  humanities: 'Humanities',
  education: 'Education',
  law: 'Law',
};

/** The curriculum category is the single source of truth for compulsory status. */
export function isSubjectCompulsory(subject: Pick<Subject, 'category'>): boolean {
  return subject.category === 'compulsory';
}

export function getSubjectCategoryLabel(subject: Pick<Subject, 'category'>): string {
  switch (subject.category) {
    case 'compulsory':
      return 'Compulsory';
    case 'stream_core':
      return 'Stream core';
    case 'optional_1':
      return 'Optional I';
    case 'optional_2':
      return 'Optional II';
    default:
      return 'Elective';
  }
}

export function getSubjectDisplayCode(
  subject: Pick<Subject, 'code' | 'cdcCurriculumCode'>,
): string {
  return subject.cdcCurriculumCode?.trim() || subject.code;
}

export function getSubjectStreamLabel(
  subject: Pick<Subject, 'stream' | 'applicableStreams' | 'category' | 'grade'>,
): string | null {
  const applicableStreams = subject.applicableStreams?.filter((stream) => stream !== 'general');
  if (applicableStreams?.length) {
    if (applicableStreams.length === HIGHER_SECONDARY_STREAMS.length) return 'All streams';
    return applicableStreams.map((stream) => STREAM_LABELS[stream]).join(' · ');
  }

  if (!subject.stream || subject.stream === 'general') {
    return subject.category === 'compulsory' && (subject.grade === '11' || subject.grade === '12')
      ? 'All streams'
      : null;
  }
  return STREAM_LABELS[subject.stream];
}

/**
 * Named streams are higher-secondary browsing paths, not filters for Grades 6–10.
 * Compulsory subjects are shared across streams unless their applicability is
 * explicitly restricted. Non-compulsory subjects require a matching stream or
 * an explicit applicableStreams declaration.
 */
export function subjectBelongsToStream(subject: Subject, stream: StreamId): boolean {
  if (stream === 'general') return isSubjectCompulsory(subject);

  if (subject.grade !== '11' && subject.grade !== '12') return false;

  if (isSubjectCompulsory(subject)) {
    return !subject.applicableStreams?.length || subject.applicableStreams.includes(stream);
  }

  if (subject.applicableStreams?.length) {
    return subject.applicableStreams.includes(stream);
  }

  return subject.stream === stream;
}

export function subjectMatchesCategoryFilter(
  subject: Pick<Subject, 'category'>,
  filter: SubjectCategoryFilter,
): boolean {
  if (filter === 'all') return true;
  if (filter === 'compulsory') return subject.category === 'compulsory';
  if (filter === 'stream_core') return subject.category === 'stream_core';
  return subject.category === 'optional_1' || subject.category === 'optional_2';
}

export function filterSubjectsByAcademicScope(
  subjects: readonly Subject[],
  grade?: GradeId | string,
  stream?: StreamId | string,
): Subject[] {
  return subjects
    .filter((subject) => {
      if (grade && grade !== 'all' && subject.grade !== grade) return false;
      if (stream && stream !== 'all') {
        if (!HIGHER_SECONDARY_STREAMS.includes(stream as Exclude<StreamId, 'general'>)
          && stream !== 'general') return false;
        if (!subjectBelongsToStream(subject, stream as StreamId)) return false;
      }
      return true;
    })
    .sort((left, right) => (left.displayOrder ?? 999) - (right.displayOrder ?? 999));
}
