import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MODEL_PAPERS } from '../shared/data/modelPapers';
import { SUBJECTS } from '../shared/data/curriculum';
import { isManagedDestination } from '../shared/data/managedSiteContent';

function source(path: string) {
  return readFileSync(path, 'utf8');
}

function findPaper(id: string) {
  const paper = MODEL_PAPERS.find((item) => item.id === id);
  assert.ok(paper, `Expected model paper ${id} to exist`);
  return paper;
}

const ids = MODEL_PAPERS.map((paper) => paper.id);
assert.equal(new Set(ids).size, ids.length, 'All paper IDs must be unique');

for (const paper of MODEL_PAPERS) {
  const subject = SUBJECTS.find((item) => item.id === paper.subjectId);
  assert.ok(subject, `Paper ${paper.id} must target a registered subject`);
  assert.equal(String(subject.grade), paper.grade, `Paper ${paper.id} grade must match its registered subject`);
  if (paper.sections.length === 0) {
    assert.ok(paper.paperFileUrl || paper.officialSourceUrl, `Source-hosted paper ${paper.id} needs a source URL`);
  }
  for (const section of paper.sections) {
    if (/group\s*b/i.test(section.sectionName) && /any eight/i.test(section.instructions)) {
      assert.ok(
        section.questions.length > 8,
        `${paper.id} says “answer any eight” but provides only ${section.questions.length} Group B question items`
      );
    }
    if (/group\s*b/i.test(section.sectionName) && /8\s*[×x]\s*5/i.test(section.sectionName) && paper.coverageStatus !== 'partial') {
      assert.equal(section.questions.length, 8, `${paper.id} must contain all eight questions promised by its Group B label`);
    }
  }
}

const grade6 = findPaper('mp-g6-sci-practice-2083');
assert.equal(grade6.grade, '6');
assert.equal(grade6.examinationType, 'practice_model_set');
assert.equal(grade6.coverageStatus, 'complete');
assert.ok(grade6.specificationGridNotes.includes('not an official NEB'));
assert.equal(grade6.sections.reduce((sum, section) => sum + section.totalMarks, 0), grade6.fullMarks);

for (const subjectId of [
  'g12-sci-physics',
  'g12-sci-chem',
  'g12-sci-bio',
  'g12-eng',
  'g12-nep',
  'g12-sci-math',
  'g12-sci-cs',
]) {
  const paper = MODEL_PAPERS.find((item) =>
    item.grade === '12' &&
    item.subjectId === subjectId &&
    item.academicYear === '2083/84'
  );
  assert.ok(paper, `Grade 12 subject ${subjectId} must have a current 2083/84 model paper listing`);
  assert.equal(paper.coverageStatus, 'source_only');
  assert.ok(paper.paperFileUrl?.startsWith('https://'), `Current paper for ${subjectId} must use an HTTPS source link`);
  assert.equal(paper.sections.length, 0, 'Source-hosted links must not pretend to be fully transcribed structured papers');
}

assert.equal(findPaper('mp-g12-phy-2080').coverageStatus, 'partial');
assert.equal(findPaper('mp-g12-bmath-2081').coverageStatus, 'partial');
const grade12Physics = findPaper('mp-g12-phy-2081');
const q20 = grade12Physics.sections.flatMap((section) => section.questions).find((question) => question.qNumber === 20);
assert.ok(q20?.fullSolution);
assert.ok(q20.fullSolution.includes('By Newton’s second law'));
assert.ok(q20.fullSolution.includes('Cancel Δx'));
assert.ok(q20.fullSolution.includes('v² = T/μ'));
const physicsGroupB = grade12Physics.sections.find((section) => /group\s*b/i.test(section.sectionName));
assert.equal(physicsGroupB?.questions.length, 8);
assert.match(physicsGroupB?.instructions || '', /answer all eight/i);

const grade11Physics = findPaper('mp-g11-phy-2081');
const grade11Questions = grade11Physics.sections.flatMap((section) => section.questions);
for (const questionNumber of [16, 18]) {
  const question = grade11Questions.find((item) => item.qNumber === questionNumber);
  assert.ok(question?.fullSolution);
  assert.ok(!question.fullSolution.includes('Refer to detailed derivation'));
}
assert.ok(grade11Questions.find((item) => item.qNumber === 16)?.fullSolution?.includes('c_rms'));
assert.ok(grade11Questions.find((item) => item.qNumber === 18)?.fullSolution?.includes('lens maker'));

assert.equal(isManagedDestination('resource', 'subject', 'g12-sci-chem'), true);
assert.equal(isManagedDestination('resource', 'subject', 'g12-sci-bio'), true);
assert.equal(isManagedDestination('resource', 'subject', 'not-a-subject'), false);

const adminRoute = source('web/app/api/admin/site-content/route.ts');
const publicRoute = source('web/app/api/model-papers/route.ts');
const manager = source('web/components/admin/ModelPaperManager.tsx');
const dashboard = source('web/app/admin/AdminDashboardClient.tsx');
const shell = source('web/components/admin/AdminShell.tsx');
const paperPage = source('web/app/model-papers/page.tsx');
const studio = source('web/components/admin/PythonStudioWorkspace.tsx');

assert.match(adminRoute, /primaryOwnerOnly:\s*true/);
assert.match(adminRoute, /content\.publish/);
assert.match(adminRoute, /requireAdminMutation\(reauthRequest,\s*neededPermission,/);
assert.match(publicRoute, /status='published'/);
assert.match(publicRoute, /destination_type='subject'/);
assert.match(publicRoute, /subjectId !== expectedSubjectId/);
assert.match(manager, /setGrade\(/);
assert.match(manager, /setSubjectId\(/);
assert.match(manager, /fetch\('\/api\/admin\/site-content'/);
assert.match(manager, /status: 'draft' \| 'needs_review'/);
assert.match(manager, /Save private draft/);
assert.match(manager, /Submit for review/);
assert.match(manager, /Complete every answer \/ worked solution/);
assert.match(dashboard, /activeTab === 'modelPapers'/);
assert.match(dashboard, /isPrimarySuperAdmin && hasPerm\('content\.create'\)/);
assert.match(shell, /id: 'modelPapers'.*requiredPerm: 'content\.create'/);
assert.match(studio, /template\.id === 'school-model-paper'.*router\.push\('\/admin\?tab=modelPapers'\)/s);
assert.match(paperPage, /availableSubjects/);
assert.match(paperPage, /selectedSubject === 'all' \|\| paper\.subjectId === selectedSubject/);
assert.match(paperPage, /No question paper is available for this selection yet/);
assert.match(paperPage, /const canPractice = hasQuestions && coverageStatus === 'complete'/);
assert.match(paperPage, /Partial transcription — not a complete paper/);
assert.match(manager, /partial transcription cannot be submitted for publication review/);

console.log(
  `Model-paper verification passed: ${MODEL_PAPERS.length} unique papers, Grade 6 practice, 7 current Grade 12 source listings, physics derivations, Group B instructions, subject filtering and owner-gated publishing.`
);
