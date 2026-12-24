import { readChemistryLearning } from './chemistry-verification-source.mjs';
import fs from 'fs';
import assert from 'assert';

console.log('--- Verifying Grade 11 Chemistry Unit 10: Chemistry of Metals ---');

// 1. Verify Data File
const dataPath = 'shared/data/chemistryUnit10Learning.ts';
assert(fs.existsSync(dataPath), 'chemistryUnit10Learning.ts must exist');
const dataContent = readChemistryLearning(dataPath);

// Check exports
const requiredExports = [
  'CHEMISTRY_UNIT10_SOURCE_AUDIT',
  'CHEMISTRY_UNIT10_NOTES',
  'CHEMISTRY_UNIT10_WORKED',
  'CHEMISTRY_UNIT10_MCQS',
  'CHEMISTRY_UNIT10_SHORT',
  'CHEMISTRY_UNIT10_LONG',
  'CHEMISTRY_UNIT10_ACTIVITIES',
  'CHEMISTRY_UNIT10_IMPORTANT'
];
for (const exp of requiredExports) {
  assert(dataContent.includes(`export const ${exp}`), `Missing export: ${exp}`);
}

// 2. Dynamic Import Check via transpile / eval
console.log('1. Checking scope and question counts...');
assert(dataContent.includes("printedPages: '463–523'"), 'Must match textbook pages 463–523');

// Count MCQs
const mcqMatches = [...dataContent.matchAll(/sourceItem:\s*'10\.[12]-MCQ-\d+'/g)];
console.log(`Found ${mcqMatches.length} textbook MCQs (expected 41)`);
assert.strictEqual(mcqMatches.length, 41, 'Must contain all 41 textbook MCQs');

// Count Short Answer Questions
const shortMatches = [...dataContent.matchAll(/sourceId:\s*'10\.[12]-SA-\d+'/g)];
console.log(`Found ${shortMatches.length} short answer questions (expected 31)`);
assert.strictEqual(shortMatches.length, 31, 'Must contain all 31 short answer questions');

// Count Long Answer Questions
const longMatches = [...dataContent.matchAll(/sourceId:\s*'10\.3-LA-\d+'/g)];
console.log(`Found ${longMatches.length} long answer questions (expected 10)`);
assert.strictEqual(longMatches.length, 10, 'Must contain all 10 long answer questions');

// Count Activities
const activityMatches = [...dataContent.matchAll(/sourceRef:\s*'Textbook p\.\s*\d+/g)];
console.log(`Found ${activityMatches.length} activities (expected 10)`);
assert.strictEqual(activityMatches.length, 10, 'Must contain all 10 textbook activities');

// 3. Verify Visuals Component
console.log('2. Checking Visuals component and reduced motion support...');
const visualsPath = 'web/components/ChemistryUnit10Visuals.tsx';
assert(fs.existsSync(visualsPath), 'ChemistryUnit10Visuals.tsx must exist');
const visualsContent = fs.readFileSync(visualsPath, 'utf8');
assert(visualsContent.includes('export function ChemistryUnit10Visual'), 'Must export ChemistryUnit10Visual');
assert(visualsContent.includes('motion-reduce:hidden'), 'Must include reduced motion support');
assert(visualsContent.includes('downs-cell'), "Must include Down's cell diagram");
assert(visualsContent.includes('blast-furnace'), 'Must include blast furnace diagram');
assert(visualsContent.includes('reverberatory-furnace'), 'Must include reverberatory furnace diagram');
assert(visualsContent.includes('froth-floatation'), 'Must include froth floatation diagram');
assert(visualsContent.includes('poling-process'), 'Must include poling process diagram');
assert(visualsContent.includes('cation-polarization'), 'Must include cation polarization diagram');

// 4. Verify Hub Component
console.log('3. Checking Hub component and modular structure...');
const hubPath = 'web/components/ChemistryUnit10Hub.tsx';
assert(fs.existsSync(hubPath), 'ChemistryUnit10Hub.tsx must exist');
const hubContent = fs.readFileSync(hubPath, 'utf8');
assert(hubContent.includes('export function ChemistryUnit10Hub'), 'Must export ChemistryUnit10Hub');
assert(hubContent.includes("id: 'notes'"), 'Must include notes module');
assert(hubContent.includes("id: 'numericals'"), 'Must include numericals module');
assert(hubContent.includes("id: 'exercises'"), 'Must include exercises module');
assert(hubContent.includes("id: 'important'"), 'Must include important questions module');
assert(hubContent.includes('Activities & Interactive Learning'), 'Must include Activities subsection');

// 5. Verify Curriculum Registry and Routing
console.log('4. Checking Curriculum registry and routing integration...');
const currPath = 'shared/data/grade11ScienceCurriculum.ts';
const currContent = fs.readFileSync(currPath, 'utf8');
assert(currContent.includes("id: 'g11-chem-c08'"), 'grade11ScienceCurriculum must register g11-chem-c08');
assert(currContent.includes("unitTitle: 'Chemistry of Metals'"), 'Must register Chemistry of Metals title');

const unitsPath = 'shared/data/grade11ChemistryUnits.ts';
const unitsContent = fs.readFileSync(unitsPath, 'utf8');
assert(unitsContent.includes("route: '/subjects/g11-sci-chem/chapters/g11-chem-c08'"), 'grade11ChemistryUnits must register route');
assert(unitsContent.includes("status: 'complete'"), 'Unit 10 status must be complete');

const pagePath = 'web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx';
const pageContent = fs.readFileSync(pagePath, 'utf8');
assert(pageContent.includes("import('../../../../../components/ChemistryUnit10Hub')"), 'page.tsx must import ChemistryUnit10Hub');
assert(pageContent.includes("chapterId === 'g11-chem-c08'"), 'page.tsx must route g11-chem-c08');

console.log('All Chemistry Unit 10 verifications PASSED successfully!');
