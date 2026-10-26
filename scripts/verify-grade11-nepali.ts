import {
  SUBJECTS,
  CHAPTERS,
  CHAPTER_NOTES,
  SOLVED_QUESTIONS,
  IMPORTANT_QUESTIONS,
  GRADE11_NEPALI_CHAPTERS,
  GRADE11_NEPALI_QUESTIONS_LESSON1,
  GRADE11_NEPALI_QUESTIONS_LESSON2,
  GRADE11_NEPALI_QUESTIONS_LESSON3,
  GRADE11_NEPALI_QUESTIONS_LESSON4,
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

// 4. Lesson 3 ("संस्कृतिको नयाँ यात्रा") Verification
const lesson3 = nepChapters.find((c) => c.id === 'g11-nep-p03');
assert(Boolean(lesson3), 'Lesson 3 ("g11-nep-p03") exists in curriculum');
assert(lesson3?.lessonTitle === 'संस्कृतिको नयाँ यात्रा', `Lesson 3 lessonTitle is "संस्कृतिको नयाँ यात्रा" (actual: "${lesson3?.lessonTitle}")`);
assert(lesson3?.title.includes('सुधा त्रिपाठी'), `Lesson 3 title correctly attributes author Sudha Tripathi (actual: "${lesson3?.title}")`);
assert(lesson3?.verifiedNoteId === 'note-g11-nep-p03', `Lesson 3 verifiedNoteId is "note-g11-nep-p03" (actual: "${lesson3?.verifiedNoteId}")`);

// Chapter Note 3 Verification
const note3 = dataStore.getChapterNote('g11-nep-p03', 'g11-nep');
assert(Boolean(note3), 'Chapter note for "g11-nep-p03" is retrievable via dataStore');
assert(note3?.id === 'note-g11-nep-p03', `Note 3 ID matches "note-g11-nep-p03" (actual: "${note3?.id}")`);
assert(note3?.sections.length === 5, `Note 3 has exactly 5 sections (actual: ${note3?.sections.length})`);
assert(note3?.mainThemes.length === 5, `Note 3 has exactly 5 main themes (actual: ${note3?.mainThemes.length})`);
assert(note3?.status === 'verified', 'Note 3 status is verified');
assert(Boolean(note3?.summary && note3.summary.includes('सुधा त्रिपाठी')), 'Note 3 summary mentions author Sudha Tripathi');

// Solved Questions 3 Verification
const questions3 = dataStore.getQuestions({ chapterId: 'g11-nep-p03', subjectId: 'g11-nep' });
assert(questions3.length === 33, `Lesson 3 has exactly 33 solved questions (actual: ${questions3.length})`);

const sections3 = dataStore.getQuestionSectionsByChapter('g11-nep-p03');
const sectionMap3 = new Map(sections3.map((s) => [s.sectionName, s.count]));
assert(sectionMap3.get('शब्दभण्डार') === 5, `Lesson 3 Section "शब्दभण्डार" has 5 questions (actual: ${sectionMap3.get('शब्दभण्डार')})`);
assert(sectionMap3.get('बोध र अभिव्यक्ति') === 11, `Lesson 3 Section "बोध र अभिव्यक्ति" has 11 questions (actual: ${sectionMap3.get('बोध र अभिव्यक्ति')})`);
assert(sectionMap3.get('व्याकरण (पदवर्ग: नाम)') === 4, `Lesson 3 Section "व्याकरण (पदवर्ग: नाम)" has 4 questions (actual: ${sectionMap3.get('व्याकरण (पदवर्ग: नाम)')})`);
assert(sectionMap3.get('व्याकरण (पदवर्ग: सर्वनाम)') === 4, `Lesson 3 Section "व्याकरण (पदवर्ग: सर्वनाम)" has 4 questions (actual: ${sectionMap3.get('व्याकरण (पदवर्ग: सर्वनाम)')})`);
assert(sectionMap3.get('व्याकरण (पदवर्ग: विशेषण)') === 4, `Lesson 3 Section "व्याकरण (पदवर्ग: विशेषण)" has 4 questions (actual: ${sectionMap3.get('व्याकरण (पदवर्ग: विशेषण)')})`);
assert(sectionMap3.get('व्याकरण (पदवर्ग: क्रियापद)') === 5, `Lesson 3 Section "व्याकरण (पदवर्ग: क्रियापद)" has 5 questions (actual: ${sectionMap3.get('व्याकरण (पदवर्ग: क्रियापद)')})`);

const allHaveValidContent3 = questions3.every(
  (q) => q.questionText.length > 5 && q.intermediateSteps.length > 0 && q.finalAnswer.length > 5 && q.status === 'verified'
);
assert(allHaveValidContent3, 'All 33 Lesson 3 questions have valid questionText, intermediateSteps, finalAnswer, and verified status');

// Important Questions 3 Verification
const iqList3 = dataStore.getImportantQuestions({ chapterId: 'g11-nep-p03', subjectId: 'g11-nep' });
assert(iqList3.length === 3, `Lesson 3 has exactly 3 important questions (actual: ${iqList3.length})`);

// 5. Lesson 4 ("योगमाया") Verification
const lesson4 = nepChapters.find((c) => c.id === 'g11-nep-p04');
assert(Boolean(lesson4), 'Lesson 4 ("g11-nep-p04") exists in curriculum');
assert(lesson4?.lessonTitle === 'योगमाया', `Lesson 4 lessonTitle is "योगमाया" (actual: "${lesson4?.lessonTitle}")`);
assert(lesson4?.title.includes('जीवनी'), `Lesson 4 title correctly mentions genre biography (actual: "${lesson4?.title}")`);
assert(lesson4?.verifiedNoteId === 'note-g11-nep-p04', `Lesson 4 verifiedNoteId is "note-g11-nep-p04" (actual: "${lesson4?.verifiedNoteId}")`);

// Chapter Note 4 Verification
const note4 = dataStore.getChapterNote('g11-nep-p04', 'g11-nep');
assert(Boolean(note4), 'Chapter note for "g11-nep-p04" is retrievable via dataStore');
assert(note4?.id === 'note-g11-nep-p04', `Note 4 ID matches "note-g11-nep-p04" (actual: "${note4?.id}")`);
assert(note4?.sections.length === 5, `Note 4 has exactly 5 sections (actual: ${note4?.sections.length})`);
assert(note4?.mainThemes.length === 5, `Note 4 has exactly 5 main themes (actual: ${note4?.mainThemes.length})`);
assert(note4?.status === 'verified', 'Note 4 status is verified');
assert(Boolean(note4?.summary && note4.summary.includes('जलसमाधि')), 'Note 4 summary mentions historic Jal Samadhi');

// Solved Questions 4 Verification
const questions4 = dataStore.getQuestions({ chapterId: 'g11-nep-p04', subjectId: 'g11-nep' });
assert(questions4.length === 35, `Lesson 4 has exactly 35 solved questions (actual: ${questions4.length})`);

const sections4 = dataStore.getQuestionSectionsByChapter('g11-nep-p04');
const sectionMap4 = new Map(sections4.map((s) => [s.sectionName, s.count]));
assert(sectionMap4.get('शब्दभण्डार') === 4, `Lesson 4 Section "शब्दभण्डार" has 4 questions (actual: ${sectionMap4.get('शब्दभण्डार')})`);
assert(sectionMap4.get('बोध र अभिव्यक्ति') === 12, `Lesson 4 Section "बोध र अभिव्यक्ति" has 12 questions (actual: ${sectionMap4.get('बोध र अभिव्यक्ति')})`);
assert(sectionMap4.get('व्याकरण (नामयोगी)') === 3, `Lesson 4 Section "व्याकरण (नामयोगी)" has 3 questions (actual: ${sectionMap4.get('व्याकरण (नामयोगी)')})`);
assert(sectionMap4.get('व्याकरण (क्रियायोगी)') === 3, `Lesson 4 Section "व्याकरण (क्रियायोगी)" has 3 questions (actual: ${sectionMap4.get('व्याकरण (क्रियायोगी)')})`);
assert(sectionMap4.get('व्याकरण (संयोजक)') === 4, `Lesson 4 Section "व्याकरण (संयोजक)" has 4 questions (actual: ${sectionMap4.get('व्याकरण (संयोजक)')})`);
assert(sectionMap4.get('व्याकरण (विस्मयादिबोधक)') === 3, `Lesson 4 Section "व्याकरण (विस्मयादिबोधक)" has 3 questions (actual: ${sectionMap4.get('व्याकरण (विस्मयादिबोधक)')})`);
assert(sectionMap4.get('व्याकरण (निपात)') === 3, `Lesson 4 Section "व्याकरण (निपात)" has 3 questions (actual: ${sectionMap4.get('व्याकरण (निपात)')})`);
assert(sectionMap4.get('व्याकरण (पदवर्ग पहिचान)') === 1, `Lesson 4 Section "व्याकरण (पदवर्ग पहिचान)" has 1 question (actual: ${sectionMap4.get('व्याकरण (पदवर्ग पहिचान)')})`);
assert(sectionMap4.get('व्याकरण (रूपायन)') === 2, `Lesson 4 Section "व्याकरण (रूपायन)" has 2 questions (actual: ${sectionMap4.get('व्याकरण (रूपायन)')})`);

const allHaveValidContent4 = questions4.every(
  (q) => q.questionText.length > 5 && q.intermediateSteps.length > 0 && q.finalAnswer.length > 5 && q.status === 'verified'
);
assert(allHaveValidContent4, 'All 35 Lesson 4 questions have valid questionText, intermediateSteps, finalAnswer, and verified status');

// Important Questions 4 Verification
const iqList4 = dataStore.getImportantQuestions({ chapterId: 'g11-nep-p04', subjectId: 'g11-nep' });
assert(iqList4.length === 3, `Lesson 4 has exactly 3 important questions (actual: ${iqList4.length})`);

// 6. Aggregate Nepali Totals Verification
const allG11NepQuestions = dataStore.getQuestions({ subjectId: 'g11-nep' });
assert(allG11NepQuestions.length === 114, `Grade 11 Nepali has total 114 solved questions across lessons 1, 2, 3 & 4 (actual: ${allG11NepQuestions.length})`);

const allG11NepNotes = CHAPTER_NOTES.filter((n) => n.subjectId === 'g11-nep');
assert(allG11NepNotes.length === 4, `Grade 11 Nepali has 4 verified chapter notes (actual: ${allG11NepNotes.length})`);

const allG11NepIqs = IMPORTANT_QUESTIONS.filter((iq) => iq.subjectId === 'g11-nep');
assert(allG11NepIqs.length === 12, `Grade 11 Nepali has 12 verified important questions (actual: ${allG11NepIqs.length})`);

// 7. Search Verification for Lesson 4
const searchYogmaya = dataStore.search('योगमाया');
assert(searchYogmaya.some((r) => r.id === 'note-g11-nep-p04'), 'Search for "योगमाया" returns Lesson 4 note');

const searchJalsamadhi = dataStore.search('जलसमाधि');
assert(searchJalsamadhi.some((r) => r.id === 'note-g11-nep-p04'), 'Search for "जलसमाधि" returns Lesson 4 note');

const searchArun = dataStore.search('अरुण नदी');
assert(searchArun.some((r) => r.id === 'note-g11-nep-p04'), 'Search for "अरुण नदी" returns Lesson 4 note');

// 8. Regression Safety (English & other subjects intact)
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
