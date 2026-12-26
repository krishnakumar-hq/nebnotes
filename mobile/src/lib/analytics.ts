import Constants from 'expo-constants';
import * as Crypto from 'expo-crypto';

const extra =
  (Constants.expoConfig?.extra as Record<string, unknown> | undefined) ??
  (Constants.manifest?.extra as Record<string, unknown> | undefined) ??
  {};

const rawApiBase =
  typeof extra.API_BASE_URL === 'string' && extra.API_BASE_URL.startsWith('https://')
    ? extra.API_BASE_URL.replace(/\/+$/, '')
    : 'https://nebnotes.pages.dev';

const createMobileId = (prefix: string): string => `${prefix}_${Crypto.randomUUID()}`;
const sessionId = createMobileId('mob');

export async function trackMobileEvent(payload: {
  eventType: string;
  subjectId?: string;
  unitId?: string;
  lessonId?: string;
  grade?: string;
  durationSeconds?: number;
  progressPercent?: number;
}): Promise<void> {
  try {
    await fetch(`${rawApiBase}/api/analytics/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId,
        platform: 'mobile',
        events: [
          {
            eventId: createMobileId('mevt'),
            sessionId,
            platform: 'mobile',
            eventType: payload.eventType,
            context: {
              educationLevel: 'school',
              gradeOrProgramme: payload.grade || 'general',
              subjectId: payload.subjectId ?? null,
              unitId: payload.unitId ?? null,
              lessonId: payload.lessonId ?? null,
            },
            durationSeconds: payload.durationSeconds ?? 0,
            progressPercent: payload.progressPercent,
          },
        ],
      }),
    });
  } catch {
    // Offline-safe: never block mobile learning experience
  }
}

export async function trackMobileMcqAttempt(payload: {
  questionId: string;
  selectedOption: string;
  timeTakenMs: number;
  subjectId: string;
  chapterId?: string;
  grade?: string;
  topicTitle?: string;
}): Promise<void> {
  try {
    await fetch(`${rawApiBase}/api/analytics/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId,
        platform: 'mobile',
        mcqAttempts: [
          {
            attemptId: createMobileId('mmcq'),
            sessionId,
            platform: 'mobile',
            context: {
              educationLevel: 'school',
              gradeOrProgramme: payload.grade || 'general',
              subjectId: payload.subjectId,
              unitId: payload.chapterId ?? null,
              lessonId: payload.chapterId ?? null,
              topicId: payload.topicTitle ?? payload.chapterId ?? null,
            },
            questionId: payload.questionId,
            selectedOption: payload.selectedOption,
            timeTakenMs: Math.max(0, Math.round(payload.timeTakenMs)),
            attemptNumber: 1,
          },
        ],
      }),
    });
  } catch {
    // Offline-safe
  }
}
