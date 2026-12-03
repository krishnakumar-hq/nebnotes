import { BachelorCourseResource } from '../../types/bachelors';
import { CSC115_UNIT1_RESOURCES } from './csitCsc115Unit1';
import { CSC115_UNIT2_RESOURCES } from './csitCsc115Unit2';
import { CSC115_UNIT3_RESOURCES } from './csitCsc115Unit3';
import { CSC115_UNIT4_RESOURCES } from './csitCsc115Unit4';
import { CSC115_UNIT5_RESOURCES } from './csitCsc115Unit5';

/**
 * Student-facing Bachelor's learning resources registry.
 * Contains verified, curriculum-aligned materials for public lesson routes.
 */
export const BACHELOR_RESOURCES: BachelorCourseResource[] = [
  ...CSC115_UNIT1_RESOURCES,
  ...CSC115_UNIT2_RESOURCES,
  ...CSC115_UNIT3_RESOURCES,
  ...CSC115_UNIT4_RESOURCES,
  ...CSC115_UNIT5_RESOURCES,
];
