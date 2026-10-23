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
    return SUBJECTS.filter((s) => {
      if (grade && s.grade !== grade) return false;
      if (stream && s.stream && s.stream !== stream && s.category === 'stream_core') return false;
      return true;
    });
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

  getQuestions(subjectId?: string) {
    return SOLVED_QUESTIONS.filter((q) => (!subjectId ? true : q.subjectId === subjectId));
  }

  getAssignments(subjectId?: string) {
    return ASSIGNMENTS.filter((a) => (!subjectId ? true : a.subjectId === subjectId));
  }

  getImportantQuestions(subjectId?: string) {
    return IMPORTANT_QUESTIONS.filter((i) => (!subjectId ? true : i.subjectId === subjectId));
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
