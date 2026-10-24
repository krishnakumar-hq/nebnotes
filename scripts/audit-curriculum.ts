import { SUBJECTS, CHAPTERS } from '../shared/data/curriculum';
import { dataStore } from '../web/lib/dataStore';

console.log('=== TOTAL SUBJECTS ===', SUBJECTS.length);
console.log('=== TOTAL CHAPTERS ===', CHAPTERS.length);

const ids = new Map<string, string>();
SUBJECTS.forEach(s => {
  if (ids.has(s.id)) {
    console.log('DUPLICATE SUBJECT ID:', s.id, s.name, 'previous:', ids.get(s.id));
  }
  ids.set(s.id, s.name);
});
console.log('Unique subjects count:', ids.size);

function filterSubjects(grade?: string, stream?: string) {
  return SUBJECTS.filter((s) => {
    if (grade && s.grade !== grade) return false;
    if (stream && stream !== 'all') {
      const isCompulsory = s.category === 'compulsory' || !s.stream || s.stream === 'general';
      if (stream === 'general') {
        return isCompulsory;
      }
      // If subject has a specific stream (science or management), it MUST match the selected stream!
      if (s.stream && s.stream !== 'general' && s.stream !== stream) {
        return false;
      }
    }
    return true;
  });
}

const g11Sci = filterSubjects('11', 'science');
console.log('\n--- Grade 11 Science subjects (' + g11Sci.length + ') ---');
g11Sci.forEach(s => console.log(`  - [${s.id}] ${s.name} (stream: ${s.stream}, category: ${s.category})`));

const g11Mgmt = filterSubjects('11', 'management');
console.log('\n--- Grade 11 Management subjects (' + g11Mgmt.length + ') ---');
g11Mgmt.forEach(s => console.log(`  - [${s.id}] ${s.name} (stream: ${s.stream}, category: ${s.category})`));

const g12Sci = filterSubjects('12', 'science');
console.log('\n--- Grade 12 Science subjects (' + g12Sci.length + ') ---');
g12Sci.forEach(s => console.log(`  - [${s.id}] ${s.name} (stream: ${s.stream}, category: ${s.category})`));

const g12Mgmt = filterSubjects('12', 'management');
console.log('\n--- Grade 12 Management subjects (' + g12Mgmt.length + ') ---');
g12Mgmt.forEach(s => console.log(`  - [${s.id}] ${s.name} (stream: ${s.stream}, category: ${s.category})`));

// Check Nepali
console.log('\n=== NEPALI SUBJECTS & CHAPTERS ===');
const nepaliSubjects = SUBJECTS.filter(s => s.name.toLowerCase().includes('nepali') || s.nepaliName.includes('नेपाली'));
nepaliSubjects.forEach(s => {
  const chaps = CHAPTERS.filter(c => c.subjectId === s.id);
  console.log(`Nepali Subject [${s.id}] ${s.name} (Grade ${s.grade}): ${chaps.length} chapters`);
  chaps.forEach(c => console.log(`   * [${c.id}] Ch ${c.number}: ${c.title} / ${c.nepaliTitle}`));
});

// Check English
console.log('\n=== ENGLISH SUBJECTS & CHAPTERS ===');
const englishSubjects = SUBJECTS.filter(s => s.name.toLowerCase().includes('english') || s.code.toLowerCase().includes('eng'));
englishSubjects.forEach(s => {
  const chaps = CHAPTERS.filter(c => c.subjectId === s.id);
  console.log(`English Subject [${s.id}] ${s.name} (Grade ${s.grade}): ${chaps.length} chapters`);
  chaps.slice(0, 10).forEach(c => console.log(`   * [${c.id}] ${c.title} / Unit ${c.unitNumber} L${c.lessonNumber}`));
  if (chaps.length > 10) console.log(`   ... and ${chaps.length - 10} more chapters`);
});
