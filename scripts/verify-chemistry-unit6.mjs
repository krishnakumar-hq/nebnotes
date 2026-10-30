import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../shared/data/chemistryUnit6Learning.ts', import.meta.url), 'utf8');
const hub = readFileSync(new URL('../web/components/ChemistryUnit6Hub.tsx', import.meta.url), 'utf8');
const questionCard = readFileSync(new URL('../web/components/ChemistryQuestionCard.tsx', import.meta.url), 'utf8');
const units = readFileSync(new URL('../shared/data/grade11ChemistryUnits.ts', import.meta.url), 'utf8');
const registry = readFileSync(new URL('../shared/data/grade11ScienceCurriculum.ts', import.meta.url), 'utf8');
const route = readFileSync(new URL('../web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx', import.meta.url), 'utf8');

for (const heading of ['6.1 Oxidation and reduction', '6.2 Oxidation number and assignment rules', '6.3 Balancing by oxidation-number method', '6.4 Electrolysis and electrolytic cells', '6.4.1 Predicting products of electrolysis', '6.4.2 Faraday’s laws']) assert.ok(source.includes(heading), `Missing section ${heading}`);
for (let n = 1; n <= 12; n += 1) assert.match(source, new RegExp(`\{number:${n},question:`), `Missing Unit 6 MCQ ${n}`);
for (let n = 1; n <= 13; n += 1) assert.match(source, new RegExp(`\{number:${n},question:`), `Missing Unit 6 written question ${n}`);
assert.equal((source.match(/export const CHEMISTRY_UNIT6_MCQS[\s\S]*?\n\];/)[0].match(/\{number:\d+,question:/g) ?? []).length, 12);
assert.equal((source.match(/export const CHEMISTRY_UNIT6_WORKED[\s\S]*?\n\];/)[0].match(/\{number:\d+,question:/g) ?? []).length, 3);
assert.match(source, /none of the four printed choices is correct/i);
assert.match(source, /1\.184… g ≈1\.18 g/);
assert.match(source, /0\.3175 g/);
assert.match(hub, /current required for its one-hour molten/);
assert.match(hub, /Short-answer questions[\s\S]*Redox and electrolysis problems[\s\S]*Long-answer questions/);
assert.doesNotMatch(hub, /Concept check \$\{/);
assert.match(questionCard, /\[a-z\]/, 'all lettered subparts, including (i) through (s), can be split into answer blocks');
assert.match(units, /number: 6, title: 'Oxidation and Reduction'.*status: 'complete'.*g11-chem-c05/);
assert.match(registry, /id: 'g11-chem-c05'[\s\S]{0,350}unitNumber: 6/);
assert.match(route, /chapterId === 'g11-chem-c05'[\s\S]{0,100}ChemistryUnit6Hub/);
for (const label of ['Notes', 'Solved Examples and Numericals', 'Exercises and Practice', 'Important Questions']) assert.ok(hub.includes(label));
assert.match(hub, /aria-labelledby="u6-cell-title u6-cell-desc"/);
assert.doesNotMatch(hub + source, /3f46f34f\.nebnotes\.pages\.dev/i);
console.log('Chemistry Unit 6 verification passed: source sections, route, module structure, 12 MCQs, corrected Faraday examples and source limitations.');
