import { doc, getDoc, setDoc } from 'firebase/firestore/lite';
import { db } from './firebase';
import { removeUndefined } from './authContext';
import { sanitizeSafeUrl } from './securityUtils';
import {
  BACHELOR_PROGRAMMES,
  CURRICULUM_PROFILES,
  ALL_BACHELOR_COURSES,
  BACHELOR_RESOURCES,
  getBachelorProgrammeById,
  getCurriculumProfilesForProgramme,
  getCurriculumProfileById,
  getSemestersForProfile,
  getSemesterByNumberOrSlug,
  getCoursesForSemester,
  getBachelorCourseBySlugOrCode,
  getBachelorResourcesForCourse,
} from '../../shared/data/bachelors';
import {
  BachelorCourseResource,
  BachelorResourceType,
  StudentBachelorState,
} from '../../shared/types/bachelors';

const BACHELOR_STATE_KEY = 'neb_notes_bachelor_state';
const ACTIVE_UID_KEY = 'neb_notes_active_uid';

const DEFAULT_BACHELOR_STATE: StudentBachelorState = {
  programmeId: 'csit',
  curriculumProfileId: 'csit-2079-grading',
  currentSemester: 1,
  savedCourseIds: [],
  savedResourceIds: [],
  completedUnitIds: [],
  recentCourseIds: [],
};

export const BACHELOR_RESOURCE_TYPE_META: {
  id: BachelorResourceType;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'notes', label: 'Notes & Concepts', shortLabel: 'Notes', description: 'Unit-wise lecture notes, definitions, and conceptual explanations.' },
  { id: 'textbook_questions', label: 'Textbook Questions', shortLabel: 'Textbook Qs', description: 'End-of-chapter and prescribed textbook exercise questions.' },
  { id: 'solved_questions', label: 'Solved Questions', shortLabel: 'Solved Qs', description: 'Step-by-step solved numericals, algorithms, and derivations.' },
  { id: 'practical_lab', label: 'Practical & Lab Work', shortLabel: 'Lab Work', description: 'Programming exercises, lab sheets, and practical Viva outputs.' },
  { id: 'assignments', label: 'Assignments', shortLabel: 'Assignments', description: 'Coursework assignments and submission problem sets.' },
  { id: 'mcqs', label: 'MCQs', shortLabel: 'MCQs', description: 'Multiple-choice practice sets with answer verification.' },
  { id: 'important_questions', label: 'Important Questions', shortLabel: 'Important Qs', description: 'High-priority revision topics and key exam questions.' },
  { id: 'past_questions', label: 'Previous Exam Questions', shortLabel: 'Past Papers', description: 'Semester examination question papers and solutions.' },
  { id: 'resources', label: 'Recommended Resources', shortLabel: 'Resources', description: 'Prescribed textbooks, references, and supplementary files.' },
];

export const bachelorStore = {
  getProgrammes: () => BACHELOR_PROGRAMMES.filter((p) => p.isImplemented),
  getAllProgrammesRegistry: () => BACHELOR_PROGRAMMES,
  getProgrammeById: (id: string) => getBachelorProgrammeById(id),
  getProfilesForProgramme: (programmeId: string) => getCurriculumProfilesForProgramme(programmeId),
  getProfileById: (profileId: string) => getCurriculumProfileById(profileId),
  getSemesters: (profileId = 'csit-2079-grading') => getSemestersForProfile(profileId),
  getSemester: (semesterSlugOrNumber: string | number, profileId = 'csit-2079-grading') =>
    getSemesterByNumberOrSlug(profileId, semesterSlugOrNumber),
  getAllCourses: (profileId = 'csit-2079-grading') =>
    ALL_BACHELOR_COURSES.filter((c) => c.curriculumProfileId === profileId),
  getCoursesForSemester: (semesterNumber: number, profileId = 'csit-2079-grading') =>
    getCoursesForSemester(profileId, semesterNumber),
  getCourseBySlugOrCode: (slugOrCode: string, semesterNumber?: number, profileId = 'csit-2079-grading') =>
    getBachelorCourseBySlugOrCode(profileId, slugOrCode, semesterNumber),
  getCourseById: (courseId: string) => ALL_BACHELOR_COURSES.find((c) => c.id === courseId),

  // Student Bachelor's State (Strictly separated from Grades 6-12 progress)
  getDefaultStudentState: (): StudentBachelorState => DEFAULT_BACHELOR_STATE,

  getLocalStudentState: (): StudentBachelorState => {
    if (typeof window === 'undefined') return DEFAULT_BACHELOR_STATE;
    try {
      const raw = localStorage.getItem(BACHELOR_STATE_KEY);
      if (!raw) return DEFAULT_BACHELOR_STATE;
      return { ...DEFAULT_BACHELOR_STATE, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_BACHELOR_STATE;
    }
  },

  saveLocalStudentState: (next: StudentBachelorState) => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(
        BACHELOR_STATE_KEY,
        JSON.stringify({ ...next, updatedAt: new Date().toISOString() })
      );
    } catch {
      // ignore storage quota errors
    }
  },

  async loadRemoteStudentState(uid: string): Promise<StudentBachelorState> {
    if (!uid) return DEFAULT_BACHELOR_STATE;
    const sameLocalOwner =
      typeof window !== 'undefined' &&
      localStorage.getItem(ACTIVE_UID_KEY) === uid;
    const local = sameLocalOwner
      ? bachelorStore.getLocalStudentState()
      : DEFAULT_BACHELOR_STATE;
    try {
      const ref = doc(db, 'users', uid, 'bachelor_state', 'default');
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const remote = snap.data() as Partial<StudentBachelorState>;
        const merged: StudentBachelorState = {
          ...DEFAULT_BACHELOR_STATE,
          ...local,
          ...remote,
          savedCourseIds: Array.from(new Set([...(remote.savedCourseIds || []), ...(local.savedCourseIds || [])])),
          completedUnitIds: Array.from(new Set([...(remote.completedUnitIds || []), ...(local.completedUnitIds || [])])),
          savedResourceIds: Array.from(new Set([...(remote.savedResourceIds || []), ...(local.savedResourceIds || [])])),
          recentCourseIds: (remote.recentCourseIds?.length ? remote.recentCourseIds : local.recentCourseIds).slice(0, 10),
        };
        bachelorStore.saveLocalStudentState(merged);
        return merged;
      }
      return local;
    } catch {
      return local;
    }
  },

  async syncRemoteStudentState(uid: string | undefined, state: StudentBachelorState): Promise<boolean> {
    bachelorStore.saveLocalStudentState(state);
    if (!uid) return false;
    try {
      const ref = doc(db, 'users', uid, 'bachelor_state', 'default');
      await setDoc(ref, removeUndefined({ ...state, updatedAt: new Date().toISOString() }), { merge: true });
      return true;
    } catch {
      // The local copy remains usable. Callers that show feedback can distinguish this fallback.
      return false;
    }
  },

  async toggleSavedCourseWithSyncStatus(courseId: string, uid?: string): Promise<{ state: StudentBachelorState; remoteSynced: boolean }> {
    const current = bachelorStore.getLocalStudentState();
    const exists = current.savedCourseIds.includes(courseId);
    const next: StudentBachelorState = {
      ...current,
      savedCourseIds: exists
        ? current.savedCourseIds.filter((id) => id !== courseId)
        : [courseId, ...current.savedCourseIds],
    };
    const remoteSynced = await bachelorStore.syncRemoteStudentState(uid, next);
    return { state: next, remoteSynced };
  },

  async toggleSavedCourse(courseId: string, uid?: string): Promise<StudentBachelorState> {
    const result = await bachelorStore.toggleSavedCourseWithSyncStatus(courseId, uid);
    return result.state;
  },

  async toggleUnitCompletedWithSyncStatus(unitId: string, uid?: string): Promise<{ state: StudentBachelorState; remoteSynced: boolean }> {
    const current = bachelorStore.getLocalStudentState();
    const exists = current.completedUnitIds.includes(unitId);
    const next: StudentBachelorState = {
      ...current,
      completedUnitIds: exists
        ? current.completedUnitIds.filter((id) => id !== unitId)
        : [...current.completedUnitIds, unitId],
    };
    const remoteSynced = await bachelorStore.syncRemoteStudentState(uid, next);
    return { state: next, remoteSynced };
  },

  async toggleUnitCompleted(unitId: string, uid?: string): Promise<StudentBachelorState> {
    const result = await bachelorStore.toggleUnitCompletedWithSyncStatus(unitId, uid);
    return result.state;
  },

  async recordRecentCourse(courseId: string, uid?: string): Promise<StudentBachelorState> {
    const current = bachelorStore.getLocalStudentState();
    const next: StudentBachelorState = {
      ...current,
      recentCourseIds: [courseId, ...current.recentCourseIds.filter((id) => id !== courseId)].slice(0, 10),
    };
    await bachelorStore.syncRemoteStudentState(uid, next);
    return next;
  },

  async setCurrentSemester(semesterNumber: number, uid?: string): Promise<StudentBachelorState> {
    if (!Number.isInteger(semesterNumber) || semesterNumber < 1 || semesterNumber > 8) {
      throw new Error('Semester must be an integer between 1 and 8.');
    }
    const current = bachelorStore.getLocalStudentState();
    const next: StudentBachelorState = {
      ...current,
      currentSemester: semesterNumber,
    };
    await bachelorStore.syncRemoteStudentState(uid, next);
    return next;
  },

  // Dynamic Course Study Resources (Unit 1 public; Unit 2+ server-gated via verified ID token)
  async getCourseResources(
    courseId: string,
    profileId = 'csit-2079-grading',
    options?: { idToken?: string; unitNumber?: number }
  ): Promise<BachelorCourseResource[]> {
    const cleanCourseId = typeof courseId === 'string' ? courseId.trim() : '';
    if (!cleanCourseId) return [];

    const unitNumber = options?.unitNumber;
    const params = new URLSearchParams({
      courseId: cleanCourseId,
      profileId,
    });
    if (unitNumber !== undefined) {
      params.set('unitNumber', String(unitNumber));
    }

    const headers: Record<string, string> = {};
    if (options?.idToken) {
      headers.Authorization = `Bearer ${options.idToken}`;
    }

    try {
      const res = await fetch(`/api/bachelors/resources?${params.toString()}`, {
        method: 'GET',
        headers,
        cache: 'no-store',
      });
      if (res.ok) {
        const data = (await res.json()) as { resources?: BachelorCourseResource[] };
        if (Array.isArray(data?.resources)) {
          return data.resources.map((item) => {
            const safeAttachments = Array.isArray(item.attachments)
              ? item.attachments
                  .map((att) => {
                    const url = sanitizeSafeUrl(att?.url, { allowRelative: true });
                    return url ? { ...att, url } : null;
                  })
                  .filter((att): att is NonNullable<typeof att> => att !== null)
              : undefined;
            return {
              ...item,
              ...(safeAttachments ? { attachments: safeAttachments } : { attachments: undefined }),
            };
          });
        }
      }
    } catch {
      // Fallback to Unit 1 public static resources only (never expose Unit 2+ unauthenticated)
    }

    if (unitNumber !== undefined && unitNumber >= 2) {
      return [];
    }
    return getBachelorResourcesForCourse(cleanCourseId, profileId).filter(
      (r) => r.unitNumber === 1
    );
  },

  async getAllAdminResources(idToken?: string): Promise<BachelorCourseResource[]> {
    let serverSeededItems: BachelorCourseResource[] = [];
    if (idToken) {
      try {
        const res = await fetch('/api/admin/bachelor-resources', {
          method: 'GET',
          headers: { Authorization: `Bearer ${idToken}` },
          cache: 'no-store',
        });
        if (res.ok) {
          const data = (await res.json()) as { resources?: BachelorCourseResource[]; error?: string };
          if (Array.isArray(data?.resources)) {
            serverSeededItems = data.resources;
          } else throw new Error(data?.error || 'CSIT registry could not be loaded from Cloudflare D1.');
        } else { const data = await res.json().catch(() => null); throw new Error(data?.error || 'CSIT registry could not be loaded.'); }
      } catch {
        throw new Error('CSIT registry could not be loaded from Cloudflare D1.');
      }
    } else throw new Error('A server-verified administrator token is required to load the CSIT registry.');
    const byId = new Map<string, BachelorCourseResource>();
    [...BACHELOR_RESOURCES.map((item) => ({...item, source:'static' as const})), ...serverSeededItems].forEach((item) =>
      byId.set(item.id, item)
    );
    return Array.from(byId.values());
  },

  async saveAdminResource(
    resource: BachelorCourseResource,
    isAdminUser: boolean,
    idToken?: string
  ): Promise<{ savedRemotely: boolean; resource?: BachelorCourseResource }> {
    if (!isAdminUser || !idToken) {
      throw new Error('Unauthorized: Server-verified administrator session is required.');
    }

    const res = await fetch('/api/admin/bachelor-resources', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify(resource),
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(data?.error || 'Could not save Bachelor\'s content item.');
    }

    return { savedRemotely: true, resource: data?.resource || resource };
  },

  async deleteAdminResource(resourceId: string, isAdminUser: boolean, idToken?: string): Promise<void> {
    if (!isAdminUser || !idToken) {
      throw new Error('Unauthorized: Server-verified administrator session is required.');
    }

    const res = await fetch(`/api/admin/bachelor-resources?id=${encodeURIComponent(resourceId)}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      throw new Error(data?.error || 'Could not delete Bachelor\'s content item.');
    }
  },
};
