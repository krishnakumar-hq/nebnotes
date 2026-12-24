import { readChemistryLearning } from './chemistry-verification-source.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import ts from 'typescript';
const require = createRequire(import.meta.url);
const dataPath = new URL('../shared/data/chemistryUnit7Learning.ts', import.meta.url);
const routePath = new URL('../web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx', import.meta.url);
const hubPath = new URL('../web/components/ChemistryUnit7Hub.tsx', import.meta.url);
const feedbackPath = new URL('../web/lib/chemistryMcqFeedback.ts', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('./chemistry-unit7-source-manifest.json', import.meta.url), 'utf8'));
const compile = (url) => {
  const source = readChemistryLearning(url);
  const javascript = ts.transpile(source, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 });
  const module = { exports: {} };
  new Function('exports', 'require', 'module', javascript)(module.exports, require, module);
  return module.exports;
};
const data = compile(dataPath);
const feedback = compile(feedbackPath);
const route = readFileSync(routePath, 'utf8');
const hub = readFileSync(hubPath, 'utf8');
const { CHEMISTRY_UNIT7_NOTES: sections, CHEMISTRY_UNIT7_MCQS: mcqs, CHEMISTRY_UNIT7_NUMERICALS: numericals, CHEMISTRY_UNIT7_QUESTIONS: questions } = data;

assert.equal(manifest.edition, 'Chemistry Grade 11, CDC, first edition (2024)');
assert.deepEqual(manifest.inventoryPages, { gases: [282, 286], liquids: [305, 306], solids: [322, 324] });
assert.equal(manifest.countReconciliation.reportedEstimate, 48);
assert.equal(manifest.countReconciliation.verifiedExerciseHeadings, 44);
assert.equal(manifest.countReconciliation.reportedOriginalCardCount, 53);
assert.equal(manifest.countReconciliation.originalSourceParentCount + manifest.countReconciliation.originalSupplementaryCardCount, 53);
assert.equal(manifest.countReconciliation.restoredSourceQuestionIds.length, 4);
assert.equal(manifest.writtenParentCount - manifest.countReconciliation.originalSourceParentCount, 4);
assert.equal(manifest.countReconciliation.correctedRenderedCardCount, 57);
assert.match(manifest.countReconciliation.method, /counted printed written-question headings/i);

function normalize(text) {
  return text.toLowerCase().replace(/[₀₁₂₃₄₅₆₇₈₉]/g, d => String('₀₁₂₃₄₅₆₇₈₉'.indexOf(d))).replace(/[^a-z0-9]+/g, ' ').trim();
}
function labels(text) {
  return [...text.matchAll(/(?:\*\*\(([a-z])\)\*\*|\*\*\(([a-z])\)(?=\s)|\(([a-z])\)(?=\s))/g)].map(m => (m[1] ?? m[2] ?? m[3]).toLowerCase());
}
function validateSourceQuestionCoverage(records, sourceManifest) {
  const expected = sourceManifest.questions;
  const issues = [];
  const ids = expected.map(q => q.id);
  if (new Set(ids).size !== ids.length) issues.push('manifest contains duplicate source IDs');
  if (expected.length !== sourceManifest.writtenParentCount) issues.push('manifest written-parent total is inconsistent');
  const textbooks = records.filter(q => q.sourceType === 'textbook');
  const supplements = records.filter(q => q.sourceType === 'supplementary');
  const recordIds = textbooks.map(q => q.sourceId);
  if (textbooks.length !== sourceManifest.writtenParentCount) issues.push('wrong number of mapped source parents');
  if (new Set(recordIds).size !== recordIds.length) issues.push('a source parent is duplicated');
  if (records.some(q => !['textbook', 'supplementary'].includes(q.sourceType))) issues.push('a written card lacks a source/supplementary classification');
  for (const expectedQuestion of expected) {
    const matches = textbooks.filter(q => q.sourceId === expectedQuestion.id);
    if (matches.length !== 1) { issues.push(`${expectedQuestion.id} is missing or duplicated`); continue; }
    const q = matches[0];
    if (q.category !== expectedQuestion.category) issues.push(`${expectedQuestion.id} is in the wrong category`);
    if (!q.question || q.question.trim().length < 35 || !q.answer || q.answer.trim().length < 35) issues.push(`${expectedQuestion.id} lacks a complete prompt or substantive answer`);
    const normalized = normalize(q.question);
    for (const anchor of expectedQuestion.anchors) if (!normalized.includes(normalize(anchor))) issues.push(`${expectedQuestion.id} is missing source prompt anchor: ${anchor}`);
    const promptLabels = labels(q.question);
    if (JSON.stringify(q.sourceSubparts ?? []) !== JSON.stringify(expectedQuestion.subparts)) issues.push(`${expectedQuestion.id} metadata omits or changes source subparts`);
    if (JSON.stringify(promptLabels) !== JSON.stringify(expectedQuestion.subparts)) issues.push(`${expectedQuestion.id} changes, omits, or adds source prompt subparts`);
    const answerLabels = labels(q.answer);
    if (JSON.stringify(answerLabels) !== JSON.stringify(expectedQuestion.subparts)) issues.push(`${expectedQuestion.id} does not provide a separately labelled answer for every source subpart`);
    if (new Set(promptLabels).size !== promptLabels.length) issues.push(`${expectedQuestion.id} repeats a subpart label`);
    if (expectedQuestion.figureId && q.sourceFigureId !== expectedQuestion.figureId) issues.push(`${expectedQuestion.id} lacks its required figure assignment`);
    if (!expectedQuestion.figureId && q.sourceFigureId) issues.push(`${expectedQuestion.id} has an unverified figure assignment`);
    if (expectedQuestion.numerical && (!/\d/.test(q.answer) || /(?:=|≈)/.test(q.answer) === false || q.answer.length < 80)) issues.push(`${expectedQuestion.id} has insufficient numerical working`);
    if (expectedQuestion.numerical && (q.answer.match(/[=≈]/g) ?? []).length < 2) issues.push(`${expectedQuestion.id} lacks multiple displayed calculation steps`);
  }
  const categoryCounts = Object.fromEntries(Object.keys(sourceManifest.categoryCounts).map(category => [category, textbooks.filter(q => q.category === category).length]));
  for (const [category, count] of Object.entries(sourceManifest.categoryCounts)) if (categoryCounts[category] !== count) issues.push(`${category} parent count differs from the source manifest`);
  if (supplements.length !== records.length - sourceManifest.writtenParentCount) issues.push('supplementary cards are not separately counted');
  if (issues.length) throw new Error(issues.join('\n'));
  return { sourceParentCount: textbooks.length, supplementaryCardCount: supplements.length, renderedWrittenCardCount: records.length, subpartCount: expected.reduce((n, q) => n + q.subparts.length, 0), categoryCounts };
}

const coverage = validateSourceQuestionCoverage(questions, manifest);
assert.equal(sections.length, 3, 'Unit 7 covers gaseous, liquid, and solid states');
assert.equal(mcqs.length, manifest.mcqCount, 'all source MCQs are represented');
for (const [category, count] of Object.entries(manifest.mcqCategoryCounts)) assert.equal(mcqs.filter(q => q.category === category).length, count, `${category} MCQ count matches source inventory`);
for (const [index, q] of mcqs.entries()) {
  assert.ok(q.question.trim() && q.answer.trim(), `MCQ ${index + 1} has prompt and explanation`);
  assert.equal(q.choices.length, 4, `MCQ ${index + 1} has four options`);
  assert.ok(q.correct !== null && q.correct >= 0 && q.correct < q.choices.length, `MCQ ${index + 1} has an answer key`);
}
assert.equal(numericals.length, 6, 'six worked numerical examples are present');
assert.equal(coverage.sourceParentCount, 44);
assert.equal(coverage.supplementaryCardCount, 13);
assert.equal(coverage.renderedWrittenCardCount, 57);
for (const id of manifest.countReconciliation.restoredSourceQuestionIds) assert.ok(questions.some(q => q.sourceId === id), `${id} was restored from the source`);
assert.equal(questions.filter(q => q.sourceType === 'textbook' && q.category === 'Gases · short answer').length, 17);
assert.equal(questions.filter(q => q.sourceType === 'textbook' && q.category === 'Gases · long answer').length, 10);
assert.equal(questions.filter(q => q.sourceType === 'textbook' && q.category === 'Liquids · short answer').length, 6);
assert.equal(questions.filter(q => q.sourceType === 'textbook' && q.category === 'Liquids · long answer').length, 2);
assert.equal(questions.filter(q => q.sourceType === 'textbook' && q.category === 'Solids · short answer').length, 9);
for (const category of Object.keys(manifest.categoryCounts)) {
  const expectedOrder = manifest.questions.filter(q => q.category === category).map(q => q.id);
  const dataIds = questions.filter(q => q.sourceType === 'textbook' && q.category === category).map(q => q.sourceId).sort((a, b) => a.localeCompare(b));
  assert.deepEqual(dataIds, expectedOrder, `${category} questions are displayed in source order`);
}
assert.ok(questions.find(q => q.sourceId === 'gas-short-11').answer.includes('Methane (CH₄)'), 'the graph-based maximum deviation answer follows the printed CH₄ label');
assert.ok(questions.find(q => q.sourceType === 'supplementary' && q.question.startsWith('Using Boyle’s law')).answer.includes('$PV=nRT$'), 'supplementary equation derivation has its own matching answer');

// Regression checks must reject omission, duplication, category drift, altered subparts, and misclassification.
assert.throws(() => validateSourceQuestionCoverage(questions.filter(q => q.sourceId !== 'gas-short-05'), manifest), /wrong number|gas-short-05 is missing/);
const duplicated = [...questions, { ...questions.find(q => q.sourceId === 'gas-short-05') }];
assert.throws(() => validateSourceQuestionCoverage(duplicated, manifest), /wrong number|duplicated/);
const wrongCategory = questions.map(q => q.sourceId === 'gas-short-05' ? { ...q, category: 'Gases · long answer' } : q);
assert.throws(() => validateSourceQuestionCoverage(wrongCategory, manifest), /wrong category/);
const missingSubpart = questions.map(q => q.sourceId === 'gas-short-05' ? { ...q, question: q.question.replace('**(b)**', '(x)') } : q);
assert.throws(() => validateSourceQuestionCoverage(missingSubpart, manifest), /changes, omits, or adds source prompt subparts/);
const missingFigure = questions.map(q => q.sourceId === 'gas-short-05' ? { ...q, sourceFigureId: undefined } : q);
assert.throws(() => validateSourceQuestionCoverage(missingFigure, manifest), /lacks its required figure assignment/);
const misclassified = questions.map(q => q.sourceId === 'gas-short-05' ? { ...q, sourceType: 'supplementary', sourceId: undefined } : q);
assert.throws(() => validateSourceQuestionCoverage(misclassified, manifest), /wrong number|gas-short-05 is missing/);

assert.equal(mcqs.filter(q => q.correct === null).length, 0, 'all source MCQs have keys');
assert.equal(mcqs[2].correct, 2, 'particle figure identifies C as gas');
assert.equal(mcqs[4].correct, 3, 'X, Y, and Z each represent Boyle’s law');
assert.equal(mcqs[5].correct, 1, 'heated piston figure shows Charles’s law');
assert.equal(mcqs[2].figureId, 'gas-mcq-particle-states');
assert.equal(mcqs[4].figureId, 'gas-mcq-boyle-graphs');
assert.equal(mcqs[5].figureId, 'gas-mcq-charles-heated-piston');
assert.equal(feedback.getChemistryMcqOutcome(false, 0, [0]), 'unanswered');
assert.equal(feedback.getChemistryMcqOutcome(true, 0, [0]), 'correct');
assert.equal(feedback.getChemistryMcqOutcome(true, 1, [0]), 'incorrect');
assert.equal(feedback.getChemistryMcqOutcome(true, 0, null), 'ambiguous');
assert.equal(feedback.getChemistryMcqOptionTone(true, true, false), 'incorrect');
assert.equal(feedback.getChemistryMcqOptionTone(true, false, true), 'correct');
assert.match(route, /chapterId === 'g11-chem-unit-7-gaseous-state'[\s\S]{0,120}ChemistryUnit7Hub/);
assert.match(hub, /Object\.values\(checked\)\.filter\(Boolean\)\.length/);
assert.match(hub, /getChemistryMcqOutcome/);
assert.match(hub, /aria-labelledby="unit-cell-title unit-cell-desc"/);
assert.match(hub, /ChemistrySourceFigure as SourceQuestionFigure/);
assert.match(readFileSync(new URL('../web/components/ChemistryGasQuestionFigure.tsx', import.meta.url), 'utf8'), /function ChemistrySourceFigure/);
assert.match(hub, /role="img" aria-labelledby=/);
assert.match(hub, /SourceQuestionFigure figureId=\{item\.sourceFigureId\}/);
assert.match(hub, /q\.figureId&&<SourceQuestionFigure figureId=\{q\.figureId\}\/>/);
assert.match(hub, /const sourceOrderedQuestions = \(category\?: string\)[\s\S]{0,220}\.sort\(\(a, b\) => \(a\.sourceId \?\? ''\)\.localeCompare\(b\.sourceId \?\? ''\)\)/);
assert.match(hub, /sourceOrderedQuestions\(category\)\.map/);
assert.match(hub, /type="range"/);
assert.doesNotMatch(hub + readFileSync(dataPath, 'utf8'), /[a-z0-9-]+\.nebnotes\.pages\.dev/i);
console.log(`Unit 7 source verification passed: ${coverage.sourceParentCount} textbook-written parents across ${coverage.subpartCount} source subparts, ${coverage.supplementaryCardCount} separate supplementary cards, ${coverage.renderedWrittenCardCount} rendered written cards, ${mcqs.length} MCQs, and ${numericals.length} worked numerical examples. Regression cases reject missing, duplicated, misclassified, miscategorized, and incomplete subpart data.`);
