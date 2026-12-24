import { dataStore } from '../web/lib/dataStore';
import { getGrade11MathTextbookChapterForRecord } from '../shared';

console.log('=== NEB NOTES NEPAL CONTENT & DUPLICATE AUDIT ===\n');

// 1. Audit Subjects
const subjects = dataStore.getSubjects();
console.log(`Total subjects: ${subjects.length}`);
const subjectMap = new Map<string, any>();
const duplicateSubjects: any[] = [];
for (const s of subjects) {
  if (subjectMap.has(s.id)) {
    duplicateSubjects.push({ id: s.id, name: s.name });
  } else {
    subjectMap.set(s.id, s);
  }
}
console.log(`Duplicate subject IDs: ${duplicateSubjects.length}`);

// 2. Audit Chapters
const chapters = dataStore.getChapters();
console.log(`Total canonical chapters: ${chapters.length}`);

const chapterIdMap = new Map<string, any>();
const duplicateChapterIds: any[] = [];
for (const ch of chapters) {
  if (chapterIdMap.has(ch.id)) {
    duplicateChapterIds.push({ id: ch.id, title: ch.title, existing: chapterIdMap.get(ch.id) });
  } else {
    chapterIdMap.set(ch.id, { subjectId: ch.subjectId, title: ch.title });
  }
}
console.log(`Duplicate chapter IDs in CHAPTERS: ${duplicateChapterIds.length}`);
if (duplicateChapterIds.length > 0) {
  console.log('Duplicates in chapters:', duplicateChapterIds.slice(0, 10));
}

// 3. Audit Chapter Notes
const notes = dataStore.getAllNotes();
console.log(`\nTotal chapter notes: ${notes.length}`);
const noteIdMap = new Map<string, any>();
const duplicateNotes: any[] = [];
for (const n of notes) {
  if (noteIdMap.has(n.id)) {
    duplicateNotes.push({ id: n.id, title: n.title, existing: noteIdMap.get(n.id) });
  } else {
    noteIdMap.set(n.id, { chapterId: n.chapterId, title: n.title });
  }
}
console.log(`Duplicate note IDs: ${duplicateNotes.length}`);
if (duplicateNotes.length > 0) {
  console.log('Duplicates in notes:', duplicateNotes.slice(0, 10));
}

// 4. Audit Solved Questions
const questions = dataStore.getQuestions();
console.log(`\nTotal solved questions: ${questions.length}`);
const qIdMap = new Map<string, any>();
const duplicateQuestions: any[] = [];
for (const q of questions) {
  if (qIdMap.has(q.id)) {
    duplicateQuestions.push({ id: q.id, prompt: q.prompt?.slice(0, 40) });
  } else {
    qIdMap.set(q.id, q);
  }
}
console.log(`Duplicate question IDs: ${duplicateQuestions.length}`);

// 5. Audit Important Questions
const iq = dataStore.getImportantQuestions();
console.log(`\nTotal important questions: ${iq.length}`);
const iqMap = new Map<string, any>();
const duplicateIQ: any[] = [];
for (const q of iq) {
  if (iqMap.has(q.id)) {
    duplicateIQ.push({ id: q.id, title: q.title });
  } else {
    iqMap.set(q.id, q);
  }
}
console.log(`Duplicate important question IDs: ${duplicateIQ.length}`);

// 6. Audit Model Papers
const papers = dataStore.getModelPapers();
console.log(`\nTotal model papers: ${papers.length}`);
const paperMap = new Map<string, any>();
const duplicatePapers: any[] = [];
for (const p of papers) {
  if (paperMap.has(p.id)) {
    duplicatePapers.push({ id: p.id, title: p.title });
  } else {
    paperMap.set(p.id, p);
  }
}
console.log(`Duplicate model paper IDs: ${duplicatePapers.length}`);

// 7. Audit Assignments
const assignments = dataStore.getAssignments();
console.log(`\nTotal assignments: ${assignments.length}`);
const asgMap = new Map<string, any>();
const duplicateAsg: any[] = [];
for (const a of assignments) {
  if (asgMap.has(a.id)) {
    duplicateAsg.push({ id: a.id, title: a.title });
  } else {
    asgMap.set(a.id, a);
  }
}
console.log(`Duplicate assignment IDs: ${duplicateAsg.length}`);

// 8. Breakdown by grade
console.log('\n--- Curriculum Inventory by Grade ---');
for (const g of ['6', '7', '8', '9', '10', '11', '12']) {
  const gSubs = subjects.filter((s) => s.grade === g);
  const gChaps = chapters.filter((c) => gSubs.some((s) => s.id === c.subjectId));
  console.log(`Grade ${g}: ${gSubs.length} subjects, ${gChaps.length} chapters`);
}


// 9. Audit repeated maths prompts independently of question IDs. This report
// is diagnostic: repetitions are surfaced for editorial review, never deleted.
const mathSubjects = subjects.filter((subject) => /math/i.test(subject.id + ' ' + subject.name));
const mathSubjectIds = new Set(mathSubjects.map((subject) => subject.id));
const mathQuestions = questions.filter((question) => mathSubjectIds.has(question.subjectId));
const normalizedPrompt = (value: string): string => {
  const normalized = value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/\\(?:left|right|displaystyle)\b/g, '')
    .replace(/\$\$?/g, ' ')
    .replace(/\\\(/g, ' ')
    .replace(/\\\)/g, ' ')
    .replace(/\\\[/g, ' ')
    .replace(/\\\]/g, ' ')
    .trim();

  // Tokenize without dropping mathematical meaning: LaTeX commands, letters,
  // digits, signs, relations, delimiters, parentheses and grouping all survive.
  // Only whitespace and display delimiters are normalized.
  return (normalized.match(/\\[a-z]+|[\p{L}\p{N}]+|[^\s]/gu) || []).join('|');
};

const getCanonicalMathChapter = (question: (typeof mathQuestions)[number]): string =>
  question.subjectId === 'g11-sci-math'
    ? getGrade11MathTextbookChapterForRecord(question) || question.chapterId || 'unmapped'
    : question.chapterId || 'unmapped';

const promptGroupsWithinChapter = new Map<string, typeof mathQuestions>();
const promptGroupsAcrossChapters = new Map<string, typeof mathQuestions>();
const promptGroupsAcrossSubjects = new Map<string, typeof mathQuestions>();
for (const question of mathQuestions) {
  const promptKey = normalizedPrompt(question.questionText || '');
  if (promptKey.length < 24) continue;
  const chapterId = getCanonicalMathChapter(question);
  const withinChapterKey = [question.subjectId, chapterId, question.type || 'unknown', promptKey].join('|');
  const crossChapterKey = [question.subjectId, question.type || 'unknown', promptKey].join('|');
  const crossSubjectKey = [question.type || 'unknown', promptKey].join('|');
  const chapterGroup = promptGroupsWithinChapter.get(withinChapterKey) || [];
  chapterGroup.push(question);
  promptGroupsWithinChapter.set(withinChapterKey, chapterGroup);
  const crossGroup = promptGroupsAcrossChapters.get(crossChapterKey) || [];
  crossGroup.push(question);
  promptGroupsAcrossChapters.set(crossChapterKey, crossGroup);
  const crossSubjectGroup = promptGroupsAcrossSubjects.get(crossSubjectKey) || [];
  crossSubjectGroup.push(question);
  promptGroupsAcrossSubjects.set(crossSubjectKey, crossSubjectGroup);
}

const repeatedMathPromptsWithinChapter = [...promptGroupsWithinChapter.entries()]
  .filter(([, group]) => group.length > 1)
  .map(([, group]) => ({
    subjectId: group[0].subjectId,
    chapterId: getCanonicalMathChapter(group[0]),
    records: group.map((question) => ({
      id: question.id,
      exercise: question.exerciseNumber || question.curriculumRef || 'unmapped',
      question: question.questionText.slice(0, 180),
      source: question.curriculumRef || 'No curriculum reference',
    })),
  }));
const repeatedMathPromptsAcrossChapters = [...promptGroupsAcrossChapters.entries()]
  .filter(([, group]) => new Set(group.map(getCanonicalMathChapter)).size > 1)
  .map(([, group]) => ({
    subjectId: group[0].subjectId,
    chapters: [...new Set(group.map(getCanonicalMathChapter))],
    records: group.map((question) => ({
      id: question.id,
      chapterId: getCanonicalMathChapter(question),
      exercise: question.exerciseNumber || question.curriculumRef || 'unmapped',
      question: question.questionText.slice(0, 180),
    })),
  }));


const repeatedMathPromptsAcrossSubjects = [...promptGroupsAcrossSubjects.entries()]
  .filter(([, group]) => new Set(group.map((question) => question.subjectId)).size > 1)
  .map(([, group]) => ({
    subjects: [...new Set(group.map((question) => question.subjectId))],
    chapters: [...new Set(group.map(getCanonicalMathChapter))],
    records: group.map((question) => ({
      id: question.id,
      subjectId: question.subjectId,
      chapterId: getCanonicalMathChapter(question),
      exercise: question.exerciseNumber || question.curriculumRef || 'unmapped',
      question: question.questionText.slice(0, 180),
    })),
  }));

const mathQuestionsMissingSolution = mathQuestions.filter((question) =>
  !Array.isArray(question.intermediateSteps)
  || question.intermediateSteps.length === 0
  || !question.finalAnswer?.trim()
);
const mathQuestionsNeedingReview = mathQuestions.filter((question) => question.status === 'needs_review');
const mathQuestionsUnmapped = mathQuestions.filter((question) =>
  question.subjectId === 'g11-sci-math'
  && question.status !== 'needs_review'
  && !getGrade11MathTextbookChapterForRecord(question)
);
const mathSubjectsWithoutQuestions = mathSubjects.filter((subject) =>
  !mathQuestions.some((question) => question.subjectId === subject.id)
);

console.log('\n--- Cross-grade Mathematics Content Audit ---');
console.log('Mathematics subjects in catalogue: ' + (mathSubjects.map((subject) => subject.name + ' (' + subject.id + ')').join(', ') || 'none'));
console.log('Total Mathematics solved-question records: ' + mathQuestions.length);
for (const subject of mathSubjects) {
  const subjectQuestions = mathQuestions.filter((question) => question.subjectId === subject.id);
  const chapters = new Set(subjectQuestions.map(getCanonicalMathChapter));
  console.log(
    subject.id + ': ' + subjectQuestions.length + ' solved records across ' + chapters.size
    + ' chapter IDs; ' + subjectQuestions.filter((question) => question.status === 'needs_review').length
    + ' marked needs_review.',
  );
}
console.log('Mathematics records without worked steps or final answers: ' + mathQuestionsMissingSolution.length);
console.log('Grade 11 Mathematics records not mapped to a verified canonical chapter: ' + mathQuestionsUnmapped.length);
console.log('Mathematics records marked needs_review: ' + mathQuestionsNeedingReview.length);
console.log('Potential exact duplicate prompts within the same chapter (across exercises): ' + repeatedMathPromptsWithinChapter.length);
console.log('Potential exact duplicate prompts repeated across chapters: ' + repeatedMathPromptsAcrossChapters.length);
console.log('Potential exact duplicate prompts repeated across different maths subjects: ' + repeatedMathPromptsAcrossSubjects.length);
console.log('Maths subjects with no solved-question records: ' + (mathSubjectsWithoutQuestions.map((subject) => subject.id).join(', ') || 'none'));
if (mathQuestionsMissingSolution.length > 0) {
  console.log('Records missing worked steps or final answers:', mathQuestionsMissingSolution.slice(0, 30).map((question) => question.id));
}
if (mathQuestionsUnmapped.length > 0) {
  console.log('Grade 11 records needing chapter/source verification:', mathQuestionsUnmapped.slice(0, 30).map((question) => question.id));
}
if (repeatedMathPromptsWithinChapter.length > 0) {
  console.log('Repeated prompts within chapters for editorial review:', JSON.stringify(repeatedMathPromptsWithinChapter.slice(0, 30), null, 2));
}
if (repeatedMathPromptsAcrossChapters.length > 0) {
  console.log('Repeated prompts across chapters for editorial review:', JSON.stringify(repeatedMathPromptsAcrossChapters.slice(0, 30), null, 2));
}
if (repeatedMathPromptsAcrossSubjects.length > 0) {
  console.log('Repeated prompts across maths subjects for editorial review:', JSON.stringify(repeatedMathPromptsAcrossSubjects.slice(0, 30), null, 2));
}
