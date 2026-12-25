/**
 * A focused CSIT unit route is a study destination, so open its Notes & Practice
 * section first. The course overview remains on the official syllabus tab.
 *
 * Do not base this decision on the synchronous static-resource list: resources
 * can arrive after the client view mounts (for example, from the public resource
 * API), and a one-time empty list would otherwise leave the unit page on syllabus.
 */
export function getInitialCsitCourseTab(
  hasFocusedUnit: boolean
): 'syllabus' | 'materials' {
  return hasFocusedUnit ? 'materials' : 'syllabus';
}
