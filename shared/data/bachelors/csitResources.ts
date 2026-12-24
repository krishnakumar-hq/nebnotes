import { BachelorCourseResource } from '../../types/bachelors';
import { CSC115_UNIT1_RESOURCES } from './csitCsc115Unit1';
import { MTH117_UNIT1_RESOURCES } from './csitMth117Unit1';
import { EDITOR_PUBLIC_BACHELOR_RESOURCES } from './editorGeneratedPublic';

/**
 * Public Unit 1 Bachelor's learning resources registry.
 * Policy: Unit 1 of every subject in every semester is completely free and publicly accessible.
 * Unit 2 and subsequent units MUST NEVER be placed in this client-bundled registry;
 * they belong in serverProtectedResources.ts or Firestore `bachelor_content` (unitNumber >= 2).
 */
export const BACHELOR_RESOURCES: BachelorCourseResource[] = [
  ...CSC115_UNIT1_RESOURCES,
  ...MTH117_UNIT1_RESOURCES,
  ...EDITOR_PUBLIC_BACHELOR_RESOURCES,
];

export function getBachelorResourcesForCourse(courseId: string, profileId?: string): BachelorCourseResource[] {
  return BACHELOR_RESOURCES.filter((resource) => resource.courseId === courseId &&
    (!profileId || resource.curriculumProfileId === profileId));
}
