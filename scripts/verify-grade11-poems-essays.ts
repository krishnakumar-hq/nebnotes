import { dataStore } from '../web/lib/dataStore';
import { GRADE11_ENGLISH_CHAPTERS } from '../shared/data/grade11EnglishCurriculum';
import { GRADE11_ENGLISH_NOTES } from '../shared/data/grade11EnglishNotes';
import { GRADE11_ENGLISH_QUESTIONS } from '../shared/data/grade11EnglishQuestions';
import { GRADE11_ENGLISH_IMPORTANT_QUESTIONS } from '../shared/data/grade11EnglishImportantQuestions';

console.log('=== VERIFYING GRADE 11 ENGLISH POEMS (1-5) AND ESSAYS (1-2) INGESTION ===\n');

let failed = false;
function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    failed = true;
  } else {
    console.log(`✅ PASS: ${message}`);
  }
}

// 1. CURRICULUM CHAPTER AUDIT
console.log('--- 1. Curriculum Chapter Verification ---');
assert(GRADE11_ENGLISH_CHAPTERS.length === 34, `Total chapters is 34 (Found: ${GRADE11_ENGLISH_CHAPTERS.length})`);

const expectedWorks = [
  { id: 'g11-eng-p-01', title: 'A Day', unitNumber: 22, unitTitle: 'Section II: Literature — Poems', expectedQCount: 12 },
  { id: 'g11-eng-p-02', title: 'Every Morning I Wake', unitNumber: 22, unitTitle: 'Section II: Literature — Poems', expectedQCount: 11 },
  { id: 'g11-eng-p-03', title: 'I Was My Own Route', unitNumber: 22, unitTitle: 'Section II: Literature — Poems', expectedQCount: 12 },
  { id: 'g11-eng-p-04', title: 'The Awakening Age', unitNumber: 22, unitTitle: 'Section II: Literature — Poems', expectedQCount: 13 },
  { id: 'g11-eng-p-05', title: 'Soft Storm', unitNumber: 22, unitTitle: 'Section II: Literature — Poems', expectedQCount: 14 },
  { id: 'g11-eng-es-01', title: 'On Libraries', unitNumber: 23, unitTitle: 'Section II: Literature — Essays', expectedQCount: 14 },
  { id: 'g11-eng-es-02', title: 'Marriage as a Social Institution', unitNumber: 23, unitTitle: 'Section II: Literature — Essays', expectedQCount: 11 },
];

for (const work of expectedWorks) {
  const chapter = GRADE11_ENGLISH_CHAPTERS.find((c) => c.id === work.id);
  assert(!!chapter, `Chapter ${work.id} exists in curriculum`);
  assert(chapter?.unitNumber === work.unitNumber, `Chapter ${work.id} unitNumber is ${work.unitNumber}`);
  assert(chapter?.unitTitle === work.unitTitle, `Chapter ${work.id} unitTitle is '${work.unitTitle}'`);
}

// 2. CHAPTER NOTES AUDIT
console.log('\n--- 2. Chapter Notes Verification ---');
assert(GRADE11_ENGLISH_NOTES.length === 34, `Total notes in database is 34 (Found: ${GRADE11_ENGLISH_NOTES.length})`);

for (const work of expectedWorks) {
  const note = GRADE11_ENGLISH_NOTES.find((n) => n.chapterId === work.id);
  assert(!!note, `Verified note exists for ${work.id}`);
  assert(note?.sections && note.sections.length >= 3, `Note ${work.id} has >= 3 sections (Found: ${note?.sections?.length})`);
  assert(note?.definitions && note.definitions.length > 0, `Note ${work.id} has definitions (Found: ${note?.definitions?.length})`);
  assert(note?.quickRevisionPoints && note.quickRevisionPoints.length > 0, `Note ${work.id} has quick revision points`);
}

// 3. QUESTIONS AND ZERO CROSS-LESSON LEAKAGE AUDIT
console.log('\n--- 3. Questions & Zero Cross-Lesson Leakage Verification ---');
let totalWorkQuestions = 0;

for (const work of expectedWorks) {
  const qs = GRADE11_ENGLISH_QUESTIONS.filter((q) => q.chapterId === work.id);
  assert(qs.length === work.expectedQCount, `Work ${work.title} has exactly ${work.expectedQCount} questions (Found: ${qs.length})`);
  totalWorkQuestions += qs.length;

  // Strict isolation test
  const allMatch = qs.every((q) => q.chapterId === work.id && q.subjectId === 'g11-eng');
  assert(allMatch, `All questions for ${work.id} strictly isolated to chapter`);

  // Sections test
  const sections = new Set(qs.map((q) => q.sectionName));
  assert(sections.has('Understanding the text'), `Work ${work.title} has 'Understanding the text'`);
  assert(sections.has('Reference to the context'), `Work ${work.title} has 'Reference to the context'`);
  assert(sections.has('Reference beyond the text'), `Work ${work.title} has 'Reference beyond the text'`);

  // Answer completeness test
  const allHaveAnswers = qs.every((q) => q.finalAnswer && q.finalAnswer.trim().length > 20);
  assert(allHaveAnswers, `All questions in ${work.title} have non-empty, detailed final answers`);
}

assert(totalWorkQuestions === 87, `Total questions across 5 poems and 2 essays is 87 (Found: ${totalWorkQuestions})`);

// 4. IMPORTANT BOARD EXAM QUESTIONS AUDIT
console.log('\n--- 4. Important Board Exam Questions Verification ---');
assert(GRADE11_ENGLISH_IMPORTANT_QUESTIONS.length === 34, `Total high-yield important board questions is 34 (Found: ${GRADE11_ENGLISH_IMPORTANT_QUESTIONS.length})`);

for (const work of expectedWorks) {
  const iq = GRADE11_ENGLISH_IMPORTANT_QUESTIONS.find((q) => q.chapterId === work.id);
  assert(!!iq, `High-yield board exam question exists for ${work.id} (${work.title})`);
  assert(iq?.marks === 5, `Important question marks is 5 for ${work.id}`);
  assert(!!iq?.solutionSummary && iq.solutionSummary.length > 100, `Solution summary is detailed for ${work.id}`);
}

// 5. DATASTORE INTEGRATION
console.log('\n--- 5. DataStore Live Access Verification ---');
const dsChapters = dataStore.getChaptersBySubject('g11-eng');
assert(dsChapters.length === 34, `DataStore returns 34 chapters for g11-eng (Found: ${dsChapters.length})`);

const totalEngQuestions = dataStore.getQuestions({ subjectId: 'g11-eng' });
assert(totalEngQuestions.length === 431, `DataStore returns 431 total Grade 11 English questions (241 Lang + 103 Stories + 87 Poems/Essays) (Found: ${totalEngQuestions.length})`);

if (failed) {
  console.error('\n❌ VERIFICATION FAILED!');
  process.exit(1);
} else {
  console.log('\n🎉 ALL VERIFICATIONS PASSED WITH ZERO ERRORS AND 100% INTEGRITY!');
}
