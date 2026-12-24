import { EDITOR_SCHOOL_NOTES } from '../shared/data/editorGeneratedSchoolNotes';
import { EDITOR_STUDIO_SCHOOL_NOTES } from '../shared/data/editorGeneratedStudioSchoolNotes';
import { BACHELOR_RESOURCES } from '../shared/data/bachelors/csitResources';
import * as fs from 'fs';
import * as path from 'path';
import { EDITOR_SCHOOL_CONTENT_IDS } from '../shared/data/editorSchoolContentIds.generated';
import {
  CHAPTER_NOTES,
  SOLVED_QUESTIONS,
  ASSIGNMENTS,
  IMPORTANT_QUESTIONS,
  SUBJECTS,
  ALL_BACHELOR_COURSES,
  getGrade11MathTextbookChapterForRecord,
  getGrade11MathTextbookChapterId,
} from '../shared';

export interface CompactSearchItem {
  id: string;
  t: string;
  sn: string;
  c: string;
  l: 'school' | 'bachelors';
  u: string;
  g?: string;
  sub?: string;
  sid?: string;
  cid?: string;
  mcid?: string;
  b?: string;
  pid?: string;
  sem?: number;
  code?: string;
  k: string;
}

const getGrade11MathChapterForRecord = (record: {
  chapterId?: string;
  id?: string;
  exerciseNumber?: string;
  sectionName?: string;
  curriculumRef?: string;
}) => {
  if (record.id === 'note-g11-mat-c14' || record.id === 'asg-g11-mat-calc-01') {
    return getGrade11MathTextbookChapterId(16);
  }
  if (record.id === 'iq-g11-mat-num-01') return getGrade11MathTextbookChapterId(19);
  return getGrade11MathTextbookChapterForRecord(record);
};

function compactText(parts: Array<string | undefined | null>, maxLen: number): string {
  const joined = parts
    .filter((p): p is string => Boolean(p && p.trim()))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
  return joined.length > maxLen ? joined.slice(0, maxLen) : joined;
}

function buildSearchIndex(): CompactSearchItem[] {
  const subjectById = new Map(SUBJECTS.map((s) => [s.id, s]));
  const items: CompactSearchItem[] = [];

  for (const note of [...EDITOR_SCHOOL_NOTES, ...EDITOR_STUDIO_SCHOOL_NOTES, ...CHAPTER_NOTES]) {
    const subject = subjectById.get(note.subjectId);
    const mcid =
      note.subjectId === 'g11-sci-math' ? getGrade11MathChapterForRecord(note) : undefined;
    items.push({
      id: note.id,
      t: note.title,
      sn: `${note.summary.slice(0, 150)}...`,
      c: 'notes',
      l: 'school',
      u: `/subjects/${note.subjectId}/chapters/${note.chapterId}`,
      g: note.grade,
      sub: subject?.name,
      sid: note.subjectId,
      cid: note.chapterId,
      ...(mcid && mcid !== note.chapterId ? { mcid } : {}),
      b: 'School • Verified Notes',
      k: compactText(
        [
          note.introduction,
          ...(note.mainThemes || []),
          ...note.sections.map((sec) => `${sec.heading} ${sec.content.slice(0, 140)}`),
        ],
        650
      ),
    });
  }

  for (const quest of SOLVED_QUESTIONS) {
    const subject = subjectById.get(quest.subjectId);
    const mcid =
      quest.subjectId === 'g11-sci-math' ? getGrade11MathChapterForRecord(quest) : undefined;
    items.push({
      id: quest.id,
      t: `${quest.questionText.slice(0, 85)}...`,
      sn: `Solution: ${quest.finalAnswer.slice(0, 140)}...`,
      c: 'solutions',
      l: 'school',
      u: `/solutions?id=${quest.id}`,
      g: quest.grade,
      sub: subject?.name,
      sid: quest.subjectId,
      cid: quest.chapterId,
      ...(mcid && mcid !== quest.chapterId ? { mcid } : {}),
      b: `School • ${quest.type.toUpperCase()} • ${quest.marks} Marks`,
      k: compactText(
        [quest.questionText, quest.finalAnswer, quest.topicTitle, quest.curriculumRef],
        280
      ),
    });
  }

  for (const asg of ASSIGNMENTS) {
    const subject = subjectById.get(asg.subjectId);
    const mcid =
      asg.subjectId === 'g11-sci-math' ? getGrade11MathChapterForRecord(asg) : undefined;
    items.push({
      id: asg.id,
      t: asg.title,
      sn: `Assignment: ${asg.instructions.slice(0, 130)}...`,
      c: 'assignments',
      l: 'school',
      u: `/assignments?id=${asg.id}`,
      g: asg.grade,
      sub: subject?.name,
      sid: asg.subjectId,
      cid: asg.chapterId,
      ...(mcid && mcid !== asg.chapterId ? { mcid } : {}),
      b: `School • Assignment • ${asg.totalMarks} Marks`,
      k: compactText(
        [asg.instructions, ...asg.subQuestions.map((sq) => sq.question)],
        400
      ),
    });
  }

  for (const iq of IMPORTANT_QUESTIONS) {
    const subject = subjectById.get(iq.subjectId);
    items.push({
      id: iq.id,
      t: `${iq.questionText.slice(0, 85)}...`,
      sn: iq.defensibleBasis,
      c: 'important_questions',
      l: 'school',
      u: `/important-questions?id=${iq.id}`,
      g: iq.grade,
      sub: subject?.name,
      sid: iq.subjectId,
      cid: iq.chapterId,
      b: `School • ${iq.frequencyLabel}`,
      k: compactText([iq.questionText, iq.fullVerifiedAnswer?.slice(0, 160)], 320),
    });
  }

  for (const course of ALL_BACHELOR_COURSES) {
    items.push({
      id: course.id,
      t: `${course.courseCode}: ${course.title}`,
      sn:
        course.description.slice(0, 155) +
        (course.description.length > 155 ? '...' : ''),
      c: 'bachelors_course',
      l: 'bachelors',
      u: `/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`,
      sub: `B.Sc. CSIT • Semester ${course.semesterNumber}`,
      sid: course.id,
      b: `Bachelor's • ${
        course.category === 'elective' ? course.electiveGroup : 'Compulsory'
      } • ${course.creditHours} Cr`,
      pid: course.programmeId,
      sem: course.semesterNumber,
      code: course.courseCode,
      k: compactText(
        [
          course.courseCode,
          ...(course.alternateCourseCodes || []),
          course.description,
          ...course.units.map((u) => `${u.title} ${u.topicsRaw}`),
          course.laboratoryWork,
          ...course.textBooks,
          ...course.referenceBooks,
        ],
        1200
      ),
    });
  }

  for (const res of BACHELOR_RESOURCES) {
    if (res.status !== 'published' && res.status !== 'verified') continue;
    const course = ALL_BACHELOR_COURSES.find((c) => c.id === res.courseId);
    if (!course) continue;
    items.push({
      id: res.id,
      t: `${course.courseCode}: ${res.title}`,
      sn: `${(res.summary || res.content).slice(0, 150)}...`,
      c: 'bachelors_course',
      l: 'bachelors',
      u: `/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`,
      sub: `B.Sc. CSIT • Semester ${course.semesterNumber}`,
      sid: course.id,
      b: `Bachelor's • ${res.resourceType.replace('_', ' ')}`,
      pid: res.programmeId,
      sem: res.semesterNumber,
      code: course.courseCode,
      k: compactText([res.title, res.summary, res.content], 500),
    });
  }

  return items;
}

const outPath = path.join(__dirname, '../web/public/search-index.json');
const index = buildSearchIndex();
// Potentially hidden records must never be included in the public asset.
const controlledIds = new Set([...EDITOR_SCHOOL_CONTENT_IDS, ...BACHELOR_RESOURCES.map((item) => item.id)]);
const controlled = index.filter((item) => controlledIds.has(item.id));
const serialized = JSON.stringify(index.filter((item) => !controlledIds.has(item.id)));
fs.writeFileSync(outPath, serialized, 'utf8');
fs.writeFileSync(path.join(__dirname, '../shared/data/controlledSearchIndex.generated.json'), JSON.stringify(controlled), 'utf8');
console.log(
  `Generated ${index.length} search index items -> ${path.relative(process.cwd(), outPath)} (${(
    Buffer.byteLength(serialized) / 1024
  ).toFixed(1)} KiB)`
);
