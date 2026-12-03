import { BachelorCourseResource } from '../../types/bachelors';
import { CSC115_UNIT5_RESOURCES } from './csitCsc115Unit5';

/**
 * Initial student-facing Bachelor's learning resources registry.
 * Intentionally contains only verified, user-supplied or administrator-published materials.
 * Do not populate with unverified auto-generated notes or synthetic question banks.
 */
export const BACHELOR_RESOURCES: BachelorCourseResource[] = [
  ...CSC115_UNIT5_RESOURCES,
];
