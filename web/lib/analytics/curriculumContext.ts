import type { CurriculumContext, EducationLevel } from './types';

function inferGradeFromSubjectId(subjectId: string): string {
  const match = subjectId.match(/^g(\d{1,2})-/i);
  if (match) return match[1];
  if (/^see-/i.test(subjectId)) return '10';
  if (/^ble-/i.test(subjectId)) return '8';
  return 'general';
}

/**
 * Automatically resolves curriculum context from any NEB Notes Nepal route pathname
 * and optional query/explicit overrides. Works for Grades 6-12 and Bachelor's Semesters 1-8.
 */
export function resolveCurriculumContextFromPath(
  pathname: string,
  searchParams?: URLSearchParams | null,
  overrides?: Partial<CurriculumContext>
): CurriculumContext {
  const cleanPath = (pathname || '/').split('?')[0];
  let educationLevel: EducationLevel = 'platform';
  let gradeOrProgramme = 'general';
  let semester: number | null = null;
  let subjectId: string | null = null;
  let unitId: string | null = null;
  let lessonId: string | null = null;
  let topicId: string | null = null;
  let resourceId: string | null = null;

  // 1. Bachelor's routes: /bachelors or /bachelors/[programme]/[semester]
  const bachMatch = cleanPath.match(/^\/bachelors(?:\/([^/]+))?(?:\/(\d+))?/i);
  if (bachMatch) {
    educationLevel = 'bachelors';
    gradeOrProgramme = (bachMatch[1] || 'csit').toLowerCase();
    if (bachMatch[2]) {
      const semNum = Number(bachMatch[2]);
      if (Number.isInteger(semNum) && semNum >= 1 && semNum <= 8) {
        semester = semNum;
      }
    }
    const courseId = searchParams?.get('courseId');
    if (courseId) {
      subjectId = courseId.toLowerCase();
    }
    const unitParam = searchParams?.get('unit');
    if (unitParam) {
      unitId = `unit-${unitParam}`;
    }
  }

  // 2. Grade routes: /grades/[grade]
  const gradeMatch = cleanPath.match(/^\/grades\/(\d{1,2})/i);
  if (gradeMatch) {
    educationLevel = 'school';
    gradeOrProgramme = gradeMatch[1];
  }

  // 3. Subject & Chapter routes: /subjects/[subjectId]/chapters/[chapterId]
  const subjMatch = cleanPath.match(/^\/subjects\/([^/]+)(?:\/chapters\/([^/]+))?/i);
  if (subjMatch) {
    educationLevel = 'school';
    subjectId = decodeURIComponent(subjMatch[1]);
    gradeOrProgramme = inferGradeFromSubjectId(subjectId);
    if (subjMatch[2]) {
      const ch = decodeURIComponent(subjMatch[2]);
      unitId = ch;
      lessonId = ch;
    }
  }

  // 4. Question route: /questions/[questionId]
  const qMatch = cleanPath.match(/^\/questions\/([^/]+)/i);
  if (qMatch) {
    educationLevel = 'school';
    resourceId = decodeURIComponent(qMatch[1]);
    const qGrade = resourceId.match(/g(\d{1,2})/i);
    if (qGrade) gradeOrProgramme = qGrade[1];
  }

  if (overrides) {
    if (overrides.educationLevel) educationLevel = overrides.educationLevel;
    if (overrides.gradeOrProgramme) gradeOrProgramme = overrides.gradeOrProgramme;
    if (overrides.semester !== undefined) semester = overrides.semester;
    if (overrides.subjectId !== undefined) subjectId = overrides.subjectId;
    if (overrides.unitId !== undefined) unitId = overrides.unitId;
    if (overrides.lessonId !== undefined) lessonId = overrides.lessonId;
    if (overrides.topicId !== undefined) topicId = overrides.topicId;
    if (overrides.resourceId !== undefined) resourceId = overrides.resourceId;
  }

  return {
    educationLevel,
    gradeOrProgramme,
    semester,
    subjectId,
    unitId,
    lessonId,
    topicId,
    resourceId,
  };
}
