import { getNepalDateString, isConsecutiveDay } from '../studyStreak';
import type { StreakBadge } from './types';

export const MEANINGFUL_DAY_MIN_ACTIVE_SECONDS = 300; // 5 minutes
export const MEANINGFUL_DAY_MIN_MCQS = 3;
export const MEANINGFUL_DAY_MIN_LESSONS = 1;
export const MEANINGFUL_DAY_MIN_QUIZZES = 1;

export function isMeaningfulStudyDay(metrics: {
  activeSeconds: number;
  mcqAttempted: number;
  lessonsCompleted: number;
  quizzesCompleted: number;
}): boolean {
  return (
    metrics.activeSeconds >= MEANINGFUL_DAY_MIN_ACTIVE_SECONDS ||
    metrics.mcqAttempted >= MEANINGFUL_DAY_MIN_MCQS ||
    metrics.lessonsCompleted >= MEANINGFUL_DAY_MIN_LESSONS ||
    metrics.quizzesCompleted >= MEANINGFUL_DAY_MIN_QUIZZES
  );
}

/**
 * Computes current streak, longest streak, and total active days from an ordered/unordered list
 * of meaningful Nepal calendar dates (YYYY-MM-DD in Asia/Kathmandu).
 */
export function computeStreakFromDates(
  meaningfulDates: string[],
  todayNepal: string = getNepalDateString()
): {
  currentStreak: number;
  longestStreak: number;
  totalActiveDays: number;
  lastStudyDate: string | null;
} {
  const uniqueSorted = Array.from(new Set(meaningfulDates.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)))).sort();
  if (uniqueSorted.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      totalActiveDays: 0,
      lastStudyDate: null,
    };
  }

  let longest = 1;
  let run = 1;
  for (let i = 1; i < uniqueSorted.length; i++) {
    if (isConsecutiveDay(uniqueSorted[i - 1], uniqueSorted[i])) {
      run += 1;
      if (run > longest) longest = run;
    } else {
      run = 1;
    }
  }

  const lastStudyDate = uniqueSorted[uniqueSorted.length - 1];
  let currentStreak = 0;

  if (lastStudyDate === todayNepal || isConsecutiveDay(lastStudyDate, todayNepal)) {
    currentStreak = 1;
    for (let i = uniqueSorted.length - 1; i > 0; i--) {
      if (isConsecutiveDay(uniqueSorted[i - 1], uniqueSorted[i])) {
        currentStreak += 1;
      } else {
        break;
      }
    }
  }

  return {
    currentStreak,
    longestStreak: Math.max(longest, currentStreak),
    totalActiveDays: uniqueSorted.length,
    lastStudyDate,
  };
}

export function buildStreakBadges(longestStreak: number, totalActiveDays: number): StreakBadge[] {
  return [
    {
      id: 'first-day',
      title: 'First Study Day',
      description: 'Completed your first meaningful learning session.',
      requiredDays: 1,
      earned: totalActiveDays >= 1,
    },
    {
      id: 'streak-3',
      title: '3-Day Streak',
      description: 'Studied meaningfully for 3 consecutive days.',
      requiredDays: 3,
      earned: longestStreak >= 3,
    },
    {
      id: 'streak-7',
      title: '7-Day Streak',
      description: 'Built a full week of consistent study.',
      requiredDays: 7,
      earned: longestStreak >= 7,
    },
    {
      id: 'streak-14',
      title: '14-Day Streak',
      description: 'Two weeks of dedicated daily learning.',
      requiredDays: 14,
      earned: longestStreak >= 14,
    },
    {
      id: 'streak-30',
      title: '30-Day Streak',
      description: 'A full month of unbroken study habit.',
      requiredDays: 30,
      earned: longestStreak >= 30,
    },
    {
      id: 'milestone-100',
      title: '100-Day Learning Milestone',
      description: 'Reached 100 total meaningful study days.',
      requiredDays: 100,
      earned: totalActiveDays >= 100,
    },
  ];
}
