import { readChemistryLearning } from './chemistry-verification-source.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const sourcePath = new URL('../shared/data/chemistryUnit8Learning.ts', import.meta.url);
const routePath = new URL('../web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx', import.meta.url);
const unitsPath = new URL('../shared/data/grade11ChemistryUnits.ts', import.meta.url);
const registryPath = new URL('../shared/data/grade11ScienceCurriculum.ts', import.meta.url);
const hubPath = new URL('../web/components/ChemistryUnit8Hub.tsx', import.meta.url);
const visualsPath = new URL('../web/components/ChemistryUnit8Visuals.tsx', import.meta.url);
const questionCardPath = new URL('../web/components/ChemistryQuestionCard.tsx', import.meta.url);
const compiled = ts.transpile(readChemistryLearning(sourcePath),{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022});
const module={exports:{}};
new Function('exports','require','module',compiled)(module.exports,require,module);
const data=module.exports;
const {CHEMISTRY_UNIT8_SOURCE_AUDIT:audit,CHEMISTRY_UNIT8_NOTES:notes,CHEMISTRY_UNIT8_WORKED:worked,CHEMISTRY_UNIT8_MCQS:mcqs,CHEMISTRY_UNIT8_SHORT:short,CHEMISTRY_UNIT8_LONG:long,CHEMISTRY_UNIT8_ACTIVITY_ANSWERS:activities,CHEMISTRY_UNIT8_REVIEW:review}=data;
const units=readFileSync(unitsPath,'utf8');
const registry=readFileSync(registryPath,'utf8');
const route=readFileSync(routePath,'utf8');
const hub=readFileSync(hubPath,'utf8');
const visuals=readFileSync(visualsPath,'utf8');
const questionCard=readFileSync(questionCardPath,'utf8');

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
assert.ok(short.find(q=>q.sourceId==='B3').question.includes('\\frac{P_{CO}^2P_{O_2}}{P_{CO_2}^2}'),'the source’s formula-dependent question is faithfully transcribed with rendered fraction notation');
assert.doesNotMatch(audit.limitations.join(' '),/question 3.*not be read reliably/i,'the visually recovered formula is not reported unresolved');
assert.match(units,/number: 8,[\s\S]{0,260}g11-chem-c06/,'Unit 8 index entry and canonical route');
assert.match(registry,/id: 'g11-chem-c06'[\s\S]{0,250}unitNumber: 8/,'Unit 8 curriculum registry route');
assert.match(route,/chapterId === 'g11-chem-c06'[\s\S]*?ChemistryUnit8Hub/,'Unit 8 route renders its hub');
assert.match(hub,/Notes[\s\S]*Solved Examples and Numericals[\s\S]*Exercises and Practice[\s\S]*Important Questions/,'four standard learning modules are rendered');
assert.match(hub,/Question \$\{index\+1\}/,'question labels are sequentially derived from rendered data');
assert.match(visuals,/prefers-reduced-motion:reduce/,'animation respects reduced-motion preference');
assert.ok(worked.every(example=>['**Complete Question**','**Given**','**Required**','**Scientific Principle**','**Relevant Formula or Expression**','**Step-by-step Derivation**','**Final Answer**','**Chemical Explanation and Interpretation**'].every(section=>example.answer.includes(section))),'all four worked examples use the complete solution structure');
assert.ok(worked.every(example=>example.answer.includes('\\frac')),'worked equilibrium quotients use rendered fraction notation');
const renderedFormulaAnswers=[short.find(q=>q.sourceId==='B3').subparts[1].answer,short.find(q=>q.sourceId==='B6').subparts[0].answer,short.find(q=>q.sourceId==='B9').subparts[0].answer,short.find(q=>q.sourceId==='B10').subparts[0].answer,long.find(q=>q.sourceId==='C3').subparts[1].answer,long.find(q=>q.sourceId==='C4').subparts[3].answer,long.find(q=>q.sourceId==='C5').subparts[0].answer,long.find(q=>q.sourceId==='C6').subparts[0].answer,long.find(q=>q.sourceId==='C7').subparts[1].answer,long.find(q=>q.sourceId==='C7').subparts[2].answer,activities[12].answer,activities[13].answer];
assert.ok(renderedFormulaAnswers.every(answer=>answer.includes('\\frac')),'displayed Kc/Kp derivations, source reactions and supplementary formula answers use proper rendered fractions');
assert.match(questionCard,/MathRenderer content=\{hasQuestionParts \? answerByLabel\.get\(part\.label\)[\s\S]*MathRenderer content=\{answer\}/,'the shared question renderer typesets both subpart and complete worked answers');
assert.equal(activities.length,20,'all 20 audited activity records remain present');
const notesModule=hub.slice(hub.indexOf("{active==='notes'&&<div>"),hub.indexOf("{active==='numericals'&&<div>"));
const exerciseModule=hub.slice(hub.indexOf("{active==='exercises'&&<div>"),hub.indexOf("{active==='important'&&<div>"));
assert.doesNotMatch(notesModule,/CHEMISTRY_UNIT8_ACTIVITY_ANSWERS|Activities &amp; Interactive Learning/,'activity content is excluded from Notes');
assert.ok(exerciseModule.includes('Activities &amp; Interactive Learning')&&exerciseModule.includes('CHEMISTRY_UNIT8_ACTIVITY_ANSWERS.map'),'activities render in a separate Exercises & Practice subsection');
assert.match(hub,/function ActivityCard[\s\S]*?guide\.objective[\s\S]*?guide\.instructions[\s\S]*?item\.question[\s\S]*?item\.answer/,'each activity card presents its learning objective, instructions, student task and explanation');
assert.match(hub,/function TwoTapWaterModel[\s\S]*?Advance one step[\s\S]*?Reset level[\s\S]*?aria-live=/,'dynamic-equilibrium activity has accessible interactive state and reset controls');
assert.match(hub,/id:'notes'[\s\S]*id:'numericals'[\s\S]*id:'exercises'[\s\S]*id:'important'/,'the four learning modules follow the established Unit 7 organization');
assert.ok(exerciseModule.indexOf('CHEMISTRY_UNIT8_LONG.map')<exerciseModule.indexOf('Activities &amp; Interactive Learning'),'activities follow the textbook exercise banks');
assert.ok(short.find(q=>q.sourceId==='B5')?.question.includes('Kp > Kc'),'short-answer Question 5 remains the Kp/Kc example question');
const long5=long.find(q=>q.sourceId==='C5');
assert.ok(long5&&long5.subparts.length===2,'long-answer Question 5 preserves its source (a)/(b) structure');
for(const species of ['PCl_5(g)','CaCO_3(s)','4NO(g)','6H_2O(g)','4NH_3(g)','5O_2(g)']) assert.ok(long5.subparts[0].answer.includes(species),'long-answer Question 5 includes '+species);
assert.ok(long5.subparts[1].answer.includes('Reaction (iii)')&&long5.subparts[1].answer.includes('high pressure favours products'),'high pressure correctly favours products in reaction (iii)');
assert.doesNotMatch(long5.subparts[1].answer,/none of the three reactions/i,'the incorrect high-pressure conclusion is absent');
assert.equal(new Set(review.map(q=>q.question)).size,review.length,'important revision prompts are distinct');
assert.match(hub,/Supplementary revision questions/i,'important-question entries are identified as supplementary');

assert.match(visuals,/aria-labelledby=/,'visuals have accessible titles and descriptions');
for(const type of ['phase-equilibria','dynamic-equilibrium','mass-action','equilibrium-constant','kp-kc','le-chatelier']) assert.ok(visuals.includes(`'${type}'`),`visual model exists for ${type}`);
assert.match(visuals,/aria-pressed=\{playing\}/,'visual play/pause state is exposed accessibly');
assert.match(visuals,/onClick=\{\(\)=>\{setReplay/,'visual replay restarts the model');
assert.match(visuals,/aria-label="Pressure disturbance"[\s\S]*aria-label="Temperature disturbance"/,'Le Chatelier pressure and temperature controls are accessible');
assert.match(visuals,/prefers-reduced-motion:reduce[\s\S]*animation:none!important/,'reduced motion has a static visual fallback');
const c5=long.find(q=>q.sourceId==='C5').subparts[0].answer;
for(const expression of ['K_c=\\frac{[PCl_3][Cl_2]}{[PCl_5]}','K_p=\\frac{P_{PCl_3}P_{Cl_2}}{P_{PCl_5}}','K_c=[CO_2]','K_p=P_{CO_2}','K_c=\\frac{[NH_3]^4[O_2]^5}{[NO]^4[H_2O]^6}','K_p=\\frac{P_{NH_3}^4P_{O_2}^5}{P_{NO}^4P_{H_2O}^6}']) assert.ok(c5.includes(expression),'long-answer Question 5 has the valid expression '+expression);
assert.match(c5,/\\Delta n_g=\+1[\s\S]*?\\Delta n_g=\+1[\s\S]*?\\Delta n_g=-1/,'all three Question 5 reactions calculate gaseous coefficient differences');
assert.ok(review.length>0&&review.every(q=>q.answer.length>60),'each supplementary revision prompt has a substantive answer');
assert.doesNotMatch(units+hub,/https?:\/\/[a-z0-9-]+\.nebnotes\.pages\.dev/i,'internal links do not persist preview hosts');
console.log(`Unit 8 verified: ${notes.length} curriculum sections, ${mcqs.length} MCQs, ${short.length} short questions (${audit.exercise.shortSubparts} subparts), ${long.length} long questions (${audit.exercise.longSubparts} subparts), ${activities.length} source activities.`);
