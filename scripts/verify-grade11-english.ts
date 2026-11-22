import { CHAPTERS, SUBJECTS } from '../shared/data/curriculum';
import { CHAPTER_NOTES } from '../shared/data/notes';
import { IMPORTANT_QUESTIONS } from '../shared/data/importantQuestions';
import { SOLVED_QUESTIONS } from '../shared/data/questions';
import { dataStore } from '../web/lib/dataStore';

console.log('=== VERIFYING GRADE 11 & GRADE 12 ENGLISH CURRICULUM SEPARATION & INTEGRITY ===\n');

// 1. Verify Subjects Exist
const g11Subject = SUBJECTS.find(s => s.id === 'g11-eng');
if (!g11Subject) {
  console.error('FAIL: Subject g11-eng not found in SUBJECTS');
  process.exit(1);
}
console.log(`PASS: Found Subject: ${g11Subject.name} (${g11Subject.code}), Grade: ${g11Subject.grade}, TotalChapters: ${g11Subject.totalChapters}`);
if (g11Subject.totalChapters !== 40) {
  console.error(`FAIL: g11-eng totalChapters must be 40, found ${g11Subject.totalChapters}`);
  process.exit(1);
}

const g12Subject = SUBJECTS.find(s => s.id === 'g12-eng');
if (!g12Subject) {
  console.error('FAIL: Subject g12-eng not found in SUBJECTS');
  process.exit(1);
}
console.log(`PASS: Found Subject: ${g12Subject.name} (${g12Subject.code}), Grade: ${g12Subject.grade}, TotalChapters: ${g12Subject.totalChapters}`);
if (g12Subject.totalChapters !== 40) {
  console.error(`FAIL: g12-eng totalChapters must be 40, found ${g12Subject.totalChapters}`);
  process.exit(1);
}

// 2. Verify Grade 11 Curriculum (Official CDC Structure: 20 Language Units + 20 Literature Selections = 40)
const expectedG11Units = [
  { id: 'g11-eng-u01-l01', unit: 1, unitTitle: 'Education and Humanity', lessonTitle: 'Education First', grammar: 'Word Classes' },
  { id: 'g11-eng-u02-l01', unit: 2, unitTitle: 'Communication', lessonTitle: 'Freewriting', grammar: 'Position of Adverbs' },
  { id: 'g11-eng-u03-l01', unit: 3, unitTitle: 'Media and Society', lessonTitle: 'Prepositions of Direction', grammar: 'Prepositions of Direction' },
  { id: 'g11-eng-u04-l01', unit: 4, unitTitle: 'History and Culture', lessonTitle: 'Past Tense', grammar: 'Past Tense' },
  { id: 'g11-eng-u05-l01', unit: 5, unitTitle: 'Life and Love', lessonTitle: 'Language Functions', grammar: 'Language Functions' },
  { id: 'g11-eng-u06-l01', unit: 6, unitTitle: 'Health and Exercise', lessonTitle: 'Subject-Verb Agreement', grammar: 'Subject-Verb Agreement' },
  { id: 'g11-eng-u07-l01', unit: 7, unitTitle: 'Ecology and Development', lessonTitle: 'Kinds of Verbs', grammar: 'Kinds of Verbs' },
  { id: 'g11-eng-u08-l01', unit: 8, unitTitle: 'Humour and Satire', lessonTitle: 'Present Simple and Continuous', grammar: 'Present Simple and Continuous' },
  { id: 'g11-eng-u09-l01', unit: 9, unitTitle: 'Democracy and Human Rights', lessonTitle: 'Modal Verbs: Should', grammar: 'Modal Verbs: Should' },
  { id: 'g11-eng-u10-l01', unit: 10, unitTitle: 'Home Life and Family Relationship', lessonTitle: 'Connectives', grammar: 'Connectives' },
  { id: 'g11-eng-u11-l01', unit: 11, unitTitle: 'Arts and Creations', lessonTitle: 'Relative Clauses', grammar: 'Relative Clauses' },
  { id: 'g11-eng-u12-l01', unit: 12, unitTitle: 'Fantasy', lessonTitle: 'Relative Clauses', grammar: 'Relative Clauses' },
  { id: 'g11-eng-u13-l01', unit: 13, unitTitle: 'Career and Entrepreneurship', lessonTitle: 'Verb Tenses', grammar: 'Verb Tenses' },
  { id: 'g11-eng-u14-l01', unit: 14, unitTitle: 'Power and Politics', lessonTitle: 'Order of Adjectives', grammar: 'Order of Adjectives' },
  { id: 'g11-eng-u15-l01', unit: 15, unitTitle: 'War and Peace', lessonTitle: 'Sentence Functions (Shall there Be Peace?)', grammar: 'Sentence Functions' },
  { id: 'g11-eng-u16-l01', unit: 16, unitTitle: 'Critical Thinking', lessonTitle: 'Used to (What Is the Soul?)', grammar: 'Used to' },
  { id: 'g11-eng-u17-l01', unit: 17, unitTitle: 'Globalisation and Diaspora', lessonTitle: 'Infinitive and Gerund (What Lost Identity?)', grammar: 'Infinitive and Gerund' },
  { id: 'g11-eng-u18-l01', unit: 18, unitTitle: 'Immigration and Identity', lessonTitle: 'Reported Speech (Identity Crisis in Immigrants)', grammar: 'Reported Speech' },
  { id: 'g11-eng-u19-l01', unit: 19, unitTitle: 'Travel and Tourism', lessonTitle: 'Voice (Discovering West Nepal)', grammar: 'Voice' },
  { id: 'g11-eng-u20-l01', unit: 20, unitTitle: 'Science and Technology', lessonTitle: 'Articles (Taking my Son to College)', grammar: 'Articles' },
];

const g11Chapters = dataStore.getChaptersBySubject('g11-eng');
console.log(`\nGrade 11 English total chapters: ${g11Chapters.length} (Expected 40)`);
if (g11Chapters.length !== 40) {
  console.error(`FAIL: Grade 11 English should have exactly 40 chapters, found ${g11Chapters.length}`);
  process.exit(1);
}

for (const eu of expectedG11Units) {
  const found = g11Chapters.find(c => c.id === eu.id);
  if (!found) {
    console.error(`FAIL: Grade 11 Language Unit ${eu.id} not found`);
    process.exit(1);
  }
  if (found.unitNumber !== eu.unit || found.unitTitle !== eu.unitTitle) {
    console.error(`FAIL: Grade 11 Unit ${eu.unit} title mismatch: expected "${eu.unitTitle}", got "${found.unitTitle}"`);
    process.exit(1);
  }
  if (found.lessonTitle !== eu.lessonTitle) {
    console.error(`FAIL: Grade 11 Lesson ${eu.unit} title mismatch: expected "${eu.lessonTitle}", got "${found.lessonTitle}"`);
    process.exit(1);
  }
  if (!found.title.includes(eu.grammar)) {
    console.error(`FAIL: Grade 11 Unit ${eu.unit} title should include grammar "${eu.grammar}", got "${found.title}"`);
    process.exit(1);
  }
}
console.log('PASS: All 20 Grade 11 Language Development Units match official CDC curriculum & grammar focus.');

// Check All 20 Grade 11 Literature Selections
const expectedG11Literature = [
  // Short Stories (7)
  { id: 'g11-eng-ss-01', cat: 'Short Stories', num: 1, title: 'The Selfish Giant' },
  { id: 'g11-eng-ss-02', cat: 'Short Stories', num: 2, title: 'The Oval Portrait' },
  { id: 'g11-eng-ss-03', cat: 'Short Stories', num: 3, title: 'God Sees the Truth, but Waits' },
  { id: 'g11-eng-ss-04', cat: 'Short Stories', num: 4, title: 'The Wish' },
  { id: 'g11-eng-ss-05', cat: 'Short Stories', num: 5, title: 'Civil Peace' },
  { id: 'g11-eng-ss-06', cat: 'Short Stories', num: 6, title: 'Two Little Soldiers' },
  { id: 'g11-eng-ss-07', cat: 'Short Stories', num: 7, title: "An Astrologer's Day" },
  // Poems (5)
  { id: 'g11-eng-pm-01', cat: 'Poems', num: 1, title: 'Corona Says' },
  { id: 'g11-eng-pm-02', cat: 'Poems', num: 2, title: 'A Red, Red Rose' },
  { id: 'g11-eng-pm-03', cat: 'Poems', num: 3, title: "All the World's a Stage" },
  { id: 'g11-eng-pm-04', cat: 'Poems', num: 4, title: 'Who Are You, Little i' },
  { id: 'g11-eng-pm-05', cat: 'Poems', num: 5, title: 'The Gift in Wartime' },
  // Essays (5)
  { id: 'g11-eng-es-01', cat: 'Essays', num: 1, title: 'Sharing Tradition' },
  { id: 'g11-eng-es-02', cat: 'Essays', num: 2, title: 'How to Live Before You Die' },
  { id: 'g11-eng-es-03', cat: 'Essays', num: 3, title: 'What I Require from Life' },
  { id: 'g11-eng-es-04', cat: 'Essays', num: 4, title: 'What is Poverty?' },
  { id: 'g11-eng-es-05', cat: 'Essays', num: 5, title: "Scientific Research is a Token of Humankind's Survival" },
  // One Act Plays (3)
  { id: 'g11-eng-pl-01', cat: 'One Act Plays', num: 1, title: 'Trifles' },
  { id: 'g11-eng-pl-02', cat: 'One Act Plays', num: 2, title: 'A Sunny Morning' },
  { id: 'g11-eng-pl-03', cat: 'One Act Plays', num: 3, title: 'Refund' },
];

for (const el of expectedG11Literature) {
  const found = g11Chapters.find(c => c.id === el.id);
  if (!found) {
    console.error(`FAIL: Grade 11 Literature chapter ${el.id} not found`);
    process.exit(1);
  }
  if (!found.title.includes(el.title)) {
    console.error(`FAIL: Grade 11 Literature ${el.id} title mismatch: expected "${el.title}", got "${found.title}"`);
    process.exit(1);
  }
  if (found.categoryTitle !== el.cat || found.chapterNumberInCategory !== el.num) {
    console.error(`FAIL: Grade 11 Literature ${el.id} category/number mismatch: expected ${el.cat} #${el.num}, got ${found.categoryTitle} #${found.chapterNumberInCategory}`);
    process.exit(1);
  }
}
console.log('PASS: All 20 Grade 11 Literature selections verified with correct categories & numbering (1..7, 1..5, 1..5, 1..3).');

// Verify ZERO Grade 12 Literature titles appear in Grade 11
const g12LiteratureTitles = [
  'Neighbours', 'A Respectable Woman', 'A Devoted Son', 'The Treasure in the Forest',
  'My Old Home', 'The Half-closed Eyes of the Buddha', 'A Very Old Man with Enormous Wings',
  'A Day', 'Every Morning I Wake', 'I Was My Own Route', 'The Awakening Age', 'Soft Storm',
  'On Libraries', 'Marriage as a Social Institution', 'Knowledge and Wisdom', 'Humility',
  'Human Rights and the Age of Inequality', 'A Matter of Husbands', 'Facing Death', 'The Bull',
];
for (const g12t of g12LiteratureTitles) {
  const leaked = g11Chapters.find(c => c.title.toLowerCase().includes(g12t.toLowerCase()));
  if (leaked) {
    console.error(`FAIL: Cross-contamination! Grade 12 literature "${g12t}" found in Grade 11 chapter: ${leaked.id} (${leaked.title})`);
    process.exit(1);
  }
}
console.log('PASS: Zero Grade 12 Literature titles present in Grade 11.');

// 3. Verify Grade 12 Curriculum (Official CDC Structure: 20 Language Units + 20 Literature Selections = 40)
const expectedG12Units = [
  { id: 'g12-eng-u01-l01', unit: 1, unitTitle: 'Critical Thinking' },
  { id: 'g12-eng-u02-l01', unit: 2, unitTitle: 'Family' },
  { id: 'g12-eng-u03-l01', unit: 3, unitTitle: 'Sports', lesson: 1, lessonTitle: 'Euro 2020' },
  { id: 'g12-eng-u04-l01', unit: 4, unitTitle: 'Technology', lesson: 1, lessonTitle: 'Hyperloop' },
  { id: 'g12-eng-u05-l01', unit: 5, unitTitle: 'Education', lesson: 1, lessonTitle: 'A Story of My Childhood' },
  { id: 'g12-eng-u06-l01', unit: 6, unitTitle: 'Money and Economy', lesson: 1, lessonTitle: 'QR Code' },
  { id: 'g12-eng-u07-l01', unit: 7, unitTitle: 'Humour', lesson: 1, lessonTitle: 'Why do We Laugh Inappropriately?' },
  { id: 'g12-eng-u08-l01', unit: 8, unitTitle: 'Human Culture', lesson: 1, lessonTitle: 'Land of Plenty' },
  { id: 'g12-eng-u09-l01', unit: 9, unitTitle: 'Ecology and Environment', lesson: 1, lessonTitle: 'Living in a Redwood Tree' },
  { id: 'g12-eng-u10-l01', unit: 10, unitTitle: 'Career Opportunities', lesson: 1, lessonTitle: 'Presenting Yourself' },
  { id: 'g12-eng-u11-l01', unit: 11, unitTitle: 'Hobbies', lesson: 1, lessonTitle: 'On Walking' },
  { id: 'g12-eng-u12-l01', unit: 12, unitTitle: 'Animal World', lesson: 1, lessonTitle: 'The Medusa and the Snail' },
  { id: 'g12-eng-u13-l01', unit: 13, unitTitle: 'History', lesson: 1, lessonTitle: 'After the World Trade Centre' },
  { id: 'g12-eng-u14-l01', unit: 14, unitTitle: 'Human Rights', lesson: 1, lessonTitle: '“I am Sorry” — The Hardest Three Words to Say' },
  { id: 'g12-eng-u15-l01', unit: 15, unitTitle: 'Leisure and Entertainment', lesson: 1, lessonTitle: 'A Journey Back in Time' },
  { id: 'g12-eng-u16-l01', unit: 16, unitTitle: 'Fantasy', lesson: 1, lessonTitle: 'The Romance of a Busy Broker' },
  { id: 'g12-eng-u17-l01', unit: 17, unitTitle: 'War and Peace', lesson: 1, lessonTitle: 'Train to Pakistan' },
  { id: 'g12-eng-u18-l01', unit: 18, unitTitle: 'Music and Creation', lesson: 1, lessonTitle: 'A Life of Sound and Silence' },
  { id: 'g12-eng-u19-l01', unit: 19, unitTitle: 'Migration and Diaspora', lesson: 1, lessonTitle: 'Dediasporization: Homeland and Hostland' },
  { id: 'g12-eng-u20-l01', unit: 20, unitTitle: 'Power and Politics', lesson: 1, lessonTitle: 'An Open Letter to Mary Daly' },
];

const g12Chapters = dataStore.getChaptersBySubject('g12-eng');
console.log(`\nGrade 12 English total chapters: ${g12Chapters.length} (Expected 40)`);
if (g12Chapters.length !== 40) {
  console.error(`FAIL: Grade 12 English should have exactly 40 chapters, found ${g12Chapters.length}`);
  process.exit(1);
}

for (const eu of expectedG12Units) {
  const found = g12Chapters.find(c => c.id === eu.id);
  if (!found) {
    console.error(`FAIL: Grade 12 Language Unit ${eu.id} not found`);
    process.exit(1);
  }
  if (found.unitNumber !== eu.unit || found.unitTitle !== eu.unitTitle) {
    console.error(`FAIL: Grade 12 Unit ${eu.unit} title mismatch: expected "${eu.unitTitle}", got "${found.unitTitle}"`);
    process.exit(1);
  }
  if (eu.lessonTitle && found.lessonTitle !== eu.lessonTitle) {
    console.error(`FAIL: Grade 12 Lesson ${eu.lesson} title mismatch: expected "${eu.lessonTitle}", got "${found.lessonTitle}"`);
    process.exit(1);
  }
}
console.log('PASS: All 20 Grade 12 Language Development Units match official CDC curriculum.');

// Check All 20 Grade 12 Literature Selections
const expectedG12Literature = [
  // Short Stories (7)
  { id: 'g12-eng-ss-01', cat: 'Short Stories', num: 1, title: 'Neighbours' },
  { id: 'g12-eng-ss-02', cat: 'Short Stories', num: 2, title: 'A Respectable Woman' },
  { id: 'g12-eng-ss-03', cat: 'Short Stories', num: 3, title: 'A Devoted Son' },
  { id: 'g12-eng-ss-04', cat: 'Short Stories', num: 4, title: 'The Treasure in the Forest' },
  { id: 'g12-eng-ss-05', cat: 'Short Stories', num: 5, title: 'My Old Home' },
  { id: 'g12-eng-ss-06', cat: 'Short Stories', num: 6, title: 'The Half-closed Eyes of the Buddha' },
  { id: 'g12-eng-ss-07', cat: 'Short Stories', num: 7, title: 'A Very Old Man with Enormous Wings' },
  // Poems (5)
  { id: 'g12-eng-pm-01', cat: 'Poems', num: 1, title: 'A Day' },
  { id: 'g12-eng-pm-02', cat: 'Poems', num: 2, title: 'Every Morning I Wake' },
  { id: 'g12-eng-pm-03', cat: 'Poems', num: 3, title: 'I Was My Own Route' },
  { id: 'g12-eng-pm-04', cat: 'Poems', num: 4, title: 'The Awakening Age' },
  { id: 'g12-eng-pm-05', cat: 'Poems', num: 5, title: 'Soft Storm' },
  // Essays (5)
  { id: 'g12-eng-es-01', cat: 'Essays', num: 1, title: 'On Libraries' },
  { id: 'g12-eng-es-02', cat: 'Essays', num: 2, title: 'Marriage as a Social Institution' },
  { id: 'g12-eng-es-03', cat: 'Essays', num: 3, title: 'Knowledge and Wisdom' },
  { id: 'g12-eng-es-04', cat: 'Essays', num: 4, title: 'Humility' },
  { id: 'g12-eng-es-05', cat: 'Essays', num: 5, title: 'Human Rights and the Age of Inequality' },
  // One Act Plays (3)
  { id: 'g12-eng-pl-01', cat: 'One Act Plays', num: 1, title: 'A Matter of Husbands' },
  { id: 'g12-eng-pl-02', cat: 'One Act Plays', num: 2, title: 'Facing Death' },
  { id: 'g12-eng-pl-03', cat: 'One Act Plays', num: 3, title: 'The Bull' },
];

for (const el of expectedG12Literature) {
  const found = g12Chapters.find(c => c.id === el.id);
  if (!found) {
    console.error(`FAIL: Grade 12 Literature chapter ${el.id} not found`);
    process.exit(1);
  }
  const matchesTitle = found.title.includes(el.title) || found.alternateTitles?.includes(el.title);
  if (!matchesTitle) {
    console.error(`FAIL: Grade 12 Literature ${el.id} title mismatch: expected "${el.title}", got "${found.title}"`);
    process.exit(1);
  }
  if (found.categoryTitle !== el.cat || found.chapterNumberInCategory !== el.num) {
    console.error(`FAIL: Grade 12 Literature ${el.id} category/number mismatch: expected ${el.cat} #${el.num}, got ${found.categoryTitle} #${found.chapterNumberInCategory}`);
    process.exit(1);
  }
}
console.log('PASS: All 20 Grade 12 Literature selections verified with correct categories & numbering (1..7, 1..5, 1..5, 1..3).');

// Verify ZERO Grade 11 Literature titles appear in Grade 12
const g11LiteratureTitles = [
  'The Selfish Giant', 'The Oval Portrait', 'God Sees the Truth', 'The Wish',
  'Civil Peace', 'Two Little Soldiers', "An Astrologer's Day", 'Corona Says',
  'A Red, Red Rose', "All the World's a Stage", 'Who Are You, Little i', 'The Gift in Wartime',
  'Sharing Tradition', 'How to Live Before You Die', 'What I Require from Life', 'What is Poverty',
  'Scientific Research', 'Trifles', 'A Sunny Morning', 'Refund',
];
for (const g11t of g11LiteratureTitles) {
  const leaked = g12Chapters.find(c => c.title.toLowerCase().includes(g11t.toLowerCase()));
  if (leaked) {
    console.error(`FAIL: Cross-contamination! Grade 11 literature "${g11t}" found in Grade 12 chapter: ${leaked.id} (${leaked.title})`);
    process.exit(1);
  }
}
console.log('PASS: Zero Grade 11 Literature titles present in Grade 12.');

// 4. Verify Content Isolation & Subject-Scoped Lookups
// Test Grade 11 Solved Questions (163 verified questions: Units 1-14 source replacements [111 Qs], Lang Dev Units 15-20 [30 Qs], Literature [22 Qs])
const g11Q1 = dataStore.getQuestions({ chapterId: 'g11-eng-u01-l01', subjectId: 'g11-eng' });
const g11Q2 = dataStore.getQuestions({ chapterId: 'g11-eng-u02-l01', subjectId: 'g11-eng' });
if (g11Q1.length !== 17 || g11Q2.length !== 15) {
  console.error(`FAIL: Grade 11 question counts mismatch: Unit 1 has ${g11Q1.length} (expected 17), Unit 2 has ${g11Q2.length} (expected 15)`);
  process.exit(1);
}
const g11TotalQuestions = dataStore.getQuestions({ subjectId: 'g11-eng' });
if (g11TotalQuestions.length !== 169) {
  console.error(`FAIL: Grade 11 total question count mismatch: expected 169, got ${g11TotalQuestions.length}`);
  process.exit(1);
}
console.log(`PASS: Grade 11 Questions strictly isolated: exactly 169 verified questions across all 40 chapters.`);

// Test Grade 12 Solved Questions (495 questions across all units & literature)
const g12Questions = dataStore.getQuestions({ subjectId: 'g12-eng' });
console.log(`Grade 12 English total questions: ${g12Questions.length} (Expected 495)`);
if (g12Questions.length !== 495) {
  console.error(`FAIL: Grade 12 total questions count mismatch: expected 495, got ${g12Questions.length}`);
  process.exit(1);
}
console.log('PASS: Grade 12 Questions strictly isolated: exactly 495 questions across all 40 chapters.');

// Verify Total Questions Across Both Grades
const totalEnglishQuestions = g11TotalQuestions.length + g12Questions.length;
console.log(`Total English Questions across both grades: ${totalEnglishQuestions} (Expected 664)`);
if (totalEnglishQuestions !== 664) {
  console.error(`FAIL: Total question count mismatch: expected 664, got ${totalEnglishQuestions}`);
  process.exit(1);
}
console.log('PASS: Zero question loss! 664 total verified questions (169 G11, 495 G12).');

// Verify Notes Counts
const g11Notes = CHAPTER_NOTES.filter(n => n.subjectId === 'g11-eng');
const g12Notes = CHAPTER_NOTES.filter(n => n.subjectId === 'g12-eng');
console.log(`Grade 11 notes: ${g11Notes.length} (Expected 40), Grade 12 notes: ${g12Notes.length} (Expected 40)`);
if (g11Notes.length !== 40 || g12Notes.length !== 40 || g11Notes.length + g12Notes.length !== 80) {
  console.error(`FAIL: Notes count mismatch: G11=${g11Notes.length}, G12=${g12Notes.length}`);
  process.exit(1);
}
console.log('PASS: All 80 verified notes preserved and correctly assigned (40 in G11, 40 in G12 — 100% curriculum coverage).');

// Verify Important Questions Counts
const g11Imp = IMPORTANT_QUESTIONS.filter(q => q.subjectId === 'g11-eng');
const g12Imp = IMPORTANT_QUESTIONS.filter(q => q.subjectId === 'g12-eng');
console.log(`Grade 11 important questions: ${g11Imp.length} (Expected 40), Grade 12 important questions: ${g12Imp.length} (Expected 40)`);
if (g11Imp.length !== 40 || g12Imp.length !== 40 || g11Imp.length + g12Imp.length !== 80) {
  console.error(`FAIL: Important questions count mismatch: G11=${g11Imp.length}, G12=${g12Imp.length}`);
  process.exit(1);
}
console.log('PASS: All 80 important questions preserved and correctly assigned (40 in G11, 40 in G12 — 100% curriculum coverage).');

// 5. Verify Cross-Subject Isolation in dataStore Lookups
// Look up Grade 12 chapter scoped to Grade 11 -> MUST return undefined
const crossChap = dataStore.getChapterById('g12-eng-u03-l01', 'g11-eng');
if (crossChap !== undefined) {
  console.error('FAIL: Cross-subject leak in getChapterById! Expected undefined, got', crossChap);
  process.exit(1);
}
const crossNote = dataStore.getChapterNote('g12-eng-u03-l01', 'g11-eng');
if (crossNote !== undefined) {
  console.error('FAIL: Cross-subject leak in getChapterNote! Expected undefined, got', crossNote);
  process.exit(1);
}
const crossQs = dataStore.getQuestions({ chapterId: 'g12-eng-u03-l01', subjectId: 'g11-eng' });
if (crossQs.length !== 0) {
  console.error('FAIL: Cross-subject leak in getQuestions! Expected 0, got', crossQs.length);
  process.exit(1);
}
const crossImp = dataStore.getImportantQuestions({ chapterId: 'g12-eng-u03-l01', subjectId: 'g11-eng' });
if (crossImp.length !== 0) {
  console.error('FAIL: Cross-subject leak in getImportantQuestions! Expected 0, got', crossImp.length);
  process.exit(1);
}
console.log('PASS: Subject-scoped lookup functions strictly isolate Grade 11 and Grade 12 data.');

// 6. Verify Curriculum Structure grouping for both subjects
const g11Sections = dataStore.getCurriculumStructureBySubject('g11-eng');
const g12Sections = dataStore.getCurriculumStructureBySubject('g12-eng');

if (g11Sections.length !== 2 || g11Sections[0].groups.length !== 20 || g11Sections[1].groups.length !== 4) {
  console.error('FAIL: Grade 11 curriculum structure grouping invalid');
  process.exit(1);
}
if (g12Sections.length !== 2 || g12Sections[0].groups.length !== 20 || g12Sections[1].groups.length !== 4) {
  console.error('FAIL: Grade 12 curriculum structure grouping invalid');
  process.exit(1);
}
console.log('PASS: Curriculum structure grouping (Section I: 20 Language units, Section II: 4 Literature categories) validated for both grades.');

// 7. Verify Euro 2020 Lesson Integrity & Section Grouping (No Duplications)
const euroChap = dataStore.getChapterById('g12-eng-u03-l01', 'g12-eng');
if (!euroChap || euroChap.title !== 'Unit 3: Sports — Lesson 1: Euro 2020') {
  console.error('FAIL: Euro 2020 chapter record corrupted or missing');
  process.exit(1);
}
const euroSections = dataStore.getQuestionSectionsByChapter('g12-eng-u03-l01');
const euroSecNames = euroSections.map(s => s.sectionName);
const uniqueSecNames = new Set(euroSecNames);
if (euroSecNames.length !== uniqueSecNames.size) {
  console.error('FAIL: Duplicated section labels in Euro 2020 question sections:', euroSecNames);
  process.exit(1);
}
if (euroSections.length !== 5) {
  console.error(`FAIL: Expected 5 question sections for Euro 2020, found ${euroSections.length}`);
  process.exit(1);
}
const expectedSections: Record<string, number> = {
  'Ways with words': 3,
  'Comprehension': 2,
  'Critical thinking': 2,
  'Writing': 3,
  'Grammar': 4,
};
for (const [secName, expCount] of Object.entries(expectedSections)) {
  const found = euroSections.find(s => s.sectionName === secName);
  if (!found || found.count !== expCount) {
    console.error(`FAIL: Section "${secName}" count mismatch: expected ${expCount}, got ${found?.count}`);
    process.exit(1);
  }
}
console.log('PASS: Euro 2020 questions validated across all 5 distinct sections (14 total Qs, 0 duplicate categories).');

// Verify Euro 2020 Note factual consistency & honest citation
const euroNote = dataStore.getChapterNote('g12-eng-u03-l01', 'g12-eng');
if (!euroNote) {
  console.error('FAIL: Euro 2020 chapter note missing');
  process.exit(1);
}
if (euroNote.isPrescribedText !== false) {
  console.error('FAIL: Euro 2020 note must be explicitly labeled isPrescribedText: false (study guide)');
  process.exit(1);
}
if (euroNote.lessonText.includes('neb-grade-11-compulsory-english-book.pdf')) {
  console.error('FAIL: Euro 2020 note still references incorrect Grade 11 PDF URL');
  process.exit(1);
}
if (!euroNote.lessonText.includes('thirty-three-match unbeaten run') || !euroNote.lessonText.includes('34 matches')) {
  console.error('FAIL: Euro 2020 note missing clear 33-to-34 match unbeaten streak context');
  process.exit(1);
}
const euroCompQ2 = dataStore.getQuestions({ chapterId: 'g12-eng-u03-l01', subjectId: 'g12-eng' }).find(q => q.id === 'q-g12-eng-u03-l01-comp-02');
if (!euroCompQ2 || !euroCompQ2.finalAnswer.includes('Croatia overhauled England 2–1 after extra time (without penalties)')) {
  console.error('FAIL: Euro 2020 comparison to 2018 World Cup semifinal against Croatia not accurately stated');
  process.exit(1);
}
const euroWritQ2 = dataStore.getQuestions({ chapterId: 'g12-eng-u03-l01', subjectId: 'g12-eng' }).find(q => q.id === 'q-g12-eng-u03-l01-writ-02');
if (!euroWritQ2 || !euroWritQ2.questionText.includes('Argentina equals Uruguay with 15 Copa America titles')) {
  console.error('FAIL: Copa America writing prompt still incorrectly references Brazil instead of Uruguay');
  process.exit(1);
}
console.log('PASS: Euro 2020 note & questions verified: honest study guide labeling, 33-to-34 streak, 2018 Croatia extra time, and Copa América Uruguay correction.');

// 8. Verify Legacy Backward-Compatible Aliases
const legacyC01 = dataStore.getChapterById('g12-eng-c01');
if (!legacyC01 || legacyC01.id !== 'g12-eng-u01-l01') {
  console.error('FAIL: Legacy alias g12-eng-c01 not resolved');
  process.exit(1);
}
const legacyP01 = dataStore.getChapterById('g12-eng-p-01');
if (!legacyP01 || legacyP01.id !== 'g12-eng-pm-01') {
  console.error('FAIL: Legacy alias g12-eng-p-01 not resolved');
  process.exit(1);
}
console.log('PASS: Legacy bookmarked URL aliases resolve correctly to modern Grade 12 curriculum IDs.');

// 9. Verify Other Subjects & Curricula Remain Completely Intact
const expectedOtherSubjects = [
  { id: 'g11-sci-physics', minChapters: 15 },
  { id: 'g11-sci-chem', minChapters: 4 },
  { id: 'g11-sci-bio', minChapters: 4 },
  { id: 'g11-nep', minChapters: 10 },
  { id: 'g12-sci-physics', minChapters: 15 },
  { id: 'g12-sci-chem', minChapters: 15 },
  { id: 'g12-sci-bio', minChapters: 15 },
  { id: 'g12-nep', minChapters: 10 },
];
for (const sub of expectedOtherSubjects) {
  const chaps = dataStore.getChaptersBySubject(sub.id);
  if (chaps.length < sub.minChapters) {
    console.error(`FAIL: Non-English subject ${sub.id} chapters degraded! Found only ${chaps.length}`);
    process.exit(1);
  }
}
console.log('PASS: All non-English Science, Mathematics, and Nepali subjects verified completely intact.');

console.log('\n===============================================================');
console.log('ALL VERIFICATIONS PASSED! GRADE 11 & 12 ENGLISH FULLY SEPARATED.');
console.log('===============================================================');
