'use client';

import { resolveCurriculumContextFromPath } from './curriculumContext';
import type {
  AnalyticsBatchPayload,
  CurriculumContext,
  IncomingLearningEvent,
  IncomingMcqAttempt,
  IncomingQuizAttempt,
  LearningEventType,
} from './types';

const SESSION_STORAGE_KEY = 'neb_analytics_session_id';
const OPT_OUT_STORAGE_KEY = 'neb_analytics_opt_out';
const MAX_IN_MEMORY_QUEUE = 120;

interface PendingQueueState {
  events: IncomingLearningEvent[];
  mcqAttempts: IncomingMcqAttempt[];
  quizAttempts: IncomingQuizAttempt[];
}

export type AnalyticsSyncStatus = 'idle' | 'syncing' | 'unavailable';

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
}

/**
 * Universal in-memory analytics tracker.
 * Never persists student answer history, study sessions, or event queues in localStorage or IndexedDB.
 * Cloudflare D1 is the sole permanent source of truth.
 */
class UniversalAnalyticsTracker {
  private queue: PendingQueueState = { events: [], mcqAttempts: [], quizAttempts: [] };
  private tokenGetter: (() => Promise<string | null>) | null = null;
  private flushTimer: ReturnType<typeof setTimeout> | null = null;
  private flushing = false;
  private sessionId = '';
  private initialized = false;
  private mcqAttemptCounts = new Map<string, number>();
  private syncStatus: AnalyticsSyncStatus = 'idle';

  public init(getToken: () => Promise<string | null>): void {
    this.tokenGetter = getToken;
    if (this.initialized || typeof window === 'undefined' || this.isOptedOut()) return;
    this.initialized = true;

    try {
      const existingSession = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (existingSession) {
        this.sessionId = existingSession;
      } else {
        this.sessionId = generateId('sess');
        window.sessionStorage.setItem(SESSION_STORAGE_KEY, this.sessionId);
      }
      // Clean up any legacy localStorage analytics keys if present
      window.localStorage.removeItem('neb_analytics_pending_queue');
    } catch {
      this.sessionId = this.sessionId || generateId('sess');
    }
  }

  public isOptedOut(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      // Analytics remain off until the visitor explicitly enables them.
      return window.localStorage.getItem(OPT_OUT_STORAGE_KEY) !== '0';
    } catch {
      return true;
    }
  }

  public setOptedOut(optOut: boolean): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(OPT_OUT_STORAGE_KEY, optOut ? '1' : '0');
      if (optOut) {
        this.queue = { events: [], mcqAttempts: [], quizAttempts: [] };
        this.initialized = false;
        this.sessionId = '';
        window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
        if (this.flushTimer) {
          clearTimeout(this.flushTimer);
          this.flushTimer = null;
        }
      } else {
        if (this.tokenGetter) {
          this.init(this.tokenGetter);
        }
      }
    } catch {
      // Ignore storage restrictions
    }
  }

  public getSyncStatus(): AnalyticsSyncStatus {
    return this.syncStatus;
  }

  public getPendingCount(): number {
    return (
      this.queue.events.length +
      this.queue.mcqAttempts.length +
      this.queue.quizAttempts.length
    );
  }

  public getSessionId(): string {
    if (!this.sessionId && typeof window !== 'undefined') {
      this.init(this.tokenGetter ?? (async () => null));
    }
    return this.sessionId || generateId('sess');
  }

  public getCurrentContext(overrides?: Partial<CurriculumContext>): CurriculumContext {
    if (typeof window === 'undefined') {
      return resolveCurriculumContextFromPath('/', null, overrides);
    }
    const params = new URLSearchParams(window.location.search);
    return resolveCurriculumContextFromPath(window.location.pathname, params, overrides);
  }

  public trackEvent(
    eventType: LearningEventType,
    options?: {
      context?: Partial<CurriculumContext>;
      durationSeconds?: number;
      progressPercent?: number;
      immediate?: boolean;
    }
  ): void {
    if (typeof window === 'undefined' || this.isOptedOut()) return;
    const context = this.getCurrentContext(options?.context);
    const ev: IncomingLearningEvent = {
      eventId: generateId('evt'),
      sessionId: this.getSessionId(),
      platform: 'web',
      eventType,
      context,
      durationSeconds: options?.durationSeconds ?? 0,
      progressPercent: options?.progressPercent,
      timestamp: new Date().toISOString(),
    };

    this.queue.events = [...this.queue.events.slice(-(MAX_IN_MEMORY_QUEUE - 1)), ev];

    if (options?.immediate) {
      this.scheduleFlush(350);
    } else {
      this.scheduleFlush(10_000);
    }
  }

  public trackMcqAttempt(params: {
    questionId: string;
    selectedOption: string;
    timeTakenMs: number;
    context?: Partial<CurriculumContext>;
    quizSessionId?: string;
    isCorrect?: boolean;
  }): void {
    if (typeof window === 'undefined' || this.isOptedOut()) return;
    const prevCount = this.mcqAttemptCounts.get(params.questionId) ?? 0;
    const attemptNumber = prevCount + 1;
    this.mcqAttemptCounts.set(params.questionId, attemptNumber);

    const attempt: IncomingMcqAttempt = {
      attemptId: generateId('mcq'),
      sessionId: this.getSessionId(),
      platform: 'web',
      context: this.getCurrentContext(params.context),
      questionId: params.questionId,
      selectedOption: params.selectedOption,
      timeTakenMs: Math.max(0, Math.round(params.timeTakenMs)),
      attemptNumber,
      quizSessionId: params.quizSessionId,
      isCorrect: params.isCorrect,
      timestamp: new Date().toISOString(),
    };

    this.queue.mcqAttempts = [...this.queue.mcqAttempts.slice(-(MAX_IN_MEMORY_QUEUE - 1)), attempt];
    this.scheduleFlush(300);
  }

  public trackQuizAttempt(
    params: Omit<
      IncomingQuizAttempt,
      'quizAttemptId' | 'sessionId' | 'platform' | 'context' | 'timestamp'
    > & {
      quizAttemptId?: string;
      context?: Partial<CurriculumContext>;
    }
  ): void {
    if (typeof window === 'undefined' || this.isOptedOut()) return;
    const quizAttemptId =
      params.quizAttemptId ||
      (params.quizSessionId ? `quiz_${params.quizSessionId}` : generateId('quiz'));
    const quiz: IncomingQuizAttempt = {
      quizAttemptId,
      sessionId: this.getSessionId(),
      platform: 'web',
      context: this.getCurrentContext(params.context),
      assessmentId: params.assessmentId,
      quizTitle: params.quizTitle,
      quizSessionId: params.quizSessionId,
      totalQuestions: params.totalQuestions,
      attemptedQuestions: params.attemptedQuestions,
      skippedQuestions: params.skippedQuestions,
      correctAnswers: params.correctAnswers,
      incorrectAnswers: params.incorrectAnswers,
      durationSeconds: params.durationSeconds,
      status: params.status,
      timestamp: new Date().toISOString(),
    };

    this.queue.quizAttempts = [...this.queue.quizAttempts.slice(-(MAX_IN_MEMORY_QUEUE - 1)), quiz];
    void this.flushAll();
  }

  private scheduleFlush(delayMs: number): void {
    if (this.flushTimer) clearTimeout(this.flushTimer);
    this.flushTimer = setTimeout(() => {
      void this.flushAll();
    }, delayMs);
  }

  public async flushAll(useKeepalive = false): Promise<void> {
    if (typeof window === 'undefined' || this.isOptedOut()) return;
    while (this.getPendingCount() > 0 && !this.flushing) {
      const ok = await this.flush(useKeepalive);
      if (!ok) break;
    }
  }

  public async flush(useKeepalive = false): Promise<boolean> {
    if (typeof window === 'undefined' || this.flushing || this.isOptedOut()) return false;
    if (this.getPendingCount() === 0) {
      this.syncStatus = 'idle';
      return true;
    }

    this.flushing = true;
    this.syncStatus = 'syncing';
    const batchEvents = this.queue.events.slice(0, 30);
    const batchMcqs = this.queue.mcqAttempts.slice(0, 20);
    // Wait until all queued MCQ attempts fit in this batch before sending quiz finalization
    const batchQuizzes =
      this.queue.mcqAttempts.length <= 20 ? this.queue.quizAttempts.slice(0, 5) : [];

    const payload: AnalyticsBatchPayload = {
      sessionId: this.getSessionId(),
      platform: 'web',
      entryPath: window.location.pathname,
      events: batchEvents,
      mcqAttempts: batchMcqs,
      quizAttempts: batchQuizzes,
    };

    try {
      const token = this.tokenGetter ? await this.tokenGetter() : null;
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const res = await fetch('/api/analytics/events', {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
        keepalive: useKeepalive,
      });

      if (res.ok) {
        this.queue = {
          events: this.queue.events.slice(batchEvents.length),
          mcqAttempts: this.queue.mcqAttempts.slice(batchMcqs.length),
          quizAttempts: this.queue.quizAttempts.slice(batchQuizzes.length),
        };
        this.syncStatus = 'idle';
        return true;
      } else {
        this.syncStatus = 'unavailable';
        return false;
      }
    } catch {
      this.syncStatus = 'unavailable';
      return false;
    } finally {
      this.flushing = false;
    }
  }
}

export const analyticsTracker = new UniversalAnalyticsTracker();
