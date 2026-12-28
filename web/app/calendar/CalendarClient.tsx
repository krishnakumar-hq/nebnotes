'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import {
  Clock,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Filter,
  Sparkles,
  Layers,
  ArrowLeftRight,
  CalendarDays,
  ListFilter,
  CheckCircle2,
  Share2,
  Compass,
} from 'lucide-react';
import {
  CalendarLanguage,
  CalendarSystemMode,
  CalendarViewType,
  CalendarEventItem,
  CalendarEventCategory,
  CalendarHolidayScope,
  DayCellData,
  DayDetailInfo,
  MonthGridData,
  SearchResultItem,
} from '../../../shared/types/calendar';
import {
  BS_MONTHS_EN,
  BS_MONTHS_NE,
  AD_MONTHS_EN,
  AD_MONTHS_NE,
  WEEKDAYS_EN,
  WEEKDAYS_NE,
  toNepaliDigits,
  getDailyCalendarInfo,
  getDailyCalendarInfoFromAD,
  generateBSMonthGrid,
  generateADMonthGrid,
} from '../../../shared/utils/calendarEngine';
import { NepaliDate } from 'nepdate-core';
import { CalendarMonthGrid } from '../../components/calendar/CalendarMonthGrid';
import { CalendarWeekView } from '../../components/calendar/CalendarWeekView';
import { CalendarAgendaView } from '../../components/calendar/CalendarAgendaView';
import { CalendarYearView } from '../../components/calendar/CalendarYearView';
import { CalendarDayModal } from '../../components/calendar/CalendarDayModal';
import { CalendarDateConverter } from '../../components/calendar/CalendarDateConverter';
import { CalendarSearch } from '../../components/calendar/CalendarSearch';
import { SkeletonCalendarEvents } from '../../components/ui/states';

const CALENDAR_PREFERENCES_STORAGE_KEY = 'nebnotes:calendar-preferences:v1';
const VALID_CALENDAR_VIEWS = new Set(['month', 'week', 'agenda', 'year', 'converter']);

export type ManagedPublicCalendarEvent = {
  id: string; title: string; nepaliTitle: string; description: string;
  category: 'Board Examinations' | 'Public Holidays' | 'Academic Deadlines' | 'Results' | 'School Events';
  dateIso: string; endDateIso: string | null; dateBS: string; applicableGrade: string;
  scope: string; officialSource: string; sourceUrl: string | null; lastVerifiedDate: string;
  verificationStatus: 'official' | 'cross_checked' | 'provisional' | 'unverified';
};

export default function CalendarPage() {
  return <CalendarContent />;
}

export function CalendarContent({ previewEvent }: { previewEvent?: ManagedPublicCalendarEvent }) {
  // Live Nepal Time & Date
  const todayBS = useMemo(() => NepaliDate.today('Asia/Kathmandu'), []);
  const todayAD = useMemo(() => todayBS.toGregorian(), [todayBS]);
  const todayNepalInfo = useMemo(
    () => getDailyCalendarInfo(todayBS.year, todayBS.month, todayBS.day),
    [todayBS]
  );

  // Calendar State
  const [systemMode, setSystemMode] = useState<CalendarSystemMode>('BS');
  const [language, setLanguage] = useState<CalendarLanguage>('both');
  const [viewType, setViewType] = useState<CalendarViewType | 'converter'>('month');
  const [calendarPreferencesReady, setCalendarPreferencesReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CALENDAR_PREFERENCES_STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Record<string, unknown>;
        if (saved.systemMode === 'BS' || saved.systemMode === 'AD') setSystemMode(saved.systemMode);
        if (saved.language === 'en' || saved.language === 'ne' || saved.language === 'both') setLanguage(saved.language);
        if (typeof saved.viewType === 'string' && VALID_CALENDAR_VIEWS.has(saved.viewType)) {
          setViewType(saved.viewType as CalendarViewType | 'converter');
        }
      }
    } catch {
      // Invalid or unavailable preferences fall back to the default calendar view.
    } finally {
      setCalendarPreferencesReady(true);
    }
  }, []);

  useEffect(() => {
    if (!calendarPreferencesReady) return;
    try {
      window.localStorage.setItem(CALENDAR_PREFERENCES_STORAGE_KEY, JSON.stringify({ systemMode, language, viewType }));
    } catch {
      // Calendar remains fully usable without persistent browser storage.
    }
  }, [calendarPreferencesReady, systemMode, language, viewType]);

  // Active Year and Month for Calendar View
  const [activeBSYear, setActiveBSYear] = useState<number>(todayBS.year);
  const [activeBSMonth, setActiveBSMonth] = useState<number>(todayBS.month);

  const [activeADYear, setActiveADYear] = useState<number>(todayAD.year);
  const [activeADMonth, setActiveADMonth] = useState<number>(todayAD.month);

  // Selected Day Detail State
  const [selectedDayInfo, setSelectedDayInfo] = useState<DayDetailInfo | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [managedCalendarEvents, setManagedCalendarEvents] = useState<ManagedPublicCalendarEvent[]>([]);
  const [managedCalendarLoading, setManagedCalendarLoading] = useState(true);
  const [managedCalendarError, setManagedCalendarError] = useState<string | null>(null);
  const [managedCalendarRetry, setManagedCalendarRetry] = useState(0);

  // Sync today on mount
  useEffect(() => {
    setSelectedDayInfo(todayNepalInfo);
  }, [todayNepalInfo]);

  const previewDateIso = previewEvent?.dateIso;
  useEffect(() => {
    if (!previewDateIso || !/^\d{4}-\d{2}-\d{2}$/.test(previewDateIso)) return;
    const [year, month, day] = previewDateIso.split('-').map(Number);
    try {
      const info = getDailyCalendarInfoFromAD(year, month, day);
      setActiveBSYear(info.yearBS); setActiveBSMonth(info.monthBS);
      setActiveADYear(year); setActiveADMonth(month);
      setSelectedDayInfo(info);
    } catch {
      // Dates outside the supported calendar range cannot be previewed.
    }
  }, [previewDateIso]);

  // Generate Month Grid Data
  const baseGridData: MonthGridData = useMemo(() => {
    if (systemMode === 'BS') {
      return generateBSMonthGrid(activeBSYear, activeBSMonth);
    } else {
      return generateADMonthGrid(activeADYear, activeADMonth);
    }
  }, [systemMode, activeBSYear, activeBSMonth, activeADYear, activeADMonth]);

  useEffect(() => {
    const firstDate = baseGridData.days[0]?.isoDate;
    const lastDate = baseGridData.days[baseGridData.days.length - 1]?.isoDate;
    if (!firstDate || !lastDate) {
      setManagedCalendarLoading(false);
      return;
    }
    const controller = new AbortController();
    setManagedCalendarLoading(true);
    setManagedCalendarError(null);
    setManagedCalendarEvents([]);
    fetch('/api/public-calendar-events?from=' + encodeURIComponent(firstDate) + '&to=' + encodeURIComponent(lastDate), {
      cache: 'no-store', signal: controller.signal,
    }).then(async (response) => {
      if (!response.ok) throw new Error('Calendar event feed unavailable');
      const data = await response.json() as { events?: ManagedPublicCalendarEvent[] };
      if (!controller.signal.aborted) setManagedCalendarEvents(Array.isArray(data.events) ? data.events : []);
    }).catch(() => {
      if (controller.signal.aborted) return;
      setManagedCalendarEvents([]);
      setManagedCalendarError('Published academic events could not be loaded.');
    }).finally(() => {
      if (!controller.signal.aborted) setManagedCalendarLoading(false);
    });
    return () => controller.abort();
  }, [baseGridData, managedCalendarRetry]);

  const gridData: MonthGridData = useMemo(() => ({
    ...baseGridData,
    days: baseGridData.days.map((day) => {
      const visibleEvents = previewEvent
        ? [...managedCalendarEvents.filter((event) => event.id !== previewEvent.id), previewEvent]
        : managedCalendarEvents;
      const additions: CalendarEventItem[] = visibleEvents
        .filter((event) => event.dateIso <= day.isoDate && (event.endDateIso || event.dateIso) >= day.isoDate)
        .map((event) => ({
          id: event.id,
          title: event.title,
          nepaliTitle: event.nepaliTitle || event.title,
          category: (event.category === 'Results' ? 'Academic Deadlines' : event.category === 'School Events' ? 'Cultural Events' : event.category) as CalendarEventCategory,
          scope: event.scope as CalendarHolidayScope,
          holidayClassification: event.category === 'Public Holidays' ? 'Nationwide Public Holiday' : 'Academic Milestone',
          isPublicHoliday: event.category === 'Public Holidays',
          isWeeklyHoliday: day.isWeeklyHoliday,
          dateBS: day.formattedBS_NE,
          dateAD: day.formattedAD_EN,
          isoDate: day.isoDate,
          startIsoDate: event.dateIso,
          endIsoDate: event.endDateIso || undefined,
          yearBS: day.yearBS, monthBS: day.monthBS, dayBS: day.dayBS,
          yearAD: day.yearAD, monthAD: day.monthAD, dayAD: day.dayAD,
          officialSource: event.officialSource,
          sourceUrl: event.sourceUrl || undefined,
          lastVerifiedDate: event.lastVerifiedDate,
          verificationStatus: event.verificationStatus,
          description: event.description,
          applicableGrade: event.applicableGrade as CalendarEventItem['applicableGrade'],
        }));
      const managedIds = new Set(additions.map((event) => event.id));
      return { ...day, events: [...day.events.filter((event) => !managedIds.has(event.id)), ...additions] };
    }),
  }), [baseGridData, managedCalendarEvents, previewEvent]);

  // Aggregate Events for Agenda View
  const allMonthEvents = useMemo(() => {
    const list = [];
    for (const day of gridData.days) {
      if (day.isCurrentMonth && day.events.length > 0) {
        list.push(...day.events);
      }
    }
    return list;
  }, [gridData]);

  // Navigation handlers
  const handlePrevMonth = () => {
    if (systemMode === 'BS') {
      if (activeBSMonth > 1) {
        setActiveBSMonth((m) => m - 1);
      } else {
        setActiveBSYear((y) => y - 1);
        setActiveBSMonth(12);
      }
    } else {
      if (activeADMonth > 1) {
        setActiveADMonth((m) => m - 1);
      } else {
        setActiveADYear((y) => y - 1);
        setActiveADMonth(12);
      }
    }
  };

  const handleNextMonth = () => {
    if (systemMode === 'BS') {
      if (activeBSMonth < 12) {
        setActiveBSMonth((m) => m + 1);
      } else {
        setActiveBSYear((y) => y + 1);
        setActiveBSMonth(1);
      }
    } else {
      if (activeADMonth < 12) {
        setActiveADMonth((m) => m + 1);
      } else {
        setActiveADYear((y) => y + 1);
        setActiveADMonth(1);
      }
    }
  };

  const handleGoToday = () => {
    if (systemMode === 'BS') {
      setActiveBSYear(todayBS.year);
      setActiveBSMonth(todayBS.month);
    } else {
      setActiveADYear(todayAD.year);
      setActiveADMonth(todayAD.month);
    }
    const todayInfo = getDailyCalendarInfo(todayBS.year, todayBS.month, todayBS.day);
    setSelectedDayInfo(todayInfo);
    setIsModalOpen(true);
  };

  // Open date from search or converter
  const handleSelectSearchResult = (result: SearchResultItem) => {
    if (systemMode === 'BS') {
      setActiveBSYear(result.targetDateBS.year);
      setActiveBSMonth(result.targetDateBS.month);
    } else {
      setActiveADYear(result.targetDateAD.year);
      setActiveADMonth(result.targetDateAD.month);
    }
    const dayInfo = getDailyCalendarInfo(
      result.targetDateBS.year,
      result.targetDateBS.month,
      result.targetDateBS.day
    );
    setSelectedDayInfo(dayInfo);
    setIsModalOpen(true);
  };

  const handleOpenConvertedDate = (
    year: number,
    month: number,
    day: number,
    mode: CalendarSystemMode
  ) => {
    setSystemMode(mode);
    if (mode === 'BS') {
      setActiveBSYear(year);
      setActiveBSMonth(month);
    } else {
      setActiveADYear(year);
      setActiveADMonth(month);
    }
    const dayInfo =
      mode === 'BS'
        ? getDailyCalendarInfo(year, month, day)
        : getDailyCalendarInfoFromAD(year, month, day);
    setSelectedDayInfo(dayInfo);
    setViewType('month');
    setIsModalOpen(true);
  };

  const isEn = language === 'en';
  const isNe = language === 'ne';
  const isBoth = language === 'both';

  return (
    <div className="calendar-page max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-[#F1F5F0] min-h-screen">
      {/* Back to Home Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0071E3] hover:underline transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        {/* Timezone Badge */}
        <span className="text-xs text-[#86868B] font-medium hidden sm:inline-flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-[#2E7D32]" />
          <span>Asia/Kathmandu (UTC+05:45)</span>
        </span>
      </div>

      <Breadcrumb items={[{ label: 'Nepali–English Academic Calendar' }]} />

      {/* Hero Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-9 border border-[#E5E5EA] shadow-apple-sm space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#1D1D1F] tracking-tight leading-tight">
              {isEn
                ? 'Nepali–English Calendar & Panchang'
                : isNe
                ? 'नेपाली–अंग्रेजी क्यालेन्डर तथा पञ्चाङ्ग'
                : 'Nepali–English Calendar • नेपाली पात्रो'}
            </h1>

            <span className="inline-flex text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#2E7D32]/10 text-[#2E7D32] border border-[#2E7D32]/20">
              Official MOHA & Panchanga Verified (BS 2081–2083)
            </span>

            <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
              Complete Bikram Sambat (वि.सं.) and Gregorian (A.D.) calendar with official government holidays, daily Tithi, sunrise and sunset timings, and NEB/SEE examination schedules.
            </p>
          </div>

          {/* Live Today Badge */}
          <div className="bg-[#FAF8F8] p-4 sm:p-5 rounded-2xl border border-[#E5E5EA] space-y-1.5 shrink-0 shadow-apple-sm">
            <div className="text-[#86868B] text-xs font-semibold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#2E7D32] animate-pulse" />
              <span>आजको मिति (Today in Nepal):</span>
            </div>
            <div className="font-extrabold text-base sm:text-lg text-[#1D1D1F]">
              <span className="text-[#2E7D32]">{todayNepalInfo.formattedBS_NE}</span>
            </div>
            <div className="text-xs text-[#6E6E73] font-medium">
              {todayNepalInfo.formattedAD_EN}
            </div>
            <div className="text-[11px] text-[#D97706] font-semibold pt-1 border-t border-[#E5E5EA]">
              तिथि: {todayNepalInfo.tithi.nameNe} ({todayNepalInfo.tithi.pakshaNe})
            </div>
          </div>
        </div>

        {/* Global Calendar Controls Bar */}
        <div className="pt-4 border-t border-[#E5E5EA] flex flex-wrap items-center justify-between gap-4">
          {/* Mode Switcher: BS vs AD */}
          <div className="flex items-center space-x-1.5 bg-[#F5F5F7] p-1 rounded-full border border-[#E5E5EA] text-xs">
            <button
              aria-pressed={systemMode === 'BS'}
              onClick={() => setSystemMode('BS')}
              className={`px-4 py-1.5 rounded-full font-bold transition-all ${
                systemMode === 'BS'
                  ? 'bg-white text-[#1D1D1F] shadow-apple-sm'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              वि.सं. (B.S.)
            </button>
            <button
              aria-pressed={systemMode === 'AD'}
              onClick={() => setSystemMode('AD')}
              className={`px-4 py-1.5 rounded-full font-bold transition-all ${
                systemMode === 'AD'
                  ? 'bg-white text-[#1D1D1F] shadow-apple-sm'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              ई.सं. (A.D.)
            </button>
          </div>

          {/* Language Selector: English / Nepali / Both */}
          <div className="flex items-center space-x-1.5 bg-[#F5F5F7] p-1 rounded-full border border-[#E5E5EA] text-xs">
            <button
              aria-pressed={language === 'en'}
              onClick={() => setLanguage('en')}
              className={`px-3 py-1.5 rounded-full font-semibold transition-all ${
                language === 'en'
                  ? 'bg-white text-[#1D1D1F] shadow-apple-sm'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              English
            </button>
            <button
              aria-pressed={language === 'ne'}
              onClick={() => setLanguage('ne')}
              className={`px-3 py-1.5 rounded-full font-semibold transition-all ${
                language === 'ne'
                  ? 'bg-white text-[#1D1D1F] shadow-apple-sm'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              नेपाली
            </button>
            <button
              aria-pressed={language === 'both'}
              onClick={() => setLanguage('both')}
              className={`px-3 py-1.5 rounded-full font-semibold transition-all ${
                language === 'both'
                  ? 'bg-white text-[#1D1D1F] shadow-apple-sm'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Both / द्विभाषिक
            </button>
          </div>

          {/* View Modes */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none text-xs">
            {(
              [
                { id: 'month', label: isEn ? 'Month Grid' : 'महिना पात्रो' },
                { id: 'week', label: isEn ? 'Week View' : 'हप्ता' },
                { id: 'agenda', label: isEn ? 'Schedule / Events' : 'कार्यतालिका' },
                { id: 'year', label: isEn ? 'Year Overview' : 'वर्ष विहङ्गावलोकन' },
                { id: 'converter', label: isEn ? 'Date Converter' : 'मिति रूपान्तरण' },
              ] as const
            ).map((v) => (
              <button
                key={v.id}
                aria-pressed={viewType === v.id}
                onClick={() => setViewType(v.id)}
                className={`px-3.5 py-1.5 rounded-xl font-semibold transition-all shrink-0 ${
                  viewType === v.id
                    ? 'bg-[#1D1D1F] text-white shadow-apple-sm'
                    : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F] border border-[#E5E5EA]'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="pt-2">
          <CalendarSearch language={language} onSelectResult={handleSelectSearchResult} />
        </div>
      </div>

      {managedCalendarLoading && <SkeletonCalendarEvents label="Loading published academic events" />}
      {managedCalendarError && (
        <div role="alert" className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {managedCalendarError} Built-in calendar dates and observances remain available.
          </p>
          <button
            type="button"
            onClick={() => setManagedCalendarRetry((retry) => retry + 1)}
            disabled={managedCalendarLoading}
            className="min-h-11 shrink-0 rounded-full border border-amber-300 bg-white px-4 text-sm font-semibold text-amber-950 hover:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 disabled:opacity-60"
          >
            Retry event updates
          </button>
        </div>
      )}

      {/* Month Navigation Bar (Shown on Month & Week Views) */}
      {(viewType === 'month' || viewType === 'week') && (
        <div className="bg-[#FAF8F8] p-4 rounded-2xl border border-[#E5E5EA] flex flex-wrap items-center justify-between gap-4 shadow-apple-sm">
          {/* Previous Month */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevMonth}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#F5F5F7] border border-[#D2D2D7] text-xs font-bold text-[#1D1D1F] flex items-center gap-1.5 transition-all shadow-apple-sm"
              aria-label={isEn ? 'Prev month' : 'अघिल्लो'}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{isEn ? 'Prev' : 'अघिल्लो'}</span>
            </button>

            <button
              onClick={handleGoToday}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#F5F5F7] border border-[#D2D2D7] text-xs font-bold text-[#2E7D32] transition-all shadow-apple-sm"
            >
              {isEn ? 'Today' : 'आज'}
            </button>

            <button
              onClick={handleNextMonth}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#F5F5F7] border border-[#D2D2D7] text-xs font-bold text-[#1D1D1F] flex items-center gap-1.5 transition-all shadow-apple-sm"
              aria-label={isEn ? 'Next month' : 'पछिल्लो'}
            >
              <span>{isEn ? 'Next' : 'पछिल्लो'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Current Month & Year Display */}
          <div className="text-center">
            <h2 key={`${systemMode}-${systemMode === 'BS' ? activeBSYear : activeADYear}-${systemMode === 'BS' ? activeBSMonth : activeADMonth}`} className="calendar-month-title text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight">
              {systemMode === 'BS'
                ? isEn
                  ? `${BS_MONTHS_EN[activeBSMonth - 1]} ${activeBSYear}`
                  : isNe
                  ? `${BS_MONTHS_NE[activeBSMonth - 1]} ${toNepaliDigits(activeBSYear)}`
                  : `${BS_MONTHS_NE[activeBSMonth - 1]} ${toNepaliDigits(activeBSYear)} (${BS_MONTHS_EN[activeBSMonth - 1]})`
                : isEn
                ? `${AD_MONTHS_EN[activeADMonth - 1]} ${activeADYear}`
                : isNe
                ? `${AD_MONTHS_NE[activeADMonth - 1]} ${toNepaliDigits(activeADYear)}`
                : `${AD_MONTHS_EN[activeADMonth - 1]} ${activeADYear} (${AD_MONTHS_NE[activeADMonth - 1]})`}
            </h2>
            <span className="text-xs text-[#86868B] font-medium block mt-0.5">
              {systemMode === 'BS'
                ? `${gridData.totalDays} Days in Month • वि.सं. ${activeBSYear}`
                : `${gridData.totalDays} Days in Month • A.D. ${activeADYear}`}
            </span>
          </div>

          {/* Month & Year Jump Selectors */}
          <div className="flex items-center gap-2">
            {systemMode === 'BS' ? (
              <>
                <select
                  aria-label="Select Nepali month"
                  value={activeBSMonth}
                  onChange={(e) => setActiveBSMonth(parseInt(e.target.value, 10))}
                  className="px-3 py-1.5 bg-white border border-[#D2D2D7] rounded-xl text-xs font-bold text-[#1D1D1F] focus:border-[#0071E3] outline-none shadow-apple-sm"
                >
                  {BS_MONTHS_EN.map((m, idx) => (
                    <option key={m} value={idx + 1}>
                      {BS_MONTHS_NE[idx]} ({m})
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Select Nepali year"
                  value={activeBSYear}
                  onChange={(e) => setActiveBSYear(parseInt(e.target.value, 10))}
                  className="px-3 py-1.5 bg-white border border-[#D2D2D7] rounded-xl text-xs font-bold text-[#1D1D1F] focus:border-[#0071E3] outline-none shadow-apple-sm"
                >
                  {Array.from({ length: 15 }, (_, i) => 2075 + i).map((y) => (
                    <option key={y} value={y}>
                      {y} ({toNepaliDigits(y)})
                    </option>
                  ))}
                </select>
              </>
            ) : (
              <>
                <select
                  aria-label="Select Gregorian month"
                  value={activeADMonth}
                  onChange={(e) => setActiveADMonth(parseInt(e.target.value, 10))}
                  className="px-3 py-1.5 bg-white border border-[#D2D2D7] rounded-xl text-xs font-bold text-[#1D1D1F] focus:border-[#0071E3] outline-none shadow-apple-sm"
                >
                  {AD_MONTHS_EN.map((m, idx) => (
                    <option key={m} value={idx + 1}>
                      {m}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Select Gregorian year"
                  value={activeADYear}
                  onChange={(e) => setActiveADYear(parseInt(e.target.value, 10))}
                  className="px-3 py-1.5 bg-white border border-[#D2D2D7] rounded-xl text-xs font-bold text-[#1D1D1F] focus:border-[#0071E3] outline-none shadow-apple-sm"
                >
                  {Array.from({ length: 15 }, (_, i) => 2020 + i).map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </>
            )}
          </div>
        </div>
      )}

      {/* VIEW 1: MONTH VIEW */}
      {viewType === 'month' && (
        <div key={`month-${systemMode}-${systemMode === 'BS' ? activeBSYear : activeADYear}-${systemMode === 'BS' ? activeBSMonth : activeADMonth}`} className="calendar-content-transition">
        <CalendarMonthGrid
          gridData={gridData}
          language={language}
          systemMode={systemMode}
          selectedDate={selectedDayInfo as DayCellData}
          onSelectDate={(day) => {
            setSelectedDayInfo(day);
            setIsModalOpen(true);
          }}
        />
        </div>
      )}

      {/* VIEW 2: WEEK VIEW */}
      {viewType === 'week' && (
        <CalendarWeekView
          days={gridData.days.filter((d) => d.isCurrentMonth)}
          language={language}
          systemMode={systemMode}
          onSelectDate={(day) => {
            setSelectedDayInfo(day);
            setIsModalOpen(true);
          }}
        />
      )}

      {/* VIEW 3: AGENDA / EVENTS VIEW */}
      {viewType === 'agenda' && (
        <CalendarAgendaView
          events={allMonthEvents}
          language={language}
          onSelectEventDate={(y, m, d) => {
            setActiveBSYear(y);
            setActiveBSMonth(m);
            const info = getDailyCalendarInfo(y, m, d);
            setSelectedDayInfo(info);
            setIsModalOpen(true);
          }}
        />
      )}

      {/* VIEW 4: YEAR OVERVIEW */}
      {viewType === 'year' && (
        <CalendarYearView
          year={systemMode === 'BS' ? activeBSYear : activeADYear}
          language={language}
          systemMode={systemMode}
          onSelectMonth={(m) => {
            if (systemMode === 'BS') setActiveBSMonth(m);
            else setActiveADMonth(m);
            setViewType('month');
          }}
          onSelectDate={(day) => {
            setSelectedDayInfo(day);
            setIsModalOpen(true);
          }}
        />
      )}

      {/* VIEW 5: DEDICATED DATE CONVERTER */}
      {viewType === 'converter' && (
        <CalendarDateConverter
          language={language}
          onOpenInCalendar={handleOpenConvertedDate}
        />
      )}

      {/* Detailed Daily Information Modal */}
      <CalendarDayModal
        dayInfo={selectedDayInfo}
        language={language}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
