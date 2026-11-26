import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
  deleteDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import { removeUndefined } from './authContext';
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
const BACHELOR_ADMIN_LOCAL_CONTENT_KEY = 'neb_notes_bachelor_admin_content';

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
    const local = bachelorStore.getLocalStudentState();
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

  async syncRemoteStudentState(uid: string | undefined, state: StudentBachelorState): Promise<void> {
    bachelorStore.saveLocalStudentState(state);
    if (!uid) return;
    try {
      const ref = doc(db, 'users', uid, 'bachelor_state', 'default');
      await setDoc(ref, removeUndefined({ ...state, updatedAt: new Date().toISOString() }), { merge: true });
    } catch {
      // keep local state if offline or permissions unavailable
    }
  },

  async toggleSavedCourse(courseId: string, uid?: string): Promise<StudentBachelorState> {
    const current = bachelorStore.getLocalStudentState();
    const exists = current.savedCourseIds.includes(courseId);
    const next: StudentBachelorState = {
      ...current,
      savedCourseIds: exists
        ? current.savedCourseIds.filter((id) => id !== courseId)
        : [courseId, ...current.savedCourseIds],
    };
    await bachelorStore.syncRemoteStudentState(uid, next);
    return next;
  },

  async toggleUnitCompleted(unitId: string, uid?: string): Promise<StudentBachelorState> {
    const current = bachelorStore.getLocalStudentState();
    const exists = current.completedUnitIds.includes(unitId);
    const next: StudentBachelorState = {
      ...current,
      completedUnitIds: exists
        ? current.completedUnitIds.filter((id) => id !== unitId)
        : [...current.completedUnitIds, unitId],
    };
    await bachelorStore.syncRemoteStudentState(uid, next);
    return next;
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
    const current = bachelorStore.getLocalStudentState();
    const next: StudentBachelorState = {
      ...current,
      currentSemester: semesterNumber,
    };
    await bachelorStore.syncRemoteStudentState(uid, next);
    return next;
  },

  // Dynamic Course Study Resources (Static verified + Firestore published + Admin draft preview)
  getLocalAdminDrafts(): BachelorCourseResource[] {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(BACHELOR_ADMIN_LOCAL_CONTENT_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  saveLocalAdminDrafts(items: BachelorCourseResource[]) {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(BACHELOR_ADMIN_LOCAL_CONTENT_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  },

  async getCourseResources(courseId: string, profileId = 'csit-2079-grading'): Promise<BachelorCourseResource[]> {
    const staticItems = getBachelorResourcesForCourse(courseId, profileId);
    const localPublished = bachelorStore
      .getLocalAdminDrafts()
      .filter((r) => r.courseId === courseId && (r.status === 'published' || r.status === 'verified'));

    let remoteItems: BachelorCourseResource[] = [];
    try {
      const q = query(
        collection(db, 'bachelor_content'),
        where('courseId', '==', courseId),
        where('status', 'in', ['published', 'verified'])
      );
      const snap = await getDocs(q);
      remoteItems = snap.docs.map((d) => d.data() as BachelorCourseResource);
    } catch {
      // Firestore may not be configured or offline; static + local fallback handles cleanly
    }

    const byId = new Map<string, BachelorCourseResource>();
    [...staticItems, ...localPublished, ...remoteItems].forEach((item) => {
      byId.set(item.id, item);
    });
    return Array.from(byId.values());
  },

  async getAllAdminResources(): Promise<BachelorCourseResource[]> {
    const localItems = bachelorStore.getLocalAdminDrafts();
    let remoteItems: BachelorCourseResource[] = [];
    try {
      const snap = await getDocs(collection(db, 'bachelor_content'));
      remoteItems = snap.docs.map((d) => d.data() as BachelorCourseResource);
    } catch {
      // ignore if not admin or offline
    }
    const byId = new Map<string, BachelorCourseResource>();
    [...BACHELOR_RESOURCES, ...localItems, ...remoteItems].forEach((item) => byId.set(item.id, item));
    return Array.from(byId.values());
  },

  async saveAdminResource(resource: BachelorCourseResource, isAdminUser: boolean): Promise<{ savedRemotely: boolean }> {
    if (!isAdminUser) {
      throw new Error('Unauthorized: Only signed-in administrators can publish or modify Bachelor\'s content.');
    }
    const local = bachelorStore.getLocalAdminDrafts().filter((r) => r.id !== resource.id);
    bachelorStore.saveLocalAdminDrafts([resource, ...local]);

    try {
      await setDoc(doc(db, 'bachelor_content', resource.id), removeUndefined(resource), { merge: true });
      return { savedRemotely: true };
    } catch {
      return { savedRemotely: false };
    }
  },

  async deleteAdminResource(resourceId: string, isAdminUser: boolean): Promise<void> {
    if (!isAdminUser) {
      throw new Error('Unauthorized: Only signed-in administrators can delete Bachelor\'s content.');
    }
    const local = bachelorStore.getLocalAdminDrafts().filter((r) => r.id !== resourceId);
    bachelorStore.saveLocalAdminDrafts(local);
    try {
      await deleteDoc(doc(db, 'bachelor_content', resourceId));
    } catch {
      // ignore if local-only
    }
  },
};
