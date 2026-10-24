import { SUBJECTS, CHAPTERS } from '../shared/data/curriculum';
import { CHAPTER_NOTES } from '../shared/data/notes';
import { SOLVED_QUESTIONS } from '../shared/data/questions';
import { IMPORTANT_QUESTIONS } from '../shared/data/importantQuestions';

console.log('=== G11 NEPALI ===');
const g11NepChaps = CHAPTERS.filter(c => c.subjectId === 'g11-nep');
console.log('Chapters count:', g11NepChaps.length);
for (const c of g11NepChaps) {
  const notes = CHAPTER_NOTES.filter(n => n.chapterId === c.id);
  const qs = SOLVED_QUESTIONS.filter(q => q.chapterId === c.id);
  const imp = IMPORTANT_QUESTIONS.filter(q => q.chapterId === c.id);
  console.log('  Ch ' + c.number + ': ' + c.title + ' [' + c.id + '] -> Notes: ' + notes.length + ', Qs: ' + qs.length + ', Imp: ' + imp.length);
  qs.forEach(q => console.log('     * Q: ' + q.questionText.slice(0, 70)));
}

console.log('\n=== G12 NEPALI ===');
const g12NepChaps = CHAPTERS.filter(c => c.subjectId === 'g12-nep');
console.log('Chapters count:', g12NepChaps.length);
for (const c of g12NepChaps) {
  const notes = CHAPTER_NOTES.filter(n => n.chapterId === c.id);
  const qs = SOLVED_QUESTIONS.filter(q => q.chapterId === c.id);
  const imp = IMPORTANT_QUESTIONS.filter(q => q.chapterId === c.id);
  console.log('  Ch ' + c.number + ': ' + c.title + ' [' + c.id + '] -> Notes: ' + notes.length + ', Qs: ' + qs.length + ', Imp: ' + imp.length);
  qs.forEach(q => console.log('     * Q: ' + q.questionText.slice(0, 70)));
}
