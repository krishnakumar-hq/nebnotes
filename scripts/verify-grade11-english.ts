import { CHAPTERS, SUBJECTS } from '../shared/data/curriculum';
import { CHAPTER_NOTES } from '../shared/data/notes';
import { IMPORTANT_QUESTIONS } from '../shared/data/importantQuestions';
import { SOLVED_QUESTIONS } from '../shared/data/solvedQuestions';
import { dataStore } from '../web/lib/dataStore';

console.log('=== VERIFYING GRADE 11 ENGLISH CURRICULUM, QUESTIONS, NOTES & SEPARATION ===\n');

// 1. Verify Subject
const engSubject = SUBJECTS.find(s => s.id === 'g11-eng');
if (!engSubject) {
  console.error('FAIL: Subject g11-eng not found in SUBJECTS');
  process.exit(1);
}
console.log(`PASS: Found Subject: ${engSubject.name} (${engSubject.code}), Grade: ${engSubject.grade}`);

// 2. Verify Chapters/Units
const expectedUnits = [
  { id: 'g11-eng-u01-l01', unit: 1, unitTitle: 'Education and Humanity', lesson: 1, lessonTitle: 'Education First' },
  { id: 'g11-eng-u02-l01', unit: 2, unitTitle: 'Communication', lesson: 1, lessonTitle: 'Freewriting' },
  { id: 'g11-eng-u03-l01', unit: 3, unitTitle: 'Sports', lesson: 1, lessonTitle: 'Euro 2020' },
  { id: 'g11-eng-u04-l01', unit: 4, unitTitle: 'Technology', lesson: 1, lessonTitle: 'Hyperloop' },
  { id: 'g11-eng-u05-l01', unit: 5, unitTitle: 'Education', lesson: 1, lessonTitle: 'A Story of My Childhood' },
  { id: 'g11-eng-u06-l01', unit: 6, unitTitle: 'Money and Economy', lesson: 1, lessonTitle: 'QR Code' },
  { id: 'g11-eng-u07-l01', unit: 7, unitTitle: 'Humour', lesson: 1, lessonTitle: 'Why do We Laugh Inappropriately?' },
  { id: 'g11-eng-u08-l01', unit: 8, unitTitle: 'Human Culture', lesson: 1, lessonTitle: 'Land of Plenty' },
  { id: 'g11-eng-u09-l01', unit: 9, unitTitle: 'Ecology and Environment', lesson: 1, lessonTitle: 'Living in a Redwood Tree' },
  { id: 'g11-eng-u10-l01', unit: 10, unitTitle: 'Career Opportunities', lesson: 1, lessonTitle: 'Presenting Yourself' },
  { id: 'g11-eng-u11-l01', unit: 11, unitTitle: 'Hobbies', lesson: 1, lessonTitle: 'On Walking' },
  { id: 'g11-eng-u12-l01', unit: 12, unitTitle: 'Animal World', lesson: 1, lessonTitle: 'The Medusa and the Snail' },
  { id: 'g11-eng-u13-l01', unit: 13, unitTitle: 'History', lesson: 1, lessonTitle: 'After the World Trade Centre' },
  { id: 'g11-eng-u14-l01', unit: 14, unitTitle: 'Human Rights', lesson: 1, lessonTitle: '“I am Sorry”- The Hardest Three Words to Say' },
  { id: 'g11-eng-u15-l01', unit: 15, unitTitle: 'Leisure and Entertainment', lesson: 1, lessonTitle: 'A Journey Back in Time!' },
  { id: 'g11-eng-u16-l01', unit: 16, unitTitle: 'Fantasy', lesson: 1, lessonTitle: 'The Romance of a Busy Broker' },
  { id: 'g11-eng-u17-l01', unit: 17, unitTitle: 'War and Peace', lesson: 1, lessonTitle: 'Train to Pakistan' },
  { id: 'g11-eng-u18-l01', unit: 18, unitTitle: 'Music and Creation', lesson: 1, lessonTitle: 'A Life of Sound and Silence' },
  { id: 'g11-eng-u19-l01', unit: 19, unitTitle: 'Migration and Diaspora', lesson: 1, lessonTitle: 'Dediasporization: Homeland and Hostland' },
  { id: 'g11-eng-u20-l01', unit: 20, unitTitle: 'Power and Politics', lesson: 1, lessonTitle: 'An Open Letter to Mary Daly' },
];

const engChapters = dataStore.getChaptersBySubject('g11-eng');
console.log(`Found ${engChapters.length} chapters for Grade 11 English.`);

for (const eu of expectedUnits) {
  const found = engChapters.find(c => c.id === eu.id);
  if (!found) {
    console.error(`FAIL: Chapter ${eu.id} not found in Grade 11 English`);
    process.exit(1);
  }
  if (found.unitNumber !== eu.unit || found.unitTitle !== eu.unitTitle || found.lessonNumber !== eu.lesson || found.lessonTitle !== eu.lessonTitle) {
    console.error(`FAIL: Chapter ${eu.id} metadata mismatch! Found: Unit ${found.unitNumber} (${found.unitTitle}) Lesson ${found.lessonNumber} (${found.lessonTitle})`);
    process.exit(1);
  }
  console.log(`PASS: Chapter ${eu.id} correctly mapped: Unit ${eu.unit} "${eu.unitTitle}" -> Lesson ${eu.lesson} "${eu.lessonTitle}"`);
}

// 3. Verify Notes
for (const eu of expectedUnits) {
  const note = dataStore.getChapterNote(eu.id);
  if (!note) {
    console.error(`FAIL: Note for chapter ${eu.id} missing!`);
    process.exit(1);
  }
  if (!note.title || !note.sections?.length || !note.quickRevisionPoints?.length) {
    console.error(`FAIL: Note for chapter ${eu.id} has missing required content sections!`);
    process.exit(1);
  }
  if (!note.lessonText || note.lessonText.length < 200) {
    console.error(`FAIL: Note for chapter ${eu.id} is missing authentic full lessonText! (len: ${note.lessonText?.length})`);
    process.exit(1);
  }
  if (!note.mainThemes || note.mainThemes.length < 3) {
    console.error(`FAIL: Note for chapter ${eu.id} is missing mainThemes!`);
    process.exit(1);
  }
  if (note.unitNumber !== eu.unit || note.lessonNumber !== eu.lesson) {
    console.error(`FAIL: Note for chapter ${eu.id} unit/lesson mismatch!`);
    process.exit(1);
  }
  console.log(`PASS: Note for ${eu.id} present (Text length: ${note.lessonText.length} chars, ${note.mainThemes.length} themes, ${note.quickRevisionPoints.length} revision points, sections: ${note.sections.length})`);
}

// 4. Verify Important Questions
for (const eu of expectedUnits) {
  const impQs = IMPORTANT_QUESTIONS.filter(q => q.chapterId === eu.id);
  if (impQs.length === 0) {
    console.error(`FAIL: No important questions found for ${eu.id}!`);
    process.exit(1);
  }
  for (const iq of impQs) {
    if (iq.unitNumber !== eu.unit || iq.lessonNumber !== eu.lesson) {
      console.error(`FAIL: Important Question ${iq.id} metadata mismatch! Expected Unit ${eu.unit} Lesson ${eu.lesson}, got Unit ${iq.unitNumber} Lesson ${iq.lessonNumber}`);
      process.exit(1);
    }
  }
  console.log(`PASS: Important Questions for ${eu.id}: ${impQs.length} questions (strictly tagged with Unit ${eu.unit}, Lesson ${eu.lesson})`);
}

// 5. Verify Solved Questions per Unit and Strict Zero-Leakage Separation
const expectedQuestionCounts: Record<string, number> = {
  'g11-eng-u01-l01': 17,
  'g11-eng-u02-l01': 15,
  'g11-eng-u03-l01': 14,
  'g11-eng-u04-l01': 8,
  'g11-eng-u05-l01': 9,
  'g11-eng-u06-l01': 12,
  'g11-eng-u07-l01': 9,
  'g11-eng-u08-l01': 9,
  'g11-eng-u09-l01': 10,
  'g11-eng-u10-l01': 7,
  'g11-eng-u11-l01': 9,
  'g11-eng-u12-l01': 7,
  'g11-eng-u13-l01': 11,
  'g11-eng-u14-l01': 8,
  'g11-eng-u15-l01': 13,
  'g11-eng-u16-l01': 14,
  'g11-eng-u17-l01': 16,
  'g11-eng-u18-l01': 20,
  'g11-eng-u19-l01': 15,
  'g11-eng-u20-l01': 18,
};

let totalEnglishQuestions = 0;

for (const eu of expectedUnits) {
  const filtered = dataStore.getQuestions({ chapterId: eu.id });
  const expectedCount = expectedQuestionCounts[eu.id];
  
  if (filtered.length !== expectedCount) {
    console.error(`FAIL: Question count mismatch for ${eu.id}: expected ${expectedCount}, got ${filtered.length}`);
    process.exit(1);
  }

  // Verify zero leakage
  const foreignQuestions = filtered.filter(q => q.chapterId !== eu.id);
  if (foreignQuestions.length > 0) {
    console.error(`FAIL: Separation violated! Foreign questions detected in ${eu.id}:`, foreignQuestions.map(q => q.id));
    process.exit(1);
  }

  // Verify structural integrity of all questions in this chapter
  for (const q of filtered) {
    if (q.subjectId !== 'g11-eng' || q.grade !== '11') {
      console.error(`FAIL: Question ${q.id} has invalid subjectId/grade: ${q.subjectId}/${q.grade}`);
      process.exit(1);
    }
    if (q.unitNumber !== eu.unit || q.unitTitle !== eu.unitTitle || q.lessonNumber !== eu.lesson || q.lessonTitle !== eu.lessonTitle) {
      console.error(`FAIL: Question ${q.id} unit/lesson metadata mismatch!`);
      process.exit(1);
    }
    if (!q.sectionName || !q.exerciseNumber || !q.questionNumber || !q.topicTitle) {
      console.error(`FAIL: Question ${q.id} missing hierarchical identifiers (sectionName, exerciseNumber, questionNumber, or topicTitle)`);
      process.exit(1);
    }
    if (!q.finalAnswer && (!q.intermediateSteps || q.intermediateSteps.length === 0)) {
      console.error(`FAIL: Question ${q.id} missing solution (both finalAnswer and intermediateSteps empty)!`);
      process.exit(1);
    }
  }

  // Verify exercises grouping
  const exercises = dataStore.getExercisesByChapter(eu.id);
  console.log(`PASS: ${eu.id} contains ${filtered.length} questions strictly isolated across ${exercises.length} exercises: [${exercises.map(e => e.exerciseNumber).join(', ')}]`);
  totalEnglishQuestions += filtered.length;
}

console.log(`\nTOTAL Grade 11 English Solved Questions: ${totalEnglishQuestions} (Expected 241).`);
if (totalEnglishQuestions !== 241) {
  console.error(`FAIL: Total question count is ${totalEnglishQuestions}, expected 241`);
  process.exit(1);
}

console.log('\nALL VERIFICATIONS PASSED SUCCESSFULLY! ZERO LEAKAGE DETECTED.');
