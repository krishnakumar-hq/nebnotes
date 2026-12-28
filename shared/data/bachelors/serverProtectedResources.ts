import { BachelorCourseResource } from '../../types/bachelors';
import { CSC114_UNIT4_RESOURCES } from './csitCsc114Unit4';
import { CSC115_UNIT2_RESOURCES } from './csitCsc115Unit2';
import { CSC115_UNIT3_RESOURCES } from './csitCsc115Unit3';
import { CSC115_UNIT4_RESOURCES } from './csitCsc115Unit4';
import { CSC115_UNIT5_RESOURCES } from './csitCsc115Unit5';
import { CSC115_UNIT6_RESOURCES } from './csitCsc115Unit6';
import { CSC115_UNIT7_RESOURCES } from './csitCsc115Unit7';
import { CSC115_UNIT8_RESOURCES } from './csitCsc115Unit8';
import { CSC115_UNIT9_RESOURCES } from './csitCsc115Unit9';
import { CSC115_UNIT10_RESOURCES } from './csitCsc115Unit10';
import { CSC115_UNIT11_RESOURCES } from './csitCsc115Unit11';
import { CSC115_PRACTICAL_RESOURCES } from './csitCsc115Practicals';
import { MTH117_UNIT2_RESOURCES } from './csitMth117Unit2';
import { MTH117_UNIT3_RESOURCES } from './csitMth117Unit3';
import { MTH117_UNIT4_RESOURCES } from './csitMth117Unit4';
import { MTH117_UNIT5_RESOURCES } from './csitMth117Unit5';
import { MTH117_UNIT6_RESOURCES } from './csitMth117Unit6';
import { MTH117_UNIT7_RESOURCES } from './csitMth117Unit7';
import { EDITOR_PROTECTED_BACHELOR_RESOURCES } from './editorGeneratedProtected';

/**
 * Server-only protected Bachelor's learning resources (Unit 2 and onward).
 * IMPORTANT: Never import this file from any 'use client' component or shared/data/bachelors/index.ts.
 * It must only be imported by authenticated server/edge API routes that enforce
 * Firebase ID token verification and email_verified === true.
 */
export const SERVER_PROTECTED_BACHELOR_RESOURCES: BachelorCourseResource[] = [
  ...CSC114_UNIT4_RESOURCES,
  ...CSC115_UNIT2_RESOURCES,
  ...CSC115_UNIT3_RESOURCES,
  ...CSC115_UNIT4_RESOURCES,
  ...CSC115_UNIT5_RESOURCES,
  ...CSC115_UNIT6_RESOURCES,
  ...CSC115_UNIT7_RESOURCES,
  ...CSC115_UNIT8_RESOURCES,
  ...CSC115_UNIT9_RESOURCES,
  ...CSC115_UNIT10_RESOURCES,
  ...CSC115_UNIT11_RESOURCES,
  ...CSC115_PRACTICAL_RESOURCES,
  ...MTH117_UNIT2_RESOURCES,
  ...MTH117_UNIT3_RESOURCES,
  ...MTH117_UNIT4_RESOURCES,
  ...MTH117_UNIT5_RESOURCES,
  ...MTH117_UNIT6_RESOURCES,
  ...MTH117_UNIT7_RESOURCES,
  ...EDITOR_PROTECTED_BACHELOR_RESOURCES,
];
