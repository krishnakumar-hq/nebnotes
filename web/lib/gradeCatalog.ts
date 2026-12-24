import { GRADES, SUBJECTS } from '../../shared/data/curriculum';
import type { GradeId, StreamId } from '../../shared/types';

/** Small curriculum-only accessors for grade directory pages. */
export const gradeCatalog = {
  getGrades: () => GRADES,
  getGradeById: (id: GradeId) => GRADES.find((grade) => grade.id === id),
  getSubjects: (grade: GradeId, stream?: StreamId) => SUBJECTS
    .filter((subject) => {
      if (subject.grade !== grade) return false;
      if (!stream) return true;
      const compulsory = subject.category === 'compulsory' || !subject.stream || subject.stream === 'general';
      if (stream === 'general') return compulsory;
      if (subject.applicableStreams?.includes(stream)) return true;
      if (subject.stream && subject.stream !== 'general' && subject.stream !== stream) return false;
      return true;
    })
    .sort((left, right) => (left.displayOrder ?? 999) - (right.displayOrder ?? 999)),
};
