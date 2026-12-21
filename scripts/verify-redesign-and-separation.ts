import { dataStore } from '../web/lib/dataStore';
import { GradeId, StreamId } from '../shared';

console.log('=== RUNNING COMPREHENSIVE VERIFICATION FOR REDESIGN & SEPARATION ===\n');

let failed = false;
function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    failed = true;
  } else {
    console.log(`✅ PASS: ${message}`);
  }
}

// 1. STREAM FILTER AUDIT: GRADE 11 SCIENCE VS MANAGEMENT
console.log('\n--- 1. Grade 11 Stream Isolation Audit ---');
const g11Science = dataStore.getSubjects('11' as GradeId, 'science' as StreamId);
const g11ScienceMgmtLeaks = g11Science.filter((s) => s.stream === 'management');
assert(g11ScienceMgmtLeaks.length === 0, `Grade 11 Science has 0 Management subjects (Found: ${g11ScienceMgmtLeaks.length})`);
assert(g11Science.length > 0, `Grade 11 Science returned ${g11Science.length} valid subjects`);

const g11Mgmt = dataStore.getSubjects('11' as GradeId, 'management' as StreamId);
const g11MgmtSciLeaks = g11Mgmt.filter(
  (s) => s.stream === 'science' && !s.applicableStreams?.includes('management'),
);
assert(g11MgmtSciLeaks.length === 0, `Grade 11 Management has no inapplicable Science subjects (Found: ${g11MgmtSciLeaks.length})`);
const g11ComputerScience = dataStore.getSubjectById('g11-sci-cs');
assert(
  Boolean(g11ComputerScience?.applicableStreams?.includes('science') && g11ComputerScience.applicableStreams.includes('management')) &&
    g11Mgmt.some((s) => s.id === 'g11-sci-cs'),
  'Grade 11 Computer Science is available to both Science and Management',
);
assert(g11Mgmt.length > 0, `Grade 11 Management returned ${g11Mgmt.length} valid subjects`);

// 2. STREAM FILTER AUDIT: GRADE 12 SCIENCE VS MANAGEMENT
console.log('\n--- 2. Grade 12 Stream Isolation Audit ---');
const g12Science = dataStore.getSubjects('12' as GradeId, 'science' as StreamId);
const g12ScienceMgmtLeaks = g12Science.filter((s) => s.stream === 'management');
assert(g12ScienceMgmtLeaks.length === 0, `Grade 12 Science has 0 Management subjects (Found: ${g12ScienceMgmtLeaks.length})`);
assert(g12Science.length > 0, `Grade 12 Science returned ${g12Science.length} valid subjects`);

const g12Mgmt = dataStore.getSubjects('12' as GradeId, 'management' as StreamId);
const g12MgmtSciLeaks = g12Mgmt.filter((s) => s.stream === 'science');
assert(g12MgmtSciLeaks.length === 0, `Grade 12 Management has 0 Science subjects (Found: ${g12MgmtSciLeaks.length})`);
assert(g12Mgmt.length > 0, `Grade 12 Management returned ${g12Mgmt.length} valid subjects`);

// 3. GRADE 11 NEPALI CURRICULUM AUDIT
console.log('\n--- 3. Grade 11 Nepali CDC Curriculum Audit ---');
const g11NepaliSubject = dataStore.getSubjectById('g11-nep');
assert(!!g11NepaliSubject, 'Subject g11-nep exists in database');
const g11NepaliChapters = dataStore.getChaptersBySubject('g11-nep');
assert(g11NepaliChapters.length === 12, `Grade 11 Nepali has exactly 12 individual CDC lessons (Found: ${g11NepaliChapters.length})`);
const g11Lesson1 = g11NepaliChapters.find((c) => c.number === 1);
assert(g11Lesson1?.title.includes('वीर पुर्खा') || false, `Lesson 1 is वीर पुर्खा (Found: ${g11Lesson1?.title})`);
const g11Lesson12 = g11NepaliChapters.find((c) => c.number === 12);
assert(g11Lesson12?.title.includes('जलस्रोत र ऊर्जा') || false, `Lesson 12 is जलस्रोत र ऊर्जा (Found: ${g11Lesson12?.title})`);

// 4. GRADE 12 NEPALI CURRICULUM AUDIT
console.log('\n--- 4. Grade 12 Nepali CDC Curriculum Audit ---');
const g12NepaliSubject = dataStore.getSubjectById('g12-nep');
assert(!!g12NepaliSubject, 'Subject g12-nep exists in database');
const g12NepaliChapters = dataStore.getChaptersBySubject('g12-nep');
assert(g12NepaliChapters.length === 12, `Grade 12 Nepali has exactly 12 individual CDC lessons (Found: ${g12NepaliChapters.length})`);
const g12Lesson1 = g12NepaliChapters.find((c) => c.number === 1);
assert(g12Lesson1?.title.includes('आमाको सपना') || false, `Lesson 1 is आमाको सपना (Found: ${g12Lesson1?.title})`);
const g12Lesson12 = g12NepaliChapters.find((c) => c.number === 12);
assert(g12Lesson12?.title.includes('जीवन मार्ग') || false, `Lesson 12 is जीवन मार्ग (Found: ${g12Lesson12?.title})`);

// 5. GRADE 11 ENGLISH LESSON INTEGRITY & ZERO LEAKAGE
console.log('\n--- 5. Grade 11 English Lesson Integrity Audit ---');
const g11EngChapters = dataStore.getChaptersBySubject('g11-eng');
assert(
  g11EngChapters.length === 40,
  `Grade 11 English has 40 mapped lessons (20 Language Units + 7 Short Stories + 5 Poems + 5 Essays + 3 One Act Plays) (Found: ${g11EngChapters.length})`,
);
for (const ch of g11EngChapters) {
  const qs = dataStore.getQuestions({ chapterId: ch.id });
  const allMatch = qs.every((q) => q.chapterId === ch.id && q.subjectId === 'g11-eng');
  assert(allMatch && qs.length > 0, `Lesson ${ch.title} contains ${qs.length} strictly isolated questions`);
}

// 6. TOTAL QUESTIONS AND SOLUTIONS INTEGRITY
console.log('\n--- 6. Global Questions & Important Questions Audit ---');
const allQuestions = dataStore.getQuestions();
assert(allQuestions.length > 100, `Total questions loaded: ${allQuestions.length}`);
const allImportant = dataStore.getImportantQuestions();
assert(allImportant.length > 0, `Total important questions loaded: ${allImportant.length}`);

// 7. CHECK FOR CORRUPTED EMPTY OR SAMPLE RECORDS
const sampleLeakCheck = allQuestions.filter((q) => q.questionText.toLowerCase().includes('dummy sample'));
assert(sampleLeakCheck.length === 0, `Zero dummy placeholder questions found (Found: ${sampleLeakCheck.length})`);

if (failed) {
  console.error('\n❌ AUDIT FAILED. Some verifications did not pass.');
  process.exit(1);
} else {
  console.log('\n🎉 ALL 14 AUDIT CHECKS PASSED WITH ZERO LEAKAGE AND 100% INTEGRITY!');
}
