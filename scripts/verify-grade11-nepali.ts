import {
  SUBJECTS,
  CHAPTERS,
  CHAPTER_NOTES,
  SOLVED_QUESTIONS,
  IMPORTANT_QUESTIONS,
  GRADE11_NEPALI_CHAPTERS,
  GRADE11_NEPALI_QUESTIONS_LESSON1,
  GRADE11_NEPALI_NOTES,
  GRADE11_NEPALI_IMPORTANT_QUESTIONS,
  GRADE11_ENGLISH_CHAPTERS,
  GRADE12_ENGLISH_CHAPTERS,
} from '../shared';

import { dataStore } from '../web/lib/dataStore';

console.log('====================================================');
console.log('🔍 GRADE 11 NEPALI LESSON 1 ("वीर पुर्खा") VERIFICATION');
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

const lesson1 = nepChapters.find((c) => c.id === 'g11-nep-p01');
assert(Boolean(lesson1), 'Lesson 1 ("g11-nep-p01") exists in curriculum');
assert(lesson1?.lessonTitle === 'वीर पुर्खा', `Lesson 1 lessonTitle is "वीर पुर्खा" (actual: "${lesson1?.lessonTitle}")`);
assert(lesson1?.verifiedNoteId === 'note-g11-nep-p01', `Lesson 1 verifiedNoteId is "note-g11-nep-p01" (actual: "${lesson1?.verifiedNoteId}")`);

// 2. Chapter Note Verification
const note = dataStore.getChapterNote('g11-nep-p01', 'g11-nep');
assert(Boolean(note), 'Chapter note for "g11-nep-p01" is retrievable via dataStore');
assert(note?.id === 'note-g11-nep-p01', `Note ID matches "note-g11-nep-p01" (actual: "${note?.id}")`);
assert(note?.isPrescribedText === true, 'Note has isPrescribedText: true');
assert(Boolean(note?.lessonText && note.lessonText.includes('कुन पहाडले कुन खोलाले तिम्रो गति छेकेथ्यो र')), 'Note contains verbatim poem stanza 1');
assert(Boolean(note?.lessonText && note.lessonText.includes('पूर्व टिस्टा तिमीलाई सम्झी अझै रुन्छ होला')), 'Note contains verbatim poem stanza 2');
assert(Boolean(note?.lessonText && note.lessonText.includes('डिगर्चामा डोब तिम्रो चिसो हिउँभित्र होला')), 'Note contains verbatim poem stanza 3');
assert(Boolean(note?.lessonText && note.lessonText.includes('नाका थुनी शत्रुहरूले तिम्रो गति छेकेकै हुन्')), 'Note contains verbatim poem stanza 4');
assert(note?.sections.length === 5, `Note has exactly 5 sections (actual: ${note?.sections.length})`);
assert(note?.mainThemes.length === 5, `Note has exactly 5 main themes (actual: ${note?.mainThemes.length})`);
assert(note?.status === 'verified', 'Note status is verified');

// 3. Solved Questions Verification
const questions = dataStore.getQuestions({ chapterId: 'g11-nep-p01', subjectId: 'g11-nep' });
assert(questions.length === 23, `Lesson 1 has exactly 23 solved questions (actual: ${questions.length})`);

const sections = dataStore.getQuestionSectionsByChapter('g11-nep-p01');
const sectionMap = new Map(sections.map((s) => [s.sectionName, s.count]));
assert(sectionMap.get('शब्दभण्डार') === 3, `Section "शब्दभण्डार" has 3 questions (actual: ${sectionMap.get('शब्दभण्डार')})`);
assert(sectionMap.get('बोध र अभिव्यक्ति') === 10, `Section "बोध र अभिव्यक्ति" has 10 questions (actual: ${sectionMap.get('बोध र अभिव्यक्ति')})`);
assert(sectionMap.get('व्याकरण') === 10, `Section "व्याकरण" has 10 questions (actual: ${sectionMap.get('व्याकरण')})`);

const allHaveValidContent = questions.every(
  (q) => q.questionText.length > 5 && q.intermediateSteps.length > 0 && q.finalAnswer.length > 5 && q.status === 'verified'
);
assert(allHaveValidContent, 'All 23 questions have valid questionText, intermediateSteps, finalAnswer, and verified status');

// 4. Important Questions Verification
const iqList = dataStore.getImportantQuestions({ chapterId: 'g11-nep-p01', subjectId: 'g11-nep' });
assert(iqList.length === 3, `Lesson 1 has exactly 3 important questions (actual: ${iqList.length})`);

// 5. Search Verification
const searchPoem = dataStore.search('वीर पुर्खा');
assert(searchPoem.some((r) => r.id === 'note-g11-nep-p01'), 'Search for "वीर पुर्खा" returns Lesson 1 note');

const searchAuthor = dataStore.search('वासुदेव त्रिपाठी');
assert(searchAuthor.some((r) => r.id === 'note-g11-nep-p01'), 'Search for "वासुदेव त्रिपाठी" returns Lesson 1 note');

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
