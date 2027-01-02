import { validateAndNormalizePhoneNumber } from '../../../shared/authValidation';

export interface MobileProfileCompletionShape {
  displayName?: string;
  fullName?: string;
  phoneNumber?: string;
  currentCollege?: string;
  selectedSemester?: number;
  programme?: string;
  bachelorProfileCompleted?: boolean;
  preferences?: {
    learningTrack?: 'school' | 'bachelors';
    bachelorProgrammeId?: string;
    bachelorSemester?: number;
  };
  education?: {
    currentSchool?: string;
  };
}

export function isMobileBachelorProfile(profile: MobileProfileCompletionShape | null | undefined): boolean {
  if (!profile) return false;
  return profile.preferences?.learningTrack === 'bachelors' ||
    profile.programme === 'csit' ||
    profile.preferences?.bachelorProgrammeId === 'csit';
}

/**
 * Keeps mobile gating aligned with the website's existing student contract:
 * school profiles require a valid contact number; B.Sc. CSIT profiles also
 * require a name, current college and a valid semester.
 */
export function isMobileStudentProfileComplete(
  profile: MobileProfileCompletionShape | null | undefined,
): boolean {
  if (!profile) return false;
  const phone = validateAndNormalizePhoneNumber(profile.phoneNumber || '');
  if (!phone.valid || !phone.value) return false;

  if (!isMobileBachelorProfile(profile)) return true;

  const name = (profile.fullName || profile.displayName || '').trim();
  const college = (profile.currentCollege || profile.education?.currentSchool || '').trim();
  const semester = profile.selectedSemester ?? profile.preferences?.bachelorSemester;
  return Boolean(
    name &&
    college &&
    typeof semester === 'number' &&
    Number.isInteger(semester) &&
    semester >= 1 &&
    semester <= 8,
  );
}

export function mobileProfileNeedsCompletion(
  profile: MobileProfileCompletionShape | null | undefined,
): boolean {
  return !isMobileStudentProfileComplete(profile);
}
