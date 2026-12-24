import assert from 'node:assert/strict';
import { getStaticPhysicsMcqs, findStaticPhysicsMcq, staticPhysicsSource } from '../web/lib/staticPhysicsMcqs';
import { toStudentVisibleMcq } from '../web/lib/publishedMcqs';
import { contestStatusOnDate, publicContestFromRow } from '../web/lib/publicContests';
import { getStaticChemistryMcqs } from '../web/lib/staticChemistryMcqs';
import { getStaticSchoolMcqs, isSchoolMcqChapter, staticSchoolSource } from '../web/lib/staticSchoolMcqs';

const questions = getStaticPhysicsMcqs();
assert.ok(questions.length > 0);
assert.equal(new Set(questions.map((item) => item.id)).size, questions.length);
assert.equal(new Set(questions.map((item) => item.chapterId)).size, 26);
assert.equal(getStaticPhysicsMcqs('g11-phy-c25').length, 12);
for (const question of questions) {
  assert.ok(question.id);
  assert.equal(findStaticPhysicsMcq(question.id)?.questionText, question.questionText);
  assert.equal(staticPhysicsSource(question.id)?.record.chapterId, question.chapterId);
  assert.ok(question.options && question.options.length >= 4);
  assert.equal(staticPhysicsSource(question.id)?.adoptable, question.options.length === 4 && (question.mcqExplanation?.length || 0) <= 8000);
  assert.ok(question.options?.some((option) => option.key === question.correctOptionKey));
  const publicItem = toStudentVisibleMcq(question);
  assert.ok(!('correctOptionKey' in publicItem));
  assert.ok(!('mcqExplanation' in publicItem));
}
assert.equal(findStaticPhysicsMcq('missing'), undefined);

const row = { id: 'contest-test', title: 'Test', status: 'draft', eligible_grades_json: '["12"]',
  eligible_streams_json: '["science"]', start_date: '2026-12-01', end_date: '2026-12-02', created_by_uid: 'private' };
assert.equal(publicContestFromRow(row), null);
assert.equal(publicContestFromRow({ ...row, status: 'archived' }), null);
for (const status of ['upcoming', 'active', 'completed']) {
  const contest = publicContestFromRow({ ...row, status });
  assert.ok(contest);
  assert.deepEqual(contest.eligibleGrades, ['12']);
  assert.ok(!('created_by_uid' in contest));
}
assert.equal(contestStatusOnDate('upcoming', '2026-12-01', '2026-12-05', '2026-12-02'), 'active');
assert.equal(contestStatusOnDate('upcoming', '2026-12-01', '2026-12-05', '2026-12-06'), 'completed');
assert.equal(contestStatusOnDate('draft', '2026-12-01', '2026-12-05', '2026-12-02'), 'draft');
console.log(`PASS: ${questions.length} real Physics source questions, stable IDs, public projections and contest visibility`);

const schoolQuestions = getStaticSchoolMcqs();
assert.equal(new Set(schoolQuestions.map((item) => item.id)).size, schoolQuestions.length);
assert.equal(schoolQuestions.filter((item) => item.id?.startsWith('computer:')).length, 75);
assert.equal(schoolQuestions.filter((item) => item.id?.startsWith('math:')).length, 187);
assert.equal(schoolQuestions.filter((item) => item.id?.startsWith('chemistry:')).length, getStaticChemistryMcqs().length);
for (const item of schoolQuestions) {
  assert.ok(item.id && item.chapterId && isSchoolMcqChapter(item.chapterId));
  if (!item.id?.startsWith('chemistry:') || item.correctOptionKey) assert.ok(item.options?.some((option) => option.key === item.correctOptionKey));
  assert.ok(staticSchoolSource(item.id));
  assert.ok(!('correctOptionKey' in toStudentVisibleMcq(item)));
}
console.log(`PASS: ${schoolQuestions.length} unique school source questions across Physics, Chemistry, Mathematics and Computer Science`);
