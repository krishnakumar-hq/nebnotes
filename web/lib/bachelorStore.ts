import { collection, doc, getDoc, getDocs, limit, orderBy, query, runTransaction, serverTimestamp, setDoc, startAfter } from 'firebase/firestore/lite';
import type { QueryDocumentSnapshot, QuerySnapshot } from 'firebase/firestore/lite';
import { auth, db } from './firebase';
import { sanitizeSafeUrl } from './securityUtils';
import {
  BACHELOR_PROGRAMMES,
  CURRICULUM_PROFILES,
  ALL_BACHELOR_COURSES,
  getBachelorProgrammeById,
  getCurriculumProfilesForProgramme,
  getCurriculumProfileById,
  getSemestersForProfile,
  getSemesterByNumberOrSlug,
  getCoursesForSemester,
  getBachelorCourseBySlugOrCode,
} from '../../shared/data/bachelors';
import {
  BachelorCourseResource,
  BachelorResourceType,
  StudentBachelorState,
} from '../../shared/types/bachelors';

const BACHELOR_STATE_KEY = 'neb_notes_bachelor_state';
const ACTIVE_UID_KEY = 'neb_notes_active_uid';
const CSIT_SYNC_DEVICE_KEY = 'neb_notes_csit_sync_device_v1';

type CsitSyncEntityType = 'saved_course' | 'saved_resource' | 'completed_unit';
type CsitSyncOperation = {
  operationId: string;
  entityType: CsitSyncEntityType;
  entityId: string;
  present: boolean;
  payload: { id: string; programmeId: string; curriculumProfileId: string; semesterNumber: number };
  baseRevision: number;
  createdAt: string;
};
type CsitSyncRecord = {
  schemaVersion: number;
  domain: string;
  entityType: string;
  entityId: string;
  payload: Record<string, unknown>;
  revision: number;
  mutationId: string;
  deleted: boolean;
  deviceId: string;
  updatedAt: unknown;
};

const CSIT_OUTBOX_PREFIX = 'neb_notes_csit_sync_outbox_v1:';
const CSIT_REVISION_PREFIX = 'neb_notes_csit_sync_revisions_v1:';
const CSIT_CONFLICT_PREFIX = 'neb_notes_csit_sync_conflicts_v1:';

function readCsitQueue(uid: string): CsitSyncOperation[] {
  try {
    const value = JSON.parse(localStorage.getItem(CSIT_OUTBOX_PREFIX + uid) || '[]');
    return Array.isArray(value) ? value as CsitSyncOperation[] : [];
  } catch {
    return [];
  }
}

function writeCsitQueue(uid: string, operations: CsitSyncOperation[]): boolean {
  try {
    localStorage.setItem(CSIT_OUTBOX_PREFIX + uid, JSON.stringify(operations));
    return true;
  } catch {
    return false;
  }
}

function readCsitRevisions(uid: string): Record<string, number> {
  try {
    const value = JSON.parse(localStorage.getItem(CSIT_REVISION_PREFIX + uid) || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, number> : {};
  } catch {
    return {};
  }
}

function writeCsitRevisions(uid: string, revisions: Record<string, number>) {
  try { localStorage.setItem(CSIT_REVISION_PREFIX + uid, JSON.stringify(revisions)); } catch { /* local state still survives */ }
}

function csitEntityKey(type: CsitSyncEntityType, id: string) {
  return type + ':' + id;
}

function applyCsitRecordToLocalState(uid: string, record: CsitSyncRecord) {
  if (typeof window === 'undefined' || auth.currentUser?.uid !== uid || localStorage.getItem(ACTIVE_UID_KEY) !== uid) return;
  const state = bachelorStore.getLocalStudentState();
  const field = record.entityType === 'saved_course' ? 'savedCourseIds'
    : record.entityType === 'saved_resource' ? 'savedResourceIds'
    : record.entityType === 'completed_unit' ? 'completedUnitIds'
    : null;
  if (!field) return;
  const values = new Set(state[field] || []);
  if (record.deleted) values.delete(record.entityId);
  else values.add(record.entityId);
  bachelorStore.saveLocalStudentState({ ...state, [field]: Array.from(values) });
}

async function flushCsitOutbox(uid: string): Promise<boolean> {
  if (auth.currentUser?.uid !== uid) return false;
  let operations = readCsitQueue(uid);
  while (operations.length) {
    if (auth.currentUser?.uid !== uid) return false;
    const operation = operations[0];
    const parentRef = doc(db, 'users', uid, 'bachelor_state', 'default');
    const recordRef = doc(
      db, 'users', uid, 'bachelor_state', 'default', 'records',
      operation.entityType + '__' + operation.entityId
    );
    try {
      const result = await runTransaction(db, async (transaction) => {
        const parentSnapshot = await transaction.get(parentRef);
        const recordSnapshot = await transaction.get(recordRef);
        if (!parentSnapshot.exists()) {
          throw new Error('CSIT learning state is not initialized for this account. Complete the CSIT profile before synchronizing.');
        }
        const remote = recordSnapshot.exists() ? recordSnapshot.data() as CsitSyncRecord : null;
        if (remote?.mutationId === operation.operationId) {
          return { kind: 'accepted' as const, revision: Number(remote.revision || 0), record: remote };
        }
        const revision = Number(remote?.revision || 0);
        if (revision !== operation.baseRevision) {
          return { kind: 'conflict' as const, revision, record: remote };
        }
        const field = operation.entityType === 'saved_course' ? 'savedCourseIds'
          : operation.entityType === 'saved_resource' ? 'savedResourceIds'
          : 'completedUnitIds';
        const parent = parentSnapshot.data();
        const values = Array.isArray(parent[field]) ? [...parent[field]] as string[] : [];
        const index = values.indexOf(operation.entityId);
        if (operation.present && index < 0) values.push(operation.entityId);
        if (!operation.present && index >= 0) values.splice(index, 1);
        const nextRecord: CsitSyncRecord = {
          schemaVersion: 1,
          domain: 'csit',
          entityType: operation.entityType,
          entityId: operation.entityId,
          payload: operation.payload,
          revision: revision + 1,
          mutationId: operation.operationId,
          deviceId: getCsitSyncDeviceId(),
          deleted: !operation.present,
          updatedAt: serverTimestamp(),
        };
        transaction.set(recordRef, nextRecord);
        transaction.set(parentRef, {
          ...parent,
          [field]: values.slice(0, field === 'savedCourseIds' ? 100 : field === 'savedResourceIds' ? 200 : 1000),
          updatedAt: new Date().toISOString(),
        }, { merge: true });
        return { kind: 'accepted' as const, revision: nextRecord.revision, record: nextRecord };
      });

      const revisions = readCsitRevisions(uid);
      revisions[csitEntityKey(operation.entityType, operation.entityId)] = result.revision;
      writeCsitRevisions(uid, revisions);

      if (result.kind === 'conflict') {
        const conflicts = (() => {
          try {
            const value = JSON.parse(localStorage.getItem(CSIT_CONFLICT_PREFIX + uid) || '[]');
            return Array.isArray(value) ? value as CsitSyncOperation[] : [];
          } catch { return []; }
        })();
        const sameEntity = operations.filter((item) =>
          item.entityType === operation.entityType && item.entityId === operation.entityId
        );
        try {
          localStorage.setItem(CSIT_CONFLICT_PREFIX + uid, JSON.stringify([...conflicts, ...sameEntity]));
        } catch {
          // Keep the operation queued if its conflict record cannot be persisted.
          return false;
        }
        if (result.record) applyCsitRecordToLocalState(uid, result.record);
        operations = operations.filter((item) =>
          item.entityType !== operation.entityType || item.entityId !== operation.entityId
        );
        if (!writeCsitQueue(uid, operations)) return false;
      } else {
        operations = operations.slice(1).map((item) =>
          item.entityType === operation.entityType && item.entityId === operation.entityId
            ? { ...item, baseRevision: result.revision }
            : item
        );
        if (!writeCsitQueue(uid, operations)) return false;
      }
    } catch {
      // Keep the durable queue on offline, permission, or transaction failures.
      return false;
    }
  }
  return true;
}

let activeCsitListenerUid: string | null = null;
let removeCsitListeners: (() => void) | null = null;

export function startCsitStudentStateSync(uid: string) {
  if (typeof window === 'undefined' || auth.currentUser?.uid !== uid) return () => undefined;
  if (activeCsitListenerUid !== uid) stopCsitStudentStateSync();
  activeCsitListenerUid = uid;
  const retry = () => {
    if (auth.currentUser?.uid === uid && activeCsitListenerUid === uid) void flushCsitOutbox(uid);
  };
  window.addEventListener('online', retry);
  document.addEventListener('visibilitychange', retry);
  removeCsitListeners = () => {
    window.removeEventListener('online', retry);
    document.removeEventListener('visibilitychange', retry);
  };
  void flushCsitOutbox(uid);
  return () => stopCsitStudentStateSync(uid);
}

export function stopCsitStudentStateSync(uid?: string) {
  if (uid && activeCsitListenerUid && uid !== activeCsitListenerUid) return;
  removeCsitListeners?.();
  removeCsitListeners = null;
  activeCsitListenerUid = null;
}
 
export function getCsitPendingSyncCount(uid: string): number {
  return readCsitQueue(uid).length;
}

export function retryCsitStudentStateSync(uid: string): Promise<boolean> {
  if (auth.currentUser?.uid !== uid) return Promise.resolve(false);
  return flushCsitOutbox(uid);
}


function getCsitSyncDeviceId(): string {
  if (typeof window === 'undefined') return 'website-ssr';
  try {
    let id = localStorage.getItem(CSIT_SYNC_DEVICE_KEY);
    if (!id) {
      id = typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : 'web-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
      localStorage.setItem(CSIT_SYNC_DEVICE_KEY, id);
    }
    return id;
  } catch {
    return 'website-session';
  }
}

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
        // Per-record CSIT tombstones override legacy aggregate arrays. This
        // lets old website consumers keep reading bachelor_state/default while
        // newer clients prevent delayed devices from resurrecting removed IDs.
        const records = collection(db, 'users', uid, 'bachelor_state', 'default', 'records');
        const removedCourses = new Set<string>();
        const removedResources = new Set<string>();
        const removedUnits = new Set<string>();
        const activeCourses = new Set<string>();
        const activeResources = new Set<string>();
        const activeUnits = new Set<string>();
        const revisions = readCsitRevisions(uid);
        let cursor: QueryDocumentSnapshot | null = null;
        let more = true;
        while (more) {
          if (auth.currentUser?.uid !== uid) return local;
          const page: QuerySnapshot = await getDocs(query(records, orderBy('updatedAt', 'asc'), limit(100),
            ...(cursor ? [startAfter(cursor)] : [])));
          page.docs.forEach((item) => {
            const row = item.data();
            const id = typeof row.entityId === 'string' ? row.entityId : '';
            if (!id) return;
            const type = row.entityType as CsitSyncEntityType;
            const target = type === 'saved_course' ? (row.deleted ? removedCourses : activeCourses)
              : type === 'saved_resource' ? (row.deleted ? removedResources : activeResources)
              : type === 'completed_unit' ? (row.deleted ? removedUnits : activeUnits)
              : null;
            target?.add(id);
            if (type === 'saved_course' || type === 'saved_resource' || type === 'completed_unit') {
              revisions[csitEntityKey(type, id)] = Number(row.revision || 0);
            }
          });
          cursor = page.docs.length ? page.docs[page.docs.length - 1] : null;
          more = page.docs.length === 100;
        }
        writeCsitRevisions(uid, revisions);
        const mergeRecordIds = (legacy: string[] = [], cached: string[] = [], active: Set<string>, removed: Set<string>) =>
          Array.from(new Set(legacy.concat(cached, Array.from(active)))).filter((id) => !removed.has(id));
        const merged: StudentBachelorState = {
          ...DEFAULT_BACHELOR_STATE,
          ...local,
          ...remote,
          savedCourseIds: mergeRecordIds(remote.savedCourseIds || [], local.savedCourseIds || [], activeCourses, removedCourses),
          completedUnitIds: mergeRecordIds(remote.completedUnitIds || [], local.completedUnitIds || [], activeUnits, removedUnits),
          savedResourceIds: mergeRecordIds(remote.savedResourceIds || [], local.savedResourceIds || [], activeResources, removedResources),
          recentCourseIds: (remote.recentCourseIds?.length ? remote.recentCourseIds : local.recentCourseIds).slice(0, 10),
        };
        // Pending local intents overlay the cloud snapshot, so an offline
        // removal is not visually resurrected by the legacy aggregate arrays.
        for (const operation of readCsitQueue(uid)) {
          const field = operation.entityType === 'saved_course' ? 'savedCourseIds'
            : operation.entityType === 'saved_resource' ? 'savedResourceIds'
            : 'completedUnitIds';
          const ids = new Set(merged[field] || []);
          if (operation.present) ids.add(operation.entityId);
          else ids.delete(operation.entityId);
          merged[field] = Array.from(ids);
        }
        bachelorStore.saveLocalStudentState(merged);
        // Attempt durable operations whenever the authenticated website state
        // is hydrated. A network failure leaves the UID-partitioned queue intact.
        await flushCsitOutbox(uid);
        return bachelorStore.getLocalStudentState();
      }
      return local;
    } catch {
      return local;
    }
  },

  async syncRemoteStudentState(uid: string | undefined, state: StudentBachelorState): Promise<boolean> {
    const previousLocal = bachelorStore.getLocalStudentState();
    if (!uid || auth.currentUser?.uid !== uid) {
      bachelorStore.saveLocalStudentState(state);
      return false;
    }

    const buckets = [
      { field: 'savedCourseIds' as const, entityType: 'saved_course' as const, previous: previousLocal.savedCourseIds || [], next: state.savedCourseIds || [] },
      { field: 'savedResourceIds' as const, entityType: 'saved_resource' as const, previous: previousLocal.savedResourceIds || [], next: state.savedResourceIds || [] },
      { field: 'completedUnitIds' as const, entityType: 'completed_unit' as const, previous: previousLocal.completedUnitIds || [], next: state.completedUnitIds || [] },
    ];
    const queue = readCsitQueue(uid);
    const revisions = readCsitRevisions(uid);
    for (const bucket of buckets) {
      const before = new Set(bucket.previous);
      const after = new Set(bucket.next);
      for (const id of Array.from(new Set(Array.from(before).concat(Array.from(after))))) {
        if (before.has(id) === after.has(id)) continue;
        const previousQueued = queue.filter((item) => item.entityType === bucket.entityType && item.entityId === id);
        const programmeId = state.programmeId || 'csit';
        const curriculumProfileId = state.curriculumProfileId || 'csit-2079-grading';
        queue.push({
          operationId: typeof crypto !== 'undefined' && 'randomUUID' in crypto
            ? crypto.randomUUID()
            : 'web-csit-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2),
          entityType: bucket.entityType,
          entityId: id,
          present: after.has(id),
          payload: {
            id,
            programmeId,
            curriculumProfileId,
            semesterNumber: state.currentSemester,
          },
          baseRevision: previousQueued.length
            ? previousQueued[previousQueued.length - 1].baseRevision + 1
            : Number(revisions[csitEntityKey(bucket.entityType, id)] || 0),
          createdAt: new Date().toISOString(),
        });
      }
    }
    writeCsitQueue(uid, queue);
    return flushCsitOutbox(uid);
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
      // Visibility cannot be checked while the API is unavailable.
    }
    return [];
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
    serverSeededItems.forEach((item) =>
      byId.set(item.id, item)
    );
    return Array.from(byId.values());
  },

  async saveAdminResource(
    resource: BachelorCourseResource,
    isAdminUser: boolean,
    idToken?: string,
    proofToken?: string
  ): Promise<{ savedRemotely: boolean; resource?: BachelorCourseResource }> {
    if (!isAdminUser || !idToken) {
      throw new Error('Unauthorized: Server-verified administrator session is required.');
    }

    const res = await fetch('/api/admin/bachelor-resources', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
        ...(proofToken ? { 'X-Admin-Reauth-Proof': proofToken } : {}),
      },
      body: JSON.stringify(resource),
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(data?.error || 'Could not save Bachelor\'s content item.');
    }

    return { savedRemotely: true, resource: data?.resource || resource };
  },

  async deleteAdminResource(resourceId: string, isAdminUser: boolean, idToken?: string, proofToken?: string): Promise<void> {
    if (!isAdminUser || !idToken) {
      throw new Error('Unauthorized: Server-verified administrator session is required.');
    }

    const res = await fetch(`/api/admin/bachelor-resources?id=${encodeURIComponent(resourceId)}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${idToken}`,
        ...(proofToken ? { 'X-Admin-Reauth-Proof': proofToken } : {}),
      },
    });

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      throw new Error(data?.error || 'Could not delete Bachelor\'s content item.');
    }
  },
};
