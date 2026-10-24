import { GRADE11_ENGLISH_CHAPTERS } from '../shared/data/grade11EnglishCurriculum';
import { GRADE11_ENGLISH_QUESTIONS } from '../shared/data/grade11EnglishQuestions';
import { GRADE11_ENGLISH_NOTES } from '../shared/data/grade11EnglishNotes';
import { GRADE11_ENGLISH_IMPORTANT_QUESTIONS } from '../shared/data/grade11EnglishImportantQuestions';

console.log('================================================================');
console.log('TESTING REPRESENTATIVE GRADE 11 ENGLISH LESSONS');
console.log('================================================================\n');

const representativeLessonIds = [
  { id: 'g11-eng-u01-l01', type: 'Reading/Communication (Beginning)', title: 'Unit 1: Education First' },
  { id: 'g11-eng-u02-l01', type: 'Reading/Communication', title: 'Unit 2: Freewriting' },
  { id: 'g11-eng-u10-l01', type: 'Reading/Communication (Middle)', title: 'Unit 10: Presenting Yourself' },
  { id: 'g11-eng-u20-l01', type: 'Reading/Communication (End)', title: 'Unit 20: An Open Letter to Mary Daly' },
  { id: 'g11-eng-ss-01', type: 'Short Story', title: 'Short Story 1: Neighbours' },
  { id: 'g11-eng-ss-03', type: 'Short Story', title: 'Short Story 3: A Devoted Son' },
  { id: 'g11-eng-p-01', type: 'Poem', title: 'Poem 1: A Day' },
  { id: 'g11-eng-p-02', type: 'Poem', title: 'Poem 2: Every Morning I Wake' },
  { id: 'g11-eng-p-03', type: 'Poem', title: 'Poem 3: I Was My Own Route' },
  { id: 'g11-eng-es-01', type: 'Essay', title: 'Essay 1: On Libraries' },
  { id: 'g11-eng-es-02', type: 'Essay (Flagship)', title: 'Essay 2: Marriage as a Social Institution' },
];

let totalChecks = 0;
let passedChecks = 0;

function assert(condition: boolean, msg: string) {
  totalChecks++;
  if (condition) {
    passedChecks++;
    console.log(`  ✅ ${msg}`);
  } else {
    console.error(`  ❌ FAILED: ${msg}`);
  }
}

representativeLessonIds.forEach(target => {
  console.log(`\n------------------------------------------------------------`);
  console.log(`[TESTING] ${target.type}: ${target.title} (${target.id})`);
  console.log(`------------------------------------------------------------`);

  // 1. Chapter in Curriculum
  const chapter = GRADE11_ENGLISH_CHAPTERS.find(c => c.id === target.id);
  assert(!!chapter, `Chapter registered in Curriculum: ${target.id}`);
  if (chapter) {
    assert(chapter.subjectId === 'g11-eng', `Subject is 'g11-eng'`);
    assert(!!chapter.title && !!chapter.nepaliTitle, `Titles present (EN: ${chapter.title.slice(0, 30)}...)`);
  }

  // 2. Note registered
  const note = GRADE11_ENGLISH_NOTES.find(n => n.chapterId === target.id);
  assert(!!note, `Chapter study note registered (${note?.sections.length} sections)`);
  if (note) {
    assert(note.author === 'NEB Notes Preparation Team', `Author metadata truthful: '${note.author}'`);
  }

  // 3. Questions
  const questions = GRADE11_ENGLISH_QUESTIONS.filter(q => q.chapterId === target.id);
  assert(questions.length > 0, `Contains ${questions.length} questions`);

  // 4. Verify no drafting instructions in finalAnswer or intermediateSteps
  let draftingIssues = 0;
  questions.forEach(q => {
    const textToCheck = (q.finalAnswer || '') + (q.intermediateSteps?.join(' ') || '');
    if (/locate paragraph|identify his definition|enlist nock|synthesize how/i.test(textToCheck)) {
      draftingIssues++;
      console.error(`     Found drafting instruction in question ${q.id}`);
    }
    if (!q.finalAnswer || q.finalAnswer.trim().length === 0) {
      draftingIssues++;
      console.error(`     Empty answer in question ${q.id}`);
    }
  });
  assert(draftingIssues === 0, `Zero drafting instructions or empty answers found`);

  // 5. Verify Important Question
  const iq = GRADE11_ENGLISH_IMPORTANT_QUESTIONS.find(q => q.chapterId === target.id);
  assert(!!iq, `High-yield exam question registered (${iq?.id})`);
  if (iq) {
    assert(iq.frequencyLabel === 'Exam Preparation Question', `truthful label: '${iq.frequencyLabel}'`);
  }
});

console.log('\n================================================================');
console.log(`SUMMARY: ${passedChecks}/${totalChecks} checks passed cleanly!`);
console.log('================================================================\n');
