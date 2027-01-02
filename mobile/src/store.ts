import { GRADES, STREAMS, SUBJECTS, CHAPTERS } from '../../shared/data/curriculum';
import { CHAPTER_NOTES } from '../../shared/data/notes';
import { SOLVED_QUESTIONS } from '../../shared/data/questions';
import { ASSIGNMENTS } from '../../shared/data/assignments';
import { IMPORTANT_QUESTIONS } from '../../shared/data/importantQuestions';
import { MODEL_PAPERS } from '../../shared/data/modelPapers';
import { FLASHCARDS } from '../../shared/data/flashcards';
import type { GradeId, StreamId } from '../../shared/types';
import {
  filterSubjectsByAcademicScope,
  findSubjectForAcademicScope,
  subjectBelongsToStream,
} from '../../shared/subjectAcademicMetadata';
import * as SQLite from 'expo-sqlite/legacy';
import { ExpoLegacySqliteDatabase } from './lib/expoSqliteDatabase';
import { initializeMobileSyncSchema } from './lib/mobileSyncSchema';
import {
  AcademicContext,
  LearningRepository,
  MobileBookmark,
  CompletedLearningItem,
  OwnerScope,
} from './lib/learningRepository';

export type { MobileBookmark, CompletedLearningItem, AcademicContext, OwnerScope };

class MobileDataStore {
  private repository: LearningRepository | null = null;
  private initialization: Promise<LearningRepository> | null = null;

  async initialize(): Promise<void> {
    await this.getRepository();
  }

  private async getRepository(): Promise<LearningRepository> {
    if (this.repository) return this.repository;
    if (!this.initialization) {
      this.initialization = Promise.resolve(SQLite.openDatabase('nebnotes-learning.db'))
        .then(async (database) => {
          const adapter = new ExpoLegacySqliteDatabase(database as unknown as ConstructorParameters<typeof ExpoLegacySqliteDatabase>[0]);
          const repository = new LearningRepository(adapter);
          await repository.initialize();
          // Install P4.3 triggers before returning the store to learning screens.
          await initializeMobileSyncSchema();
          this.repository = repository;
          return repository;
        })
        .catch((error) => {
          this.initialization = null;
          throw error;
        });
    }
    return this.initialization;
  }

  async setOwnerScope(scope: OwnerScope): Promise<void> {
    const repository = await this.getRepository();
    repository.setOwnerScope(scope);
  }

  async getCurrentOwnerScope(): Promise<OwnerScope> {
    return (await this.getRepository()).currentOwnerScope;
  }

  async subscribe(listener: () => void): Promise<() => void> {
    return (await this.getRepository()).subscribe(listener);
  }

  getGrades() { return GRADES; }
  getStreams() { return STREAMS; }

  getSubjects(grade?: GradeId, stream?: StreamId) {
    return filterSubjectsByAcademicScope(SUBJECTS, grade, stream);
  }

  getSubjectById(id: string) {
    return SUBJECTS.find((subject) => subject.id === id);
  }

  getChapters(subjectId: string) {
    return CHAPTERS.filter((chapter) => chapter.subjectId === subjectId)
      .sort((a, b) => a.number - b.number);
  }

  getChapterNote(chapterId: string) {
    return CHAPTER_NOTES.find((note) => note.chapterId === chapterId);
  }

  getChapterTitle(chapterId: string): string {
    const chapter = CHAPTERS.find((item) => item.id === chapterId);
    return chapter?.title || chapterId;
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
    if (typeof filter === 'string') return SOLVED_QUESTIONS.filter((question) => question.subjectId === filter);
    return SOLVED_QUESTIONS.filter((question) => {
      if (filter?.grade && question.grade !== filter.grade) return false;
      if (filter?.stream) {
        const subject = findSubjectForAcademicScope(SUBJECTS, question.subjectId);
        if (!subject || !subjectBelongsToStream(subject, filter.stream)) return false;
      }
      if (filter?.subjectId && question.subjectId !== filter.subjectId) return false;
      if (filter?.chapterId && question.chapterId !== filter.chapterId) return false;
      if (filter?.type && question.type !== filter.type) return false;
      if (filter?.exercise) {
        const exercise = question.exerciseNumber || question.curriculumRef?.match(/Exercise\s+([\d\.]+)/i)?.[1];
        if (exercise !== filter.exercise) return false;
      }
      if (filter?.topic && !(question.topicTitle || '').toLowerCase().includes(filter.topic.toLowerCase())) return false;
      return true;
    });
  }

  getAssignments(subjectId?: string, chapterId?: string) {
    return ASSIGNMENTS.filter((assignment) =>
      (!subjectId || assignment.subjectId === subjectId) &&
      (!chapterId || assignment.chapterId === chapterId)
    );
  }

  getImportantQuestions(filter?: {
    grade?: GradeId;
    stream?: StreamId;
    subjectId?: string;
    chapterId?: string;
    category?: string;
    topic?: string;
  } | string) {
    if (typeof filter === 'string') return IMPORTANT_QUESTIONS.filter((item) => item.subjectId === filter);
    return IMPORTANT_QUESTIONS.filter((item) => {
      if (filter?.grade && item.grade !== filter.grade) return false;
      if (filter?.stream) {
        const subject = findSubjectForAcademicScope(SUBJECTS, item.subjectId);
        if (!subject || !subjectBelongsToStream(subject, filter.stream)) return false;
      }
      if (filter?.subjectId && item.subjectId !== filter.subjectId) return false;
      if (filter?.chapterId && item.chapterId !== filter.chapterId) return false;
      if (filter?.category && item.category !== filter.category) return false;
      if (filter?.topic) {
        const topic = (item.topicTitle || item.defensibleBasis || '').toLowerCase();
        if (!topic.includes(filter.topic.toLowerCase())) return false;
      }
      return true;
    });
  }

  getModelPapers(grade?: string, subjectId?: string) {
    return MODEL_PAPERS.filter((paper) =>
      (!grade || paper.grade === grade) &&
      (!subjectId || paper.subjectId === subjectId)
    );
  }

  search(query: string) {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return [
      ...CHAPTER_NOTES.filter((note) => note.title.toLowerCase().includes(normalized) || note.summary.toLowerCase().includes(normalized)),
      ...SOLVED_QUESTIONS.filter((question) => question.questionText.toLowerCase().includes(normalized) || question.finalAnswer.toLowerCase().includes(normalized)),
      ...IMPORTANT_QUESTIONS.filter((question) => question.questionText.toLowerCase().includes(normalized) || question.solutionSummary.toLowerCase().includes(normalized)),
    ];
  }

  getFlashcards(subjectId?: string) {
    return FLASHCARDS.filter((item) => !subjectId || item.subjectId === subjectId);
  }

  async getBookmarks(): Promise<MobileBookmark[]> {
    return (await this.getRepository()).getBookmarks();
  }

  async isBookmarked(resourceId: string): Promise<boolean> {
    return (await this.getRepository()).isBookmarked(resourceId);
  }

  async toggleBookmark(item: {
    resourceId: string;
    title: string;
    type: string;
    context?: AcademicContext;
  }): Promise<boolean> {
    return (await this.getRepository()).toggleBookmark(item);
  }

  async getCompletedItems(): Promise<CompletedLearningItem[]> {
    return (await this.getRepository()).getCompletedItems();
  }

  async isChapterCompleted(chapterId: string): Promise<boolean> {
    return (await this.getRepository()).isChapterCompleted(chapterId);
  }

  async isUnitCompleted(unitId: string): Promise<boolean> {
    return (await this.getRepository()).isUnitCompleted(unitId);
  }

  async toggleChapterCompleted(chapterId: string, context: AcademicContext = {}): Promise<boolean> {
    return (await this.getRepository()).toggleChapterCompleted(chapterId, context);
  }

  async toggleUnitCompleted(unitId: string, context: AcademicContext = {}): Promise<boolean> {
    return (await this.getRepository()).toggleUnitCompleted(unitId, context);
  }

  async getCompletedCount(): Promise<number> {
    return (await this.getRepository()).getCompletedCount();
  }

  async recordLastOpened(item: {
    resourceId: string;
    resourceType: string;
    title: string;
    context?: AcademicContext;
  }): Promise<void> {
    return (await this.getRepository()).recordLastOpened(item);
  }

  async getLastOpened() {
    return (await this.getRepository()).getLastOpened();
  }

  async getScopeSummary(scope: OwnerScope) {
    return (await this.getRepository()).getScopeSummary(scope);
  }

  async getGuestMergeStatus(uid: string) {
    return (await this.getRepository()).getGuestMergeStatus(uid);
  }

  async declineGuestMerge(uid: string): Promise<void> {
    return (await this.getRepository()).declineGuestMerge(uid);
  }

  async reopenGuestMerge(uid: string): Promise<void> {
    return (await this.getRepository()).reopenGuestMerge(uid);
  }

  async mergeGuestIntoAccount(uid: string) {
    return (await this.getRepository()).mergeGuestIntoAccount(uid);
  }
}

export const mobileStore = new MobileDataStore();
