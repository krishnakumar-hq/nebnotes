import {
  BACHELOR_PROGRAMMES,
  CURRICULUM_PROFILES,
  BACHELOR_SEMESTERS,
} from './csitProgrammes';
import { CSIT_COURSES_SEM_1_TO_4 } from './csitCoursesSem1to4';
import { CSIT_COURSES_SEM_5_TO_6 } from './csitCoursesSem5to6';
import { CSIT_COURSES_SEM_7_TO_8 } from './csitCoursesSem7to8';
import { BACHELOR_RESOURCES } from './csitResources';
import {
  BachelorProgramme,
  CurriculumProfile,
  BachelorSemester,
  BachelorCourse,
  BachelorCourseResource,
} from '../../types/bachelors';

export {
  BACHELOR_PROGRAMMES,
  CURRICULUM_PROFILES,
  BACHELOR_SEMESTERS,
  CSIT_COURSES_SEM_1_TO_4,
  CSIT_COURSES_SEM_5_TO_6,
  CSIT_COURSES_SEM_7_TO_8,
  BACHELOR_RESOURCES,
};

export const ALL_BACHELOR_COURSES: BachelorCourse[] = [
  ...CSIT_COURSES_SEM_1_TO_4,
  ...CSIT_COURSES_SEM_5_TO_6,
  ...CSIT_COURSES_SEM_7_TO_8,
];

export function getBachelorProgrammeById(programmeId: string): BachelorProgramme | undefined {
  return BACHELOR_PROGRAMMES.find((p) => p.id === programmeId || p.slug === programmeId);
}

export function getCurriculumProfilesForProgramme(programmeId: string): CurriculumProfile[] {
  return CURRICULUM_PROFILES.filter((cp) => cp.programmeId === programmeId);
}

export function getCurriculumProfileById(profileId: string): CurriculumProfile | undefined {
  return CURRICULUM_PROFILES.find((cp) => cp.id === profileId);
}

export function getSemestersForProfile(profileId: string): BachelorSemester[] {
  return BACHELOR_SEMESTERS.filter((s) => s.curriculumProfileId === profileId).sort(
    (a, b) => a.semesterNumber - b.semesterNumber
  );
}

export function getSemesterByNumberOrSlug(
  profileId: string,
  semesterSlugOrNumber: string | number
): BachelorSemester | undefined {
  const num =
    typeof semesterSlugOrNumber === 'number'
      ? semesterSlugOrNumber
      : Number(String(semesterSlugOrNumber).replace(/^semester-/i, ''));
  return BACHELOR_SEMESTERS.find(
    (s) =>
      s.curriculumProfileId === profileId &&
      (s.semesterNumber === num || s.slug === String(semesterSlugOrNumber).toLowerCase())
  );
}

export function getCoursesForSemester(
  profileId: string,
  semesterNumber: number
): BachelorCourse[] {
  return ALL_BACHELOR_COURSES.filter(
    (c) => c.curriculumProfileId === profileId && c.semesterNumber === semesterNumber
  );
}

export function getBachelorCourseBySlugOrCode(
  profileId: string,
  slugOrCode: string,
  semesterNumber?: number
): BachelorCourse | undefined {
  const needle = slugOrCode.trim().toLowerCase();
  return ALL_BACHELOR_COURSES.find((c) => {
    if (c.curriculumProfileId !== profileId) return false;
    if (semesterNumber !== undefined && c.semesterNumber !== semesterNumber) return false;
    if (c.id.toLowerCase() === needle) return true;
    if (c.slug.toLowerCase() === needle) return true;
    if (c.courseCode.toLowerCase() === needle) return true;
    if (c.alternateCourseCodes?.some((alt) => alt.toLowerCase() === needle)) return true;
    return false;
  });
}

export function getBachelorResourcesForCourse(
  courseId: string,
  profileId?: string
): BachelorCourseResource[] {
  return BACHELOR_RESOURCES.filter(
    (r) =>
      r.courseId === courseId &&
      (!profileId || r.curriculumProfileId === profileId) &&
      (r.status === 'published' || r.status === 'verified')
  );
}
