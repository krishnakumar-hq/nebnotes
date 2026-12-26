import assert from 'node:assert/strict';
import { getStaticChemistryMcqs, findStaticChemistryMcq } from '../web/lib/staticChemistryMcqs';
import { getStaticSchoolMcqs, findStaticSchoolMcq, staticSchoolSource } from '../web/lib/staticSchoolMcqs';
import { toStudentVisibleMcq } from '../web/lib/publishedMcqs';

const chemistry = getStaticChemistryMcqs();
assert.ok(chemistry.length > 0);
assert.equal(new Set(chemistry.map((q) => q.id)).size, chemistry.length);
assert.equal(new Set(chemistry.map((q) => q.chapterId)).size, 17);
assert.ok(chemistry.some((q) => q.acceptedOptionKeys && q.acceptedOptionKeys.length > 1));
assert.ok(chemistry.some((q) => q.acceptedOptionKeys === null));
assert.ok(chemistry.some((q) => q.options?.length === 5));
assert.ok(chemistry.some((q) => q.chemistryPresentation.figureUnavailable));
for (const figure of ['gas-mcq-particle-states', 'gas-mcq-boyle-graphs', 'gas-mcq-charles-heated-piston', 'sodium-potassium-pump', 'alkane-masses', 'haber-process']) {
  assert.ok(chemistry.some((q) => q.chemistryPresentation.figureId === figure), figure);
}
for (const q of chemistry) {
  assert.equal(q.subjectId, 'g11-sci-chem');
  assert.ok(q.questionText && q.options && q.options.length >= 4);
  assert.equal(findStaticChemistryMcq(q.id)?.questionText, q.questionText);
  assert.equal(findStaticSchoolMcq(q.id!)?.questionText, q.questionText);
  const source = staticSchoolSource(q.id!);
  assert.ok(source);
  assert.equal(source.adoptable, q.sourceAdoptable);
  assert.equal(source.record.questionText, q.questionText);
  assert.equal(source.record.mcqExplanation, q.mcqExplanation);
  if (!q.acceptedOptionKeys || q.acceptedOptionKeys.length !== 1 || q.chemistryPresentation.figureUnavailable || q.options.length !== 4) {
    assert.equal(q.sourceAdoptable, false);
  }
  const publicItem = toStudentVisibleMcq(q);
  for (const key of ['correctOptionKey', 'mcqExplanation', 'acceptedOptionKeys', 'chemistryFeedback', 'sourceProvenance']) assert.ok(!(key in publicItem));
}
const all = getStaticSchoolMcqs();
for (const subject of ['g11-sci-chem', 'g11-sci-physics', 'g11-sci-math', 'g11-sci-cs']) {
  assert.ok(all.some((q) => q.subjectId === subject), subject);
}
console.log('PASS: ' + chemistry.length + ' Chemistry questions in 17 chapters, provenance, figures, ambiguous answers, adoption and public projection; four subject groups');
