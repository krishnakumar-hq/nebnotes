import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const root = process.cwd();
const require = createRequire(import.meta.url);
let ts;
try {
  ts = require('typescript');
} catch {
  try {
    ts = require('../node_modules/typescript/lib/typescript.js');
  } catch {
    ts = require('../web/node_modules/typescript/lib/typescript.js');
  }
}

function loadData(relativePath) {
  const filename = path.join(root, relativePath);
  const source = fs.readFileSync(filename, 'utf8');
  const js = ts.transpile(source, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 });
  const exports = {};
  vm.runInNewContext(`(function(exports, require, module) { ${js}\n})`, { console }, { filename })(exports, require, { exports });
  return exports;
}

const u1 = loadData('shared/data/chemistryUnit1Learning.ts');
const u1Mcqs = fs.existsSync(path.join(root, 'shared/data/chemistryUnit1Mcqs.server.ts')) ? loadData('shared/data/chemistryUnit1Mcqs.server.ts') : u1;
const u2 = loadData('shared/data/chemistryUnit2Learning.ts');
const u2Mcqs = fs.existsSync(path.join(root, 'shared/data/chemistryUnit2Mcqs.server.ts')) ? loadData('shared/data/chemistryUnit2Mcqs.server.ts') : u2;
const u3 = loadData('shared/data/chemistryUnit3Learning.ts');
const u3Mcqs = fs.existsSync(path.join(root, 'shared/data/chemistryUnit3Mcqs.server.ts')) ? loadData('shared/data/chemistryUnit3Mcqs.server.ts') : u3;
const u4 = loadData('shared/data/chemistryUnit4Learning.ts');
const u4Mcqs = fs.existsSync(path.join(root, 'shared/data/chemistryUnit4Mcqs.server.ts')) ? loadData('shared/data/chemistryUnit4Mcqs.server.ts') : u4;
const curriculum = fs.readFileSync(path.join(root, 'shared/data/grade11ChemistryUnits.ts'), 'utf8');
const routePage = fs.readFileSync(path.join(root, 'web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx'), 'utf8');
const router = fs.readFileSync(path.join(root, 'web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx'), 'utf8');
assert.match(routePage, /ChapterNotesReaderClient/, 'The canonical chapter route delegates rendering to ChapterNotesReaderClient.');

const arrays = [
  ['Unit 1 MCQs', u1Mcqs.CHEMISTRY_UNIT1_MCQS ?? u1.CHEMISTRY_UNIT1_MCQS], ['Unit 1 short answers', u1.CHEMISTRY_UNIT1_SHORT_ANSWERS],
  ['Unit 1 worked examples', u1.CHEMISTRY_UNIT1_WORKED_EXAMPLES], ['Unit 2 MCQs', u2Mcqs.CHEMISTRY_UNIT2_MCQS ?? u2.CHEMISTRY_UNIT2_MCQS],
  ['Unit 2 numericals', u2.CHEMISTRY_UNIT2_NUMERICALS], ['Unit 2 textbook answers', u2.CHEMISTRY_UNIT2_TEXTBOOK_ANSWERS],
  ['Unit 2 exercises', u2.CHEMISTRY_UNIT2_EXERCISES], ['Unit 3 MCQs', u3Mcqs.CHEMISTRY_UNIT3_MCQS ?? u3.CHEMISTRY_UNIT3_MCQS],
  ['Unit 3 written exercises', u3.CHEMISTRY_UNIT3_EXERCISES], ['Unit 3 recovered activities', u3.CHEMISTRY_UNIT3_TEST_YOURSELF],
  ['Unit 4 activities', u4.CHEMISTRY_UNIT4_ACTIVITIES], ['Unit 4 MCQs', u4Mcqs.CHEMISTRY_UNIT4_MCQS ?? u4.CHEMISTRY_UNIT4_MCQS],
  ['Unit 4 exercises', u4.CHEMISTRY_UNIT4_EXERCISES],
];

for (const [name, items] of arrays) {
  assert.ok(Array.isArray(items) && items.length > 0, `${name} exists`);
  for (const [index, item] of items.entries()) {
    const question = item.question ?? item.prompt;
    const rawAnswer = item.solution || item.answer || item.explanation || item.working || item.subparts;
    const answer = typeof rawAnswer === 'string' ? rawAnswer : Array.isArray(rawAnswer) ? rawAnswer.join(' ') : rawAnswer == null ? '' : JSON.stringify(rawAnswer);
    assert.ok(question?.trim(), `${name} item ${index + 1} has question text`);
    assert.ok(answer?.trim(), `${name} item ${index + 1} has answer/explanation`);
    if (item.choices) assert.ok(item.choices.length >= 2, `${name} item ${index + 1} has choices`);
    if (typeof question === 'string' && typeof item.solution === 'string') {
      const askedParts = [...question.matchAll(/\(([a-h])\)(?=\s)/gi)].map((match) => match[1].toLowerCase());
      const answeredParts = [...item.solution.matchAll(/\*\*\(([a-h])\)\*\*|\(([a-h])\)(?=\s)/gi)].map((match) => (match[1] ?? match[2]).toLowerCase());
      if (askedParts.length >= 2 && !item.subparts) {
        assert.deepEqual([...new Set(answeredParts)], [...new Set(askedParts)], `${name} item ${index + 1} answers each lettered prompt`);
      }
    }
  }
}

for (const number of ['30', '31', '32']) {
  const item = u3.CHEMISTRY_UNIT3_EXERCISES.find((question) => question.number === number);
  assert.ok(item?.subparts?.length, `Unit 3 Q${number} has explicit source subparts`);
  for (const part of item.subparts) assert.ok(part.prompt.trim() && part.answer.trim(), `Unit 3 Q${number}(${part.label}) prompt and answer`);
}

assert.match(u3.CHEMISTRY_UNIT3_EXERCISES[15].question, /Identify x and y in the figure/i);
for (const n of ['22', '24', '26', '28', '29', '30', '32']) {
  assert.match(fs.readFileSync(path.join(root, 'web/components/ChemistryUnit3Hub.tsx'), 'utf8'), new RegExp(`number === '${n}'|number === '${n}'`), `Unit 3 Q${n} figure is rendered when needed`);
}
assert.match(u4.CHEMISTRY_UNIT4_EXERCISES[2].question, /modern periodic law/i);
assert.match(u4.CHEMISTRY_UNIT4_EXERCISES[2].question, /Mendeleev/i);
assert.match(u4.CHEMISTRY_UNIT4_EXERCISES[2].question, /Atomic number/);
assert.equal(u4.CHEMISTRY_UNIT4_EXERCISES.filter((item) => item.number.startsWith('Long answer')).length, 6, 'Unit 4 edition contains six long-answer questions (17–22)');
assert.equal(u4.CHEMISTRY_UNIT4_SOURCE_AUDIT.skippedQuestionNumbers.includes('12–16'), true, 'Unit 4 skipped numbering disclosed accurately');
assert.match(u4.CHEMISTRY_UNIT4_EXERCISES[8].question, /S\s*\|/);
assert.equal(u4.CHEMISTRY_UNIT4_EXERCISES[8].solution.includes('Sulfur'), true, 'Unit 4 electron-attachment table answer identifies sulfur');
assert.equal((u4Mcqs.CHEMISTRY_UNIT4_MCQS ?? u4.CHEMISTRY_UNIT4_MCQS).length, 12, 'Unit 4 rendered MCQ array count is source-data derived');

function hasCanonicalChemistryChapterRoute(source, chapterId) {
  const sourceFile = ts.createSourceFile(
    'ChapterNotesReaderClient.tsx',
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const isExactEquality = (node, identifier, expectedValue) => (
    ts.isBinaryExpression(node)
    && node.operatorToken.kind === ts.SyntaxKind.EqualsEqualsEqualsToken
    && ts.isIdentifier(node.left)
    && node.left.text === identifier
    && ts.isStringLiteral(node.right)
    && node.right.text === expectedValue
  );
  let found = false;
  const visit = (node) => {
    if (ts.isIfStatement(node)) {
      const condition = node.expression;
      if (
        ts.isBinaryExpression(condition)
        && condition.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken
        && isExactEquality(condition.left, 'subjectId', 'g11-sci-chem')
        && isExactEquality(condition.right, 'chapterId', chapterId)
      ) {
        found = true;
      }
    }
    if (!found) ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return found;
}

for (const route of ['g11-chem-c01', 'g11-chem-stoich-practice', 'g11-chem-c02', 'g11-chem-c03']) {
  assert.ok(curriculum.includes(`route: '/subjects/g11-sci-chem/chapters/${route}'`), `${route} is in the Chemistry index`);
  assert.ok(
    hasCanonicalChemistryChapterRoute(router, route),
    `${route} has an exact subject/chapter condition in the canonical chapter renderer`,
  );
}
assert.ok(!/Project Work/i.test(JSON.stringify(arrays.map(([, items]) => items))), 'Project Work is excluded from question data');

console.log(`Chemistry content verification passed: ${arrays.reduce((sum, [, items]) => sum + items.length, 0)} data items checked; Units 3 Q30–32 parts complete; Unit 4 source question/table checks and four canonical routes verified.`);
