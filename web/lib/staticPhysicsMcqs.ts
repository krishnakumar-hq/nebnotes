import { PHYSICS_CHAPTER1_MCQS as chapter1 } from '../../shared/data/physicsChapter1Mcqs.server';
import { PHYSICS_CHAPTER2_MCQS as chapter2 } from '../../shared/data/physicsChapter2Mcqs.server';
import { PHYSICS_CHAPTER3_MCQS as chapter3 } from '../../shared/data/physicsChapter3Mcqs.server';
import { PHYSICS_CHAPTER4_MCQS as chapter4 } from '../../shared/data/physicsChapter4Mcqs.server';
import { PHYSICS_CHAPTER5_MCQS as chapter5 } from '../../shared/data/physicsChapter5Mcqs.server';
import { PHYSICS_CHAPTER6_MCQS as chapter6 } from '../../shared/data/physicsChapter6Mcqs.server';
import { PHYSICS_CHAPTER7_MCQS as chapter7 } from '../../shared/data/physicsChapter7Mcqs.server';
import { PHYSICS_CHAPTER8_MCQS as chapter8 } from '../../shared/data/physicsChapter8Mcqs.server';
import { PHYSICS_CHAPTER9_MCQS as chapter9 } from '../../shared/data/physicsChapter9Mcqs.server';
import { PHYSICS_CHAPTER10_MCQS as chapter10 } from '../../shared/data/physicsChapter10Mcqs.server';
import { PHYSICS_CHAPTER11_MCQS as chapter11 } from '../../shared/data/physicsChapter11Mcqs.server';
import { PHYSICS_CHAPTER12_MCQS as chapter12 } from '../../shared/data/physicsChapter12Mcqs.server';
import { PHYSICS_CHAPTER13_MCQS as chapter13 } from '../../shared/data/physicsChapter13Mcqs.server';
import { PHYSICS_CHAPTER14_MCQS as chapter14 } from '../../shared/data/physicsChapter14Mcqs.server';
import { PHYSICS_CHAPTER15_MCQS as chapter15 } from '../../shared/data/physicsChapter15Mcqs.server';
import { PHYSICS_CHAPTER16_MCQS as chapter16 } from '../../shared/data/physicsChapter16Mcqs.server';
import { PHYSICS_CHAPTER17_MCQS as chapter17 } from '../../shared/data/physicsChapter17Mcqs.server';
import { PHYSICS_CHAPTER18_MCQS as chapter18 } from '../../shared/data/physicsChapter18Mcqs.server';
import { PHYSICS_CHAPTER19_MCQS as chapter19 } from '../../shared/data/physicsChapter19Mcqs.server';
import { PHYSICS_CHAPTER20_MCQS as chapter20 } from '../../shared/data/physicsChapter20Mcqs.server';
import { PHYSICS_CHAPTER21_MCQS as chapter21 } from '../../shared/data/physicsChapter21Mcqs.server';
import { PHYSICS_CHAPTER22_MCQS as chapter22 } from '../../shared/data/physicsChapter22Mcqs.server';
import { PHYSICS_CHAPTER23_MCQS as chapter23 } from '../../shared/data/physicsChapter23Mcqs.server';
import { PHYSICS_CHAPTER24_MCQS as chapter24 } from '../../shared/data/physicsChapter24Mcqs.server';
import { PHYSICS_CHAPTER25_MCQS as chapter25 } from '../../shared/data/physicsChapter25Mcqs.server';
import { PHYSICS_CHAPTER26_MCQS as chapter26 } from '../../shared/data/physicsChapter26Mcqs.server';

import { CHAPTERS } from '../../shared/data/curriculum';
import type { PublishedMcqRecord } from './publishedMcqs';

const chapters = [chapter1, chapter2, chapter3, chapter4, chapter5, chapter6, chapter7, chapter8, chapter9, chapter10, chapter11, chapter12, chapter13, chapter14, chapter15, chapter16, chapter17, chapter18, chapter19, chapter20, chapter21, chapter22, chapter23, chapter24, chapter25, chapter26];
export const PHYSICS_25_CHAPTER = 'g11-phy-c25';

export function isPhysicsLessonChapter(id: string): boolean {
  return /^g11-phy-c(?:0[1-9]|1[0-9]|2[0-6])$/.test(id);
}

export type StaticPhysicsMcq = PublishedMcqRecord & { ruleCitation?: string };

export function getStaticPhysicsMcqs(chapterId?: string): StaticPhysicsMcq[] {
  return chapters.flatMap((questions, index) => {
    const id = 'g11-phy-c' + String(index + 1).padStart(2, '0');
    if (chapterId && chapterId !== id) return [];
    const chapter = CHAPTERS.find((entry) => entry.id === id);
    if (!chapter) return [];
    return questions.map((item) => ({
      id: 'physics:' + id + ':' + item.id, programme: 'school', grade: '11', stream: 'science',
      subjectId: chapter.subjectId, chapterId: id, topicTitle: chapter.title,
      questionText: item.question, options: item.choices.map((text, option) => ({ key: String.fromCharCode(65 + option), text })),
      correctOptionKey: String.fromCharCode(65 + item.correctIndex), mcqExplanation: item.explanation,
      ruleCitation: 'ruleCitation' in item ? String(item.ruleCitation || '') : undefined,
      marks: 1, difficulty: 'medium', status: 'published',
    }));
  });
}

export function findStaticPhysicsMcq(sourceId: string): StaticPhysicsMcq | undefined {
  const match = /^physics:(g11-phy-c\d{2}):(.+)$/.exec(sourceId);
  return match ? getStaticPhysicsMcqs(match[1]).find((item) => item.id === sourceId) : undefined;
}

export function staticPhysicsSource(sourceId: string) {
  const item = findStaticPhysicsMcq(sourceId);
  if (!item) return undefined;
  return { sourceIdentifier: sourceId, type: 'question' as const, record: {
    id: item.id, chapterId: item.chapterId, subjectId: item.subjectId, grade: item.grade,
    stream: item.stream, title: String(item.questionText || '').slice(0, 200),
    questionText: item.questionText, topicTitle: item.topicTitle, subtopicTitle: '',
    options: item.options, correctOptionKey: item.correctOptionKey, mcqExplanation: item.mcqExplanation, ruleCitation: item.ruleCitation,
    status: 'published',
  } as Record<string, unknown>, adoptable: item.options?.length === 4 && ['A', 'B', 'C', 'D'].includes(String(item.correctOptionKey)) && (item.mcqExplanation?.length || 0) <= 8000 };
}

export function getStaticPhysics25Mcqs() { return getStaticPhysicsMcqs(PHYSICS_25_CHAPTER); }
