/**
 * Calendar Type Definitions for NEB Notes Nepal
 * Comprehensive Bilingual Nepali–English Calendar System
 */

export type CalendarLanguage = 'en' | 'ne' | 'both';

export type CalendarSystemMode = 'BS' | 'AD';

export type CalendarViewType = 'month' | 'week' | 'agenda' | 'year';

export type CalendarHolidayScope =
  | 'Nationwide'
  | 'Kathmandu Valley'
  | 'Community Specific'
  | 'Regional'
  | 'Women Only'
  | 'Government Offices Only';

export type CalendarHolidayClassification =
  | 'Nationwide Public Holiday'
  | 'Weekly Holiday (शनिवार)'
  | 'Government Office Holiday'
  | 'Regional Holiday (Kathmandu Valley)'
  | 'Community-Specific Holiday'
  | 'Women-Specific Holiday'
  | 'Religious Observance'
  | 'National / International Day'
  | 'Academic Milestone';

export type CalendarEventCategory =
  | 'Public Holidays'
  | 'Religious Festivals'
  | 'National Observances'
  | 'Board Examinations'
  | 'Academic Deadlines'
  | 'Cultural Events'
  | 'Results';

export type VerificationStatus =
  | 'official'
  | 'cross_checked'
  | 'provisional'
  | 'unverified';

export interface TithiDetails {
  nameNe: string;
  nameEn: string;
  paksha: 'Shukla' | 'Krishna';
  pakshaNe: string;
  pakshaEn: string;
  lunarDay: number; // 1 to 15
  isKshaya?: boolean;
  isVriddhi?: boolean;
  status: VerificationStatus;
  basis: string;
}

export interface SolarTimes {
  sunriseEn: string;
  sunriseNe: string;
  sunsetEn: string;
  sunsetNe: string;
  location: string;
}

export type CalendarEventStatus =
  | 'Confirmed'
  | 'Scheduled Window'
  | 'Tentative'
  | 'Completed'
  | 'Updated'
  | 'Postponed';

export interface CalendarEventItem {
  id: string;
  title: string;
  nepaliTitle: string;
  category: CalendarEventCategory;
  scope: CalendarHolidayScope;
  holidayClassification: CalendarHolidayClassification;
  status?: CalendarEventStatus;
  isPublicHoliday: boolean;
  isWeeklyHoliday?: boolean;
  dateBS: string;
  dateAD: string;
  isoDate: string; // YYYY-MM-DD
  startIsoDate?: string;
  endIsoDate?: string;
  yearBS: number;
  monthBS: number;
  dayBS: number;
  yearAD: number;
  monthAD: number;
  dayAD: number;
  officialSource: string;
  sourceUrl?: string;
  lastVerifiedDate: string;
  verificationStatus: VerificationStatus;
  description: string;
  applicableGrade?: 'All' | 'Grade 10 / SEE' | 'Grade 11' | 'Grade 12' | 'Grades 6–10';
}

export interface DayDetailInfo {
  // Bikram Sambat
  yearBS: number;
  monthBS: number; // 1 to 12
  dayBS: number;
  monthNameEnBS: string;
  monthNameNeBS: string;
  formattedBS_EN: string; // e.g. "6 Mangsir 2083, Sunday"
  formattedBS_NE: string; // e.g. "२०८३ मंसिर ०६, आइतबार"
  
  // Gregorian
  yearAD: number;
  monthAD: number; // 1 to 12
  dayAD: number;
  monthNameEnAD: string;
  monthNameNeAD: string;
  formattedAD_EN: string; // e.g. "Sunday, 22 November 2026"
  formattedAD_NE: string; // e.g. "२०२६ नोभेम्बर २२, आइतबार"
  isoDate: string; // "2026-11-22"

  // Weekday
  weekday: number; // 0 = Sunday, 6 = Saturday
  weekdayEn: string;
  weekdayNe: string;

  // Tithi & Astrology
  tithi: TithiDetails;
  solarTimes: SolarTimes;
  nepalSambat?: {
    year: number;
    yearNe: string;
    label: string;
    status: VerificationStatus;
    basis?: string;
  };

  // Events & Holidays
  isPublicHoliday: boolean;
  isWeeklyHoliday: boolean;
  holidayClassification?: CalendarHolidayClassification;
  events: CalendarEventItem[];
  isToday: boolean;
  verificationStatus: VerificationStatus;
}

export interface DayCellData extends DayDetailInfo {
  isCurrentMonth: boolean;
  isSelected?: boolean;
}

export interface MonthGridData {
  systemMode: CalendarSystemMode;
  year: number;
  month: number;
  monthNameEn: string;
  monthNameNe: string;
  totalDays: number;
  startWeekday: number;
  days: DayCellData[];
}

export interface DateConversionResult {
  inputDate: string;
  inputSystem: CalendarSystemMode;
  adDate: {
    year: number;
    month: number;
    day: number;
    formatted: string;
    formattedNe: string;
  };
  bsDate: {
    year: number;
    month: number;
    day: number;
    formatted: string;
    formattedNe: string;
  };
  weekdayEn: string;
  weekdayNe: string;
  tithi: TithiDetails;
  isPublicHoliday: boolean;
  events: CalendarEventItem[];
  solarTimes: SolarTimes;
  verificationStatus: VerificationStatus;
}

export interface SearchFilterOptions {
  category?: 'All' | CalendarEventCategory;
  holidayOnly?: boolean;
  festivalOnly?: boolean;
  tithiType?: 'all' | 'ekadashi' | 'purnima' | 'aunsi';
  grade?: 'All' | 'Grade 10 / SEE' | 'Grade 11' | 'Grade 12';
}

export interface SearchResultItem {
  type: 'date' | 'event' | 'holiday' | 'tithi';
  title: string;
  nepaliTitle: string;
  dateBS: string;
  dateAD: string;
  isoDate: string;
  weekdayEn: string;
  weekdayNe: string;
  tithiNameNe?: string;
  tithiNameEn?: string;
  holidayClassification?: CalendarHolidayClassification;
  category?: string;
  description?: string;
  targetDateBS: { year: number; month: number; day: number };
  targetDateAD: { year: number; month: number; day: number };
}
