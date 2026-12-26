import { CHAPTERS, SUBJECTS } from '../../shared/data/curriculum';
import { getStaticPhysicsMcqs, staticPhysicsSource, isPhysicsLessonChapter } from './staticPhysicsMcqs';
import { getStaticChemistryMcqs, isChemistryMcqChapter, staticChemistrySource } from './staticChemistryMcqs';
import type { PublishedMcqRecord } from './publishedMcqs';
import { COMPUTER_UNIT1_MCQS as computer1 } from '../../shared/data/computerUnit1Mcqs.server';
import { COMPUTER_UNIT2_MCQS as computer2 } from '../../shared/data/computerUnit2Mcqs.server';
import { COMPUTER_UNIT3_MCQS as computer3 } from '../../shared/data/computerUnit3Mcqs.server';
import { COMPUTER_UNIT4_MCQS as computer4 } from '../../shared/data/computerUnit4Mcqs.server';
import { COMPUTER_UNIT5_MCQS as computer5 } from '../../shared/data/computerUnit5Mcqs.server';
import { COMPUTER_UNIT6_MCQS as computer6 } from '../../shared/data/computerUnit6Mcqs.server';
import { COMPUTER_UNIT7_MCQS as computer7 } from '../../shared/data/computerUnit7Mcqs.server';
import { COMPUTER_UNIT8_MCQS as computer8 } from '../../shared/data/computerUnit8Mcqs.server';
import { MATH_CHAPTER1_MCQS as math1 } from '../../shared/data/grade11MathChapter1Mcqs.server';
import { MATH_CHAPTER2_MCQS as math2 } from '../../shared/data/grade11MathChapter2Mcqs.server';
import { MATH_CHAPTER3_MCQS as math3 } from '../../shared/data/grade11MathChapter3Mcqs.server';
import { MATH_CHAPTER15_MCQS as math15 } from '../../shared/data/grade11MathChapter15Mcqs.server';
import { MATH_CHAPTER17_MCQS as math17 } from '../../shared/data/grade11MathChapter17Mcqs.server';
import { MATH_CHAPTER19_MCQS as math19 } from '../../shared/data/grade11MathChapter19Mcqs.server';
import { MATH_CHAPTER20_MCQS as math20 } from '../../shared/data/grade11MathChapter20Mcqs.server';

const computerBanks = [computer1, computer2, computer3, computer4, computer5, computer6, computer7, computer8];
const mathBanks = new Map<number, Array<{ id: string; questionNumber: number; questionText: string;
  options: Array<{ key: string; text: string }>; correctOptionKey: string; explanation: string; category: string; conceptTag: string }>>(
  [[1, math1], [2, math2], [3, math3], [15, math15], [17, math17], [19, math19], [20, math20]]);

export function isSchoolMcqChapter(id: string): boolean {
  return isPhysicsLessonChapter(id) || isChemistryMcqChapter(id) || /^g11-cs-c0[1-8]$/.test(id) ||
    (/^g11-mat-text-c\d{2}$/.test(id) && mathBanks.has(Number(id.slice(-2))));
}

export function getStaticSchoolMcqs(chapterId?: string): Array<PublishedMcqRecord & { ruleCitation?: string }> {
  const results: Array<PublishedMcqRecord & { ruleCitation?: string }> = [];
  if (!chapterId || isPhysicsLessonChapter(chapterId)) results.push(...getStaticPhysicsMcqs(chapterId));
  if (!chapterId || isChemistryMcqChapter(chapterId)) results.push(...getStaticChemistryMcqs(chapterId));
  const add = (id: string, kind: 'computer' | 'math', items: Array<{
    id: string; questionNumber: number; question?: string; choices?: string[]; correctIndex?: number;
    questionText?: string; options?: Array<{ key: string; text: string }>; correctOptionKey?: string;
    explanation: string; category?: string; conceptTag?: string; ruleCitation?: string;
  }>) => {
    if (chapterId && chapterId !== id) return;
    const chapter = CHAPTERS.find((entry) => entry.id === id);
    const subject = chapter && SUBJECTS.find((entry) => entry.id === chapter.subjectId);
    if (!chapter || !subject) return;
    for (const item of items) results.push({
      id: kind + ':' + id + ':' + item.id, programme: 'school', grade: String(subject.grade),
      stream: String(subject.stream || ''), subjectId: subject.id, chapterId: id,
      topicTitle: chapter.title, subtopicTitle: item.conceptTag || item.category || '',
      questionText: item.questionText || item.question || '',
      options: item.options || (item.choices || []).map((text, index) => ({ key: String.fromCharCode(65 + index), text })),
      correctOptionKey: item.correctOptionKey || String.fromCharCode(65 + (item.correctIndex ?? -1)),
      mcqExplanation: item.explanation, ruleCitation: item.ruleCitation,
      marks: 1, difficulty: 'medium', status: 'published',
    });
  };
  computerBanks.forEach((bank, index) => add('g11-cs-c0' + (index + 1), 'computer', bank));
  mathBanks.forEach((bank, number) => add('g11-mat-text-c' + String(number).padStart(2, '0'), 'math', bank));
  return results;
}

export function findStaticSchoolMcq(id: string) {
  const chapter = /^(?:physics|computer|math|chemistry):([^:]+):/.exec(id)?.[1];
  return chapter ? getStaticSchoolMcqs(chapter).find((item) => item.id === id) : undefined;
}

export function staticSchoolSource(id: string) {
  if (id.startsWith('physics:')) return staticPhysicsSource(id);
  if (id.startsWith('chemistry:')) return staticChemistrySource(id);
  const item = findStaticSchoolMcq(id);
  if (!item) return undefined;
  const options = item.options || [];
  return { sourceIdentifier: id, type: 'question' as const, record: {
    ...item, title: String(item.questionText || '').slice(0, 200),
  } as Record<string, unknown>, adoptable: options.length === 4 &&
    ['A', 'B', 'C', 'D'].includes(String(item.correctOptionKey)) && (item.mcqExplanation?.length || 0) <= 8000 };
}
