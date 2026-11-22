import { dataStore } from '../web/lib/dataStore';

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
