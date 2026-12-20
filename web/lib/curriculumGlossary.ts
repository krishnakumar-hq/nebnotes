import { CHAPTERS, SUBJECTS } from '../../shared/data/curriculum';
import { CHAPTER_NOTES } from '../../shared/data/notes';
import {
  COMPUTER_UNIT1_NOTES,
} from '../../shared/data/computerUnit1Learning';
import { COMPUTER_UNIT2_NOTES } from '../../shared/data/computerUnit2Learning';
import { COMPUTER_UNIT3_NOTES } from '../../shared/data/computerUnit3Learning';
import { COMPUTER_UNIT4_NOTES } from '../../shared/data/computerUnit4Learning';
import { COMPUTER_UNIT5_NOTES } from '../../shared/data/computerUnit5Learning';
import { COMPUTER_UNIT6_NOTES } from '../../shared/data/computerUnit6Learning';
import { COMPUTER_UNIT7_NOTES } from '../../shared/data/computerUnit7Learning';
import { COMPUTER_UNIT8_NOTES } from '../../shared/data/computerUnit8Learning';
import { GRADE11_COMPUTER_UNITS_META } from '../../shared/data/grade11ComputerChapters';
import { extractAbbreviationsFromText, isAbbreviationTerm } from '../../shared/lib/abbreviations';

export interface CurriculumGlossarySource {
  grade: string;
  subjectId: string;
  subjectName: string;
  chapterId: string;
  chapterTitle: string;
  href: string;
}

export interface CurriculumGlossaryEntry {
  term: string;
  definition: string;
  category: 'abbreviation' | 'key-term';
  sources: CurriculumGlossarySource[];
}

const subjectById = new Map(SUBJECTS.map((subject) => [subject.id, subject]));
const chapterByKey = new Map(CHAPTERS.map((chapter) => [chapter.subjectId + '::' + chapter.id, chapter]));
const grouped = new Map<string, CurriculumGlossaryEntry>();

function addEntry(termValue: string, definitionValue: string, source: CurriculumGlossarySource): void {
  const term = String(termValue || '').trim();
  const definition = String(definitionValue || '').trim();
  if (!term || !definition) return;

  const key = term.toLocaleLowerCase() + '::' + definition.toLocaleLowerCase();
  const current = grouped.get(key);
  if (current) {
    if (!current.sources.some((item) => item.href === source.href)) current.sources.push(source);
    return;
  }

  grouped.set(key, {
    term,
    definition,
    category: isAbbreviationTerm(term) ? 'abbreviation' : 'key-term',
    sources: [source],
  });
}

function collectSectionText(sections: Array<any>): string[] {
  const output: string[] = [];
  const visit = (items: Array<any>) => {
    for (const section of items || []) {
      output.push(String(section.heading || ''), String(section.content || ''));
      visit(Array.isArray(section.subsections) ? section.subsections : []);
    }
  };
  visit(sections);
  return output;
}

function addAuthoredNote(note: (typeof CHAPTER_NOTES)[number]): void {
  if (note.status !== 'verified' && note.status !== 'published') return;
  const chapter = chapterByKey.get(note.subjectId + '::' + note.chapterId);
  if (!chapter) return;

  const subject = subjectById.get(note.subjectId);
  const source: CurriculumGlossarySource = {
    grade: String(note.grade),
    subjectId: note.subjectId,
    subjectName: subject?.name || note.subjectId,
    chapterId: note.chapterId,
    chapterTitle: chapter.title || note.title || 'Lesson notes',
    href: '/subjects/' + encodeURIComponent(note.subjectId) + '/chapters/' + encodeURIComponent(note.chapterId),
  };

  for (const item of note.definitions || []) {
    addEntry(item.term, item.definition, source);
  }
  for (const item of note.keyGlossary || []) {
    addEntry(item.term, item.definition, source);
  }

  const authoredText = [
    note.introduction || '',
    note.summary || '',
    note.lessonText || '',
    ...collectSectionText(note.sections || []),
  ].join('\n');

  for (const item of extractAbbreviationsFromText(authoredText)) {
    addEntry(item.term, item.definition, source);
  }
}

const computerUnitNotes: Array<Array<{ title: string; content: string }>> = [
  COMPUTER_UNIT1_NOTES,
  COMPUTER_UNIT2_NOTES,
  COMPUTER_UNIT3_NOTES,
  COMPUTER_UNIT4_NOTES,
  COMPUTER_UNIT5_NOTES,
  COMPUTER_UNIT6_NOTES,
  COMPUTER_UNIT7_NOTES,
  COMPUTER_UNIT8_NOTES,
];

for (const note of CHAPTER_NOTES) addAuthoredNote(note);

// These official grade-level abbreviations are expanded directly on their
// corresponding curriculum landing pages, so each glossary entry links there.
const gradeLevelEntries = [
  { term: 'NEB', definition: 'National Examinations Board', grade: '11' },
  { term: 'NEB', definition: 'National Examinations Board', grade: '12' },
  { term: 'CDC', definition: 'Curriculum Development Centre', grade: '11' },
  { term: 'CDC', definition: 'Curriculum Development Centre', grade: '12' },
  { term: 'NCF', definition: 'National Curriculum Framework', grade: '11' },
  { term: 'SEE', definition: 'Secondary Education Examination', grade: '10' },
  { term: 'BLE', definition: 'Basic Level Examination', grade: '8' },
];
for (const entry of gradeLevelEntries) {
  const href = '/grades/' + entry.grade;
  addEntry(entry.term, entry.definition, {
    grade: entry.grade,
    subjectId: 'grade-' + entry.grade,
    subjectName: 'Grade ' + entry.grade + ' curriculum',
    chapterId: 'grade-' + entry.grade,
    chapterTitle: 'Grade ' + entry.grade + ' curriculum overview',
    href,
  });
}

computerUnitNotes.forEach((sections, index) => {
  const unit = GRADE11_COMPUTER_UNITS_META[index];
  if (!unit) return;
  const source: CurriculumGlossarySource = {
    grade: '11',
    subjectId: 'g11-sci-cs',
    subjectName: subjectById.get('g11-sci-cs')?.name || 'Computer Science',
    chapterId: unit.id,
    chapterTitle: 'Unit ' + unit.unitNumber + ': ' + unit.title,
    href: unit.route,
  };

  const authoredText = sections.map((section) =>
    String(section.title || '') + '\n' + String(section.content || ''),
  ).join('\n');

  for (const item of extractAbbreviationsFromText(authoredText)) {
    addEntry(item.term, item.definition, source);
  }
});

const allGlossaryEntries: CurriculumGlossaryEntry[] = [];
grouped.forEach((entry) => allGlossaryEntries.push(entry));

export const CURRICULUM_GLOSSARY_ENTRIES: CurriculumGlossaryEntry[] = allGlossaryEntries
  .map((entry) => ({
    ...entry,
    sources: [...entry.sources].sort((a, b) =>
      Number(a.grade) - Number(b.grade) || a.subjectName.localeCompare(b.subjectName),
    ),
  }))
  .sort((a, b) => a.term.localeCompare(b.term) || a.definition.localeCompare(b.definition));
