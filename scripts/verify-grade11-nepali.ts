import fs from 'fs';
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
  GRADE11_NEPALI_QUESTIONS_LESSON5,
  GRADE11_NEPALI_QUESTIONS_LESSON6,
  GRADE11_NEPALI_QUESTIONS_LESSON7,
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

// 6. Lesson 5 ("साथीलाई चिठी") Verification
const lesson5 = nepChapters.find((c) => c.id === 'g11-nep-p05');
assert(Boolean(lesson5), 'Lesson 5 ("g11-nep-p05") exists in curriculum');
assert(lesson5?.lessonTitle === 'साथीलाई चिठी', `Lesson 5 lessonTitle is "साथीलाई चिठी" (actual: "${lesson5?.lessonTitle}")`);
assert(lesson5?.title.includes('चिठी'), `Lesson 5 title correctly mentions genre letter (actual: "${lesson5?.title}")`);
assert(lesson5?.verifiedNoteId === 'note-g11-nep-p05', `Lesson 5 verifiedNoteId is "note-g11-nep-p05" (actual: "${lesson5?.verifiedNoteId}")`);

// Chapter Note 5 Verification
const note5 = dataStore.getChapterNote('g11-nep-p05', 'g11-nep');
assert(Boolean(note5), 'Chapter note for "g11-nep-p05" is retrievable via dataStore');
assert(note5?.id === 'note-g11-nep-p05', `Note 5 ID matches "note-g11-nep-p05" (actual: "${note5?.id}")`);
assert(note5?.sections.length === 5, `Note 5 has exactly 5 sections (actual: ${note5?.sections.length})`);
assert(note5?.mainThemes.length === 5, `Note 5 has exactly 5 main themes (actual: ${note5?.mainThemes.length})`);
assert(note5?.status === 'verified', 'Note 5 status is verified');
assert(Boolean(note5?.summary && note5.summary.includes('अनागरिक')), 'Note 5 summary mentions statelessness/alien status');

// Solved Questions 5 Verification
const questions5 = dataStore.getQuestions({ chapterId: 'g11-nep-p05', subjectId: 'g11-nep' });
assert(questions5.length === 18, `Lesson 5 has exactly 18 solved questions (actual: ${questions5.length})`);

const sections5 = dataStore.getQuestionSectionsByChapter('g11-nep-p05');
const sectionMap5 = new Map(sections5.map((s) => [s.sectionName, s.count]));
assert(sectionMap5.get('शब्दभण्डार') === 4, `Lesson 5 Section "शब्दभण्डार" has 4 questions (actual: ${sectionMap5.get('शब्दभण्डार')})`);
assert(sectionMap5.get('बोध र अभिव्यक्ति') === 10, `Lesson 5 Section "बोध र अभिव्यक्ति" has 10 questions (actual: ${sectionMap5.get('बोध र अभिव्यक्ति')})`);
assert(sectionMap5.get('व्याकरण (लेख्य चिह्न)') === 4, `Lesson 5 Section "व्याकरण (लेख्य चिह्न)" has 4 questions (actual: ${sectionMap5.get('व्याकरण (लेख्य चिह्न)')})`);

const allHaveValidContent5 = questions5.every(
  (q) => q.questionText.length > 5 && q.intermediateSteps.length > 0 && q.finalAnswer.length > 5 && q.status === 'verified'
);
assert(allHaveValidContent5, 'All 18 Lesson 5 questions have valid questionText, intermediateSteps, finalAnswer, and verified status');

// Important Questions 5 Verification
const iqList5 = dataStore.getImportantQuestions({ chapterId: 'g11-nep-p05', subjectId: 'g11-nep' });
assert(iqList5.length === 3, `Lesson 5 has exactly 3 important questions (actual: ${iqList5.length})`);

// 7. Lesson 6 ("त्यो फेरि फर्कला ?") Verification
const lesson6 = nepChapters.find((c) => c.id === 'g11-nep-p06');
assert(Boolean(lesson6), 'Lesson 6 ("g11-nep-p06") exists in curriculum');
assert(lesson6?.lessonTitle === 'त्यो फेरि फर्कला ?', `Lesson 6 lessonTitle is "त्यो फेरि फर्कला ?" (actual: "${lesson6?.lessonTitle}")`);
assert(lesson6?.title.includes('भवानी भिक्षु'), `Lesson 6 title correctly attributes author Bhawani Bhikshu (actual: "${lesson6?.title}")`);
assert(lesson6?.verifiedNoteId === 'note-g11-nep-p06', `Lesson 6 verifiedNoteId is "note-g11-nep-p06" (actual: "${lesson6?.verifiedNoteId}")`);

// Chapter Note 6 Verification
const note6 = dataStore.getChapterNote('g11-nep-p06', 'g11-nep');
assert(Boolean(note6), 'Chapter note for "g11-nep-p06" is retrievable via dataStore');
assert(note6?.id === 'note-g11-nep-p06', `Note 6 ID matches "note-g11-nep-p06" (actual: "${note6?.id}")`);
assert(note6?.sections.length === 5, `Note 6 has exactly 5 sections (actual: ${note6?.sections.length})`);
assert(note6?.mainThemes.length === 5, `Note 6 has exactly 5 main themes (actual: ${note6?.mainThemes.length})`);
assert(note6?.status === 'verified', 'Note 6 status is verified');
assert(Boolean(note6?.summary && note6.summary.includes('भवानी भिक्षु')), 'Note 6 summary mentions author Bhawani Bhikshu');

// Solved Questions 6 Verification
const questions6 = dataStore.getQuestions({ chapterId: 'g11-nep-p06', subjectId: 'g11-nep' });
assert(questions6.length === 19, `Lesson 6 has exactly 19 solved questions (actual: ${questions6.length})`);

const sections6 = dataStore.getQuestionSectionsByChapter('g11-nep-p06');
const sectionMap6 = new Map(sections6.map((s) => [s.sectionName, s.count]));
assert(sectionMap6.get('शब्दभण्डार') === 5, `Lesson 6 Section "शब्दभण्डार" has 5 questions (actual: ${sectionMap6.get('शब्दभण्डार')})`);
assert(sectionMap6.get('बोध र अभिव्यक्ति') === 10, `Lesson 6 Section "बोध र अभिव्यक्ति" has 10 questions (actual: ${sectionMap6.get('बोध र अभिव्यक्ति')})`);
assert(sectionMap6.get('व्याकरण (वर्णविन्यास)') === 3, `Lesson 6 Section "व्याकरण (वर्णविन्यास)" has 3 questions (actual: ${sectionMap6.get('व्याकरण (वर्णविन्यास)')})`);
assert(sectionMap6.get('व्याकरण (पदयोग र पदवियोग)') === 1, `Lesson 6 Section "व्याकरण (पदयोग र पदवियोग)" has 1 question (actual: ${sectionMap6.get('व्याकरण (पदयोग र पदवियोग)')})`);

const allHaveValidContent6 = questions6.every(
  (q) => q.questionText.length > 5 && q.intermediateSteps.length > 0 && q.finalAnswer.length > 5 && q.status === 'verified'
);
assert(allHaveValidContent6, 'All 19 Lesson 6 questions have valid questionText, intermediateSteps, finalAnswer, and verified status');

// Important Questions 6 Verification
const iqList6 = dataStore.getImportantQuestions({ chapterId: 'g11-nep-p06', subjectId: 'g11-nep' });
assert(iqList6.length === 3, `Lesson 6 has exactly 3 important questions (actual: ${iqList6.length})`);

// 7. Lesson 7 ("g11-nep-p07") Verification
const lesson7 = GRADE11_NEPALI_CHAPTERS.find((c) => c.id === 'g11-nep-p07');
assert(Boolean(lesson7), 'Lesson 7 ("g11-nep-p07") exists in curriculum');
assert(lesson7?.lessonTitle === 'पर्यापर्यटनका सम्भावना र आयाम', `Lesson 7 lessonTitle is "पर्यापर्यटनका सम्भावना र आयाम" (actual: "${lesson7?.lessonTitle}")`);
assert(lesson7?.title.includes('डा. तीर्थबहादुर श्रेष्ठ'), `Lesson 7 title correctly attributes author Dr. Tirtha Bahadur Shrestha (actual: "${lesson7?.title}")`);
assert(lesson7?.verifiedNoteId === 'note-g11-nep-p07', `Lesson 7 verifiedNoteId is "note-g11-nep-p07" (actual: "${lesson7?.verifiedNoteId}")`);

// Chapter Note 7 Verification
const note7 = dataStore.getChapterNote('g11-nep-p07', 'g11-nep');
assert(Boolean(note7), 'Chapter note for "g11-nep-p07" is retrievable via dataStore');
assert(note7?.id === 'note-g11-nep-p07', `Note 7 ID matches "note-g11-nep-p07" (actual: "${note7?.id}")`);
assert(note7?.sections.length === 5, `Note 7 has exactly 5 sections (actual: ${note7?.sections.length})`);
assert(note7?.mainThemes.length === 5, `Note 7 has exactly 5 main themes (actual: ${note7?.mainThemes.length})`);
assert(note7?.status === 'verified', 'Note 7 status is verified');
assert(Boolean(note7?.summary && note7.summary.includes('तीर्थबहादुर श्रेष्ठ')), 'Note 7 summary mentions author Tirtha Bahadur Shrestha');
assert(note7?.definitions?.length === 6, `Note 7 has exactly 6 definitions (actual: ${note7?.definitions?.length})`);

// Solved Questions 7 Verification
const questions7 = dataStore.getQuestions({ chapterId: 'g11-nep-p07', subjectId: 'g11-nep' });
assert(questions7.length === 23, `Lesson 7 has exactly 23 solved questions (actual: ${questions7.length})`);

const sections7 = dataStore.getQuestionSectionsByChapter('g11-nep-p07');
const sectionMap7 = new Map(sections7.map((s) => [s.sectionName, s.count]));
assert(sectionMap7.get('शब्दभण्डार') === 4, `Lesson 7 Section "शब्दभण्डार" has 4 questions (actual: ${sectionMap7.get('शब्दभण्डार')})`);
assert(sectionMap7.get('बोध र अभिव्यक्ति') === 14, `Lesson 7 Section "बोध र अभिव्यक्ति" has 14 questions (actual: ${sectionMap7.get('बोध र अभिव्यक्ति')})`);
assert(sectionMap7.get('व्याकरण (उपसर्ग र शब्दनिर्माण)') === 5, `Lesson 7 Section "व्याकरण (उपसर्ग र शब्दनिर्माण)" has 5 questions (actual: ${sectionMap7.get('व्याकरण (उपसर्ग र शब्दनिर्माण)')})`);

const allHaveValidContent7 = questions7.every(
  (q) => q.questionText.length > 5 && q.intermediateSteps.length > 0 && q.finalAnswer.length > 5 && q.status === 'verified'
);
assert(allHaveValidContent7, 'All 23 Lesson 7 questions have valid questionText, intermediateSteps, finalAnswer, and verified status');

// Important Questions 7 Verification
const iqList7 = dataStore.getImportantQuestions({ chapterId: 'g11-nep-p07', subjectId: 'g11-nep' });
assert(iqList7.length === 3, `Lesson 7 has exactly 3 important questions (actual: ${iqList7.length})`);

// 8. Lesson 8 ("g11-nep-p08") Verification
const lesson8 = GRADE11_NEPALI_CHAPTERS.find((c) => c.id === 'g11-nep-p08');
assert(Boolean(lesson8), 'Lesson 8 ("g11-nep-p08") exists in curriculum');
assert(lesson8?.lessonTitle === 'लौ आयो ताजा खबर', `Lesson 8 lessonTitle is "लौ आयो ताजा खबर" (actual: "${lesson8?.lessonTitle}")`);
assert(lesson8?.verifiedNoteId === 'note-g11-nep-p08', `Lesson 8 verifiedNoteId is "note-g11-nep-p08" (actual: "${lesson8?.verifiedNoteId}")`);

const note8 = dataStore.getChapterNote('g11-nep-p08', 'g11-nep');
assert(Boolean(note8), 'Chapter note for "g11-nep-p08" is retrievable via dataStore');
assert(note8?.id === 'note-g11-nep-p08', `Note 8 ID matches "note-g11-nep-p08" (actual: "${note8?.id}")`);
assert(note8?.sections.length === 5, `Note 8 has exactly 5 sections (actual: ${note8?.sections.length})`);
assert(note8?.mainThemes.length === 5, `Note 8 has exactly 5 main themes (actual: ${note8?.mainThemes.length})`);
assert(note8?.status === 'verified', 'Note 8 status is verified');
assert(Boolean(note8?.summary && note8.summary.includes('जनचेतना')), 'Note 8 summary mentions public awareness');

const questions8 = dataStore.getQuestions({ chapterId: 'g11-nep-p08', subjectId: 'g11-nep' });
assert(questions8.length === 16, `Lesson 8 has exactly 16 solved questions (actual: ${questions8.length})`);

const sections8 = dataStore.getQuestionSectionsByChapter('g11-nep-p08');
const sectionMap8 = new Map(sections8.map((s) => [s.sectionName, s.count]));
assert(sectionMap8.get('शब्दभण्डार') === 6, `Lesson 8 Section "शब्दभण्डार" has 6 questions (actual: ${sectionMap8.get('शब्दभण्डार')})`);
assert(sectionMap8.get('बोध र अभिव्यक्ति') === 9, `Lesson 8 Section "बोध र अभिव्यक्ति" has 9 questions (actual: ${sectionMap8.get('बोध र अभिव्यक्ति')})`);
assert(sectionMap8.get('व्याख्या') === 1, `Lesson 8 Section "व्याख्या" has 1 question (actual: ${sectionMap8.get('व्याख्या')})`);

const allHaveValidContent8 = questions8.every(
  (q) => q.questionText.length > 5 && q.intermediateSteps.length > 0 && q.finalAnswer.length > 5 && q.status === 'verified'
);
assert(allHaveValidContent8, 'All 16 Lesson 8 questions have valid questionText, intermediateSteps, finalAnswer, and verified status');

const iqList8 = dataStore.getImportantQuestions({ chapterId: 'g11-nep-p08', subjectId: 'g11-nep' });
assert(iqList8.length === 3, `Lesson 8 has exactly 3 important questions (actual: ${iqList8.length})`);


// 9. Lesson 9 ("g11-nep-p09") Verification
const lesson9 = GRADE11_NEPALI_CHAPTERS.find((c) => c.id === 'g11-nep-p09');
assert(Boolean(lesson9), 'Lesson 9 ("g11-nep-p09") exists in curriculum');
assert(lesson9?.lessonTitle === 'सफलताको कथा', `Lesson 9 lessonTitle is "सफलताको कथा" (actual: "${lesson9?.lessonTitle}")`);
assert(lesson9?.verifiedNoteId === 'note-g11-nep-p09', `Lesson 9 verifiedNoteId is "note-g11-nep-p09" (actual: "${lesson9?.verifiedNoteId}")`);

const note9 = dataStore.getChapterNote('g11-nep-p09', 'g11-nep');
assert(Boolean(note9), 'Chapter note for "g11-nep-p09" is retrievable via dataStore');
assert(note9?.id === 'note-g11-nep-p09', `Note 9 ID matches "note-g11-nep-p09" (actual: "${note9?.id}")`);
assert(note9?.sections.length === 4, `Note 9 has exactly 4 sections (actual: ${note9?.sections.length})`);
assert(note9?.mainThemes.length === 5, `Note 9 has exactly 5 main themes (actual: ${note9?.mainThemes.length})`);
assert(note9?.status === 'verified', 'Note 9 status is verified');

const questions9 = dataStore.getQuestions({ chapterId: 'g11-nep-p09', subjectId: 'g11-nep' });
assert(questions9.length === 16, `Lesson 9 has exactly 16 solved questions (actual: ${questions9.length})`);

const iqList9 = dataStore.getImportantQuestions({ chapterId: 'g11-nep-p09', subjectId: 'g11-nep' });
assert(iqList9.length === 3, `Lesson 9 has exactly 3 important questions (actual: ${iqList9.length})`);

// 10. Lesson 10 ("g11-nep-p10") Verification
const lesson10 = GRADE11_NEPALI_CHAPTERS.find((c) => c.id === 'g11-nep-p10');
assert(Boolean(lesson10), 'Lesson 10 ("g11-nep-p10") exists in curriculum');
assert(lesson10?.lessonTitle === 'कृषिशालामा एक दिन', `Lesson 10 lessonTitle is "कृषिशालामा एक दिन" (actual: "${lesson10?.lessonTitle}")`);
assert(lesson10?.verifiedNoteId === 'note-g11-nep-p10', `Lesson 10 verifiedNoteId is "note-g11-nep-p10" (actual: "${lesson10?.verifiedNoteId}")`);

const note10 = dataStore.getChapterNote('g11-nep-p10', 'g11-nep');
assert(Boolean(note10), 'Chapter note for "g11-nep-p10" is retrievable via dataStore');
assert(note10?.id === 'note-g11-nep-p10', `Note 10 ID matches "note-g11-nep-p10" (actual: "${note10?.id}")`);
assert(note10?.sections.length === 5, `Note 10 has exactly 5 sections (actual: ${note10?.sections.length})`);
assert(note10?.mainThemes.length === 6, `Note 10 has exactly 6 main themes (actual: ${note10?.mainThemes.length})`);
assert(note10?.status === 'verified', 'Note 10 status is verified');

const questions10 = dataStore.getQuestions({ chapterId: 'g11-nep-p10', subjectId: 'g11-nep' });
assert(questions10.length === 13, `Lesson 10 has exactly 13 solved questions (actual: ${questions10.length})`);

const iqList10 = dataStore.getImportantQuestions({ chapterId: 'g11-nep-p10', subjectId: 'g11-nep' });
assert(iqList10.length === 3, `Lesson 10 has exactly 3 important questions (actual: ${iqList10.length})`);

// 11. Lesson 11 ("g11-nep-p11") Verification: रारा भ्रमण (दैनिकी)
const lesson11 = GRADE11_NEPALI_CHAPTERS.find((c) => c.id === 'g11-nep-p11');
assert(Boolean(lesson11), 'Lesson 11 ("g11-nep-p11") exists in curriculum');
assert(lesson11?.lessonTitle === 'रारा भ्रमण', `Lesson 11 lessonTitle is "रारा भ्रमण" (actual: "${lesson11?.lessonTitle}")`);
assert(lesson11?.verifiedNoteId === 'note-g11-nep-p11', `Lesson 11 verifiedNoteId is "note-g11-nep-p11" (actual: "${lesson11?.verifiedNoteId}")`);

const note11 = dataStore.getChapterNote('g11-nep-p11', 'g11-nep');
assert(Boolean(note11), 'Chapter note for "g11-nep-p11" is retrievable via dataStore');
assert(note11?.id === 'note-g11-nep-p11', `Note 11 ID matches "note-g11-nep-p11" (actual: "${note11?.id}")`);
assert(note11?.sections.length === 5, `Note 11 has exactly 5 sections (actual: ${note11?.sections.length})`);
assert(note11?.mainThemes.length === 6, `Note 11 has exactly 6 main themes (actual: ${note11?.mainThemes.length})`);
assert(note11?.status === 'verified', 'Note 11 status is verified');

const questions11 = dataStore.getQuestions({ chapterId: 'g11-nep-p11', subjectId: 'g11-nep' });
assert(questions11.length === 13, `Lesson 11 has exactly 13 solved questions (actual: ${questions11.length})`);

const iqList11 = dataStore.getImportantQuestions({ chapterId: 'g11-nep-p11', subjectId: 'g11-nep' });
assert(iqList11.length === 3, `Lesson 11 has exactly 3 important questions (actual: ${iqList11.length})`);

// 12. Lesson 12 ("g11-nep-p12") Verification: जलस्रोत र ऊर्जा (वक्तृत्व)
const lesson12 = GRADE11_NEPALI_CHAPTERS.find((c) => c.id === 'g11-nep-p12');
assert(Boolean(lesson12), 'Lesson 12 ("g11-nep-p12") exists in curriculum');
assert(lesson12?.lessonTitle === 'जलस्रोत र ऊर्जा', `Lesson 12 lessonTitle is "जलस्रोत र ऊर्जा" (actual: "${lesson12?.lessonTitle}")`);
assert(lesson12?.verifiedNoteId === 'note-g11-nep-p12', `Lesson 12 verifiedNoteId is "note-g11-nep-p12" (actual: "${lesson12?.verifiedNoteId}")`);

const note12 = dataStore.getChapterNote('g11-nep-p12', 'g11-nep');
assert(Boolean(note12), 'Chapter note for "g11-nep-p12" is retrievable via dataStore');
assert(note12?.id === 'note-g11-nep-p12', `Note 12 ID matches "note-g11-nep-p12" (actual: "${note12?.id}")`);
assert(note12?.sections.length === 5, `Note 12 has exactly 5 sections (actual: ${note12?.sections.length})`);
assert(note12?.mainThemes.length === 6, `Note 12 has exactly 6 main themes (actual: ${note12?.mainThemes.length})`);
assert(note12?.status === 'verified', 'Note 12 status is verified');

const questions12 = dataStore.getQuestions({ chapterId: 'g11-nep-p12', subjectId: 'g11-nep' });
assert(questions12.length === 23, `Lesson 12 has exactly 23 solved questions (actual: ${questions12.length})`);

const sections12 = dataStore.getQuestionSectionsByChapter('g11-nep-p12');
const sectionMap12 = new Map(sections12.map((s) => [s.sectionName, s.count]));
assert(sectionMap12.get('शब्दभण्डार') === 5, `Lesson 12 Section "शब्दभण्डार" has 5 questions (actual: ${sectionMap12.get('शब्दभण्डार')})`);
assert(sectionMap12.get('बोध र अभिव्यक्ति') === 8, `Lesson 12 Section "बोध र अभिव्यक्ति" has 8 questions (actual: ${sectionMap12.get('बोध र अभिव्यक्ति')})`);
assert(sectionMap12.get('व्याकरण') === 8, `Lesson 12 Section "व्याकरण" has 8 questions (actual: ${sectionMap12.get('व्याकरण')})`);
assert(sectionMap12.get('सिर्जनात्मक लेखन') === 2, `Lesson 12 Section "सिर्जनात्मक लेखन" has 2 questions (actual: ${sectionMap12.get('सिर्जनात्मक लेखन')})`);

const allHaveValidContent12 = questions12.every(
  (q) => q.questionText.length > 5 && q.intermediateSteps.length > 0 && q.finalAnswer.length > 5 && q.status === 'verified'
);
assert(allHaveValidContent12, 'All 23 Lesson 12 questions have valid questionText, intermediateSteps, finalAnswer, and verified status');

const iqList12 = dataStore.getImportantQuestions({ chapterId: 'g11-nep-p12', subjectId: 'g11-nep' });
assert(iqList12.length === 3, `Lesson 12 has exactly 3 important questions (actual: ${iqList12.length})`);

// 13. Arrow & Math Rendering Defect Verification: ZERO \to or $\to$ in Nepali data files
const nepaliDataFiles = [
  'shared/data/grade11NepaliQuestionsLesson1.ts',
  'shared/data/grade11NepaliQuestionsLesson2.ts',
  'shared/data/grade11NepaliQuestionsLesson3.ts',
  'shared/data/grade11NepaliQuestionsLesson4.ts',
  'shared/data/grade11NepaliQuestionsLesson5.ts',
  'shared/data/grade11NepaliQuestionsLesson6.ts',
  'shared/data/grade11NepaliQuestionsLesson7.ts',
  'shared/data/grade11NepaliQuestionsLesson8.ts',
  'shared/data/grade11NepaliQuestionsLesson9.ts',
  'shared/data/grade11NepaliQuestionsLesson10.ts',
  'shared/data/grade11NepaliQuestionsLesson11.ts',
  'shared/data/grade11NepaliQuestionsLesson12.ts',
  'shared/data/grade11NepaliNotes.ts',
  'shared/data/grade11NepaliImportantQuestions.ts',
];

let rawToMatches = 0;
nepaliDataFiles.forEach((file) => {
  const content = fs.readFileSync(file, 'utf-8');
  const matches = content.match(/\\to|\$\s*\\to\s*\$/g);
  if (matches) rawToMatches += matches.length;
});
assert(rawToMatches === 0, `Zero raw LaTeX arrows (\\to or $\\to$) across all Nepali data files (actual: ${rawToMatches})`);

// 14. Aggregate Nepali Totals Verification (Lessons 1 to 12)
const allG11NepQuestions = dataStore.getQuestions({ subjectId: 'g11-nep' });
assert(allG11NepQuestions.length === 255, `Grade 11 Nepali has total 255 solved questions across lessons 1 to 12 (actual: ${allG11NepQuestions.length})`);

const allG11NepNotes = CHAPTER_NOTES.filter((n) => n.subjectId === 'g11-nep');
assert(allG11NepNotes.length === 12, `Grade 11 Nepali has 12 verified chapter notes (actual: ${allG11NepNotes.length})`);

const allG11NepIqs = IMPORTANT_QUESTIONS.filter((iq) => iq.subjectId === 'g11-nep');
assert(allG11NepIqs.length === 36, `Grade 11 Nepali has 36 verified important questions (actual: ${allG11NepIqs.length})`);


// 10. Search Verification for Lesson 8
const searchLesson = dataStore.search('लौ आयो ताजा खबर');
assert(searchLesson.some((r) => r.id === 'note-g11-nep-p08'), 'Search for "लौ आयो ताजा खबर" returns Lesson 8 note');

const searchAwareness = dataStore.search('जनचेतना');
assert(searchAwareness.some((r) => r.id === 'note-g11-nep-p08'), 'Search for "जनचेतना" returns Lesson 8 note');

const searchAddiction = dataStore.search('दुर्व्यसन');
assert(searchAddiction.some((r) => r.id === 'note-g11-nep-p08'), 'Search for "दुर्व्यसन" returns Lesson 8 note');

// 11. Regression Safety (English & other subjects intact)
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
