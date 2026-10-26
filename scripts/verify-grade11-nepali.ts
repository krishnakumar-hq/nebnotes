import {
  SUBJECTS,
  CHAPTERS,
  CHAPTER_NOTES,
  SOLVED_QUESTIONS,
  IMPORTANT_QUESTIONS,
  GRADE11_NEPALI_CHAPTERS,
  GRADE11_NEPALI_QUESTIONS_LESSON1,
  GRADE11_NEPALI_QUESTIONS_LESSON2,
  GRADE11_NEPALI_NOTES,
  GRADE11_NEPALI_IMPORTANT_QUESTIONS,
  GRADE11_ENGLISH_CHAPTERS,
  GRADE12_ENGLISH_CHAPTERS,
} from '../shared';

import { dataStore } from '../web/lib/dataStore';

console.log('====================================================');
console.log('🔍 GRADE 11 NEPALI CURRICULUM & LESSONS VERIFICATION');
console.log('====================================================\n');

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, testName: string, details?: any) {
  if (condition) {
    console.log(`✅ PASS: ${testName}`);
    passCount++;
  } else {
    console.error(`❌ FAIL: ${testName}`);
    if (details) console.error('   Details:', details);
    failCount++;
  }
}

// 1. Subject & Curriculum Verification
const nepSubject = SUBJECTS.find((s) => s.id === 'g11-nep');
assert(Boolean(nepSubject), 'Grade 11 Nepali subject "g11-nep" exists in SUBJECTS');
assert(nepSubject?.name.includes('Compulsory Nepali'), `Subject name is "Compulsory Nepali" (actual: "${nepSubject?.name}")`);
assert(nepSubject?.nepaliName.includes('अनिवार्य नेपाली'), `Subject nepaliName is "अनिवार्य नेपाली" (actual: "${nepSubject?.nepaliName}")`);

const nepChapters = CHAPTERS.filter((c) => c.subjectId === 'g11-nep');
assert(nepChapters.length === 12, `Grade 11 Nepali has exactly 12 chapters (actual: ${nepChapters.length})`);

// 2. Lesson 1 ("वीर पुर्खा") Verification
const lesson1 = nepChapters.find((c) => c.id === 'g11-nep-p01');
assert(Boolean(lesson1), 'Lesson 1 ("g11-nep-p01") exists in curriculum');
assert(lesson1?.lessonTitle === 'वीर पुर्खा', `Lesson 1 lessonTitle is "वीर पुर्खा" (actual: "${lesson1?.lessonTitle}")`);
assert(lesson1?.verifiedNoteId === 'note-g11-nep-p01', `Lesson 1 verifiedNoteId is "note-g11-nep-p01" (actual: "${lesson1?.verifiedNoteId}")`);

const note1 = dataStore.getChapterNote('g11-nep-p01', 'g11-nep');
assert(Boolean(note1), 'Chapter note for "g11-nep-p01" is retrievable via dataStore');
assert(note1?.id === 'note-g11-nep-p01', `Note 1 ID matches "note-g11-nep-p01" (actual: "${note1?.id}")`);
assert(note1?.isPrescribedText === true, 'Note 1 has isPrescribedText: true');
assert(Boolean(note1?.lessonText && note1.lessonText.includes('कुन पहाडले कुन खोलाले तिम्रो गति छेकेथ्यो र')), 'Note 1 contains verbatim poem stanza 1');

const questions1 = dataStore.getQuestions({ chapterId: 'g11-nep-p01', subjectId: 'g11-nep' });
assert(questions1.length === 23, `Lesson 1 has exactly 23 solved questions (actual: ${questions1.length})`);

const iqList1 = dataStore.getImportantQuestions({ chapterId: 'g11-nep-p01', subjectId: 'g11-nep' });
assert(iqList1.length === 3, `Lesson 1 has exactly 3 important questions (actual: ${iqList1.length})`);

// 3. Lesson 2 ("गाउँको माया") Verification
const lesson2 = nepChapters.find((c) => c.id === 'g11-nep-p02');
assert(Boolean(lesson2), 'Lesson 2 ("g11-nep-p02") exists in curriculum');
assert(lesson2?.lessonTitle === 'गाउँको माया', `Lesson 2 lessonTitle is "गाउँको माया" (actual: "${lesson2?.lessonTitle}")`);
assert(lesson2?.title.includes('इस्माली'), `Lesson 2 title correctly attributes author Ismali (actual: "${lesson2?.title}")`);
assert(lesson2?.verifiedNoteId === 'note-g11-nep-p02', `Lesson 2 verifiedNoteId is "note-g11-nep-p02" (actual: "${lesson2?.verifiedNoteId}")`);

// Chapter Note 2 Verification
const note2 = dataStore.getChapterNote('g11-nep-p02', 'g11-nep');
assert(Boolean(note2), 'Chapter note for "g11-nep-p02" is retrievable via dataStore');
assert(note2?.id === 'note-g11-nep-p02', `Note 2 ID matches "note-g11-nep-p02" (actual: "${note2?.id}")`);
assert(note2?.sections.length === 5, `Note 2 has exactly 5 sections (actual: ${note2?.sections.length})`);
assert(note2?.mainThemes.length === 5, `Note 2 has exactly 5 main themes (actual: ${note2?.mainThemes.length})`);
assert(note2?.status === 'verified', 'Note 2 status is verified');
assert(Boolean(note2?.summary && note2.summary.includes('इस्माली')), 'Note 2 summary mentions author Ismali');

// Solved Questions 2 Verification
const questions2 = dataStore.getQuestions({ chapterId: 'g11-nep-p02', subjectId: 'g11-nep' });
assert(questions2.length === 23, `Lesson 2 has exactly 23 solved questions (actual: ${questions2.length})`);

const sections2 = dataStore.getQuestionSectionsByChapter('g11-nep-p02');
const sectionMap2 = new Map(sections2.map((s) => [s.sectionName, s.count]));
assert(sectionMap2.get('शब्दभण्डार') === 5, `Lesson 2 Section "शब्दभण्डार" has 5 questions (actual: ${sectionMap2.get('शब्दभण्डार')})`);
assert(sectionMap2.get('बोध र अभिव्यक्ति') === 10, `Lesson 2 Section "बोध र अभिव्यक्ति" has 10 questions (actual: ${sectionMap2.get('बोध र अभिव्यक्ति')})`);
assert(sectionMap2.get('व्याकरण (शब्द निर्माण)') === 2, `Lesson 2 Section "व्याकरण (शब्द निर्माण)" has 2 questions (actual: ${sectionMap2.get('व्याकरण (शब्द निर्माण)')})`);
assert(sectionMap2.get('शब्दस्रोत') === 4, `Lesson 2 Section "शब्दस्रोत" has 4 questions (actual: ${sectionMap2.get('शब्दस्रोत')})`);
assert(sectionMap2.get('शब्दकोश प्रयोग') === 2, `Lesson 2 Section "शब्दकोश प्रयोग" has 2 questions (actual: ${sectionMap2.get('शब्दकोश प्रयोग')})`);

const allHaveValidContent2 = questions2.every(
  (q) => q.questionText.length > 5 && q.intermediateSteps.length > 0 && q.finalAnswer.length > 5 && q.status === 'verified'
);
assert(allHaveValidContent2, 'All 23 Lesson 2 questions have valid questionText, intermediateSteps, finalAnswer, and verified status');

// Important Questions 2 Verification
const iqList2 = dataStore.getImportantQuestions({ chapterId: 'g11-nep-p02', subjectId: 'g11-nep' });
assert(iqList2.length === 3, `Lesson 2 has exactly 3 important questions (actual: ${iqList2.length})`);

// 4. Aggregate Nepali Totals Verification
const allG11NepQuestions = dataStore.getQuestions({ subjectId: 'g11-nep' });
assert(allG11NepQuestions.length === 46, `Grade 11 Nepali has total 46 solved questions across lessons 1 & 2 (actual: ${allG11NepQuestions.length})`);

const allG11NepNotes = CHAPTER_NOTES.filter((n) => n.subjectId === 'g11-nep');
assert(allG11NepNotes.length === 2, `Grade 11 Nepali has 2 verified chapter notes (actual: ${allG11NepNotes.length})`);

const allG11NepIqs = IMPORTANT_QUESTIONS.filter((iq) => iq.subjectId === 'g11-nep');
assert(allG11NepIqs.length === 6, `Grade 11 Nepali has 6 verified important questions (actual: ${allG11NepIqs.length})`);

// 5. Search Verification for Lesson 2
const searchStory = dataStore.search('गाउँको माया');
assert(searchStory.some((r) => r.id === 'note-g11-nep-p02'), 'Search for "गाउँको माया" returns Lesson 2 note');

const searchParichhan = dataStore.search('परिछन');
assert(searchParichhan.some((r) => r.id === 'note-g11-nep-p02'), 'Search for "परिछन" returns Lesson 2 note');

const searchIsmali = dataStore.search('इस्माली');
assert(searchIsmali.some((r) => r.id === 'note-g11-nep-p02'), 'Search for "इस्माली" returns Lesson 2 note');

// 6. Regression Safety (English & other subjects intact)
const g11EngChapters = CHAPTERS.filter((c) => c.subjectId === 'g11-eng');
assert(g11EngChapters.length === 40, `Grade 11 English still has exactly 40 chapters (actual: ${g11EngChapters.length})`);

const g12EngChapters = CHAPTERS.filter((c) => c.subjectId === 'g12-eng');
assert(g12EngChapters.length === 40, `Grade 12 English still has exactly 40 chapters (actual: ${g12EngChapters.length})`);

console.log('\n====================================================');
console.log(`SUMMARY: ${passCount} PASSED, ${failCount} FAILED`);
console.log('====================================================');

if (failCount > 0) {
  process.exit(1);
}
