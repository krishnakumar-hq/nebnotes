import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import ts from '../web/node_modules/typescript/lib/typescript.js';

const require = createRequire(import.meta.url);
const sourcePath = new URL('../shared/data/chemistryUnit8Learning.ts', import.meta.url);
const routePath = new URL('../web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx', import.meta.url);
const unitsPath = new URL('../shared/data/grade11ChemistryUnits.ts', import.meta.url);
const registryPath = new URL('../shared/data/grade11ScienceCurriculum.ts', import.meta.url);
const hubPath = new URL('../web/components/ChemistryUnit8Hub.tsx', import.meta.url);
const visualsPath = new URL('../web/components/ChemistryUnit8Visuals.tsx', import.meta.url);
const compiled = ts.transpile(readFileSync(sourcePath,'utf8'),{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022});
const module={exports:{}};
new Function('exports','require','module',compiled)(module.exports,require,module);
const data=module.exports;
const {CHEMISTRY_UNIT8_SOURCE_AUDIT:audit,CHEMISTRY_UNIT8_NOTES:notes,CHEMISTRY_UNIT8_WORKED:worked,CHEMISTRY_UNIT8_MCQS:mcqs,CHEMISTRY_UNIT8_SHORT:short,CHEMISTRY_UNIT8_LONG:long,CHEMISTRY_UNIT8_ACTIVITY_ANSWERS:activities,CHEMISTRY_UNIT8_REVIEW:review}=data;
const units=readFileSync(unitsPath,'utf8');
const registry=readFileSync(registryPath,'utf8');
const route=readFileSync(routePath,'utf8');
const hub=readFileSync(hubPath,'utf8');
const visuals=readFileSync(visualsPath,'utf8');

assert.equal(notes.length,6,'all six curriculum sections are present');
assert.deepEqual(notes.map(s=>s.id),['u8-physical-chemical','u8-dynamic','u8-mass-action','u8-constant','u8-kp-kc','u8-le-chatelier']);
assert.equal(worked.length,4,'worked derivations/examples are source-based');
assert.equal(mcqs.length,audit.exercise.mcqComplete,'complete MCQs only, with source numbering defect consolidated');
assert.equal(short.length,audit.exercise.shortParents,'short-answer parent count matches source inventory');
assert.equal(long.length,audit.exercise.longParents,'long-answer parent count matches source inventory');
assert.equal(short.reduce((n,q)=>n+q.subparts.length,0),audit.exercise.shortSubparts,'all short-answer subparts are represented');
assert.equal(long.reduce((n,q)=>n+q.subparts.length,0),audit.exercise.longSubparts,'all long-answer subparts are represented');
assert.equal(new Set(mcqs.map(q=>q.sourceItem)).size,mcqs.length,'no duplicate source MCQ IDs');
assert.equal(new Set([...short,...long].map(q=>q.sourceId)).size,short.length+long.length,'no duplicate written source IDs');
for(const [label,items] of [['MCQ',mcqs],['short',short],['long',long],['activity',activities],['review',review]]){
 assert.ok(items.length,`${label} data exists`);
 for(const [index,item] of items.entries()){
  assert.ok((item.question??'').trim(),`${label} ${index+1} has question/prompt`);
  if(item.choices){assert.equal(item.choices.length,4,`MCQ ${index+1} has four choices`);assert.ok(item.correct>=0&&item.correct<item.choices.length,`MCQ ${index+1} answer key is valid`);assert.ok(item.explanation?.trim(),`MCQ ${index+1} explanation exists`);}
  if(item.subparts)for(const [partIndex,part] of item.subparts.entries()){assert.ok(part.prompt.trim(),`${label} ${index+1} part ${partIndex+1} prompt exists`);assert.ok(part.answer.trim(),`${label} ${index+1} part ${partIndex+1} answer exists`);}
  else assert.ok((item.answer??item.explanation)?.trim(),`${label} ${index+1} answer exists`);
 }
}
assert.match(audit.limitations.join(' '),/prompt is printed as MCQ 8/i);
assert.match(short.find(q=>q.sourceId==='B3').question,/P_CO\)²P_O₂/,'the source’s formula-dependent question was recovered and transcribed');
assert.doesNotMatch(audit.limitations.join(' '),/question 3.*not be read reliably/i,'the visually recovered formula is not reported unresolved');
assert.match(units,/number: 8,[\s\S]{0,260}g11-chem-c06/,'Unit 8 index entry and canonical route');
assert.match(registry,/id: 'g11-chem-c06'[\s\S]{0,250}unitNumber: 8/,'Unit 8 curriculum registry route');
assert.match(route,/chapterId === 'g11-chem-c06'[\s\S]*?ChemistryUnit8Hub/,'Unit 8 route renders its hub');
assert.match(hub,/Notes[\s\S]*Solved Examples and Numericals[\s\S]*Exercises and Practice[\s\S]*Important Questions/,'four standard learning modules are rendered');
assert.match(hub,/Question \$\{index\+1\}/,'question labels are sequentially derived from rendered data');
assert.match(visuals,/prefers-reduced-motion:reduce/,'animation respects reduced-motion preference');
assert.match(visuals,/aria-labelledby=/,'visuals have accessible titles and descriptions');
assert.doesNotMatch(units+hub,/https?:\/\/[a-z0-9-]+\.nebnotes\.pages\.dev/i,'internal links do not persist preview hosts');
console.log(`Unit 8 verified: ${notes.length} curriculum sections, ${mcqs.length} MCQs, ${short.length} short questions (${audit.exercise.shortSubparts} subparts), ${long.length} long questions (${audit.exercise.longSubparts} subparts), ${activities.length} source activities.`);
