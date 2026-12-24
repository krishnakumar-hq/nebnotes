import { readChemistryLearning } from './chemistry-verification-source.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const learning = readChemistryLearning(new URL('../shared/data/chemistryUnit5Learning.ts', import.meta.url));
const hub = readFileSync(new URL('../web/components/ChemistryUnit5Hub.tsx', import.meta.url), 'utf8');
const units = readFileSync(new URL('../shared/data/grade11ChemistryUnits.ts', import.meta.url), 'utf8');
const registry = readFileSync(new URL('../shared/data/grade11ScienceCurriculum.ts', import.meta.url), 'utf8');
const route = readFileSync(new URL('../web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx', import.meta.url), 'utf8');

for (let section = 1; section <= 13; section += 1) {
  assert.match(learning, new RegExp(`id:'u5-[^']+',title:'5\\.${section} `), `Missing syllabus section 5.${section}`);
}
assert.equal((learning.match(/\{number:\d+,question:/g) ?? []).length, 13 + 36 + 3 + 18, 'Expected source MCQs, in-scope written questions, worked examples and chapter checks/activities');
for (let number = 14; number <= 47; number += 1) assert.match(learning, new RegExp(`\{number:${number},question:`), `Missing written exercise Q${number}`);
for (const number of [49, 50]) assert.match(learning, new RegExp(`\{number:${number},question:`), `Missing written exercise Q${number}`);
assert.doesNotMatch(learning, /\{number:48,question:/, 'Bohr atomic-structure Q48 must remain outside Unit 5');
for (const molecule of ['BeF₂','BF₃','CH₄','CH₃Cl','PCl₅','SF₆','H₂O','NH₃','CO₂','H₂S','PH₃','BrF₅','ClF₃','SF₄']) assert.ok(learning.includes(`formula:'${molecule}'`), `Missing curriculum geometry ${molecule}`);
assert.match(units, /number: 5, title: 'Chemical Bonding and the Shape of Molecules'.*status: 'complete'.*g11-chem-c04/);
assert.match(registry, /id: 'g11-chem-c04'[\s\S]{0,500}unitNumber: 5/);
assert.match(route, /chapterId === 'g11-chem-c04'[\s\S]{0,100}ChemistryUnit5Hub/);
assert.match(hub, /Notes/); assert.match(hub, /Solved Examples and Numericals/); assert.match(hub, /Exercises and Practice/); assert.match(hub, /Important Questions/);
assert.match(learning, /Q23 molecule images/); assert.match(learning, /Q47 A\/B electron configurations/);
assert.match(learning, /number:117,question/); assert.match(learning, /number:118,question/);
assert.doesNotMatch(hub + learning, /[a-z0-9-]+\.nebnotes\.pages\.dev/i, 'Content must not contain preview-host navigation');
console.log('Chemistry Unit 5 verification passed: sections 5.1–5.13, 13 MCQs, 36 in-scope written questions, three worked examples, 14 shape data, and canonical route.');
