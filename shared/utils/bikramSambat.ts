/**
 * Bikram Sambat (B.S.) date engine and Gregorian (A.D.) converter for Nepal.
 * Engineered for Nepal Standard Time (UTC+05:45, Asia/Kathmandu).
 * Fully compatible with legacy BSDate interface while providing full high-precision conversions.
 */

import { NepaliDate } from 'nepdate-core';
import {
  BS_MONTHS_EN,
  BS_MONTHS_NE,
  WEEKDAYS_EN,
  WEEKDAYS_NE,
  NEPALI_NUMERALS,
  toNepaliDigits,
  parseNepaliDigits,
  BS_MONTH_DAYS,
  getDailyCalendarInfo,
  getDailyCalendarInfoFromAD,
  generateBSMonthGrid,
  generateADMonthGrid,
  searchCalendarData,
  resolveTithi,
  getKathmanduSolarTimes,
  resolveNepalSambat,
} from './calendarEngine';

export interface BSDate {
  year: number;
  month: number; // 1 to 12 (Baishakh = 1, Chaitra = 12)
  day: number;
  monthNameEn: string;
  monthNameNe: string;
  weekdayEn: string;
  weekdayNe: string;
  formattedBS: string;
  formattedAD: string;
}

export const BS_MONTH_NAMES_NE = BS_MONTHS_NE;
export const BS_MONTH_NAMES_EN = BS_MONTHS_EN;
export { WEEKDAYS_EN, WEEKDAYS_NE, NEPALI_NUMERALS, BS_MONTH_DAYS };

export function toNepaliNumber(num: number | string): string {
  return toNepaliDigits(num);
}

/**
 * Convert Gregorian A.D. Date into Bikram Sambat Date
 */
export function getBikramSambatDate(adDateInput: Date | string): BSDate {
  const adDate = typeof adDateInput === 'string' ? new Date(adDateInput) : adDateInput;

  // Use nepdate-core high-precision conversion
  const nepaliDate = NepaliDate.fromGregorian({
    year: adDate.getFullYear(),
    month: adDate.getMonth() + 1,
    day: adDate.getDate(),
  });

  const weekdayIdx = nepaliDate.weekday; // 0 = Sunday, 6 = Saturday
  const monthNameEn = BS_MONTHS_EN[nepaliDate.month - 1] || '';
  const monthNameNe = BS_MONTHS_NE[nepaliDate.month - 1] || '';
  const weekdayEn = WEEKDAYS_EN[weekdayIdx];
  const weekdayNe = WEEKDAYS_NE[weekdayIdx];

  const formattedBS = `${toNepaliDigits(nepaliDate.year)} ${monthNameNe} ${toNepaliDigits(nepaliDate.day)}, ${weekdayNe}`;
  const formattedAD = `${adDate.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })}, ${weekdayEn}`;

  return {
    year: nepaliDate.year,
    month: nepaliDate.month,
    day: nepaliDate.day,
    monthNameEn,
    monthNameNe,
    weekdayEn,
    weekdayNe,
    formattedBS,
    formattedAD,
  };
}

/**
 * Get current date in Nepal (Asia/Kathmandu timezone, UTC+05:45)
 */
export function getCurrentNepalDate(): BSDate {
  const todayBS = NepaliDate.today('Asia/Kathmandu');
  const greg = todayBS.toGregorian();
  const weekdayIdx = todayBS.weekday;
  const monthNameEn = BS_MONTHS_EN[todayBS.month - 1] || '';
  const monthNameNe = BS_MONTHS_NE[todayBS.month - 1] || '';
  const weekdayEn = WEEKDAYS_EN[weekdayIdx];
  const weekdayNe = WEEKDAYS_NE[weekdayIdx];

  const formattedBS = `${toNepaliDigits(todayBS.year)} ${monthNameNe} ${toNepaliDigits(todayBS.day)}, ${weekdayNe}`;
  const adDate = new Date(Date.UTC(greg.year, greg.month - 1, greg.day));
  const formattedAD = `${adDate.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })}, ${weekdayEn}`;

  return {
    year: todayBS.year,
    month: todayBS.month,
    day: todayBS.day,
    monthNameEn,
    monthNameNe,
    weekdayEn,
    weekdayNe,
    formattedBS,
    formattedAD,
  };
}

// Re-export modern calendar utilities
export {
  toNepaliDigits,
  parseNepaliDigits,
  getDailyCalendarInfo,
  getDailyCalendarInfoFromAD,
  generateBSMonthGrid,
  generateADMonthGrid,
  searchCalendarData,
  resolveTithi,
  getKathmanduSolarTimes,
  resolveNepalSambat,
};
