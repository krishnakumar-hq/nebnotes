import assert from 'node:assert/strict';
import { STATIC_EDITOR_CONTENT_RECORDS as records } from '../shared/data/editorContentCatalog.generated';
import { staticContentBody } from '../web/lib/staticContentAdoption';
import { EDITOR_SCHOOL_NOTES } from '../shared/data/editorGeneratedSchoolNotes';
import { EDITOR_STUDIO_SCHOOL_NOTES } from '../shared/data/editorGeneratedStudioSchoolNotes';
import { SOLVED_QUESTIONS } from '../shared/data/questions';
import { CHAPTERS } from '../shared/data/curriculum';

assert.equal(new Set(records.map((entry) => entry.sourceIdentifier)).size, records.length);
const physics = records.find((entry) => entry.type === 'note' && entry.record.subjectId === 'g12-sci-physics');
assert.ok(physics);
const controlledNotes = [...EDITOR_SCHOOL_NOTES, ...EDITOR_STUDIO_SCHOOL_NOTES];
assert.ok(controlledNotes.some((note) => note.id === physics.record.id));
assert.equal(staticContentBody(physics.record, 'note'), physics.record.lessonText);
const question = records.find((entry) => entry.type === 'question' && typeof entry.record.questionText === 'string');
assert.ok(question);
const before = JSON.stringify(question.record);
const body = staticContentBody(question.record, 'question');
assert.ok(body.includes(String(question.record.questionText)));
for (const step of (question.record.intermediateSteps as string[] || [])) assert.ok(body.includes(step));
assert.equal(JSON.stringify(question.record), before);
assert.ok(records.some((entry) => entry.type === 'csit-resource'));
const chapterIds = new Set(CHAPTERS.map((chapter) => chapter.id));
const eligible = records.filter((entry) => ['note', 'question'].includes(entry.type) && typeof entry.record.chapterId === 'string' && chapterIds.has(entry.record.chapterId));
assert.ok(eligible.some((entry) => entry.type === 'note'));
assert.ok(eligible.some((entry) => entry.type === 'question'));
for (const entry of eligible) {
  if (entry.type === 'note') {
    for (const note of controlledNotes.filter((note) => note.id === entry.record.id)) assert.equal(note.title, entry.record.title);
  } else {
    for (const item of SOLVED_QUESTIONS.filter((item) => item.id === entry.record.id)) assert.equal(item.questionText, entry.record.questionText);
  }
}
console.log(`PASS: ${records.length} unique source paths, Grade 12 Physics note and question conversion, original records unchanged. Registered chapter destinations: ${eligible.length}`);
