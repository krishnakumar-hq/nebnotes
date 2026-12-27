import { GRADES, SUBJECTS } from '../../shared/data/curriculum';
import { filterSubjectsByAcademicScope } from '../../shared/subjectAcademicMetadata';
import type { GradeId, StreamId } from '../../shared/types';

/** Small curriculum-only accessors for grade directory pages. */
export const gradeCatalog = {
  getGrades: () => GRADES,
  getGradeById: (id: GradeId) => GRADES.find((grade) => grade.id === id),
  getSubjects: (grade: GradeId, stream?: StreamId) =>
    filterSubjectsByAcademicScope(SUBJECTS, grade, stream),
};
