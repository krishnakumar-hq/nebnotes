export type GradeId = '6' | '7' | '8' | '9' | '10' | '11' | '12';

export type StreamId = 'general' | 'science' | 'management' | 'humanities' | 'education' | 'law';

// --- NCF 2076 & Secondary Education Curriculum 2078-2083 Taxonomy ---

export type CurriculumLevel =
  | 'Basic Level Third Stage'      // Grades 6-8
  | 'Secondary Level Single Track' // Grades 9-10
  | 'Secondary Level NEB';         // Grades 11-12

export type ExamBoard = 'BLE' | 'SEE' | 'NEB';

export type StreamName =
  | 'General Compulsory'
  | 'Optional Electives'
  | 'Science'
  | 'Management'
  | 'Technical & Vocational'
  | 'Sanskrit & Traditional';

export interface Grade {
  id: string;
  gradeNumber: 6 | 7 | 8 | 9 | 10 | 11 | 12;
  level: CurriculumLevel;
  examBoard?: ExamBoard;
  description?: string;
}

export interface Stream {
  id: string;
  name: StreamName;
  slug: StreamId | string;
  description?: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  nepaliName: string;
  grade: GradeId;
  stream?: StreamId;
  applicableStreams?: StreamId[];
  category: 'compulsory' | 'optional_1' | 'optional_2' | 'stream_core';
  description: string;
  creditHours: number;
  iconName: string;
  colorScheme: 'teal' | 'emerald' | 'coral' | 'amber' | 'slate';
  totalChapters: number;
  availableResourcesCount: number;
  displayOrder?: number;

  // NCF 2076 & NEB Specification Grid fields:
  gradeId?: GradeId;
  streamId?: string;
  nebSubjectCode?: string;     // e.g. "0011", "0031", "1011", "3011", "2011", "4011", etc.
  cdcCurriculumCode?: string;  // e.g. "Eng. 003", "Phy. 101", "Mat. 401", "Bmt. 405"
  isCompulsory?: boolean;
  workingHours?: number;       // 128 or 160
  theoryMarks?: number;        // 75 or 50
  practicalMarks?: number;     // 25 or 50
}

export interface UnitChapter {
  id: string;
  subjectId: string;
  unitNumber: number;
  chapterNumber: number;
  title: string;
  nepaliTitle?: string;
  workingHours?: number;
  summaryNotes?: {
    overview?: string;
    ast?: any;
  };
  formulaSheet?: { name: string; latex: string; explanation?: string }[];
  keyDefinitions?: { term: string; nepaliTerm?: string; definition: string }[];
}

export type ResourceDocumentType =
  | 'textbook_exercise'
  | 'model_paper'
  | 'past_paper'
  | 'quick_revision'
  | 'lab_manual';

export interface ResourceDocument {
  id: string;
  chapterId?: string;
  subjectId: string;
  title: string;
  documentType: ResourceDocumentType;
  year?: number; // e.g. 2080, 2079
  sourceUrl?: string;
  isVerified: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type QuestionTaxonomyType =
  | 'MCQ'
  | 'VSA'
  | 'SA'
  | 'LA'
  | 'Numerical'
  | 'Proof_Derivation'
  | 'Diagram'
  | 'FillInTheBlank'
  | 'TrueFalse'
  | 'AssertionReason';

export type CognitiveLevel =
  | 'Knowledge'
  | 'Understanding'
  | 'Application'
  | 'Higher_Ability';

export interface Question {
  id: string;
  chapterId: string;
  resourceDocumentId?: string;
  subQuestionLabel?: string; // e.g. "(a)", "(b)", "i)", "ii)"
  questionText: string;
  nepaliText?: string;
  marks: number;
  questionType: QuestionTaxonomyType;
  cognitiveLevel: CognitiveLevel;
  orderIndex: number;
  createdAt?: string;
  updatedAt?: string;
}

export type SolutionTemplateType =
  | 'standard'
  | 'math_step_by_step'
  | 'physics_numerical'
  | 'accounting_journal_ledger'
  | 'science_diagram_labeled'
  | 'nepali_literature_bhavartha';

export interface SolutionStep {
  stepNumber: number;
  title: string;
  content: string;
  mathFormula?: string;
}

export interface AccountingRow {
  date?: string;
  particulars: string;
  lf?: string;
  debit?: number | string;
  credit?: number | string;
}

export interface MarkingRubricItem {
  criterion: string;
  marksAllocated: number;
}

export interface Solution {
  id: string;
  questionId: string;
  templateType: SolutionTemplateType;
  finalAnswer: string;
  steps: SolutionStep[];
  accountingTables?: AccountingRow[];
  diagramUrl?: string;
  verifiedByTeacher: boolean;
  verifiedByTeacherName?: string;
  markingRubric?: MarkingRubricItem[];
  createdAt?: string;
  updatedAt?: string;
}

export type ResourceStatus =
  | 'draft'
  | 'needs_review'
  | 'verified'
  | 'published'
  | 'rejected'
  | 'needs_correction';

export type ResourceCategory =
  | 'notes'
  | 'solutions'
  | 'assignments'
  | 'important_questions'
  | 'past_papers'
  | 'model_tests'
  | 'study_tools';

export type QuestionType =
  | 'vsa'          // Very Short Answer
  | 'sa'           // Short Answer
  | 'la'           // Long Answer
  | 'conceptual'   // Conceptual Question
  | 'numerical'    // Numerical Calculation
  | 'derivation'   // Derivation / Proof
  | 'mcq'          // Multiple Choice Question
  | 'definition'   // Definition based
  | 'diagram'      // Diagram based
  | 'vocabulary'   // English Ways with Words / Vocabulary
  | 'comprehension'// Reading comprehension
  | 'critical_thinking' // Reflective / Extended answers
  | 'grammar'      // Grammar transformations / word classes
  | 'writing';     // Composition / writing tasks

export interface SourceReference {
  name: string;
  url: string;
  publisher?: string;
  retrievedAt: string;
  license: 'public_curriculum' | 'open_educational' | 'permission_granted' | 'citation_only';
  notes?: string;
}

export interface Chapter {
  id: string;
  subjectId: string;
  number: number;
  title: string;
  nepaliTitle: string;
  description: string;
  topics: string[];
  unitNumber?: number;
  unitTitle?: string;
  lessonNumber?: number;
  lessonTitle?: string;
  curriculumRef?: string;
  section?: string;
  categoryTitle?: string;
  chapterNumberInCategory?: number;
  keyFormulas?: { name: string; latex: string; note?: string }[];
  verifiedNoteId?: string;
  estimatedStudyTimeMinutes: number;
  examWeightageMarks?: number;
  author?: string;
  alternateTitles?: string[];
  totalSections?: number;
  orderIndex?: number;
}

export interface ChapterNoteSubsection {
  title: string;
  content: string;
  subsections?: ChapterNoteSubsection[];
  callout?: { type: 'tip' | 'warning' | 'info' | 'formula'; title: string; text: string };
}

export interface ChapterNoteSection {
  heading: string;
  content: string;
  subsections?: ChapterNoteSubsection[];
  callout?: { type: 'tip' | 'warning' | 'info' | 'formula'; title: string; text: string };
}

export interface ChapterNote {
  id: string;
  chapterId: string;
  subjectId: string;
  grade: GradeId;
  stream?: StreamId;
  title: string;
  summary: string;
  introduction: string;
  lessonText?: string; // The complete original lesson reading text / study material
  isPrescribedText?: boolean; // True only if verbatim prescribed source text is verified & displayed; false for study guides
  mainThemes?: string[]; // Bulleted key themes and concepts of the lesson
  keyCharactersOrFigures?: { name: string; role: string; significance: string }[];
  unitNumber?: number;
  unitTitle?: string;
  lessonNumber?: number;
  lessonTitle?: string;
  section?: string;
  categoryTitle?: string;
  /** Version 2 uses a real nested outline. Version 1 records continue to render lessonText. */
  contentSchemaVersion?: 2;
  topicTitle?: string;
  subtopicTitle?: string;
  outlinePath?: string[];
  sections: ChapterNoteSection[];
  definitions: { term: string; nepaliTerm?: string; definition: string }[];
  formulas: { name: string; latex: string; explanation: string; units?: string }[];
  stepByStepExamples: {
    problemStatement: string;
    given: string[];
    toFind: string;
    formulaUsed: string;
    solutionSteps: string[];
    finalAnswer: string;
    tips?: string;
  }[];
  quickRevisionPoints: string[];
  commonMistakesToAvoid: { mistake: string; correction: string; why: string }[];
  keyGlossary: { term: string; definition: string }[];
  sourceReferences: SourceReference[];
  status: ResourceStatus;
  version: number;
  author: string;
  verifiedBy?: string;
  lastUpdated: string;
  readTimeMinutes: number;
}

export interface SolvedQuestion {
  id: string;
  chapterId: string;
  subjectId: string;
  grade: GradeId;
  stream?: StreamId;
  type: QuestionType;
  questionText: string;
  marks?: number;
  difficulty: 'easy' | 'medium' | 'hard';
  curriculumRef?: string;
  isModelQuestion?: boolean;
  pastExamYear?: number;
  // Curriculum hierarchy relationships
  exerciseNumber?: string; // e.g. "1.1", "2.3", "18.5"
  exerciseId?: string; // e.g. "ex1_1"
  topicId?: string;
  topicTitle?: string;
  questionNumber?: string; // e.g. "1", "4"
  subQuestionNumber?: string; // e.g. "(a)", "(b)", "(i)"
  unitNumber?: number;
  unitTitle?: string;
  lessonNumber?: number;
  lessonTitle?: string;
  sectionName?: string; // e.g. "Ways with words", "Comprehension", "Critical thinking", "Grammar"
  // Solution payload
  givenData?: string[];
  toCalculateOrProve?: string;
  relevantFormula?: string;
  intermediateSteps: string[];
  finalAnswer: string;
  unit?: string;
  conclusionOrNote?: string;
  diagramDescription?: string;
  // Multiple choice fields
  options?: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctOptionKey?: 'A' | 'B' | 'C' | 'D';
  mcqExplanation?: string;
  status: ResourceStatus;
  sourceReferences: SourceReference[];
}

export interface AssignmentItem {
  id: string;
  subjectId: string;
  chapterId: string;
  grade: GradeId;
  stream?: StreamId;
  assignmentNumber: number;
  title: string;
  instructions: string;
  totalMarks: number;
  suggestedDurationMinutes: number;
  subQuestions: {
    number: string; // e.g. "1.a", "1.b"
    marks: number;
    question: string;
    fullSolution: string; // formatted with steps & KaTeX
    workingNotes?: string[];
    finalResult?: string;
  }[];
  sourceReferences: SourceReference[];
  status: ResourceStatus;
  createdAt: string;
}

export interface ImportantQuestion {
  id: string;
  subjectId: string;
  chapterId: string;
  grade: GradeId;
  stream?: StreamId;
  unitNumber?: number;
  unitTitle?: string;
  lessonNumber?: number;
  lessonTitle?: string;
  category: 'high_priority' | 'conceptual' | 'exam_style' | 'past_paper_trend';
  topicTitle?: string;
  frequencyLabel: string; // e.g. "Frequent in NEB 2075-2080"
  examFrequency?: string; // alias for frequencyLabel
  importanceRating: 1 | 2 | 3 | 4 | 5;
  defensibleBasis: string; // e.g. "Covers core specification grid LO 3.2 on Projectile Motion"
  questionText: string;
  marks: number;
  solutionSummary: string;
  fullVerifiedAnswer: string;
  keyPointsNeededForFullMarks: string[];
  sourceReferences: SourceReference[];
  status: ResourceStatus;
}

export interface ModelPaper {
  id: string;
  subjectId: string;
  grade: GradeId;
  stream?: StreamId;
  title: string;
  examinationType: 'neb_official_sample' | 'neb_past_paper' | 'practice_model_set';
  academicYear: string; // e.g. "2080", "2081"
  fullMarks: number;
  passMarks: number;
  timeAllowedHours: number;
  specificationGridNotes: string;
  officialSourceUrl?: string;
  /** Whether the structured question list is complete, partial, or source-only. */
  coverageStatus?: 'complete' | 'partial' | 'source_only';
  /** Direct page/PDF URL when the full paper is hosted outside NEB Notes. */
  paperFileUrl?: string;
  /** Honest source label, e.g. CDC textbook reference or third-party question bank. */
  sourceLabel?: string;
  sections: {
    sectionName: string;
    instructions: string;
    totalMarks: number;
    questions: {
      qNumber: number;
      marks: number;
      question: string;
      answerHint?: string;
      fullSolution?: string;
      orAlternative?: { question: string; fullSolution?: string };
    }[];
  }[];
}

export interface Flashcard {
  id: string;
  subjectId: string;
  chapterId: string;
  grade: GradeId;
  front: string;
  back: string;
  category: 'definition' | 'formula' | 'rule' | 'concept' | 'date';
  hint?: string;
}

export interface UserBookmark {
  id: string;
  userId: string;
  resourceId: string;
  resourceType: ResourceCategory;
  title: string;
  subjectId: string;
  chapterId?: string;
  savedAt: string;
}

export interface UserStudyProgress {
  userId: string;
  chapterId: string;
  subjectId: string;
  notesRead: boolean;
  questionsAttempted: number;
  flashcardsMastered: number;
  quizScorePercent?: number;
  lastStudiedAt: string;
}

export interface ContentCoverageSummary {
  grade: GradeId;
  subjectId: string;
  subjectName: string;
  stream?: StreamId;
  totalChapters: number;
  chaptersWithNotes: number;
  chaptersWithSolutions: number;
  chaptersWithAssignments: number;
  chaptersWithImportantQ: number;
  totalQuestions: number;
  verifiedSourceCount: number;
  pendingReviewCount: number;
  missingChapters: string[];
  lastUpdated: string | null;
  completionPercent: number;
}
