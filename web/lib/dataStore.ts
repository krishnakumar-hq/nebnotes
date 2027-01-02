import {
  GRADES,
  STREAMS,
  SUBJECTS,
  CHAPTERS,
  CHAPTER_NOTES,
  SOLVED_QUESTIONS,
  ASSIGNMENTS,
  IMPORTANT_QUESTIONS,
  MODEL_PAPERS,
  FLASHCARDS,
  getContentCoverageSummary,
  Subject,
  Chapter,
  ChapterNote,
  SolvedQuestion,
  AssignmentItem,
  ImportantQuestion,
  ModelPaper,
  Flashcard,
  UserBookmark,
  UserStudyProgress,
  GradeId,
  StreamId,
  ResourceCategory,
  ResourceStatus,
  preetiToUnicode,
  getGrade11MathTextbookChapterForRecord,
  getGrade11MathTextbookChapterId,
  ALL_BACHELOR_COURSES,
} from '../../shared';
import { EDITOR_STUDIO_SCHOOL_NOTES } from '../../shared/data/editorGeneratedStudioSchoolNotes';
import { filterSubjectsByAcademicScope, findSubjectForAcademicScope, subjectBelongsToStream } from '../../shared/subjectAcademicMetadata';
import { supabase, isSupabaseConfigured } from './supabase';

const BOOKMARKS_STORAGE_KEY = 'neb_notes_user_bookmarks';
const PROGRESS_STORAGE_KEY = 'neb_notes_user_progress';
const QUIZ_HISTORY_KEY = 'neb_notes_quiz_history';
const ERROR_REPORTS_KEY = 'neb_notes_error_reports';
const REVIEWS_STORAGE_KEY = 'neb_notes_admin_reviews';

function notifyLearningSyncMutation(input: {
  entityType: 'bookmark' | 'chapter_progress';
  entityId: string;
  payload: Record<string, unknown>;
  deleted?: boolean;
}) {
  if (
    typeof window === 'undefined' ||
    typeof window.dispatchEvent !== 'function' ||
    typeof CustomEvent === 'undefined'
  ) return;
  window.dispatchEvent(new CustomEvent('nebnotes:learning-mutation', {
    detail: { ...input, deleted: input.deleted === true },
  }));
}

const matchesChapterFilter = (
  record: { chapterId?: string; id?: string; exerciseNumber?: string; sectionName?: string; curriculumRef?: string },
  chapterId: string,
  subjectId?: string,
) => {
  if (record.chapterId === chapterId) return true;
  if (subjectId !== 'g11-sci-math' || !chapterId.startsWith('g11-mat-text-c')) return false;
  return getGrade11MathChapterForRecord(record) === chapterId;
};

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

export interface CurriculumGroup {
  groupKey: string;
  groupTitle: string;
  badgeLabel: string;
  isLiterature: boolean;
  unitNumber?: number;
  categoryTitle?: string;
  chapters: Chapter[];
}

export interface CurriculumSection {
  sectionTitle: string;
  groups: CurriculumGroup[];
}

// Curriculum groups are derived from authored records, so normalize only the
// presentation label. Keep the stored curriculum title untouched.
export const formatCurriculumUnitTitle = (unitNumber: number | undefined, title: string): string => {
  const sourceTitle = title.trim();
  if (unitNumber === undefined) return sourceTitle;
  // Require a real delimiter after the number (so Unit 2 never strips Unit 20).
  const unitPrefix = new RegExp(`^unit\\s+0*${unitNumber}(?=\\s|:|$)\\s*:?\\s*`, 'i');
  let subjectTitle = sourceTitle;
  while (unitPrefix.test(subjectTitle)) {
    subjectTitle = subjectTitle.replace(unitPrefix, '').trim();
  }
  return subjectTitle ? `Unit ${unitNumber}: ${subjectTitle}` : `Unit ${unitNumber}`;
};

const compareCurriculumChapters = (left: Chapter, right: Chapter): number =>
  (left.lessonNumber ?? left.number) - (right.lessonNumber ?? right.number)
  || left.number - right.number;

// Legacy ID remap to guarantee backward compatibility for bookmarked/cached URLs
const LEGACY_CHAPTER_ID_MAP: Record<string, string> = {
  // Legacy Grade 12 placeholder chapters
  'g12-eng-c01': 'g12-eng-u01-l01',
  'g12-eng-c02': 'g12-eng-u02-l01',
  'g12-eng-c03': 'g12-eng-u03-l01',
  // Shorthand poem aliases (p -> pm)
  'g12-eng-p-01': 'g12-eng-pm-01',
  'g12-eng-p-02': 'g12-eng-pm-02',
  'g12-eng-p-03': 'g12-eng-pm-03',
  'g12-eng-p-04': 'g12-eng-pm-04',
  'g12-eng-p-05': 'g12-eng-pm-05',
  'g11-eng-p-01': 'g11-eng-pm-01',
  'g11-eng-p-02': 'g11-eng-pm-02',
  'g11-eng-p-03': 'g11-eng-pm-03',
  'g11-eng-p-04': 'g11-eng-pm-04',
  'g11-eng-p-05': 'g11-eng-pm-05',
};

export const dataStore = {
  // Grades & Streams
  getGrades: () => GRADES,
  getGradeById: (id: GradeId) => GRADES.find((g) => g.id === id),
  getStreams: () => STREAMS,
  getStreamById: (id: StreamId) => STREAMS.find((s) => s.id === id),

  // Subjects
  getSubjects: (grade?: GradeId | string, stream?: StreamId | string) =>
    filterSubjectsByAcademicScope(SUBJECTS, grade, stream),
  getSubjectById: (id: string) => {
    if (id === 'g11-mgmt-cs' || id === 'g11-cs') {
      return SUBJECTS.find((s) => s.id === 'g11-sci-cs');
    }
    return SUBJECTS.find((s) => s.id === id);
  },

  // Chapters
  getChapters: () => CHAPTERS,
  getChaptersBySubject: (subjectId: string, unitNumber?: number) => {
    const targetSubjectId = (subjectId === 'g11-mgmt-cs' || subjectId === 'g11-cs') ? 'g11-sci-cs' : subjectId;
    return CHAPTERS.filter((c) => {
      if (c.subjectId !== targetSubjectId) return false;
      if (unitNumber !== undefined && c.unitNumber !== unitNumber) return false;
      return true;
    }).sort((a, b) => a.number - b.number);
  },
  getUnitsBySubject: (subjectId: string) => {
    const chaps = CHAPTERS.filter((c) => c.subjectId === subjectId);
    const unitMap = new Map<number | string, { unitNumber: number; unitTitle: string; section?: string; categoryTitle?: string; chapters: Chapter[] }>();
    chaps.forEach((c) => {
      // For language subjects with literature, group by categoryTitle if not a unit
      const uKey = c.unitNumber ? c.unitNumber : (c.categoryTitle || c.number);
      const uNum = c.unitNumber || c.number;
      const uTitle = c.categoryTitle || c.unitTitle || c.title;
      if (!unitMap.has(uKey)) {
        unitMap.set(uKey, {
          unitNumber: uNum,
          unitTitle: uTitle,
          section: c.section,
          categoryTitle: c.categoryTitle,
          chapters: [],
        });
      }
      unitMap.get(uKey)!.chapters.push(c);
    });
    return Array.from(unitMap.values())
      .map((unit) => ({
        ...unit,
        chapters: [...unit.chapters].sort(compareCurriculumChapters),
      }))
      .sort((left, right) => left.unitNumber - right.unitNumber);
  },
  getCurriculumStructureBySubject: (subjectId: string): CurriculumSection[] => {
    const chaps = CHAPTERS.filter((c) => c.subjectId === subjectId);
    const hasSections = chaps.some((c) => Boolean(c.section));

    if (!hasSections) {
      // Default single section structure
      const units = dataStore.getUnitsBySubject(subjectId);
      return [
        {
          sectionTitle: 'Curriculum Units & Lessons',
          groups: units.map((u) => ({
            groupKey: `unit-${u.unitNumber}`,
            groupTitle: formatCurriculumUnitTitle(u.unitNumber, u.unitTitle),
            badgeLabel: `Unit ${u.unitNumber}`,
            isLiterature: false,
            unitNumber: u.unitNumber,
            chapters: u.chapters,
          })),
        },
      ];
    }

    // Section-based structure (e.g. English)
    const sectionNames = Array.from(new Set(chaps.map((c) => c.section || 'General Curriculum')));
    return sectionNames.map((secName) => {
      const sectionChaps = chaps.filter((c) => (c.section || 'General Curriculum') === secName);
      const isLitSection = secName.toLowerCase().includes('literature');

      if (!isLitSection) {
        // Group by unitNumber (Units 1 to 20)
        const unitMap = new Map<number, { unitNumber: number; unitTitle: string; chapters: Chapter[] }>();
        sectionChaps.forEach((c) => {
          const uNum = c.unitNumber || c.number;
          const uTitle = c.unitTitle || c.title;
          if (!unitMap.has(uNum)) {
            unitMap.set(uNum, { unitNumber: uNum, unitTitle: uTitle, chapters: [] });
          }
          unitMap.get(uNum)!.chapters.push(c);
        });
        const sortedUnits = Array.from(unitMap.values()).sort((a, b) => a.unitNumber - b.unitNumber);

        return {
          sectionTitle: secName,
          groups: sortedUnits.map((u) => ({
            groupKey: `unit-${u.unitNumber}`,
            groupTitle: formatCurriculumUnitTitle(u.unitNumber, u.unitTitle),
            badgeLabel: `Unit ${u.unitNumber}`,
            isLiterature: false,
            unitNumber: u.unitNumber,
            chapters: [...u.chapters].sort(compareCurriculumChapters),
          })),
        };
      }

      // Literature Section: Group by categoryTitle in prescribed order
      const prescribedCategories = ['Short Stories', 'Poems', 'Essays', 'One Act Plays'];
      const groups: CurriculumGroup[] = [];

      prescribedCategories.forEach((cat) => {
        const catChaps = sectionChaps
          .filter((c) => (c.categoryTitle || '').toLowerCase() === cat.toLowerCase())
          .sort((a, b) => (a.chapterNumberInCategory || a.number) - (b.chapterNumberInCategory || b.number));
        if (catChaps.length > 0) {
          groups.push({
            groupKey: `cat-${cat.toLowerCase().replace(/\s+/g, '-')}`,
            groupTitle: cat,
            badgeLabel: cat,
            isLiterature: true,
            categoryTitle: cat,
            chapters: catChaps,
          });
        }
      });

      return {
        sectionTitle: secName,
        groups,
      };
    });
  },
  getChapterById: (id: string, subjectId?: string) => {
    if (subjectId) {
      const targetSubjectId = (subjectId === 'g11-mgmt-cs' || subjectId === 'g11-cs') ? 'g11-sci-cs' : subjectId;
      const found = CHAPTERS.find((c) => c.id === id && c.subjectId === targetSubjectId);
      if (found) return found;
      const mapped = LEGACY_CHAPTER_ID_MAP[id];
      if (mapped) return CHAPTERS.find((c) => c.id === mapped && c.subjectId === subjectId);
      return undefined;
    }
    const found = CHAPTERS.find((c) => c.id === id);
    if (found) return found;
    const mapped = LEGACY_CHAPTER_ID_MAP[id];
    if (mapped) return CHAPTERS.find((c) => c.id === mapped);
    return undefined;
  },
  getChapterForQuestion: (question: SolvedQuestion) => {
    const chapterId = question.subjectId === 'g11-sci-math'
      ? getGrade11MathChapterForRecord(question)
      : question.chapterId;
    return chapterId ? CHAPTERS.find((chapter) => chapter.id === chapterId) : undefined;
  },
  getChapterForImportantQuestion: (question: ImportantQuestion) => {
    const chapterId = question.subjectId === 'g11-sci-math'
      ? getGrade11MathChapterForRecord(question)
      : question.chapterId;
    return chapterId ? CHAPTERS.find((chapter) => chapter.id === chapterId) : undefined;
  },
  getChapterForAssignment: (assignment: AssignmentItem) => {
    const chapterId = assignment.subjectId === 'g11-sci-math'
      ? getGrade11MathChapterForRecord(assignment)
      : assignment.chapterId;
    return chapterId ? CHAPTERS.find((chapter) => chapter.id === chapterId) : undefined;
  },

  // Chapter Notes
  getChapterNote: (chapterId: string, subjectId?: string) => {
    if (subjectId === 'g11-sci-math' && chapterId === 'g11-mat-text-c10') {
      // For Pair of Straight Lines, the latest published Python Studio note is
      // the single student-facing source. Older static curriculum material is
      // deliberately retained in CHAPTER_NOTES for the admin/editor library.
      const currentStudioNote = EDITOR_STUDIO_SCHOOL_NOTES
        .filter((note) => (
          note.status === 'published'
          && note.subjectId === subjectId
          && getGrade11MathChapterForRecord(note) === chapterId
        ))
        .sort((left, right) => (
          (right.version || 0) - (left.version || 0)
          || (Date.parse(right.lastUpdated || '') || 0) - (Date.parse(left.lastUpdated || '') || 0)
        ))[0];
      if (currentStudioNote) return currentStudioNote;
    }
    if (subjectId) {
      const found = CHAPTER_NOTES.find((n) => (
        n.subjectId === subjectId
        && (n.chapterId === chapterId || (
          subjectId === 'g11-sci-math'
          && getGrade11MathChapterForRecord(n) === chapterId
        ))
      ));
      if (found) return found;
      const mapped = LEGACY_CHAPTER_ID_MAP[chapterId];
      if (mapped) return CHAPTER_NOTES.find((n) => n.chapterId === mapped && n.subjectId === subjectId);
      return undefined;
    }
    const found = CHAPTER_NOTES.find((n) => n.chapterId === chapterId);
    if (found) return found;
    const mapped = LEGACY_CHAPTER_ID_MAP[chapterId];
    if (mapped) return CHAPTER_NOTES.find((n) => n.chapterId === mapped);
    return undefined;
  },
  getAllNotes: () => CHAPTER_NOTES,

  // Solved Questions
  getQuestions: (filter?: {
    grade?: GradeId;
    stream?: StreamId;
    subjectId?: string;
    chapterId?: string;
    unitNumber?: number;
    lessonNumber?: number;
    type?: string;
    isModelQuestion?: boolean;
    exercise?: string;
    topic?: string;
    searchQuery?: string;
    status?: ResourceStatus;
  }) => {
    return SOLVED_QUESTIONS.filter((q) => {
      if (filter?.grade && q.grade !== filter.grade) return false;
      if (filter?.stream) {
        const subject = findSubjectForAcademicScope(SUBJECTS, q.subjectId);
        if (!subject || !subjectBelongsToStream(subject, filter.stream)) return false;
      }
      if (filter?.subjectId && q.subjectId !== filter.subjectId) return false;
      if (filter?.chapterId && filter.subjectId === 'g11-sci-math' && filter.chapterId.startsWith('g11-mat-text-c')) {
        if (getGrade11MathChapterForRecord(q) !== filter.chapterId) return false;
      } else if (filter?.chapterId) {
        const mapped = LEGACY_CHAPTER_ID_MAP[filter.chapterId];
        if (q.chapterId !== filter.chapterId && q.chapterId !== mapped) return false;
      }
      if (filter?.unitNumber !== undefined && q.unitNumber !== filter.unitNumber) return false;
      if (filter?.lessonNumber !== undefined && q.lessonNumber !== filter.lessonNumber) return false;
      if (filter?.type && q.type !== filter.type) return false;
      if (filter?.isModelQuestion !== undefined && q.isModelQuestion !== filter.isModelQuestion) return false;
      if (filter?.status && q.status !== filter.status) return false;
      if (filter?.exercise) {
        const ex = q.exerciseNumber || (q.curriculumRef?.match(/Exercise\s+([\d\.]+)/i)?.[1]);
        if (ex !== filter.exercise) return false;
      }
      if (filter?.topic) {
        const top = (q.topicTitle || '').toLowerCase();
        if (!top.includes(filter.topic.toLowerCase())) return false;
      }
      if (filter?.searchQuery) {
        const sq = filter.searchQuery.toLowerCase();
        const matches =
          q.questionText.toLowerCase().includes(sq) ||
          q.finalAnswer.toLowerCase().includes(sq) ||
          (q.curriculumRef && q.curriculumRef.toLowerCase().includes(sq)) ||
          (q.topicTitle && q.topicTitle.toLowerCase().includes(sq));
        if (!matches) return false;
      }
      return true;
    });
  },
  getQuestionById: (id: string) => SOLVED_QUESTIONS.find((q) => q.id === id),

  // Exercises helper
  getQuestionSectionsByChapter: (chapterId: string) => {
    const questions = SOLVED_QUESTIONS.filter((q) => (
      q.chapterId === chapterId
      || (q.subjectId === 'g11-sci-math' && getGrade11MathChapterForRecord(q) === chapterId)
    ));
    const sectionsMap = new Map<string, { sectionName: string; count: number }>();
    questions.forEach((q) => {
      if (q.sectionName) {
        const existing = sectionsMap.get(q.sectionName);
        if (existing) {
          existing.count += 1;
        } else {
          sectionsMap.set(q.sectionName, { sectionName: q.sectionName, count: 1 });
        }
      }
    });
    return Array.from(sectionsMap.values());
  },

  getExercisesByChapter: (chapterId: string) => {
    const questions = SOLVED_QUESTIONS.filter((q) => (
      q.chapterId === chapterId
      || (q.subjectId === 'g11-sci-math' && getGrade11MathChapterForRecord(q) === chapterId)
    ));
    const exercisesMap = new Map<string, { exerciseNumber: string; count: number; topicTitle?: string; sectionName?: string; label?: string }>();
    questions.forEach((q) => {
      const exNum = q.exerciseNumber || (q.curriculumRef?.match(/Exercise\s+([\d\.]+)/i)?.[1]);
      if (exNum) {
        // Use composite key if sectionName exists to prevent cross-section collisions (e.g. Ways with words Ex 1 vs Comprehension Ex 1)
        const key = q.sectionName ? `${q.sectionName}:::${exNum}` : exNum;
        const existing = exercisesMap.get(key);
        if (existing) {
          existing.count += 1;
          if (!existing.sectionName && q.sectionName) existing.sectionName = q.sectionName;
        } else {
          exercisesMap.set(key, {
            exerciseNumber: exNum,
            count: 1,
            topicTitle: q.topicTitle,
            sectionName: q.sectionName,
            label: q.sectionName ? `${q.sectionName} — Ex ${exNum}` : `Exercise ${exNum}`,
          });
        }
      }
    });
    return Array.from(exercisesMap.values()).sort((a, b) => {
      const aParts = a.exerciseNumber.split('.').map(Number);
      const bParts = b.exerciseNumber.split('.').map(Number);
      if (!isNaN(aParts[0]) && !isNaN(bParts[0])) {
        return aParts[0] !== bParts[0] ? aParts[0] - bParts[0] : (aParts[1] || 0) - (bParts[1] || 0);
      }
      return a.exerciseNumber.localeCompare(b.exerciseNumber);
    });
  },

  // Assignments
  getAssignments: (filter?: { grade?: GradeId; subjectId?: string; chapterId?: string }) => {
    return ASSIGNMENTS.filter((a) => {
      if (filter?.grade && a.grade !== filter.grade) return false;
      if (filter?.subjectId && a.subjectId !== filter.subjectId) return false;
      if (filter?.chapterId && !matchesChapterFilter(a, filter.chapterId, filter.subjectId)) return false;
      return true;
    });
  },
  getAssignmentById: (id: string) => ASSIGNMENTS.find((a) => a.id === id),

  // Important Questions
  getImportantQuestions: (filter?: {
    grade?: GradeId;
    stream?: StreamId;
    subjectId?: string;
    chapterId?: string;
    unitNumber?: number;
    lessonNumber?: number;
    topic?: string;
    category?: string;
    searchQuery?: string;
  }) => {
    return IMPORTANT_QUESTIONS.filter((iq) => {
      if (filter?.grade && iq.grade !== filter.grade) return false;
      if (filter?.stream) {
        const subject = findSubjectForAcademicScope(SUBJECTS, iq.subjectId);
        if (!subject || !subjectBelongsToStream(subject, filter.stream)) return false;
      }
      if (filter?.subjectId && iq.subjectId !== filter.subjectId) return false;
      if (filter?.chapterId && filter.subjectId === 'g11-sci-math' && filter.chapterId.startsWith('g11-mat-text-c')) {
        if (getGrade11MathChapterForRecord(iq) !== filter.chapterId) return false;
      } else if (filter?.chapterId) {
        const mapped = LEGACY_CHAPTER_ID_MAP[filter.chapterId];
        if (iq.chapterId !== filter.chapterId && iq.chapterId !== mapped) return false;
      }
      if (filter?.unitNumber !== undefined && iq.unitNumber !== filter.unitNumber) return false;
      if (filter?.lessonNumber !== undefined && iq.lessonNumber !== filter.lessonNumber) return false;
      if (filter?.category && iq.category !== filter.category) return false;
      if (filter?.topic) {
        const top = (iq.topicTitle || iq.defensibleBasis || '').toLowerCase();
        if (!top.includes(filter.topic.toLowerCase())) return false;
      }
      if (filter?.searchQuery) {
        const sq = filter.searchQuery.toLowerCase();
        const matches =
          iq.questionText.toLowerCase().includes(sq) ||
          iq.solutionSummary.toLowerCase().includes(sq) ||
          iq.defensibleBasis.toLowerCase().includes(sq);
        if (!matches) return false;
      }
      return true;
    });
  },

  // Model Papers
  getModelPapers: (filter?: { grade?: GradeId; subjectId?: string }) => {
    return MODEL_PAPERS.filter((p) => {
      if (filter?.grade && p.grade !== filter.grade) return false;
      if (filter?.subjectId && p.subjectId !== filter.subjectId) return false;
      return true;
    });
  },

  // Flashcards
  getFlashcards: (subjectId?: string, chapterId?: string) => {
    return FLASHCARDS.filter((fc) => {
      if (subjectId && fc.subjectId !== subjectId) return false;
      if (chapterId && fc.chapterId !== chapterId) return false;
      return true;
    });
  },

  // Content Coverage
  getContentCoverage: () => getContentCoverageSummary(),

  // Unified Search
  search: (
    query: string,
    filters?: {
      grade?: string;
      stream?: string;
      category?: string;
      subjectId?: string;
      chapterId?: string;
      scope?: 'all' | 'school' | 'bachelors';
      programmeId?: string;
      semester?: string | number;
    }
  ) => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    // Also support search with Preeti-normalized candidate
    const unicodeCandidate = preetiToUnicode(query.trim()).toLowerCase();
    const matchesQuery = (str?: string) => {
      if (!str) return false;
      const lower = str.toLowerCase();
      return lower.includes(q) || (unicodeCandidate !== q && lower.includes(unicodeCandidate));
    };

    const results: Array<{
      id: string;
      title: string;
      snippet: string;
      category: ResourceCategory | 'bachelors_course';
      learningSection: 'school' | 'bachelors';
      url: string;
      grade?: string;
      subjectName?: string;
      badgeText?: string;
      programmeId?: string;
      semesterNumber?: number;
      courseCode?: string;
    }> = [];

    const includeSchool =
      filters?.scope !== 'bachelors' && !filters?.programmeId && !filters?.semester;
    const includeBachelors =
      filters?.scope !== 'school' && !filters?.grade && !filters?.stream && !filters?.chapterId;

    if (includeSchool) {
      // Search Notes (Title, Summary, Intro, Section Headings & Content)
      CHAPTER_NOTES.forEach((note) => {
        const subject = SUBJECTS.find((s) => s.id === note.subjectId);
        if (filters?.grade && note.grade !== filters.grade) return;
        if (filters?.subjectId && note.subjectId !== filters.subjectId) return;
        if (filters?.chapterId && !matchesChapterFilter(note, filters.chapterId, filters.subjectId)) return;
        if (filters?.category && filters.category !== 'notes') return;

        const titleMatch = matchesQuery(note.title);
        const summaryMatch = matchesQuery(note.summary);
        const introMatch = matchesQuery(note.introduction);
        const lessonTextMatch = note.lessonText ? matchesQuery(note.lessonText) : false;
        const themeMatch = note.mainThemes ? note.mainThemes.some((th) => matchesQuery(th)) : false;
        const sectionMatch = note.sections.some(
          (sec) => matchesQuery(sec.heading) || matchesQuery(sec.content)
        );

        if (titleMatch || summaryMatch || introMatch || lessonTextMatch || themeMatch || sectionMatch) {
          results.push({
            id: note.id,
            title: note.title,
            snippet: note.summary.slice(0, 150) + '...',
            category: 'notes',
            learningSection: 'school',
            url: `/subjects/${note.subjectId}/chapters/${note.chapterId}`,
            grade: note.grade,
            subjectName: subject?.name,
            badgeText: 'School • Verified Notes',
          });
        }
      });

      // Search Solved Questions (Question Prompt, Final Answer, Intermediate Solution Steps)
      SOLVED_QUESTIONS.forEach((quest) => {
        const subject = SUBJECTS.find((s) => s.id === quest.subjectId);
        if (filters?.grade && quest.grade !== filters.grade) return;
        if (filters?.subjectId && quest.subjectId !== filters.subjectId) return;
        if (filters?.chapterId && !matchesChapterFilter(quest, filters.chapterId, filters.subjectId)) return;
        if (filters?.category && filters.category !== 'solutions') return;

        const qMatch = matchesQuery(quest.questionText);
        const ansMatch = matchesQuery(quest.finalAnswer);
        const stepsMatch = quest.intermediateSteps.some((step) => matchesQuery(step));

        if (qMatch || ansMatch || stepsMatch) {
          results.push({
            id: quest.id,
            title: quest.questionText.slice(0, 85) + '...',
            snippet: `Solution: ${quest.finalAnswer.slice(0, 140)}...`,
            category: 'solutions',
            learningSection: 'school',
            url: `/solutions?id=${quest.id}`,
            grade: quest.grade,
            subjectName: subject?.name,
            badgeText: `School • ${quest.type.toUpperCase()} • ${quest.marks} Marks`,
          });
        }
      });

      // Search Assignments (Title, Instructions, Subquestions)
      ASSIGNMENTS.forEach((asg) => {
        const subject = SUBJECTS.find((s) => s.id === asg.subjectId);
        if (filters?.grade && asg.grade !== filters.grade) return;
        if (filters?.subjectId && asg.subjectId !== filters.subjectId) return;
        if (filters?.chapterId && !matchesChapterFilter(asg, filters.chapterId, filters.subjectId)) return;
        if (filters?.category && filters.category !== 'assignments') return;

        const titleMatch = matchesQuery(asg.title);
        const instrMatch = matchesQuery(asg.instructions);
        const subqMatch = asg.subQuestions.some(
          (sq) => matchesQuery(sq.question) || matchesQuery(sq.fullSolution)
        );

        if (titleMatch || instrMatch || subqMatch) {
          results.push({
            id: asg.id,
            title: asg.title,
            snippet: `Assignment: ${asg.instructions.slice(0, 130)}...`,
            category: 'assignments',
            learningSection: 'school',
            url: `/assignments?id=${asg.id}`,
            grade: asg.grade,
            subjectName: subject?.name,
            badgeText: `School • Assignment • ${asg.totalMarks} Marks`,
          });
        }
      });

      // Search Important Questions (Prompt, Basis, Full Verified Answer)
      IMPORTANT_QUESTIONS.forEach((iq) => {
        const subject = SUBJECTS.find((s) => s.id === iq.subjectId);
        if (filters?.grade && iq.grade !== filters.grade) return;
        if (filters?.subjectId && iq.subjectId !== filters.subjectId) return;
        if (filters?.chapterId && iq.chapterId !== filters.chapterId) return;
        if (filters?.category && filters.category !== 'important_questions') return;

        const textMatch = matchesQuery(iq.questionText);
        const basisMatch = matchesQuery(iq.defensibleBasis);
        const ansMatch = matchesQuery(iq.fullVerifiedAnswer);

        if (textMatch || basisMatch || ansMatch) {
          results.push({
            id: iq.id,
            title: iq.questionText.slice(0, 85) + '...',
            snippet: iq.defensibleBasis,
            category: 'important_questions',
            learningSection: 'school',
            url: `/important-questions?id=${iq.id}`,
            grade: iq.grade,
            subjectName: subject?.name,
            badgeText: `School • ${iq.frequencyLabel}`,
          });
        }
      });
    }

    if (includeBachelors && (!filters?.category || filters.category === 'bachelors_course')) {
      const targetSem = filters?.semester ? Number(String(filters.semester).replace(/^semester-/i, '')) : undefined;

      ALL_BACHELOR_COURSES.forEach((course) => {
        if (filters?.programmeId && course.programmeId !== filters.programmeId) return;
        if (targetSem && course.semesterNumber !== targetSem) return;
        if (filters?.subjectId && course.id !== filters.subjectId && course.courseCode.toLowerCase() !== filters.subjectId.toLowerCase()) return;

        const codeMatch =
          matchesQuery(course.courseCode) ||
          Boolean(course.alternateCourseCodes?.some((alt) => matchesQuery(alt)));
        const titleMatch = matchesQuery(course.title);
        const descMatch = matchesQuery(course.description);
        const unitMatch = course.units.some(
          (u) => matchesQuery(u.title) || matchesQuery(u.topicsRaw)
        );
        const labMatch = matchesQuery(course.laboratoryWork);
        const bookMatch =
          course.textBooks.some((b) => matchesQuery(b)) ||
          course.referenceBooks.some((b) => matchesQuery(b));

        if (codeMatch || titleMatch || descMatch || unitMatch || labMatch || bookMatch) {
          results.push({
            id: course.id,
            title: `${course.courseCode}: ${course.title}`,
            snippet: course.description.slice(0, 155) + (course.description.length > 155 ? '...' : ''),
            category: 'bachelors_course',
            learningSection: 'bachelors',
            url: `/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`,
            subjectName: `B.Sc. CSIT • Semester ${course.semesterNumber}`,
            badgeText: `Bachelor's • ${course.category === 'elective' ? course.electiveGroup : 'Compulsory'} • ${course.creditHours} Cr`,
            programmeId: course.programmeId,
            semesterNumber: course.semesterNumber,
            courseCode: course.courseCode,
          });
        }
      });

    }

    return results;
  },

  // Student Bookmarks (Browser Storage + Supabase sync)
  getBookmarks: (): UserBookmark[] => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  },

  toggleBookmark: (item: {
    resourceId: string;
    resourceType: ResourceCategory;
    title: string;
    subjectId: string;
    chapterId?: string;
  }): boolean => {
    if (typeof window === 'undefined') return false;
    try {
      const current = dataStore.getBookmarks();
      const existingIndex = current.findIndex((b) => b.resourceId === item.resourceId);
      let isSaved = false;

      if (existingIndex >= 0) {
        current.splice(existingIndex, 1);
        isSaved = false;
      } else {
        current.push({
          id: `bm-${Date.now()}`,
          userId: 'local-student',
          resourceId: item.resourceId,
          resourceType: item.resourceType,
          title: item.title,
          subjectId: item.subjectId,
          chapterId: item.chapterId,
          savedAt: new Date().toISOString(),
        });
        isSaved = true;
      }

      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(current));
      notifyLearningSyncMutation({
        entityType: 'bookmark',
        entityId: item.resourceId,
        deleted: !isSaved,
        payload: {
          resourceId: item.resourceId,
          resourceType: item.resourceType,
          title: item.title,
          subjectId: item.subjectId,
          ...(item.chapterId ? { chapterId: item.chapterId } : {}),
          savedAt: new Date().toISOString(),
        },
      });
      return isSaved;
    } catch {
      return false;
    }
  },

  isBookmarked: (resourceId: string): boolean => {
    if (typeof window === 'undefined') return false;
    const current = dataStore.getBookmarks();
    return current.some((b) => b.resourceId === resourceId);
  },

  // Study Progress
  getProgress: (): Record<string, UserStudyProgress> => {
    if (typeof window === 'undefined') return {};
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  },

  recordChapterView: (chapterId: string, subjectId: string): boolean => {
    if (typeof window === 'undefined') return false;
    const progress = dataStore.getProgress();
    const current = progress[chapterId] || {
      userId: 'local-student',
      chapterId,
      subjectId,
      notesRead: false,
      questionsAttempted: 0,
      flashcardsMastered: 0,
      lastStudiedAt: new Date().toISOString(),
    };
    current.subjectId = subjectId;
    current.lastStudiedAt = new Date().toISOString();
    progress[chapterId] = current;
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    notifyLearningSyncMutation({
      entityType: 'chapter_progress',
      entityId: chapterId,
      payload: {
        chapterId,
        subjectId,
        notesRead: current.notesRead === true,
        questionsAttempted: Number(current.questionsAttempted || 0),
        flashcardsMastered: Number(current.flashcardsMastered || 0),
        ...(typeof current.quizScorePercent === 'number' ? { quizScorePercent: current.quizScorePercent } : {}),
        lastStudiedAt: current.lastStudiedAt,
      },
    });
    return true;
  },

  toggleChapterCompleted: (chapterId: string, subjectId: string): boolean => {
    if (typeof window === 'undefined') return false;
    try {
      const progress = dataStore.getProgress();
      const current = progress[chapterId] || {
        userId: 'local-student',
        chapterId,
        subjectId,
        notesRead: false,
        questionsAttempted: 0,
        flashcardsMastered: 0,
        lastStudiedAt: new Date().toISOString(),
      };

      current.notesRead = !current.notesRead;
      current.lastStudiedAt = new Date().toISOString();
      progress[chapterId] = current;

      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
      notifyLearningSyncMutation({
        entityType: 'chapter_progress',
        entityId: chapterId,
        payload: {
          chapterId,
          subjectId,
          notesRead: current.notesRead === true,
          questionsAttempted: Number(current.questionsAttempted || 0),
          flashcardsMastered: Number(current.flashcardsMastered || 0),
          ...(typeof current.quizScorePercent === 'number' ? { quizScorePercent: current.quizScorePercent } : {}),
          lastStudiedAt: current.lastStudiedAt,
        },
      });
      return current.notesRead;
    } catch {
      return false;
    }
  },

  // Keep discrepancy notes on this device; this does not submit them to staff.
  submitErrorReport: (report: {
    resourceId: string;
    resourceType: string;
    description: string;
    suggestedCorrection?: string;
  }): boolean => {
    if (typeof window === 'undefined') return false;
    try {
      const current = JSON.parse(localStorage.getItem(ERROR_REPORTS_KEY) || '[]');
      if (!Array.isArray(current)) throw new Error('Stored error reports are not a list.');
      current.push({
        ...report,
        id: `err-${Date.now()}`,
        submittedAt: new Date().toISOString(),
        status: 'pending',
      });
      localStorage.setItem(ERROR_REPORTS_KEY, JSON.stringify(current));
      return true;
    } catch (error) {
      console.warn('Could not save the error report in this browser:', error);
      return false;
    }
  },

  getErrorReports: () => {
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(localStorage.getItem(ERROR_REPORTS_KEY) || '[]');
    } catch {
      return [];
    }
  },
};
