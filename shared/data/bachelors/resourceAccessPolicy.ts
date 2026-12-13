import type { BachelorCourseResource } from '../../types/bachelors';

/** Public course-wide responses may expose Unit 1 only. */
export function filterCourseWideResources<T extends Pick<BachelorCourseResource, 'unitNumber'>>(
  resources: T[],
  verifiedStudent: boolean
): T[] {
  return verifiedStudent ? resources : resources.filter((resource) => resource.unitNumber === 1);
}
