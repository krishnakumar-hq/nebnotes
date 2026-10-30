import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import ts from '../web/node_modules/typescript/lib/typescript.js';
const require = createRequire(import.meta.url);
const sourcePath = new URL('../web/lib/chemistryMcqFeedback.ts', import.meta.url);
const source = readFileSync(sourcePath, 'utf8');
const javascript = ts.transpile(source, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 });
const module = { exports: {} };
new Function('exports', 'require', 'module', javascript)(module.exports, require, module);
const feedback = module.exports;
for (const [name, result] of [
  ['unchecked', ['unanswered', false, undefined, [0]]],
  ['correct', ['correct', true, 0, [0]]],
  ['incorrect', ['incorrect', true, 1, [0]]],
  ['ambiguous', ['ambiguous', true, 0, null]],
]) assert.equal(feedback.getChemistryMcqOutcome(result[1], result[2], result[3]), result[0], `${name} outcome`);
assert.equal(feedback.getChemistryMcqOptionTone(true, true, false), 'incorrect', 'a selected wrong answer is never styled as correct');
assert.equal(feedback.getChemistryMcqOptionTone(true, false, true), 'correct', 'the correct option is identified after checking');
assert.equal(feedback.getChemistryMcqOptionTone(true, true, false, false), 'neutral', 'ambiguous source items are not falsely graded');
for (let unit = 1; unit <= 7; unit += 1) {
  const path = new URL(`../web/components/ChemistryUnit${unit}Hub.tsx`, import.meta.url);
  const hub = readFileSync(path, 'utf8');
  assert.match(hub, /ChemistryMcqFeedback/, `Unit ${unit} uses shared result feedback`);
  assert.match(hub, /ChemistryMcqOption/, `Unit ${unit} uses shared option styling`);
}
console.log('Chemistry MCQ feedback verification passed: unanswered, correct, incorrect, ambiguous, red wrong-answer state, accessible shared feedback, and Units 1–7 integration.');
