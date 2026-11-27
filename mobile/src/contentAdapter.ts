import {
  CHAPTER_NOTES,
  SOLVED_QUESTIONS,
  IMPORTANT_QUESTIONS,
  ASSIGNMENTS,
  MODEL_PAPERS,
  CHAPTERS,
  SUBJECTS,
  Chapter,
} from '../../shared';
import { getGrade11MathTextbookChapterForRecord, getGrade11MathTextbookChapterId } from '../../shared/data/grade11MathTextbookStructure';
import type { DiagramSpec } from './components/EducationalDiagrams';

// Specialized Chemistry Units 1-17
import * as ChemU1 from '../../shared/data/chemistryUnit1Learning';
import * as ChemU2 from '../../shared/data/chemistryUnit2Learning';
import * as ChemU3 from '../../shared/data/chemistryUnit3Learning';
import * as ChemU4 from '../../shared/data/chemistryUnit4Learning';
import * as ChemU5 from '../../shared/data/chemistryUnit5Learning';
import * as ChemU6 from '../../shared/data/chemistryUnit6Learning';
import * as ChemU7 from '../../shared/data/chemistryUnit7Learning';
import * as ChemU8 from '../../shared/data/chemistryUnit8Learning';
import * as ChemU9 from '../../shared/data/chemistryUnit9Learning';
import * as ChemU10 from '../../shared/data/chemistryUnit10Learning';
import * as ChemU11 from '../../shared/data/chemistryUnit11Learning';
import * as ChemU12 from '../../shared/data/chemistryUnit12Learning';
import * as ChemU13 from '../../shared/data/chemistryUnit13Learning';
import * as ChemU14 from '../../shared/data/chemistryUnit14Learning';
import * as ChemU15 from '../../shared/data/chemistryUnit15Learning';
import * as ChemU16 from '../../shared/data/chemistryUnit16Learning';
import * as ChemU17 from '../../shared/data/chemistryUnit17Learning';

// Specialized Physics Chapters 1-26
import * as PhyC1 from '../../shared/data/physicsChapter1Learning';
import * as PhyC2 from '../../shared/data/physicsChapter2Learning';
import * as PhyC3 from '../../shared/data/physicsChapter3Learning';
import * as PhyC4 from '../../shared/data/physicsChapter4Learning';
import * as PhyC5 from '../../shared/data/physicsChapter5Learning';
import * as PhyC6 from '../../shared/data/physicsChapter6Learning';
import * as PhyC7 from '../../shared/data/physicsChapter7Learning';
import * as PhyC8 from '../../shared/data/physicsChapter8Learning';
import * as PhyC9 from '../../shared/data/physicsChapter9Learning';
import * as PhyC10 from '../../shared/data/physicsChapter10Learning';
import * as PhyC11 from '../../shared/data/physicsChapter11Learning';
import * as PhyC12 from '../../shared/data/physicsChapter12Learning';
import * as PhyC13 from '../../shared/data/physicsChapter13Learning';
import * as PhyC14 from '../../shared/data/physicsChapter14Learning';
import * as PhyC15 from '../../shared/data/physicsChapter15Learning';
import * as PhyC16 from '../../shared/data/physicsChapter16Learning';
import * as PhyC17 from '../../shared/data/physicsChapter17Learning';
import * as PhyC18 from '../../shared/data/physicsChapter18Learning';
import * as PhyC19 from '../../shared/data/physicsChapter19Learning';
import * as PhyC20 from '../../shared/data/physicsChapter20Learning';
import * as PhyC21 from '../../shared/data/physicsChapter21Learning';
import * as PhyC22 from '../../shared/data/physicsChapter22Learning';
import * as PhyC23 from '../../shared/data/physicsChapter23Learning';
import * as PhyC24 from '../../shared/data/physicsChapter24Learning';
import * as PhyC25 from '../../shared/data/physicsChapter25Learning';
import * as PhyC26 from '../../shared/data/physicsChapter26Learning';

// Specialized Computer Units 1-8
import * as CsU1 from '../../shared/data/computerUnit1Learning';
import * as CsU2 from '../../shared/data/computerUnit2Learning';
import * as CsU3 from '../../shared/data/computerUnit3Learning';
import * as CsU4 from '../../shared/data/computerUnit4Learning';
import * as CsU5 from '../../shared/data/computerUnit5Learning';
import * as CsU6 from '../../shared/data/computerUnit6Learning';
import * as CsU7 from '../../shared/data/computerUnit7Learning';
import * as CsU8 from '../../shared/data/computerUnit8Learning';

// Specialized Grade 11 Math Chapters 15 & 17
import * as MathC15 from '../../shared/data/grade11MathChapter15Learning';
import * as MathC17 from '../../shared/data/grade11MathChapter17Learning';

export interface UnifiedNoteSection {
  id: string;
  title: string;
  summary?: string;
  learningOutcomes?: string[];
  body: string;
  callout?: { type: string; title: string; text: string };
}

export interface UnifiedWorkedExample {
  id: string;
  title: string;
  problem: string;
  given: string[];
  required?: string;
  formula?: string;
  steps: string[];
  answer: string;
  check?: string;
}

export interface UnifiedMcq {
  id: string;
  numberLabel: string;
  question: string;
  choices: string[];
  acceptedAnswers: number[];
  explanation: string;
}

export interface UnifiedSubpart {
  label: string;
  prompt: string;
  answer: string;
  steps?: string[];
  result?: string;
  note?: string;
}

export interface UnifiedWrittenQuestion {
  id: string;
  numberLabel: string;
  category?: string;
  title?: string;
  question: string;
  given?: string[];
  formula?: string;
  steps?: string[];
  answer?: string;
  result?: string;
  explanation?: string;
  subparts?: UnifiedSubpart[];
}

export interface UnifiedImportantQuestion {
  id: string;
  title?: string;
  question: string;
  answer: string;
  marks?: number;
  basis?: string;
  keyPoints?: string[];
}

export interface UnifiedActivity {
  id: string;
  title: string;
  question: string;
  answer: string;
}

export interface UnifiedChapterBundle {
  chapterId: string;
  subjectId: string;
  title: string;
  nepaliTitle?: string;
  summary: string;
  introduction?: string;
  lessonText?: string;
  noteSections: UnifiedNoteSection[];
  definitions: { term: string; nepaliTerm?: string; definition: string }[];
  formulas: { name: string; latex: string; explanation: string; units?: string }[];
  numericals: UnifiedWorkedExample[];
  mcqs: UnifiedMcq[];
  writtenQuestions: UnifiedWrittenQuestion[];
  activities: UnifiedActivity[];
  importantQuestions: UnifiedImportantQuestion[];
  quickRevisionPoints: string[];
  commonMistakes: { mistake: string; correction: string; why: string }[];
  diagrams: DiagramSpec[];
  sourceCitations: string[];
  statusLabel: string;
}

const CHEM_UNIT_MODULES: Record<string, { mod: Record<string, any>; unit: number }> = {
  'g11-chem-c01': { mod: ChemU1, unit: 1 },
  'g11-chem-stoich-practice': { mod: ChemU2, unit: 2 },
  'g11-chem-c02': { mod: ChemU3, unit: 3 },
  'g11-chem-c03': { mod: ChemU4, unit: 4 },
  'g11-chem-c04': { mod: ChemU5, unit: 5 },
  'g11-chem-c05': { mod: ChemU6, unit: 6 },
  'g11-chem-unit-7-gaseous-state': { mod: ChemU7, unit: 7 },
  'g11-chem-c06': { mod: ChemU8, unit: 8 },
  'g11-chem-c07': { mod: ChemU9, unit: 9 },
  'g11-chem-c08': { mod: ChemU10, unit: 10 },
  'g11-chem-c09': { mod: ChemU11, unit: 11 },
  'g11-chem-c10': { mod: ChemU12, unit: 12 },
  'g11-chem-c11': { mod: ChemU13, unit: 13 },
  'g11-chem-c12': { mod: ChemU14, unit: 14 },
  'g11-chem-c13': { mod: ChemU15, unit: 15 },
  'g11-chem-c14': { mod: ChemU16, unit: 16 },
  'g11-chem-c15': { mod: ChemU17, unit: 17 },
};

const PHY_MODULES: Record<string, { mod: Record<string, any>; ch: number }> = {
  'g11-phy-c01': { mod: PhyC1, ch: 1 },
  'g11-phy-c02': { mod: PhyC2, ch: 2 },
  'g11-phy-c03': { mod: PhyC3, ch: 3 },
  'g11-phy-c04': { mod: PhyC4, ch: 4 },
  'g11-phy-c05': { mod: PhyC5, ch: 5 },
  'g11-phy-c06': { mod: PhyC6, ch: 6 },
  'g11-phy-c07': { mod: PhyC7, ch: 7 },
  'g11-phy-c08': { mod: PhyC8, ch: 8 },
  'g11-phy-c09': { mod: PhyC9, ch: 9 },
  'g11-phy-c10': { mod: PhyC10, ch: 10 },
  'g11-phy-c11': { mod: PhyC11, ch: 11 },
  'g11-phy-c12': { mod: PhyC12, ch: 12 },
  'g11-phy-c13': { mod: PhyC13, ch: 13 },
  'g11-phy-c14': { mod: PhyC14, ch: 14 },
  'g11-phy-c15': { mod: PhyC15, ch: 15 },
  'g11-phy-c16': { mod: PhyC16, ch: 16 },
  'g11-phy-c17': { mod: PhyC17, ch: 17 },
  'g11-phy-c18': { mod: PhyC18, ch: 18 },
  'g11-phy-c19': { mod: PhyC19, ch: 19 },
  'g11-phy-c20': { mod: PhyC20, ch: 20 },
  'g11-phy-c21': { mod: PhyC21, ch: 21 },
  'g11-phy-c22': { mod: PhyC22, ch: 22 },
  'g11-phy-c23': { mod: PhyC23, ch: 23 },
  'g11-phy-c24': { mod: PhyC24, ch: 24 },
  'g11-phy-c25': { mod: PhyC25, ch: 25 },
  'g11-phy-c26': { mod: PhyC26, ch: 26 },
};

const CS_MODULES: Record<string, { mod: Record<string, any>; unit: number }> = {
  'g11-cs-c01': { mod: CsU1, unit: 1 },
  'g11-cs-c02': { mod: CsU2, unit: 2 },
  'g11-cs-c03': { mod: CsU3, unit: 3 },
  'g11-cs-c04': { mod: CsU4, unit: 4 },
  'g11-cs-c05': { mod: CsU5, unit: 5 },
  'g11-cs-c06': { mod: CsU6, unit: 6 },
  'g11-cs-c07': { mod: CsU7, unit: 7 },
  'g11-cs-c08': { mod: CsU8, unit: 8 },
};

const CHAPTER_DIAGRAMS: Record<string, DiagramSpec[]> = {
  'g11-chem-c01': [
    {
      id: 'diag-urea',
      title: 'Connectivity in a Urea Molecule CO(NH₂)₂',
      caption: 'One carbon double-bonded to oxygen and single-bonded to two NH₂ groups (connectivity diagram).',
      kind: 'urea-connectivity',
    },
  ],
  'g11-chem-c09': [
    {
      id: 'diag-nak-pump',
      title: 'Sodium–Potassium (Na⁺/K⁺) Pump',
      caption: 'Active transport across cell membrane: 3 Na⁺ ions pumped out and 2 K⁺ ions pumped in per ATP hydrolyzed.',
      kind: 'na-k-pump-asset',
    },
  ],
  'g11-phy-c01': [
    {
      id: 'diag-phy1-measure',
      title: 'Physical Quantity Invariance (Q = n × u)',
      caption: 'As unit size decreases (m → cm → mm), the numerical magnitude scales inversely so Q stays constant.',
      kind: 'measurement-scale',
    },
    {
      id: 'diag-phy1-accuracy',
      title: 'Accuracy vs. Precision Target Comparison',
      caption: 'Accuracy measures closeness to the true value; precision measures closeness among repeated measurements.',
      kind: 'accuracy-precision',
    },
    {
      id: 'diag-phy1-homogeneity',
      title: 'Principle of Homogeneity: Simple Pendulum',
      caption: 'Verifying dimensional consistency of T = 2π√(l/g) across LHS and RHS.',
      kind: 'homogeneity-pendulum',
    },
  ],
  'g12-phy-c01': [
    {
      id: 'diag-g12phy1-incline',
      title: 'Pure Rolling Down an Inclined Plane',
      caption: 'Translation + rotation under static friction: a = g sinθ / (1 + k²/R²).',
      kind: 'rolling-incline',
    },
  ],
  'g11-mat-text-c15': [
    {
      id: 'diag-math15-lim',
      title: 'Limit vs. Function Value (Removable Discontinuity)',
      caption: 'The two-sided limit lim(x→a) f(x) = L can exist even when f(a) ≠ L.',
      kind: 'limits-continuity',
    },
  ],
  'g11-mat-text-c17': [
    {
      id: 'diag-math17-tan',
      title: 'Tangent and Normal at P(x₁, y₁)',
      caption: 'Slope of tangent is m = dy/dx at P; normal slope is -1/m perpendicular to the tangent.',
      kind: 'tangent-normal',
    },
  ],
};

function normalizeGiven(given: unknown): string[] {
  if (!given) return [];
  if (Array.isArray(given)) return given.map(String);
  if (typeof given === 'object') {
    return Object.entries(given as Record<string, string>).map(([k, v]) => `${k}: ${v}`);
  }
  return [String(given)];
}

function normalizeWorkedArray(items: any[] | undefined, prefix: string): UnifiedWorkedExample[] {
  if (!Array.isArray(items)) return [];
  return items.map((item, idx) => ({
    id: item.id || `${prefix}-w-${idx + 1}`,
    title: item.title || `Worked example ${idx + 1}`,
    problem: item.problem || item.question || item.problemStatement || '',
    given: normalizeGiven(item.given || item.givenData),
    required: item.required || item.toFind,
    formula: item.formula || item.formulaUsed,
    steps: Array.isArray(item.working)
      ? item.working
      : Array.isArray(item.steps)
        ? item.steps
        : Array.isArray(item.solutionSteps)
          ? item.solutionSteps
          : item.solution
            ? [item.solution]
            : [],
    answer: item.answer || item.result || item.finalAnswer || '',
    check: item.check || item.note || item.explanation || item.tips,
  }));
}

function normalizeMcqArray(items: any[] | undefined, prefix: string): UnifiedMcq[] {
  if (!Array.isArray(items)) return [];
  return items
    .map((m, idx) => {
      const rawChoices = Array.isArray(m.choices)
        ? m.choices
        : Array.isArray(m.options)
          ? m.options.map((o: any) => (typeof o === 'string' ? o : o.text))
          : [];
      let accepted: number[] = [];
      if (Array.isArray(m.acceptedAnswers)) {
        accepted = m.acceptedAnswers;
      } else if (Array.isArray(m.accepted)) {
        accepted = m.accepted;
      } else if (typeof m.correctIndex === 'number') {
        accepted = [m.correctIndex];
      } else if (typeof m.correct === 'number') {
        accepted = [m.correct];
      } else if (typeof m.answer === 'number') {
        accepted = [m.answer];
      } else if (typeof m.correctOptionKey === 'string' && Array.isArray(m.options)) {
        const foundIdx = m.options.findIndex((o: any) => o.key === m.correctOptionKey);
        if (foundIdx >= 0) accepted = [foundIdx];
      }
      if (rawChoices.length === 0) return null;
      return {
        id: m.id || `${prefix}-mcq-${idx + 1}`,
        numberLabel: `Question ${idx + 1}`,
        question: m.question || m.questionText || '',
        choices: rawChoices,
        acceptedAnswers: accepted,
        explanation: m.explanation || m.mcqExplanation || '',
      };
    })
    .filter((x): x is UnifiedMcq => Boolean(x));
}

function normalizeWrittenArray(
  items: any[] | undefined,
  prefix: string,
  defaultCategory?: string
): UnifiedWrittenQuestion[] {
  if (!Array.isArray(items)) return [];
  return items.map((q, idx) => ({
    id: q.id || `${prefix}-q-${idx + 1}`,
    numberLabel: `Question ${idx + 1}`,
    category: q.category || defaultCategory,
    title: q.title,
    question: q.question || q.prompt || q.questionText || '',
    given: normalizeGiven(q.given || q.givenData),
    formula: q.formula || q.relevantFormula,
    steps: Array.isArray(q.steps)
      ? q.steps
      : Array.isArray(q.intermediateSteps)
        ? q.intermediateSteps
        : undefined,
    answer: q.answer || q.solution || q.finalAnswer || '',
    result: q.result,
    explanation: q.explanation || q.conclusionOrNote || q.verifiedNotes,
    subparts: Array.isArray(q.subparts)
      ? q.subparts.map((sp: any, sIdx: number) => ({
          label: sp.label || `(${String.fromCharCode(97 + sIdx)})`,
          prompt: sp.prompt || sp.question || '',
          answer: sp.answer || sp.solution || '',
          steps: Array.isArray(sp.steps) ? sp.steps : undefined,
          result: sp.result,
          note: sp.note,
        }))
      : undefined,
  }));
}

function buildChemistryModuleBundle(
  chapter: Chapter,
  mod: Record<string, any>,
  unitNumber: number
): UnifiedChapterBundle {
  const prefix = `CHEMISTRY_UNIT${unitNumber}`;
  const notesRaw: any[] = mod[`${prefix}_NOTES`] || [];
  const workedRaw: any[] =
    mod[`${prefix}_WORKED_EXAMPLES`] ||
    mod[`${prefix}_WORKED`] ||
    mod[`${prefix}_NUMERICALS`] ||
    [];
  const mcqRaw: any[] = mod[`${prefix}_MCQS`] || [];

  const writtenRaw: any[] = [
    ...(mod[`${prefix}_SHORT_ANSWERS`] || mod[`${prefix}_SHORT`] || []),
    ...(mod[`${prefix}_LONG_ANSWERS`] || mod[`${prefix}_LONG`] || []),
    ...(mod[`${prefix}_EXERCISES`] || []),
    ...(mod[`${prefix}_PDF_QUESTIONS`] || []),
    ...(mod[`${prefix}_TEXTBOOK_ANSWERS`] || []),
    ...(mod[`${prefix}_QUESTIONS`] || []),
    ...(mod[`${prefix}_TEST_YOURSELF`] || []),
    ...(mod[`${prefix}_CHECKS`] || []),
    ...(mod[`${prefix}_REVIEW`] || []),
  ];

  const activityRaw: any[] =
    mod[`${prefix}_ACTIVITIES`] || mod[`${prefix}_ACTIVITY_ANSWERS`] || [];

  const importantRaw: any[] = [
    ...(mod[`${prefix}_IMPORTANT`] || []),
    ...(mod[`${prefix}_HIGH_YIELD`] || []),
    ...(mod[`${prefix}_HIGH_YIELD_NUMERICALS`] || []),
  ];

  const standardNote = CHAPTER_NOTES.find((n) => n.chapterId === chapter.id);

  return {
    chapterId: chapter.id,
    subjectId: chapter.subjectId,
    title: chapter.title,
    nepaliTitle: chapter.nepaliTitle,
    summary: standardNote?.summary || chapter.description,
    introduction: standardNote?.introduction,
    noteSections: notesRaw.map((sec, idx) => ({
      id: sec.id || `sec-${idx + 1}`,
      title: sec.number ? `${sec.number} ${sec.title}` : sec.title || `Section ${idx + 1}`,
      learningOutcomes: sec.learningOutcomes,
      body: sec.body || sec.content || '',
    })),
    definitions: standardNote?.definitions || [],
    formulas: standardNote?.formulas || [],
    numericals: normalizeWorkedArray(workedRaw, `${chapter.id}-num`),
    mcqs: normalizeMcqArray(mcqRaw, chapter.id),
    writtenQuestions: normalizeWrittenArray(writtenRaw, chapter.id),
    activities: activityRaw.map((a, idx) => ({
      id: `act-${idx + 1}`,
      title: a.title || `Activity ${idx + 1}`,
      question: a.question || '',
      answer: a.answer || '',
    })),
    importantQuestions: importantRaw.map((iq, idx) => ({
      id: `imp-${idx + 1}`,
      title: iq.title || `Important Question ${idx + 1}`,
      question: iq.question || '',
      answer:
        iq.answer ||
        iq.solution ||
        (Array.isArray(iq.subparts)
          ? iq.subparts.map((s: any) => `**${s.label}** ${s.prompt}\n${s.answer}`).join('\n\n')
          : ''),
    })),
    quickRevisionPoints: standardNote?.quickRevisionPoints || [],
    commonMistakes: standardNote?.commonMistakesToAvoid || [],
    diagrams: CHAPTER_DIAGRAMS[chapter.id] || [],
    sourceCitations: ['Curriculum Development Centre (CDC) Nepal — Grade 11 Chemistry'],
    statusLabel: 'Curriculum Verified',
  };
}

function buildPhysicsOrComputerBundle(
  chapter: Chapter,
  mod: Record<string, any>,
  prefix: string,
  extraTableMarkdown?: string
): UnifiedChapterBundle {
  const meta = mod[`${prefix}_METADATA`] || {};
  const notesRaw: any[] = mod[`${prefix}_NOTES`] || [];
  const workedRaw: any[] = mod[`${prefix}_WORKED_EXAMPLES`] || [];
  const mcqRaw: any[] = mod[`${prefix}_MCQS`] || [];
  const writtenRaw: any[] = mod[`${prefix}_EXERCISES_WRITTEN`] || [];
  const revisionRaw: any[] = mod[`${prefix}_REVISION_CONCEPTS`] || [];

  const noteSections: UnifiedNoteSection[] = notesRaw.map((sec, idx) => ({
    id: sec.id || `sec-${idx + 1}`,
    title: sec.sectionNumber ? `${sec.sectionNumber} ${sec.title}` : sec.title,
    summary: sec.summary,
    learningOutcomes: sec.learningOutcomes,
    body: sec.content || sec.body || '',
  }));

  if (extraTableMarkdown) {
    noteSections.push({
      id: 'dimensions-reference-table',
      title: 'Dimensional Formulas & SI Units Reference Table',
      summary: 'Complete CDC textbook reference of 35 common physical quantities, formulas, and dimensions.',
      body: extraTableMarkdown,
    });
  }

  return {
    chapterId: chapter.id,
    subjectId: chapter.subjectId,
    title: meta.title || chapter.title,
    nepaliTitle: meta.nepaliTitle || chapter.nepaliTitle,
    summary: chapter.description,
    noteSections,
    definitions: [],
    formulas: [],
    numericals: normalizeWorkedArray(workedRaw, `${chapter.id}-num`),
    mcqs: normalizeMcqArray(mcqRaw, chapter.id),
    writtenQuestions: normalizeWrittenArray(writtenRaw, chapter.id),
    activities: [],
    importantQuestions: revisionRaw.map((r, idx) => ({
      id: r.id || `rev-${idx + 1}`,
      title: r.title || `Key Concept ${idx + 1}`,
      question: r.title || 'Key Examination Concept',
      answer: [r.explanation, r.examTip ? `**Exam Tip:** ${r.examTip}` : ''].filter(Boolean).join('\n\n'),
      basis: r.tag || 'CDC Curriculum Focus',
    })),
    quickRevisionPoints: [],
    commonMistakes: [],
    diagrams: CHAPTER_DIAGRAMS[chapter.id] || [],
    sourceCitations: [
      meta.textbookEdition || 'Curriculum Development Centre (CDC) Nepal — Grade 11 Curriculum',
    ],
    statusLabel: 'Curriculum Verified',
  };
}

function buildMathSpecialBundle(chapter: Chapter, isCh15: boolean): UnifiedChapterBundle {
  const mod: Record<string, any> = isCh15 ? MathC15 : MathC17;
  const prefix = isCh15 ? 'MATH_CHAPTER15' : 'MATH_CHAPTER17';
  const notesRaw: any[] = mod[`${prefix}_NOTES`] || [];
  const workedRaw: any[] = mod[`${prefix}_WORKED_EXAMPLES`] || [];
  const mcqRaw: any[] = mod[`${prefix}_MCQS`] || [];
  const importantRaw: any[] = mod[`${prefix}_IMPORTANT_QUESTIONS`] || [];
  const writtenRaw: any[] = isCh15
    ? [
        ...(mod.MATH_CHAPTER15_EXERCISE_15_1 || []),
        ...(mod.MATH_CHAPTER15_EXERCISE_15_2 || []),
        ...(mod.MATH_CHAPTER15_EXERCISE_15_3 || []),
      ]
    : [...(mod.MATH_CHAPTER17_EXERCISE_17_1 || [])];

  return {
    chapterId: chapter.id,
    subjectId: chapter.subjectId,
    title: chapter.title,
    nepaliTitle: chapter.nepaliTitle,
    summary: chapter.description,
    noteSections: notesRaw.map((s, idx) => ({
      id: s.id || `sec-${idx + 1}`,
      title: s.number ? `${s.number} ${s.title}` : s.title,
      learningOutcomes: s.learningOutcomes,
      body: s.content || '',
    })),
    definitions: [],
    formulas: [],
    numericals: normalizeWorkedArray(workedRaw, `${chapter.id}-num`),
    mcqs: normalizeMcqArray(mcqRaw, chapter.id),
    writtenQuestions: writtenRaw.map((q, idx) => ({
      id: q.id || `math-q-${idx + 1}`,
      numberLabel: `Question ${idx + 1}`,
      category: q.exerciseNumber ? `Exercise ${q.exerciseNumber}` : undefined,
      title: q.title,
      question: q.prompt || '',
      formula: q.relevantFormula,
      steps: q.steps,
      answer: q.finalAnswer || '',
      explanation: q.verifiedNotes,
    })),
    activities: [],
    importantQuestions: importantRaw.map((iq, idx) => ({
      id: iq.id || `imp-${idx + 1}`,
      title: iq.title,
      question: iq.question || '',
      answer: iq.solution || '',
      marks: iq.marks,
      basis: iq.nebRelevance,
    })),
    quickRevisionPoints: [],
    commonMistakes: [],
    diagrams: CHAPTER_DIAGRAMS[chapter.id] || [],
    sourceCitations: ['Basic Mathematics Grade XI — NEB / CDC Calculus Unit'],
    statusLabel: 'Curriculum Verified',
  };
}

function formatDimensionsTableMarkdown(): string {
  const rows = PhyC1.PHYSICS_CHAPTER1_DIMENSIONS_TABLE.map(
    (d) => `| ${d.sn} | ${d.quantity} | ${d.formula} | $${d.dimensionalFormula}$ | $${d.siUnit}$ |`
  );
  return [
    '| S.N. | Physical Quantity | Relation / Formula | Dimensional Formula | SI Unit |',
    '|---|---|---|---|---|',
    ...rows,
  ].join('\n');
}

function getQuestionsForChapter(chapterId: string, subjectId: string) {
  return SOLVED_QUESTIONS.filter((q) => {
    if (q.subjectId !== subjectId && subjectId) return false;
    if (q.chapterId === chapterId) return true;
    if (subjectId === 'g11-sci-math' && chapterId.startsWith('g11-mat-text-c')) {
      return getGrade11MathTextbookChapterForRecord(q) === chapterId;
    }
    return false;
  });
}

function getImportantForChapter(chapterId: string, subjectId: string) {
  return IMPORTANT_QUESTIONS.filter((iq) => {
    if (iq.subjectId !== subjectId && subjectId) return false;
    if (iq.chapterId === chapterId) return true;
    if (subjectId === 'g11-sci-math' && chapterId.startsWith('g11-mat-text-c')) {
      return getGrade11MathTextbookChapterForRecord(iq) === chapterId;
    }
    return false;
  });
}

/**
 * Returns the complete, unified learning bundle for any chapter across Grades 6–12.
 */
export function getUnifiedChapterBundle(
  chapterId: string,
  subjectId?: string
): UnifiedChapterBundle | null {
  const chapter = CHAPTERS.find(
    (c) => c.id === chapterId && (!subjectId || c.subjectId === subjectId)
  ) || CHAPTERS.find((c) => c.id === chapterId);

  if (!chapter) return null;

  // 1. Specialized Chemistry Units 1–17
  const chemMatch = CHEM_UNIT_MODULES[chapter.id];
  if (chemMatch) {
    return buildChemistryModuleBundle(chapter, chemMatch.mod, chemMatch.unit);
  }

  // 2. Specialized Physics Chapters 1–26
  const phyMatch = PHY_MODULES[chapter.id];
  if (phyMatch) {
    const extra = phyMatch.ch === 1 ? formatDimensionsTableMarkdown() : undefined;
    return buildPhysicsOrComputerBundle(
      chapter,
      phyMatch.mod,
      `PHYSICS_CHAPTER${phyMatch.ch}`,
      extra
    );
  }

  // 3. Specialized Computer Units 1–8
  const csMatch = CS_MODULES[chapter.id];
  if (csMatch) {
    return buildPhysicsOrComputerBundle(chapter, csMatch.mod, `COMPUTER_UNIT${csMatch.unit}`);
  }

  // 4. Specialized Grade 11 Math Ch 15 & Ch 17
  if (chapter.id === getGrade11MathTextbookChapterId(15) || chapter.id === 'g11-mat-c13') {
    return buildMathSpecialBundle(chapter, true);
  }
  if (chapter.id === getGrade11MathTextbookChapterId(17)) {
    return buildMathSpecialBundle(chapter, false);
  }

  // 5. Standard CHAPTER_NOTES + SOLVED_QUESTIONS + ASSIGNMENTS + IMPORTANT_QUESTIONS
  const note = CHAPTER_NOTES.find(
    (n) =>
      n.chapterId === chapter.id ||
      (chapter.subjectId === 'g11-sci-math' &&
        getGrade11MathTextbookChapterForRecord(n) === chapter.id)
  );
  const solved = getQuestionsForChapter(chapter.id, chapter.subjectId);
  const important = getImportantForChapter(chapter.id, chapter.subjectId);
  const assignments = ASSIGNMENTS.filter((a) => a.chapterId === chapter.id);

  const mcqsRaw = solved.filter((q) => q.type === 'mcq' && q.options && q.options.length > 0);
  const writtenRaw = solved.filter((q) => q.type !== 'mcq');

  const noteSections: UnifiedNoteSection[] = [];
  if (note?.lessonText) {
    noteSections.push({
      id: 'lesson-text',
      title: note.isPrescribedText ? 'Lesson Reading Text' : 'Core Study Guide',
      body: note.lessonText,
    });
  }
  if (note?.sections) {
    note.sections.forEach((s, idx) => {
      const subText = s.subsections?.length
        ? '\n\n' + s.subsections.map((sub) => `### ${sub.title}\n${sub.content}`).join('\n\n')
        : '';
      noteSections.push({
        id: `std-sec-${idx + 1}`,
        title: s.heading,
        body: `${s.content}${subText}`,
        callout: s.callout,
      });
    });
  }

  // Include assignments inside written exercises
  const assignmentWritten: UnifiedWrittenQuestion[] = assignments.flatMap((asg) =>
    asg.subQuestions.map((sq, sIdx) => ({
      id: `${asg.id}-${sIdx}`,
      numberLabel: `Assignment ${asg.assignmentNumber} (${sq.number})`,
      category: asg.title,
      question: sq.question,
      steps: sq.workingNotes,
      answer: sq.fullSolution,
      result: sq.finalResult,
    }))
  );

  return {
    chapterId: chapter.id,
    subjectId: chapter.subjectId,
    title: note?.title || chapter.title,
    nepaliTitle: chapter.nepaliTitle,
    summary: note?.summary || chapter.description,
    introduction: note?.introduction,
    lessonText: note?.lessonText,
    noteSections,
    definitions: note?.definitions || [],
    formulas: note?.formulas || [],
    numericals: normalizeWorkedArray(note?.stepByStepExamples, `${chapter.id}-ex`),
    mcqs: normalizeMcqArray(mcqsRaw, chapter.id),
    writtenQuestions: [
      ...normalizeWrittenArray(writtenRaw, chapter.id),
      ...assignmentWritten,
    ],
    activities: [],
    importantQuestions: important.map((iq, idx) => ({
      id: iq.id || `imp-${idx + 1}`,
      title: iq.topicTitle || `Important Question ${idx + 1}`,
      question: iq.questionText,
      answer: iq.fullVerifiedAnswer || iq.solutionSummary,
      marks: iq.marks,
      basis: iq.defensibleBasis,
      keyPoints: iq.keyPointsNeededForFullMarks,
    })),
    quickRevisionPoints: note?.quickRevisionPoints || [],
    commonMistakes: note?.commonMistakesToAvoid || [],
    diagrams: CHAPTER_DIAGRAMS[chapter.id] || [],
    sourceCitations:
      note?.sourceReferences?.map((sr) => sr.name) || [
        'Curriculum Development Centre (CDC) & NEB Nepal',
      ],
    statusLabel: note?.status === 'verified' ? 'Curriculum Verified' : 'Syllabus Overview',
  };
}

export interface ChapterAvailabilitySummary {
  hasContent: boolean;
  notesCount: number;
  numericalsCount: number;
  exercisesCount: number;
  importantCount: number;
}

const statsCache = new Map<string, ChapterAvailabilitySummary>();

export function getChapterAvailability(chapterId: string, subjectId: string): ChapterAvailabilitySummary {
  const key = `${subjectId}:${chapterId}`;
  const cached = statsCache.get(key);
  if (cached) return cached;

  const bundle = getUnifiedChapterBundle(chapterId, subjectId);
  if (!bundle) {
    const empty = { hasContent: false, notesCount: 0, numericalsCount: 0, exercisesCount: 0, importantCount: 0 };
    statsCache.set(key, empty);
    return empty;
  }

  const notesCount =
    bundle.noteSections.length +
    (bundle.introduction ? 1 : 0) +
    bundle.definitions.length +
    bundle.formulas.length;
  const numericalsCount = bundle.numericals.length;
  const exercisesCount =
    bundle.mcqs.length + bundle.writtenQuestions.length + bundle.activities.length;
  const importantCount = bundle.importantQuestions.length;

  const result: ChapterAvailabilitySummary = {
    hasContent: notesCount + numericalsCount + exercisesCount + importantCount > 0,
    notesCount,
    numericalsCount,
    exercisesCount,
    importantCount,
  };
  statsCache.set(key, result);
  return result;
}

/**
 * Extracts concise, authentic repository context for the AI Study Companion
 * when a student asks for help from an open chapter.
 */
export function buildChapterAiContext(chapterId: string, subjectId?: string): string {
  const bundle = getUnifiedChapterBundle(chapterId, subjectId);
  const subject = SUBJECTS.find((s) => s.id === (subjectId || bundle?.subjectId));
  if (!bundle) return '';

  const parts: string[] = [];
  if (subject) {
    parts.push(`Grade ${subject.grade} • ${subject.stream || 'General'} • ${subject.name}`);
  }
  parts.push(`Chapter: ${bundle.title}`);
  if (bundle.summary) parts.push(`Summary: ${bundle.summary}`);
  if (bundle.formulas.length > 0) {
    parts.push(
      'Key Formulas: ' +
        bundle.formulas
          .slice(0, 4)
          .map((f) => `${f.name}: ${f.latex}`)
          .join(' | ')
    );
  }
  if (bundle.noteSections.length > 0) {
    const snippet = bundle.noteSections[0].body.replace(/\s+/g, ' ').slice(0, 420);
    parts.push(`Notes Excerpt: ${snippet}`);
  }
  return parts.join('\n');
}

export function getModelPapersForSubject(grade?: string, subjectId?: string) {
  return MODEL_PAPERS.filter((m) => {
    if (grade && m.grade !== grade) return false;
    if (subjectId && m.subjectId !== subjectId) return false;
    return true;
  });
}
