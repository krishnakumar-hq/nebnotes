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
  GradeId,
  StreamId,
} from '../../shared';
import { filterSubjectsByAcademicScope, subjectBelongsToStream } from '../../shared/subjectAcademicMetadata';

export interface MobileBookmark {
  id: string;
  resourceId: string;
  title: string;
  type: string;
  savedAt: string;
}

// In-memory & local state container for mobile offline experience
class MobileDataStore {
  private bookmarks: MobileBookmark[] = [
    {
      id: 'bm-initial-1',
      resourceId: 'note-g12-phy-c01',
      title: 'Class 12 Physics: Rotational Dynamics Notes',
      type: 'notes',
      savedAt: '2026-10-23T11:00:00Z',
    },
    {
      id: 'bm-initial-2',
      resourceId: 'q-g12-phy-02',
      title: 'Numerical: Solid cylinder rolling acceleration on 30° incline',
      type: 'solution',
      savedAt: '2026-10-23T11:30:00Z',
    },
  ];

  private completedChapters: Set<string> = new Set(['g12-phy-c01']);

  getGrades() {
    return GRADES;
  }

  getStreams() {
    return STREAMS;
  }

  getSubjects(grade?: GradeId, stream?: StreamId) {
    return filterSubjectsByAcademicScope(SUBJECTS, grade, stream);
  }

  getSubjectById(id: string) {
    return SUBJECTS.find((s) => s.id === id);
  }

  getChapters(subjectId: string) {
    return CHAPTERS.filter((c) => c.subjectId === subjectId).sort((a, b) => a.number - b.number);
  }

  getChapterNote(chapterId: string) {
    return CHAPTER_NOTES.find((n) => n.chapterId === chapterId);
  }

  getQuestions(filter?: {
    grade?: GradeId;
    stream?: StreamId;
    subjectId?: string;
    chapterId?: string;
    exercise?: string;
    topic?: string;
    type?: string;
  } | string) {
    if (typeof filter === 'string') {
      return SOLVED_QUESTIONS.filter((q) => q.subjectId === filter);
    }
    return SOLVED_QUESTIONS.filter((q) => {
      if (filter?.grade && q.grade !== filter.grade) return false;
      if (filter?.stream) {
        const subject = SUBJECTS.find((item) => item.id === q.subjectId);
        if (subject && !subjectBelongsToStream(subject, filter.stream)) return false;
        if (!subject && q.stream && q.stream !== filter.stream) return false;
      }
      if (filter?.subjectId && q.subjectId !== filter.subjectId) return false;
      if (filter?.chapterId && q.chapterId !== filter.chapterId) return false;
      if (filter?.type && q.type !== filter.type) return false;
      if (filter?.exercise) {
        const ex = q.exerciseNumber || (q.curriculumRef?.match(/Exercise\s+([\d\.]+)/i)?.[1]);
        if (ex !== filter.exercise) return false;
      }
      if (filter?.topic) {
        const top = (q.topicTitle || '').toLowerCase();
        if (!top.includes(filter.topic.toLowerCase())) return false;
      }
      return true;
    });
  }

  getAssignments(subjectId?: string, chapterId?: string) {
    return ASSIGNMENTS.filter((a) => {
      if (subjectId && a.subjectId !== subjectId) return false;
      if (chapterId && a.chapterId !== chapterId) return false;
      return true;
    });
  }

  getImportantQuestions(filter?: {
    grade?: GradeId;
    stream?: StreamId;
    subjectId?: string;
    chapterId?: string;
    category?: string;
    topic?: string;
  } | string) {
    if (typeof filter === 'string') {
      return IMPORTANT_QUESTIONS.filter((i) => i.subjectId === filter);
    }
    return IMPORTANT_QUESTIONS.filter((iq) => {
      if (filter?.grade && iq.grade !== filter.grade) return false;
      if (filter?.stream) {
        const subject = SUBJECTS.find((item) => item.id === iq.subjectId);
        if (subject && !subjectBelongsToStream(subject, filter.stream)) return false;
        if (!subject && iq.stream && iq.stream !== filter.stream) return false;
      }
      if (filter?.subjectId && iq.subjectId !== filter.subjectId) return false;
      if (filter?.chapterId && iq.chapterId !== filter.chapterId) return false;
      if (filter?.category && iq.category !== filter.category) return false;
      if (filter?.topic) {
        const top = (iq.topicTitle || iq.defensibleBasis || '').toLowerCase();
        if (!top.includes(filter.topic.toLowerCase())) return false;
      }
      return true;
    });
  }

  getModelPapers(grade?: string, subjectId?: string) {
    return MODEL_PAPERS.filter((m) => {
      if (grade && m.grade !== grade) return false;
      if (subjectId && m.subjectId !== subjectId) return false;
      return true;
    });
  }

  search(query: string) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return [
      ...CHAPTER_NOTES.filter((n) => n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q)),
      ...SOLVED_QUESTIONS.filter((s) => s.questionText.toLowerCase().includes(q) || s.finalAnswer.toLowerCase().includes(q)),
      ...IMPORTANT_QUESTIONS.filter((i) => i.questionText.toLowerCase().includes(q) || i.solutionSummary.toLowerCase().includes(q)),
    ];
  }

  getFlashcards(subjectId?: string) {
    return FLASHCARDS.filter((f) => (!subjectId ? true : f.subjectId === subjectId));
  }

  getBookmarks() {
    return this.bookmarks;
  }

  isBookmarked(resourceId: string) {
    return this.bookmarks.some((b) => b.resourceId === resourceId);
  }

  toggleBookmark(item: { resourceId: string; title: string; type: string }) {
    const idx = this.bookmarks.findIndex((b) => b.resourceId === item.resourceId);
    if (idx >= 0) {
      this.bookmarks.splice(idx, 1);
      return false;
    } else {
      this.bookmarks.unshift({
        id: `bm-${Date.now()}`,
        resourceId: item.resourceId,
        title: item.title,
        type: item.type,
        savedAt: new Date().toISOString(),
      });
      return true;
    }
  }

  isChapterCompleted(chapterId: string) {
    return this.completedChapters.has(chapterId);
  }

  toggleChapterCompleted(chapterId: string) {
    if (this.completedChapters.has(chapterId)) {
      this.completedChapters.delete(chapterId);
      return false;
    } else {
      this.completedChapters.add(chapterId);
      return true;
    }
  }

  getCompletedCount() {
    return this.completedChapters.size;
  }
}

export const mobileStore = new MobileDataStore();
