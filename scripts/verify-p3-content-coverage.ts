import assert from 'node:assert/strict';
import {
  classifyCoverageState,
  mergeCoverageResourceCandidates,
  normalizeCoverageTimestamp,
  summarizeCoverageResources,
  type CoverageResourceCandidate,
} from '../web/lib/contentCoverage';

const base: CoverageResourceCandidate = {
  id: 'resource-1',
  canonicalId: 'school:resource-1',
  programme: 'school',
  title: 'Example learning resource',
  category: 'notes',
  state: 'draft',
  source: 'static-school',
  sourcePriority: 1,
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c01',
  grade: '11',
  stream: 'science',
  accessLevel: 'public',
  isAvailableToStudents: false,
  isVerified: false,
  hasSolution: false,
  updatedAt: '2026-10-01T00:00:00.000Z',
};

function make(overrides: Partial<CoverageResourceCandidate> = {}): CoverageResourceCandidate {
  const id = overrides.id || base.id;
  const programme = overrides.programme || base.programme;
  return {
    ...base,
    ...overrides,
    canonicalId: overrides.canonicalId || (programme === 'school' ? 'school:' : 'csit:') + id,
  };
}

function test(name: string, run: () => void) {
  run();
  process.stdout.write('✓ ' + name + '\n');
}

test('curriculum-only chapters have no published learning-resource coverage', () => {
  const stats = summarizeCoverageResources([]);
  assert.equal(stats.completeness, 'curriculum_only');
  assert.equal(stats.availableResources, 0);
  assert.equal(stats.publishedResources, 0);
  assert.equal(stats.verifiedResources, 0);
  assert.equal(stats.notesAvailable, false);
  assert.deepEqual(stats.missingRequirements, [
    'Notes',
    'Practice questions or materials',
    'At least one available solved resource',
  ]);
});

test('draft resources count for editors but not student availability', () => {
  const merged = mergeCoverageResourceCandidates([make({ state: 'draft' })]);
  const stats = summarizeCoverageResources(merged);
  assert.equal(stats.draftResources, 1);
  assert.equal(stats.availableResources, 0);
  assert.equal(stats.publishedResources, 0);
});

test('review, approval, publication, verification and correction states stay distinct', () => {
  assert.equal(classifyCoverageState('school', 'needs_review'), 'awaiting_review');
  assert.equal(classifyCoverageState('school', 'needs_review', 'approved'), 'approved_pending_publication');
  assert.equal(classifyCoverageState('school', 'published', 'published'), 'published');
  assert.equal(classifyCoverageState('csit', 'verified'), 'verified');
  assert.equal(classifyCoverageState('school', 'draft', 'revision_requested'), 'needs_correction');
  assert.equal(classifyCoverageState('school', 'archived', 'rejected'), 'rejected');

  const stats = summarizeCoverageResources(mergeCoverageResourceCandidates([
    make({ id: 'review', state: 'awaiting_review' }),
    make({ id: 'approved', state: 'approved_pending_publication' }),
    make({ id: 'correction', state: 'needs_correction' }),
  ]));
  assert.equal(stats.awaitingReviewResources, 1);
  assert.equal(stats.approvedPendingPublicationResources, 1);
  assert.equal(stats.needsCorrectionResources, 1);
  assert.equal(stats.publishedResources, 0);
});

test('published but unverified material is available without being called verified', () => {
  const stats = summarizeCoverageResources(mergeCoverageResourceCandidates([make({
    state: 'published',
    isAvailableToStudents: true,
    publishedAt: '2026-12-01T00:00:00.000Z',
  })]));
  assert.equal(stats.availableResources, 1);
  assert.equal(stats.publishedResources, 1);
  assert.equal(stats.verifiedResources, 0);
  assert.equal(stats.needsVerification, 1);
});

test('reviewed resources are counted from an actual review timestamp', () => {
  const stats = summarizeCoverageResources(mergeCoverageResourceCandidates([make({
    id: 'reviewed',
    state: 'awaiting_review',
    reviewedAt: '2026-12-15T00:00:00.000Z',
  })]));
  assert.equal(stats.reviewedResources, 1);
  assert.equal(stats.verifiedResources, 0);
});

test('verified records without a real verification date are flagged without a fabricated date', () => {
  const stats = summarizeCoverageResources(mergeCoverageResourceCandidates([make({
    state: 'verified',
    isAvailableToStudents: true,
    isVerified: true,
    verifiedAt: null,
    reviewedAt: '2026-12-31T00:00:00.000Z',
    updatedAt: '2026-12-20T00:00:00.000Z',
  })]));
  assert.equal(stats.verifiedResources, 1);
  assert.equal(stats.verificationDateMissing, 1);
  assert.equal(stats.staleResources, 0);
});

test('staleness uses the verification date, not the more recent content update date', () => {
  const merged = mergeCoverageResourceCandidates([make({
    state: 'verified',
    isAvailableToStudents: true,
    isVerified: true,
    verifiedAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2026-12-20T00:00:00.000Z',
  })], Date.parse('2027-01-01T00:00:00.000Z'), 365);
  assert.equal(merged[0].isStale, true);
  assert.equal(merged[0].updatedAt, '2026-12-20T00:00:00.000Z');
});

test('static and managed copies with the same canonical source identity count once', () => {
  const staticCopy = make({
    id: 'static-physics-note',
    canonicalId: 'school:note-physics-1',
    source: 'static-school',
    state: 'verified',
    isAvailableToStudents: true,
    isVerified: true,
    verifiedAt: '2026-11-01T00:00:00.000Z',
  });
  const managedCopy = make({
    id: 'd1-copy-99',
    canonicalId: 'school:note-physics-1',
    source: 'managed-school-d1',
    sourcePriority: 3,
    state: 'published',
    isAvailableToStudents: true,
    publishedAt: '2026-12-01T00:00:00.000Z',
  });
  const merged = mergeCoverageResourceCandidates([staticCopy, managedCopy]);
  const stats = summarizeCoverageResources(merged);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].primarySource, 'managed-school-d1');
  assert.equal(merged[0].sources.length, 2);
  assert.equal(stats.availableResources, 1);
  assert.equal(stats.publishedResources, 1);
  assert.equal(stats.verifiedResources, 0);
  assert.equal(stats.needsVerification, 1);
});

test('an unpublished managed draft does not hide an older still-visible static copy', () => {
  const staticCopy = make({
    id: 'static-numerical',
    category: 'numericals',
    canonicalId: 'school:adopted-note',
    source: 'static-school',
    sourcePriority: 1,
    state: 'verified',
    isAvailableToStudents: true,
    isVerified: true,
    verifiedAt: '2026-11-01T00:00:00.000Z',
    hasSolution: true,
  });
  const managedDraft = make({
    id: 'managed-draft',
    category: 'numericals',
    canonicalId: 'school:adopted-note',
    source: 'managed-school-d1',
    sourcePriority: 3,
    state: 'draft',
    isAvailableToStudents: false,
    isVerified: false,
    hasSolution: false,
  });
  const merged = mergeCoverageResourceCandidates([staticCopy, managedDraft]);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].currentState, 'draft');
  assert.equal(merged[0].isAvailableToStudents, true);
  assert.equal(merged[0].isVerified, true);
  assert.equal(merged[0].hasSolution, true);
});

test('school and CSIT source namespaces do not merge across programmes', () => {
  const school = make({ id: 'shared-id', canonicalId: 'school:shared-id', programme: 'school' });
  const csit = make({ id: 'shared-id', canonicalId: 'csit:shared-id', programme: 'csit', courseId: 'csit-course-1' });
  const merged = mergeCoverageResourceCandidates([school, csit]);
  assert.equal(merged.length, 2);
  assert.equal(merged.filter((item) => item.programme === 'school').length, 1);
  assert.equal(merged.filter((item) => item.programme === 'csit').length, 1);
});

test('notes do not satisfy the solved-resource requirement even if notes metadata contains an answer', () => {
  const stats = summarizeCoverageResources(mergeCoverageResourceCandidates([make({
    id: 'notes-with-answer',
    category: 'notes',
    state: 'published',
    isAvailableToStudents: true,
    hasSolution: true,
  })]));
  assert.equal(stats.solvedResources, 0);
  assert.equal(stats.solutionsAvailable, false);
});

test('a question without a complete answer is not counted as solved', () => {
  const stats = summarizeCoverageResources(mergeCoverageResourceCandidates([make({
    id: 'unsolved-question',
    category: 'short_answer_questions',
    state: 'published',
    isAvailableToStudents: true,
    hasSolution: false,
  })]));
  assert.equal(stats.availableResources, 1);
  assert.equal(stats.solvedResources, 0);
  assert.equal(stats.solutionsAvailable, false);
});

test('notes, practice and a genuinely solved resource are all required for completeness', () => {
  const stats = summarizeCoverageResources(mergeCoverageResourceCandidates([
    make({ id: 'notes', category: 'notes', state: 'published', isAvailableToStudents: true }),
    make({ id: 'practice', category: 'short_answer_questions', state: 'published', isAvailableToStudents: true }),
    make({ id: 'long-practice', category: 'long_answer_questions', state: 'published', isAvailableToStudents: true }),
    make({ id: 'solved', category: 'numericals', state: 'published', isAvailableToStudents: true, hasSolution: true }),
  ]));
  assert.equal(stats.completeness, 'complete');
  assert.equal(stats.solvedResources, 1);
  assert.equal(stats.notesAvailable, true);
  assert.equal(stats.practiceAvailable, true);
  assert.equal(stats.solutionsAvailable, true);
});

test('CSIT Unit 2+ resources preserve the verified-student access label', () => {
  const merged = mergeCoverageResourceCandidates([make({
    id: 'csit-unit-2',
    canonicalId: 'csit:csit-unit-2',
    programme: 'csit',
    category: 'notes',
    state: 'verified',
    isAvailableToStudents: true,
    isVerified: true,
    accessLevel: 'verified_student',
    semesterNumber: 1,
    courseId: 'csit-course-1',
    unitId: 'csit-course-1-unit-2',
    unitNumber: 2,
  })]);
  assert.equal(merged[0].accessLevel, 'verified_student');
  assert.equal(merged[0].isAvailableToStudents, true);
});

test('source identifiers survive consolidation for editor traceability', () => {
  const merged = mergeCoverageResourceCandidates([make({ sourceIdentifier: 'shared/data/editor-content/school/example.note.json' })]);
  assert.equal(merged[0].sourceIdentifier, 'shared/data/editor-content/school/example.note.json');
});

test('missing and invalid timestamps remain missing', () => {
  assert.equal(normalizeCoverageTimestamp(undefined), null);
  assert.equal(normalizeCoverageTimestamp(''), null);
  assert.equal(normalizeCoverageTimestamp('not-a-date'), null);
  assert.equal(normalizeCoverageTimestamp('2026-11-26'), '2026-11-26T00:00:00.000Z');
});

test('coverage changes after an explicit publication transition', () => {
  const draft = make({ state: 'draft', isAvailableToStudents: false });
  const before = summarizeCoverageResources(mergeCoverageResourceCandidates([draft]));
  const after = summarizeCoverageResources(mergeCoverageResourceCandidates([{
    ...draft,
    state: 'published',
    isAvailableToStudents: true,
    publishedAt: '2026-12-31T10:00:00.000Z',
    updatedAt: '2026-12-31T10:00:00.000Z',
  }]));
  assert.equal(before.availableResources, 0);
  assert.equal(before.publishedResources, 0);
  assert.equal(after.availableResources, 1);
  assert.equal(after.publishedResources, 1);
});

process.stdout.write('P3 content coverage checks passed.\n');
