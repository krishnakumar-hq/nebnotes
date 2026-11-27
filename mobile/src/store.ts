import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  GRADES,
  STREAMS,
  SUBJECTS,
  CHAPTERS,
  CHAPTER_NOTES,
  SOLVED_QUESTIONS,
  IMPORTANT_QUESTIONS,
  MODEL_PAPERS,
  FLASHCARDS,
  GradeId,
  StreamId,
  Subject,
  Chapter,
} from '../../shared';
import type { ReadingTextSize } from './theme';
import {
  getUnifiedChapterBundle,
  getChapterAvailability,
  buildChapterAiContext,
} from './contentAdapter';

const STORAGE_KEYS = {
  BOOKMARKS: 'neb_mobile_bookmarks_v2',
  COMPLETED: 'neb_mobile_completed_v2',
  HISTORY: 'neb_mobile_history_v2',
  TEXT_SIZE: 'neb_mobile_reading_text_size_v2',
  AI_HISTORY: 'neb_mobile_ai_history_v2',
} as const;

export interface MobileBookmark {
  id: string;
  resourceId: string;
  chapterId: string;
  subjectId: string;
  grade: string;
  title: string;
  subtitle: string;
  type: 'chapter' | 'notes' | 'solution' | 'important';
  savedAt: string;
}

export interface RecentChapterEntry {
  chapterId: string;
  subjectId: string;
  grade: string;
  stream?: string;
  chapterTitle: string;
  subjectName: string;
  lastVisitedAt: string;
}

export interface SearchHit {
  id: string;
  kind: 'grade' | 'subject' | 'chapter' | 'note' | 'question';
  title: string;
  subtitle: string;
  grade?: string;
  stream?: string;
  subjectId?: string;
  chapterId?: string;
}

type Listener = () => void;

class MobileDataStore {
  private bookmarks: MobileBookmark[] = [];
  private completedChapters: Set<string> = new Set();
  private history: RecentChapterEntry[] = [];
  private readingTextSize: ReadingTextSize = 'standard';
  private initialized = false;
  private initPromise: Promise<void> | null = null;
  private listeners: Set<Listener> = new Set();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    this.listeners.forEach((fn) => {
      try {
        fn();
      } catch {
        // Ignore individual listener errors
      }
    });
  }

  async init(): Promise<void> {
    if (this.initialized) return;
    if (this.initPromise) return this.initPromise;

    this.initPromise = (async () => {
      try {
        const [bmRaw, compRaw, histRaw, sizeRaw] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.BOOKMARKS),
          AsyncStorage.getItem(STORAGE_KEYS.COMPLETED),
          AsyncStorage.getItem(STORAGE_KEYS.HISTORY),
          AsyncStorage.getItem(STORAGE_KEYS.TEXT_SIZE),
        ]);

        if (bmRaw) {
          const parsed = JSON.parse(bmRaw);
          if (Array.isArray(parsed)) this.bookmarks = parsed;
        }
        if (compRaw) {
          const parsed = JSON.parse(compRaw);
          if (Array.isArray(parsed)) this.completedChapters = new Set(parsed);
        }
        if (histRaw) {
          const parsed = JSON.parse(histRaw);
          if (Array.isArray(parsed)) this.history = parsed;
        }
        if (
          sizeRaw === 'small' ||
          sizeRaw === 'standard' ||
          sizeRaw === 'large' ||
          sizeRaw === 'xlarge'
        ) {
          this.readingTextSize = sizeRaw;
        }
      } catch (err) {
        console.warn('Mobile store hydration warning:', err);
      } finally {
        this.initialized = true;
        this.emit();
      }
    })();

    return this.initPromise;
  }

  private async persistBookmarks() {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(this.bookmarks));
    } catch {
      // Non-fatal persistence warning
    }
  }

  private async persistCompleted() {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.COMPLETED,
        JSON.stringify(Array.from(this.completedChapters))
      );
    } catch {
      // Non-fatal
    }
  }

  private async persistHistory() {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(this.history));
    } catch {
      // Non-fatal
    }
  }

  // ── Curriculum & Content Queries ───────────────────────────────────────────

  getGrades() {
    return GRADES;
  }

  getGradeById(gradeId: string) {
    return GRADES.find((g) => g.id === gradeId);
  }

  getStreamsForGrade(gradeId: string) {
    return STREAMS.filter((s) => s.applicableGrades.includes(gradeId as GradeId));
  }

  getSubjects(grade?: GradeId | string, stream?: StreamId | string): Subject[] {
    return SUBJECTS.filter((s) => {
      if (grade && grade !== 'all' && s.grade !== grade) return false;
      if (stream && stream !== 'all') {
        const isCompulsory =
          s.category === 'compulsory' || !s.stream || s.stream === 'general';
        if (stream === 'general') return isCompulsory;
        if (s.applicableStreams && s.applicableStreams.includes(stream as StreamId)) {
          return true;
        }
        if (s.stream && s.stream !== 'general' && s.stream !== stream) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
  }

  getSubjectById(id: string): Subject | undefined {
    if (id === 'g11-mgmt-cs' || id === 'g11-cs') {
      return SUBJECTS.find((s) => s.id === 'g11-sci-cs');
    }
    return SUBJECTS.find((s) => s.id === id);
  }

  getChapters(subjectId: string): Chapter[] {
    const targetId =
      subjectId === 'g11-mgmt-cs' || subjectId === 'g11-cs' ? 'g11-sci-cs' : subjectId;
    return CHAPTERS.filter((c) => c.subjectId === targetId).sort(
      (a, b) => a.number - b.number
    );
  }

  getChapterById(chapterId: string, subjectId?: string): Chapter | undefined {
    if (subjectId) {
      const targetId =
        subjectId === 'g11-mgmt-cs' || subjectId === 'g11-cs' ? 'g11-sci-cs' : subjectId;
      return CHAPTERS.find((c) => c.id === chapterId && c.subjectId === targetId);
    }
    return CHAPTERS.find((c) => c.id === chapterId);
  }

  getChapterBundle(chapterId: string, subjectId?: string) {
    return getUnifiedChapterBundle(chapterId, subjectId);
  }

  getChapterAvailability(chapterId: string, subjectId: string) {
    return getChapterAvailability(chapterId, subjectId);
  }

  getChapterAiContext(chapterId: string, subjectId?: string) {
    return buildChapterAiContext(chapterId, subjectId);
  }

  getModelPapers(grade?: string, subjectId?: string) {
    return MODEL_PAPERS.filter((m) => {
      if (grade && m.grade !== grade) return false;
      if (subjectId && m.subjectId !== subjectId) return false;
      return true;
    });
  }

  getFlashcards(subjectId?: string) {
    return FLASHCARDS.filter((f) => (!subjectId ? true : f.subjectId === subjectId));
  }

  getQuestions(filter?: { grade?: GradeId; subjectId?: string; chapterId?: string; type?: string }) {
    return SOLVED_QUESTIONS.filter((q) => {
      if (filter?.grade && q.grade !== filter.grade) return false;
      if (filter?.subjectId && q.subjectId !== filter.subjectId) return false;
      if (filter?.chapterId && q.chapterId !== filter.chapterId) return false;
      if (filter?.type && q.type !== filter.type) return false;
      return true;
    });
  }

  // ── Search Across Grades, Subjects, Chapters, Notes & Questions ───────────

  search(query: string): SearchHit[] {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const results: SearchHit[] = [];
    const seen = new Set<string>();

    const pushHit = (hit: SearchHit) => {
      const key = `${hit.kind}:${hit.id}`;
      if (!seen.has(key)) {
        seen.add(key);
        results.push(hit);
      }
    };

    // 1. Grades
    for (const g of GRADES) {
      if (
        g.name.toLowerCase().includes(q) ||
        g.nepaliName.includes(q) ||
        g.level.toLowerCase().includes(q)
      ) {
        pushHit({
          id: g.id,
          kind: 'grade',
          title: g.name,
          subtitle: `${g.level} • ${g.nepaliName}`,
          grade: g.id,
        });
      }
    }

    // 2. Subjects
    for (const s of SUBJECTS) {
      if (
        s.name.toLowerCase().includes(q) ||
        s.nepaliName.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      ) {
        pushHit({
          id: s.id,
          kind: 'subject',
          title: s.name,
          subtitle: `Grade ${s.grade}${s.stream ? ` • ${s.stream}` : ''} • ${s.code}`,
          grade: s.grade,
          stream: s.stream,
          subjectId: s.id,
        });
      }
    }

    // 3. Chapters
    for (const c of CHAPTERS) {
      if (
        c.title.toLowerCase().includes(q) ||
        c.nepaliTitle.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.topics.some((t) => t.toLowerCase().includes(q))
      ) {
        const sub = this.getSubjectById(c.subjectId);
        pushHit({
          id: c.id,
          kind: 'chapter',
          title: c.title,
          subtitle: `${sub ? `Grade ${sub.grade} ${sub.name}` : c.subjectId} • Chapter ${c.number}`,
          grade: sub?.grade,
          stream: sub?.stream,
          subjectId: c.subjectId,
          chapterId: c.id,
        });
      }
      if (results.length >= 45) break;
    }

    // 4. Notes
    for (const n of CHAPTER_NOTES) {
      if (
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q)
      ) {
        const sub = this.getSubjectById(n.subjectId);
        pushHit({
          id: n.id,
          kind: 'note',
          title: n.title,
          subtitle: `Study Notes • Grade ${n.grade} ${sub?.name || ''}`.trim(),
          grade: n.grade,
          stream: n.stream,
          subjectId: n.subjectId,
          chapterId: n.chapterId,
        });
      }
      if (results.length >= 60) break;
    }

    // 5. Solved & Important Questions
    for (const sq of SOLVED_QUESTIONS) {
      if (
        sq.questionText.toLowerCase().includes(q) ||
        sq.finalAnswer.toLowerCase().includes(q) ||
        (sq.topicTitle || '').toLowerCase().includes(q)
      ) {
        const sub = this.getSubjectById(sq.subjectId);
        pushHit({
          id: sq.id,
          kind: 'question',
          title: sq.questionText.replace(/\$/g, '').slice(0, 96),
          subtitle: `Solved Question • Grade ${sq.grade} ${sub?.name || ''}`.trim(),
          grade: sq.grade,
          stream: sq.stream,
          subjectId: sq.subjectId,
          chapterId: sq.chapterId,
        });
      }
      if (results.length >= 75) break;
    }

    for (const iq of IMPORTANT_QUESTIONS) {
      if (
        iq.questionText.toLowerCase().includes(q) ||
        iq.solutionSummary.toLowerCase().includes(q)
      ) {
        const sub = this.getSubjectById(iq.subjectId);
        pushHit({
          id: iq.id,
          kind: 'question',
          title: iq.questionText.replace(/\$/g, '').slice(0, 96),
          subtitle: `Important Question • Grade ${iq.grade} ${sub?.name || ''}`.trim(),
          grade: iq.grade,
          stream: iq.stream,
          subjectId: iq.subjectId,
          chapterId: iq.chapterId,
        });
      }
      if (results.length >= 85) break;
    }

    return results;
  }

  // ── Persistent Bookmarks, History, Progress & Preferences ──────────────────

  getBookmarks(): MobileBookmark[] {
    return [...this.bookmarks];
  }

  isBookmarked(resourceId: string): boolean {
    return this.bookmarks.some((b) => b.resourceId === resourceId || b.chapterId === resourceId);
  }

  toggleBookmark(item: {
    resourceId: string;
    chapterId: string;
    subjectId: string;
    grade: string;
    title: string;
    subtitle: string;
    type?: MobileBookmark['type'];
  }): boolean {
    const idx = this.bookmarks.findIndex(
      (b) => b.resourceId === item.resourceId || b.chapterId === item.chapterId
    );
    let saved: boolean;
    if (idx >= 0) {
      this.bookmarks.splice(idx, 1);
      saved = false;
    } else {
      this.bookmarks.unshift({
        id: `bm-${Date.now()}`,
        resourceId: item.resourceId,
        chapterId: item.chapterId,
        subjectId: item.subjectId,
        grade: item.grade,
        title: item.title,
        subtitle: item.subtitle,
        type: item.type || 'chapter',
        savedAt: new Date().toISOString(),
      });
      saved = true;
    }
    this.emit();
    void this.persistBookmarks();
    return saved;
  }

  recordChapterVisit(entry: Omit<RecentChapterEntry, 'lastVisitedAt'>) {
    const now = new Date().toISOString();
    const filtered = this.history.filter(
      (h) => !(h.chapterId === entry.chapterId && h.subjectId === entry.subjectId)
    );
    this.history = [{ ...entry, lastVisitedAt: now }, ...filtered].slice(0, 25);
    this.emit();
    void this.persistHistory();
  }

  getHistory(): RecentChapterEntry[] {
    return [...this.history];
  }

  getMostRecentChapter(): RecentChapterEntry | null {
    return this.history[0] ?? null;
  }

  isChapterCompleted(chapterId: string): boolean {
    return this.completedChapters.has(chapterId);
  }

  toggleChapterCompleted(chapterId: string): boolean {
    let done: boolean;
    if (this.completedChapters.has(chapterId)) {
      this.completedChapters.delete(chapterId);
      done = false;
    } else {
      this.completedChapters.add(chapterId);
      done = true;
    }
    this.emit();
    void this.persistCompleted();
    return done;
  }

  getCompletedChapterIds(): string[] {
    return Array.from(this.completedChapters);
  }

  getCompletedCount(): number {
    return this.completedChapters.size;
  }

  getSubjectCompletionStats(subjectId: string): { completed: number; total: number } {
    const chaps = this.getChapters(subjectId);
    const completed = chaps.filter((c) => this.completedChapters.has(c.id)).length;
    return { completed, total: chaps.length };
  }

  getReadingTextSize(): ReadingTextSize {
    return this.readingTextSize;
  }

  setReadingTextSize(size: ReadingTextSize) {
    this.readingTextSize = size;
    this.emit();
    void AsyncStorage.setItem(STORAGE_KEYS.TEXT_SIZE, size).catch(() => {});
  }
}

export const mobileStore = new MobileDataStore();
