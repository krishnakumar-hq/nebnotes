import { CHEMISTRY_UNIT1_MCQS as unit1 } from '../../shared/data/chemistryUnit1Mcqs.server';
import { CHEMISTRY_UNIT2_MCQS as unit2 } from '../../shared/data/chemistryUnit2Mcqs.server';
import { CHEMISTRY_UNIT3_MCQS as unit3 } from '../../shared/data/chemistryUnit3Mcqs.server';
import { CHEMISTRY_UNIT4_MCQS as unit4 } from '../../shared/data/chemistryUnit4Mcqs.server';
import { CHEMISTRY_UNIT5_MCQS as unit5 } from '../../shared/data/chemistryUnit5Mcqs.server';
import { CHEMISTRY_UNIT6_MCQS as unit6 } from '../../shared/data/chemistryUnit6Mcqs.server';
import { CHEMISTRY_UNIT7_MCQS as unit7 } from '../../shared/data/chemistryUnit7Mcqs.server';
import { CHEMISTRY_UNIT8_MCQS as unit8 } from '../../shared/data/chemistryUnit8Mcqs.server';
import { CHEMISTRY_UNIT9_MCQS as unit9 } from '../../shared/data/chemistryUnit9Mcqs.server';
import { CHEMISTRY_UNIT10_MCQS as unit10 } from '../../shared/data/chemistryUnit10Mcqs.server';
import { CHEMISTRY_UNIT11_MCQS as unit11 } from '../../shared/data/chemistryUnit11Mcqs.server';
import { CHEMISTRY_UNIT12_MCQS as unit12 } from '../../shared/data/chemistryUnit12Mcqs.server';
import { CHEMISTRY_UNIT13_MCQS as unit13 } from '../../shared/data/chemistryUnit13Mcqs.server';
import { CHEMISTRY_UNIT14_MCQS as unit14 } from '../../shared/data/chemistryUnit14Mcqs.server';
import { CHEMISTRY_UNIT15_MCQS as unit15 } from '../../shared/data/chemistryUnit15Mcqs.server';
import { CHEMISTRY_UNIT16_MCQS as unit16 } from '../../shared/data/chemistryUnit16Mcqs.server';
import { CHEMISTRY_UNIT17_MCQS as unit17 } from '../../shared/data/chemistryUnit17Mcqs.server';
import { CHAPTERS } from '../../shared/data/curriculum';
import type { PublishedMcqRecord } from './publishedMcqs';

const chapters = ['g11-chem-c01', 'g11-chem-stoich-practice', 'g11-chem-c02', 'g11-chem-c03',
  'g11-chem-c04', 'g11-chem-c05', 'g11-chem-unit-7-gaseous-state', 'g11-chem-c06',
  'g11-chem-c07', 'g11-chem-c08', 'g11-chem-c09', 'g11-chem-c10', 'g11-chem-c11',
  'g11-chem-c12', 'g11-chem-c13', 'g11-chem-c14', 'g11-chem-c15'];
const banks = [unit1, unit2, unit3, unit4, unit5, unit6, unit7, unit8, unit9, unit10,
  unit11, unit12, unit13, unit14, unit15, unit16, unit17];

type Source = {
  number?: number | string; id?: string; sourceId?: string; sourceItem?: string; category?: string;
  figureId?: string; sourceType?: string; question: string; choices: string[];
  correct?: number | null; answer?: number | string | null; accepted?: number[]; acceptedAnswers?: number[];
  explanation?: string; imageHint?: string;
};
export type ChemistryPresentation = {
  position?: number;
  number?: number | string; id?: string; sourceId?: string; sourceItem?: string; category?: string;
  figureId?: string; sourceType?: string; figureUnavailable?: boolean;
};
export type ChemistrySchoolMcq = PublishedMcqRecord & {
  chemistryPresentation: ChemistryPresentation;
  acceptedOptionKeys: string[] | null;
  chemistryFeedback: Record<string, unknown>;
  sourceAdoptable: boolean;
};

export function isChemistryMcqChapter(id: string) { return chapters.includes(id); }

// Keep provenance labels in the server record while giving public URLs stable IDs.
function publicSourceKey(original: string): string {
  if (/^\d+$/.test(original)) return original;
  let hash = BigInt('14695981039346656037');
  for (const character of original) {
    hash ^= BigInt(character.codePointAt(0) || 0);
    hash = BigInt.asUintN(64, hash * BigInt('1099511628211'));
  }
  return 'src-' + hash.toString(16).padStart(16, '0');
}

function figureFor(unit: number, source: Source): { figureId?: string; figureUnavailable?: boolean } {
  if (source.figureId) return { figureId: source.figureId };
  if (unit === 11 && /ATP-dependent expulsion of 3 Na/i.test(source.question)) return { figureId: 'sodium-potassium-pump' };
  if (unit === 14 && /bar diagram.*consecutive unbranched alkanes/i.test(source.question)) return { figureId: 'alkane-masses' };
  if (unit === 17 && source.sourceId === 'chem-u17-mcq-2') return { figureId: 'haber-process' };
  if ((unit === 5 && /source diagram/i.test(source.question)) || (unit === 6 && /figure’s/i.test(source.question))) return { figureUnavailable: true };
  return {};
}

export function getStaticChemistryMcqs(chapterId?: string): ChemistrySchoolMcq[] {
  const result: ChemistrySchoolMcq[] = [];
  banks.forEach((bank, index) => {
    const chapter = chapters[index], unit = index + 1;
    if (chapterId && chapterId !== chapter) return;
    const registry = CHAPTERS.find((entry) => entry.id === chapter);
    if (!registry) return;
    (bank as Source[]).forEach((source, position) => {
      const originalId = String(source.sourceId ?? source.sourceItem ?? source.id ?? source.number ?? position + 1);
      const answers = source.acceptedAnswers ?? source.accepted ??
        (typeof source.correct === 'number' ? [source.correct] : typeof source.answer === 'number' ? [source.answer] : null);
      const valid = answers?.filter((value) => Number.isInteger(value) && value >= 0 && value < source.choices.length) ?? null;
      const acceptedOptionKeys = valid?.length ? valid.map((value) => String.fromCharCode(65 + value)) : null;
      const explanation = source.explanation ?? (typeof source.answer === 'string' ? source.answer : '');
      const figure = figureFor(unit, source);
      const presentation: ChemistryPresentation = {
        position: position + 1, number: source.number, id: source.id, sourceId: source.sourceId, sourceItem: source.sourceItem,
        category: source.category, sourceType: source.sourceType, ...figure,
      };
      const feedback = {
        correct: source.correct, answer: source.answer, accepted: source.accepted,
        acceptedAnswers: source.acceptedAnswers, explanation,
      };
      result.push({
        id: 'chemistry:' + chapter + ':' + publicSourceKey(originalId), programme: 'school', grade: '11', stream: 'science',
        subjectId: 'g11-sci-chem', chapterId: chapter, topicTitle: registry.title,
        subtopicTitle: source.category || '', questionText: source.question,
        options: source.choices.map((text, option) => ({ key: String.fromCharCode(65 + option), text })),
        correctOptionKey: acceptedOptionKeys?.[0], mcqExplanation: explanation, marks: 1, difficulty: 'medium', status: 'published',
        chemistryPresentation: presentation, acceptedOptionKeys, chemistryFeedback: feedback,
        sourceAdoptable: Boolean(acceptedOptionKeys?.length === 1 && source.choices.length === 4 && !figure.figureUnavailable &&
          source.choices.every((choice) => choice.length <= 500) && explanation.length <= 8000),
      });
    });
  });
  return result;
}

export function publicChemistryPresentation(id: string | undefined, source: ChemistryPresentation): ChemistryPresentation {
  return { position: source.position, id, sourceId: id, sourceItem: id, category: source.category,
    figureId: source.figureId, figureUnavailable: source.figureUnavailable, sourceType: source.sourceType };
}

export function findStaticChemistryMcq(id: string) {
  const chapter = /^chemistry:([^:]+):/.exec(id)?.[1];
  return chapter ? getStaticChemistryMcqs(chapter).find((entry) => entry.id === id) : undefined;
}

export function staticChemistrySource(id: string) {
  const item = findStaticChemistryMcq(id);
  if (!item) return undefined;
  return { sourceIdentifier: id, type: 'question' as const, record: {
    id, chapterId: item.chapterId, subjectId: item.subjectId, grade: item.grade, stream: item.stream,
    title: String(item.questionText || '').slice(0, 200), questionText: item.questionText, options: item.options,
    correctOptionKey: item.correctOptionKey, mcqExplanation: item.mcqExplanation,
    topicTitle: item.topicTitle, subtopicTitle: item.subtopicTitle,
    sourceProvenance: item.chemistryPresentation, figureId: item.chemistryPresentation.figureId,
  } as Record<string, unknown>, adoptable: item.sourceAdoptable };
}
