import { UserStudyStreak } from './authContext';

/**
 * Returns the current date formatted as YYYY-MM-DD in the Nepal timezone (Asia/Kathmandu, UTC+5:45).
 * Using official timezone ensures consistent day boundaries across all student devices.
 */
export function getNepalDateString(date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kathmandu',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  } catch {
    // Fallback if Intl timeZone is unsupported
    const offsetMs = 5.75 * 60 * 60 * 1000;
    const nepalTime = new Date(date.getTime() + offsetMs);
    return nepalTime.toISOString().split('T')[0];
  }
}

/**
 * Calculates whether prevDateStr is exactly the calendar day before todayStr.
 * Operates on YYYY-MM-DD string inputs via UTC midnight timestamps to avoid DST/millisecond drift.
 */
export function isConsecutiveDay(prevDateStr: string, todayStr: string): boolean {
  if (!prevDateStr || !todayStr) return false;
  const prevTime = new Date(`${prevDateStr}T00:00:00Z`).getTime();
  const currTime = new Date(`${todayStr}T00:00:00Z`).getTime();
  if (isNaN(prevTime) || isNaN(currTime)) return false;
  const diffDays = Math.round((currTime - prevTime) / (1000 * 60 * 60 * 24));
  return diffDays === 1;
}

/**
 * Calculates updated streak stats for a student upon completing a learning action.
 * Returns updated=false if the student has already recorded activity today.
 */
export function calculateStreakUpdate(
  existingStreak?: UserStudyStreak,
  todayStr: string = getNepalDateString()
): { updated: boolean; streak: UserStudyStreak } {
  const currentStreak = existingStreak?.currentStreak ?? 0;
  const longestStreak = existingStreak?.longestStreak ?? 0;
  const totalActiveDays = existingStreak?.totalActiveDays ?? 0;
  const lastStudyDate = existingStreak?.lastStudyDate;

  // 1. If activity has already been logged today, do not increment streak again
  if (lastStudyDate === todayStr) {
    return {
      updated: false,
      streak: {
        currentStreak: Math.max(1, currentStreak),
        longestStreak: Math.max(1, longestStreak),
        totalActiveDays: Math.max(1, totalActiveDays),
        lastStudyDate,
        activeDates: existingStreak?.activeDates || [todayStr],
      },
    };
  }

  // 2. Check if the previous activity was yesterday (consecutive streak continued)
  let newCurrent = 1;
  if (lastStudyDate && isConsecutiveDay(lastStudyDate, todayStr)) {
    newCurrent = currentStreak + 1;
  } else {
    // Streak broken or brand new student
    newCurrent = 1;
  }

  const newLongest = Math.max(longestStreak, newCurrent);
  const newTotalDays = totalActiveDays + 1;
  const updatedDates = [todayStr, ...(existingStreak?.activeDates || [])]
    .filter((v, i, a) => a.indexOf(v) === i)
    .slice(0, 60);

  return {
    updated: true,
    streak: {
      currentStreak: newCurrent,
      longestStreak: newLongest,
      totalActiveDays: newTotalDays,
      lastStudyDate: todayStr,
      activeDates: updatedDates,
    },
  };
}

/**
 * Computes the active streak display count.
 * If the student studied today or yesterday, the current streak count is active.
 * If more than 1 calendar day has elapsed since the last study date in Nepal, the active streak is 0.
 */
export function getActiveStreakCount(
  streak?: UserStudyStreak,
  todayStr: string = getNepalDateString()
): number {
  if (!streak || !streak.lastStudyDate || streak.currentStreak <= 0) {
    return 0;
  }
  if (streak.lastStudyDate === todayStr) {
    return streak.currentStreak;
  }
  if (isConsecutiveDay(streak.lastStudyDate, todayStr)) {
    return streak.currentStreak;
  }
  return 0;
}
