export type CoverageProgramme = 'school' | 'csit';

export type CoverageState =
  | 'draft'
  | 'awaiting_review'
  | 'approved_pending_publication'
  | 'published'
  | 'verified'
  | 'needs_correction'
  | 'unpublished'
  | 'archived'
  | 'rejected'
  | 'unknown';

export type CoverageCompleteness = 'curriculum_only' | 'limited' | 'complete';

export interface CoverageResourceCandidate {
  id: string;
  canonicalId: string;
  programme: CoverageProgramme;
  title: string;
  category: string;
  state: CoverageState;
  source: string;
  sourceIdentifier?: string | null;
  sourcePriority: number;
  subjectId?: string | null;
  chapterId?: string | null;
  grade?: string | null;
  stream?: string | null;
  semesterNumber?: number | null;
  courseId?: string | null;
  unitId?: string | null;
  unitNumber?: number | null;
  accessLevel: 'public' | 'verified_student';
  isAvailableToStudents: boolean;
  isVerified: boolean;
  hasSolution: boolean;
  isSupportingSource?: boolean;
  mediaCount?: number;
  version?: number | null;
  updatedAt?: string | null;
  publishedAt?: string | null;
  reviewedAt?: string | null;
  verifiedAt?: string | null;
  sourceDocument?: string | null;
  sourceEdition?: string | null;
  sourceUrl?: string | null;
  sourceRetrievedAt?: string | null;
}

export interface CoverageResource {
  id: string;
  canonicalId: string;
  programme: CoverageProgramme;
  title: string;
  category: string;
  currentState: CoverageState;
  states: CoverageState[];
  sources: string[];
  primarySource: string;
  sourceIdentifier: string | null;
  subjectId: string | null;
  chapterId: string | null;
  grade: string | null;
  stream: string | null;
  semesterNumber: number | null;
  courseId: string | null;
  unitId: string | null;
  unitNumber: number | null;
  accessLevel: 'public' | 'verified_student';
  isAvailableToStudents: boolean;
  isPublished: boolean;
  isVerified: boolean;
  hasDraft: boolean;
  isAwaitingReview: boolean;
  isApprovedPendingPublication: boolean;
  needsCorrection: boolean;
  hasSolution: boolean;
  isSupportingSource: boolean;
  mediaCount: number;
  version: number | null;
  updatedAt: string | null;
  publishedAt: string | null;
  reviewedAt: string | null;
  verifiedAt: string | null;
  sourceDocument: string | null;
  sourceEdition: string | null;
  sourceUrl: string | null;
  sourceRetrievedAt: string | null;
  isStale: boolean;
  verificationDateMissing: boolean;
  needsVerification: boolean;
}

export interface CoverageStats {
  totalResources: number;
  availableResources: number;
  publishedResources: number;
  verifiedResources: number;
  reviewedResources: number;
  draftResources: number;
  awaitingReviewResources: number;
  approvedPendingPublicationResources: number;
  needsCorrectionResources: number;
  unpublishedResources: number;
  archivedResources: number;
  solvedResources: number;
  supportingSources: number;
  supportingMedia: number;
  staleResources: number;
  verificationDateMissing: number;
  needsVerification: number;
  lastUpdatedAt: string | null;
  sourceDocumentCount: number;
  notesAvailable: boolean;
  practiceAvailable: boolean;
  solutionsAvailable: boolean;
  completeness: CoverageCompleteness;
  missingRequirements: string[];
}

const PRACTICE_CATEGORIES = new Set([
  'practice_questions',
  'short_answer_questions',
  'long_answer_questions',
  'mcqs',
  'numericals',
  'important_questions',
  'assignments',
  'model_papers',
  'solved_questions',
  'textbook_questions',
  'past_questions',
  'practical_lab',
  'practice_materials',
]);

export function normalizeCoverageTimestamp(value: unknown): string | null {
  if (typeof value !== 'string' || !value.trim()) return null;
  const parsed = Date.parse(value);
  if (!Number.isFinite(parsed)) return null;
  return new Date(parsed).toISOString();
}

export function classifyCoverageState(
  programme: CoverageProgramme,
  rawStatus: unknown,
  reviewMarker?: unknown,
): CoverageState {
  const status = typeof rawStatus === 'string' ? rawStatus.trim().toLowerCase() : '';
  const marker = typeof reviewMarker === 'string' ? reviewMarker.trim().toLowerCase() : '';

  if (marker === 'revision_requested' || status === 'needs_correction') return 'needs_correction';
  if (marker === 'rejected' || status === 'rejected') return 'rejected';

  if (programme === 'school' && status === 'needs_review' && marker === 'approved') {
    return 'approved_pending_publication';
  }
  if (status === 'needs_review' || status === 'pending_review') return 'awaiting_review';
  if (status === 'draft') return 'draft';
  if (status === 'published') return 'published';
  if (status === 'verified') return 'verified';
  if (status === 'unpublished') return 'unpublished';
  if (status === 'archived') return 'archived';
  return 'unknown';
}

function latestTimestamp(values: Array<string | null | undefined>): string | null {
  const valid = values
    .map((value) => normalizeCoverageTimestamp(value))
    .filter((value): value is string => value !== null)
    .sort((left, right) => Date.parse(right) - Date.parse(left));
  return valid[0] || null;
}

export function mergeCoverageResourceCandidates(
  candidates: CoverageResourceCandidate[],
  now: number = Date.now(),
  staleAfterDays: number = 365,
): CoverageResource[] {
  const groups: Map<string, CoverageResourceCandidate[]> = new Map<string, CoverageResourceCandidate[]>();

  for (const candidate of candidates) {
    if (!candidate.id || !candidate.canonicalId || !candidate.programme) continue;
    const current = groups.get(candidate.canonicalId) || [];
    current.push(candidate);
    groups.set(candidate.canonicalId, current);
  }

  const staleWindowMs = Math.max(1, staleAfterDays) * 24 * 60 * 60 * 1000;
  const resources: CoverageResource[] = [];

  const groupedEntries: Array<[string, CoverageResourceCandidate[]]> = Array.from(groups.entries());
  for (const [canonicalId, group] of groupedEntries) {
    const ordered: CoverageResourceCandidate[] = [...group].sort((left: CoverageResourceCandidate, right: CoverageResourceCandidate) =>
      right.sourcePriority - left.sourcePriority ||
      Date.parse(normalizeCoverageTimestamp(right.updatedAt) || '1970-01-01T00:00:00.000Z') -
        Date.parse(normalizeCoverageTimestamp(left.updatedAt) || '1970-01-01T00:00:00.000Z'),
    );
    const primary = ordered[0];
    const availableCandidates: CoverageResourceCandidate[] = group.filter((item: CoverageResourceCandidate) => item.isAvailableToStudents);
    const states: CoverageState[] = Array.from(new Set<CoverageState>(group.map((item: CoverageResourceCandidate) => item.state))) as CoverageState[];
    const isAvailableToStudents = availableCandidates.length > 0;
    // An older static copy may keep a resource available while its managed
    // replacement is a draft. Once the managed replacement is published,
    // however, old verification/solution metadata must not bless that newer
    // revision. Use evidence from the highest-priority student-visible copy.
    const availablePriority = availableCandidates.reduce(
      (highest, item) => Math.max(highest, item.sourcePriority),
      Number.NEGATIVE_INFINITY,
    );
    const currentAvailableCandidates = availableCandidates.filter((item) => item.sourcePriority === availablePriority);
    // Editorial review is administrative and must remain visible while a resource is pending review or unpublished.
    const reviewedAt = latestTimestamp(group.map((item: CoverageResourceCandidate) => item.reviewedAt));
    const verifiedAt = latestTimestamp(currentAvailableCandidates.map((item) => item.verifiedAt));
    const isVerified = currentAvailableCandidates.some((item: CoverageResourceCandidate) => item.isVerified || item.state === 'verified');
    const isPublished = currentAvailableCandidates.some((item) => item.state === 'published');
    const needsVerification = isAvailableToStudents && !isVerified;
    const verificationDateMissing = isAvailableToStudents && isVerified && !verifiedAt;
    const isStale = Boolean(
      isAvailableToStudents &&
      isVerified &&
      verifiedAt &&
      now - Date.parse(verifiedAt) > staleWindowMs,
    );

    resources.push({
      id: primary.id,
      canonicalId,
      programme: primary.programme,
      title: primary.title,
      category: primary.category,
      currentState: primary.state,
      states,
      sources: Array.from(new Set(group.map((item: CoverageResourceCandidate) => item.source))),
      primarySource: primary.source,
      sourceIdentifier: primary.sourceIdentifier || group.find((item: CoverageResourceCandidate) => Boolean(item.sourceIdentifier))?.sourceIdentifier || null,
      subjectId: primary.subjectId || null,
      chapterId: primary.chapterId || null,
      grade: primary.grade || null,
      stream: primary.stream || null,
      semesterNumber: primary.semesterNumber ?? null,
      courseId: primary.courseId || null,
      unitId: primary.unitId || null,
      unitNumber: primary.unitNumber ?? null,
      accessLevel: primary.accessLevel,
      isAvailableToStudents,
      isPublished,
      isVerified,
      hasDraft: group.some((item: CoverageResourceCandidate) => item.state === 'draft'),
      isAwaitingReview: group.some((item: CoverageResourceCandidate) => item.state === 'awaiting_review'),
      isApprovedPendingPublication: group.some((item: CoverageResourceCandidate) => item.state === 'approved_pending_publication'),
      needsCorrection: group.some((item: CoverageResourceCandidate) => item.state === 'needs_correction'),
      hasSolution: primary.category !== 'notes' && currentAvailableCandidates.some((item: CoverageResourceCandidate) => item.hasSolution),
      isSupportingSource: Boolean(primary.isSupportingSource),
      mediaCount: Math.max(0, ...group.map((item: CoverageResourceCandidate) => Number(item.mediaCount) || 0)),
      version: primary.version ?? null,
      updatedAt: latestTimestamp(group.map((item: CoverageResourceCandidate) => item.updatedAt)),
      publishedAt: latestTimestamp(currentAvailableCandidates.map((item: CoverageResourceCandidate) => item.publishedAt)),
      reviewedAt,
      verifiedAt,
      sourceDocument: primary.sourceDocument || group.find((item: CoverageResourceCandidate) => item.sourceDocument)?.sourceDocument || null,
      sourceEdition: primary.sourceEdition || group.find((item: CoverageResourceCandidate) => item.sourceEdition)?.sourceEdition || null,
      sourceUrl: primary.sourceUrl || group.find((item: CoverageResourceCandidate) => item.sourceUrl)?.sourceUrl || null,
      sourceRetrievedAt: latestTimestamp(group.map((item: CoverageResourceCandidate) => item.sourceRetrievedAt)),
      isStale,
      verificationDateMissing,
      needsVerification,
    });
  }

  return resources.sort((left, right) =>
    left.title.localeCompare(right.title) || left.canonicalId.localeCompare(right.canonicalId),
  );
}

export function summarizeCoverageResources(
  resources: CoverageResource[],
): CoverageStats {
  const availableLearning = resources.filter(
    (resource) => resource.isAvailableToStudents && !resource.isSupportingSource,
  );
  const notesAvailable = availableLearning.some((resource) => resource.category === 'notes');
  const practiceAvailable = availableLearning.some((resource) => PRACTICE_CATEGORIES.has(resource.category));
  const solutionsAvailable = availableLearning.some((resource) => resource.hasSolution);
  const missingRequirements: string[] = [];

  if (!notesAvailable) missingRequirements.push('Notes');
  if (!practiceAvailable) missingRequirements.push('Practice questions or materials');
  if (!solutionsAvailable) missingRequirements.push('At least one available solved resource');

  const completeness: CoverageCompleteness = availableLearning.length === 0
    ? 'curriculum_only'
    : notesAvailable && practiceAvailable && solutionsAvailable
      ? 'complete'
      : 'limited';

  const availableResources = resources.filter((resource) =>
    resource.isAvailableToStudents && !resource.isSupportingSource,
  ).length;

  return {
    totalResources: resources.length,
    availableResources,
    publishedResources: resources.filter((resource) => resource.isPublished).length,
    verifiedResources: resources.filter((resource) => resource.isVerified).length,
    reviewedResources: resources.filter((resource) => Boolean(resource.reviewedAt)).length,
    draftResources: resources.filter((resource) => resource.hasDraft).length,
    awaitingReviewResources: resources.filter((resource) => resource.isAwaitingReview).length,
    approvedPendingPublicationResources: resources.filter((resource) => resource.isApprovedPendingPublication).length,
    needsCorrectionResources: resources.filter((resource) => resource.needsCorrection).length,
    unpublishedResources: resources.filter((resource) =>
      resource.states.includes('unpublished'),
    ).length,
    archivedResources: resources.filter((resource) =>
      resource.states.includes('archived') || resource.states.includes('rejected'),
    ).length,
    solvedResources: availableLearning.filter((resource) => resource.hasSolution).length,
    supportingSources: resources.filter((resource) => resource.isSupportingSource).length,
    supportingMedia: resources.reduce((sum, resource) => sum + resource.mediaCount, 0),
    staleResources: resources.filter((resource) => resource.isStale).length,
    verificationDateMissing: resources.filter((resource) => resource.verificationDateMissing).length,
    needsVerification: resources.filter((resource) => resource.needsVerification).length,
    lastUpdatedAt: latestTimestamp(resources.map((resource) => resource.updatedAt)),
    sourceDocumentCount: resources.filter((resource) => Boolean(resource.sourceDocument || resource.sourceUrl)).length,
    notesAvailable,
    practiceAvailable,
    solutionsAvailable,
    completeness,
    missingRequirements,
  };
}
