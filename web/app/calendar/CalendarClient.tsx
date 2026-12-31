'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { Breadcrumb } from '../../components/Breadcrumb';
import {
  CalendarLanguage, CalendarSystemMode, CalendarViewType, CalendarEventItem,
  CalendarEventCategory, CalendarHolidayScope, DayCellData, DayDetailInfo,
  MonthGridData, SearchResultItem,
} from '../../../shared/types/calendar';
import {
  BS_MONTHS_NE, BS_MONTHS_EN, AD_MONTHS_EN, AD_MONTHS_NE, toNepaliDigits,
  getDailyCalendarInfo, getDailyCalendarInfoFromAD, generateBSMonthGrid, generateADMonthGrid,
} from '../../../shared/utils/calendarEngine';
import { NepaliDate } from 'nepdate-core';
import { CalendarMonthGrid } from '../../components/calendar/CalendarMonthGrid';
import { CalendarWeekView } from '../../components/calendar/CalendarWeekView';
import { CalendarDayView } from '../../components/calendar/CalendarDayView';
import { CalendarAgendaView } from '../../components/calendar/CalendarAgendaView';
import { CalendarYearView } from '../../components/calendar/CalendarYearView';
import { CalendarDayModal } from '../../components/calendar/CalendarDayModal';
import { CalendarDateConverter } from '../../components/calendar/CalendarDateConverter';
import { CalendarSearch } from '../../components/calendar/CalendarSearch';
import { SkeletonCalendarEvents } from '../../components/ui/states';

const CALENDAR_PREFERENCES_STORAGE_KEY = 'nebnotes:calendar-preferences:v1';
const VALID_CALENDAR_VIEWS = new Set(['month', 'week', 'day', 'agenda', 'year', 'converter']);

export type ManagedPublicCalendarEvent = {
  id: string; title: string; nepaliTitle: string; description: string;
  category: 'Board Examinations' | 'Public Holidays' | 'Academic Deadlines' | 'Results' | 'School Events';
  dateIso: string; endDateIso: string | null; dateBS: string; applicableGrade: string;
  scope: string; officialSource: string; sourceUrl: string | null; lastVerifiedDate: string;
  verificationStatus: 'official' | 'cross_checked' | 'provisional' | 'unverified';
};

function dateInfoFromIso(isoDate: string): DayDetailInfo | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
  const [year, month, day] = isoDate.split('-').map(Number);
  try { return getDailyCalendarInfoFromAD(year, month, day); } catch { return null; }
}

function addDaysToIso(isoDate: string, amount: number): string | null {
  const info = dateInfoFromIso(isoDate);
  if (!info) return null;
  return new Date(Date.UTC(info.yearAD, info.monthAD - 1, info.dayAD + amount)).toISOString().slice(0, 10);
}

function makeManagedEvent(event: ManagedPublicCalendarEvent, day: DayCellData): CalendarEventItem {
  const category: CalendarEventCategory = event.category === 'School Events' ? 'Cultural Events' : event.category;
  const originalDate = dateInfoFromIso(event.dateIso) || day;
  return {
    id: event.id, title: event.title,
    nepaliTitle: event.nepaliTitle?.trim() || event.title,
    category, scope: event.scope as CalendarHolidayScope,
    holidayClassification: event.category === 'Public Holidays' ? 'Nationwide Public Holiday' : 'Academic Milestone',
    isPublicHoliday: event.category === 'Public Holidays',
    isWeeklyHoliday: originalDate.isWeeklyHoliday,
    dateBS: event.dateBS || originalDate.formattedBS_NE,
    dateAD: originalDate.formattedAD_EN,
    isoDate: event.dateIso,
    startIsoDate: event.dateIso, endIsoDate: event.endDateIso || undefined,
    yearBS: originalDate.yearBS, monthBS: originalDate.monthBS, dayBS: originalDate.dayBS,
    yearAD: originalDate.yearAD, monthAD: originalDate.monthAD, dayAD: originalDate.dayAD,
    officialSource: event.officialSource, sourceUrl: event.sourceUrl || undefined,
    lastVerifiedDate: event.lastVerifiedDate,
    verificationStatus: event.verificationStatus,
    description: event.description || '',
    applicableGrade: event.applicableGrade as CalendarEventItem['applicableGrade'],
  };
}

export default function CalendarPage() {
  return <CalendarContent />;
}

export function CalendarContent({ previewEvent }: { previewEvent?: ManagedPublicCalendarEvent }) {
  const todayBS = useMemo(() => NepaliDate.today('Asia/Kathmandu'), []);
  const todayAD = useMemo(() => todayBS.toGregorian(), [todayBS]);
  const todayIso = [
    String(todayAD.year).padStart(4, '0'),
    String(todayAD.month).padStart(2, '0'),
    String(todayAD.day).padStart(2, '0'),
  ].join('-');
  const todayNepalInfo = useMemo(
    () => getDailyCalendarInfo(todayBS.year, todayBS.month, todayBS.day), [todayBS]
  );

  const [language, setLanguage] = useState<CalendarLanguage>('en');
  const [systemMode, setSystemMode] = useState<CalendarSystemMode>('AD');
  const [viewType, setViewType] = useState<CalendarViewType | 'converter'>('month');
  const [calendarPreferencesReady, setCalendarPreferencesReady] = useState(false);
  const [activeBSYear, setActiveBSYear] = useState(todayBS.year);
  const [activeBSMonth, setActiveBSMonth] = useState(todayBS.month);
  const [activeADYear, setActiveADYear] = useState(todayAD.year);
  const [activeADMonth, setActiveADMonth] = useState(todayAD.month);
  const [selectedDayInfo, setSelectedDayInfo] = useState<DayDetailInfo | null>(todayNepalInfo);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [managedCalendarEvents, setManagedCalendarEvents] = useState<ManagedPublicCalendarEvent[]>([]);
  const [managedCalendarLoading, setManagedCalendarLoading] = useState(true);
  const [managedCalendarError, setManagedCalendarError] = useState(false);
  const [managedCalendarRetry, setManagedCalendarRetry] = useState(0);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CALENDAR_PREFERENCES_STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Record<string, unknown>;
        const savedLanguage: CalendarLanguage = saved.language === 'ne' ? 'ne' : 'en';
        setLanguage(savedLanguage);
        setSystemMode(savedLanguage === 'ne' ? 'BS' : 'AD');
        if (typeof saved.viewType === 'string' && VALID_CALENDAR_VIEWS.has(saved.viewType)) {
          setViewType(saved.viewType as CalendarViewType | 'converter');
        } else if (window.matchMedia('(max-width: 767px)').matches) {
          setViewType('agenda');
        }
      } else if (window.matchMedia('(max-width: 767px)').matches) {
        setViewType('agenda');
      }
    } catch {
      if (window.matchMedia('(max-width: 767px)').matches) setViewType('agenda');
    } finally {
      setCalendarPreferencesReady(true);
    }
  }, []);

  useEffect(() => {
    if (!calendarPreferencesReady) return;
    try {
      window.localStorage.setItem(
        CALENDAR_PREFERENCES_STORAGE_KEY,
        JSON.stringify({ systemMode: language === 'ne' ? 'BS' : 'AD', language, viewType })
      );
    } catch {
      // Browser storage is optional; the calendar remains usable without it.
    }
  }, [calendarPreferencesReady, language, viewType]);

  const baseGridData: MonthGridData = useMemo(
    () => systemMode === 'BS'
      ? generateBSMonthGrid(activeBSYear, activeBSMonth)
      : generateADMonthGrid(activeADYear, activeADMonth),
    [systemMode, activeBSYear, activeBSMonth, activeADYear, activeADMonth]
  );

  useEffect(() => {
    const firstDate = baseGridData.days[0]?.isoDate;
    const lastDate = baseGridData.days[baseGridData.days.length - 1]?.isoDate;
    if (!firstDate || !lastDate) {
      setManagedCalendarLoading(false);
      return;
    }
    const controller = new AbortController();
    setManagedCalendarLoading(true);
    setManagedCalendarError(false);
    setManagedCalendarEvents([]);
    fetch(
      '/api/public-calendar-events?from=' + encodeURIComponent(firstDate) + '&to=' + encodeURIComponent(lastDate),
      { cache: 'no-store', signal: controller.signal }
    ).then(async (response) => {
      if (!response.ok) throw new Error('Calendar event feed unavailable');
      const data = await response.json() as { events?: ManagedPublicCalendarEvent[] };
      if (!controller.signal.aborted) setManagedCalendarEvents(Array.isArray(data.events) ? data.events : []);
    }).catch(() => {
      if (controller.signal.aborted) return;
      setManagedCalendarEvents([]);
      setManagedCalendarError(true);
    }).finally(() => {
      if (!controller.signal.aborted) setManagedCalendarLoading(false);
    });
    return () => controller.abort();
  }, [baseGridData, managedCalendarRetry]);

  const visibleManagedEvents = useMemo(() => {
    if (!previewEvent) return managedCalendarEvents;
    return [...managedCalendarEvents.filter((event) => event.id !== previewEvent.id), previewEvent];
  }, [managedCalendarEvents, previewEvent]);

  const gridData: MonthGridData = useMemo(() => ({
    ...baseGridData,
    days: baseGridData.days.map((day) => {
      const additions = visibleManagedEvents
        .filter((event) => event.dateIso <= day.isoDate && (event.endDateIso || event.dateIso) >= day.isoDate)
        .map((event) => makeManagedEvent(event, day));
      const managedIds = new Set(additions.map((event) => event.id));
      return { ...day, events: [...day.events.filter((event) => !managedIds.has(event.id)), ...additions] };
    }),
  }), [baseGridData, visibleManagedEvents]);

  useEffect(() => {
    if (!selectedDayInfo) return;
    const enriched = gridData.days.find((day) => day.isoDate === selectedDayInfo.isoDate);
    if (!enriched) return;
    const currentIds = selectedDayInfo.events.map((event) => event.id).sort().join('|');
    const nextIds = enriched.events.map((event) => event.id).sort().join('|');
    if (currentIds !== nextIds) setSelectedDayInfo(enriched);
  }, [gridData.days, selectedDayInfo]);

  const allMonthEvents = useMemo(() => {
    const byId = new Map<string, CalendarEventItem>();
    for (const day of gridData.days) {
      if (!day.isCurrentMonth) continue;
      for (const event of day.events) if (!byId.has(event.id)) byId.set(event.id, event);
    }
    return Array.from(byId.values()).sort((a, b) =>
      (a.startIsoDate || a.isoDate).localeCompare(b.startIsoDate || b.isoDate)
    );
  }, [gridData]);

  const updateSelectedDate = useCallback((info: DayDetailInfo) => {
    setSelectedDayInfo(info);
    setActiveBSYear(info.yearBS);
    setActiveBSMonth(info.monthBS);
    setActiveADYear(info.yearAD);
    setActiveADMonth(info.monthAD);
  }, []);

  const updateSelectedIsoDate = useCallback((isoDate: string) => {
    const info = dateInfoFromIso(isoDate);
    if (!info) return;
    const enriched = gridData.days.find((day) => day.isoDate === isoDate);
    updateSelectedDate(enriched || info);
  }, [gridData.days, updateSelectedDate]);

  const handleLanguageChange = (nextLanguage: CalendarLanguage) => {
    if (nextLanguage === language) return;
    const anchor = selectedDayInfo?.isoDate || todayIso;
    const info = dateInfoFromIso(anchor);
    if (info) {
      const enriched = gridData.days.find((day) => day.isoDate === anchor);
      updateSelectedDate(enriched || info);
    }
    setLanguage(nextLanguage);
    setSystemMode(nextLanguage === 'ne' ? 'BS' : 'AD');
  };

  const navigateMonth = (amount: number) => {
    let nextInfo: DayDetailInfo | null = null;
    if (systemMode === 'BS') {
      let year = activeBSYear;
      let month = activeBSMonth + amount;
      while (month < 1) { month += 12; year -= 1; }
      while (month > 12) { month -= 12; year += 1; }
      try { nextInfo = getDailyCalendarInfo(year, month, 1); } catch { nextInfo = null; }
    } else {
      const date = new Date(Date.UTC(activeADYear, activeADMonth - 1 + amount, 1));
      nextInfo = dateInfoFromIso(date.toISOString().slice(0, 10));
    }
    if (nextInfo) updateSelectedDate(nextInfo);
  };

  const navigateSelectedDate = (amount: number) => {
    const next = addDaysToIso(selectedDayInfo?.isoDate || todayIso, amount);
    if (next) updateSelectedIsoDate(next);
  };

  const handleGoToday = () => updateSelectedDate(todayNepalInfo);
  const handleSelectDay = (day: DayCellData) => {
    updateSelectedDate(day);
    setIsModalOpen(false);
  };

  const handleSelectSearchResult = (result: SearchResultItem) => {
    const info = dateInfoFromIso(result.isoDate);
    if (!info) return;
    updateSelectedIsoDate(info.isoDate);
    setIsModalOpen(false);
    setViewType('day');
  };

  const handleOpenConvertedDate = (year: number, month: number, day: number, mode: CalendarSystemMode) => {
    const info = mode === 'BS'
      ? getDailyCalendarInfo(year, month, day)
      : getDailyCalendarInfoFromAD(year, month, day);
    updateSelectedDate(info);
    setLanguage(mode === 'BS' ? 'ne' : 'en');
    setSystemMode(mode);
    setViewType('day');
    setIsModalOpen(false);
  };

  const isEn = language === 'en';
  const activeMonthTitle = systemMode === 'BS'
    ? (isEn
      ? BS_MONTHS_EN[activeBSMonth - 1] + ' ' + activeBSYear
      : BS_MONTHS_NE[activeBSMonth - 1] + ' ' + toNepaliDigits(activeBSYear))
    : (isEn
      ? AD_MONTHS_EN[activeADMonth - 1] + ' ' + activeADYear
      : AD_MONTHS_NE[activeADMonth - 1] + ' ' + toNepaliDigits(activeADYear));
  const activeMonthDayCount = isEn ? String(baseGridData.totalDays) : toNepaliDigits(baseGridData.totalDays);
  const activePeriodTitle = viewType === 'year'
    ? (isEn
      ? (systemMode === 'BS' ? 'Bikram Sambat ' : 'Gregorian ') + (systemMode === 'BS' ? activeBSYear : activeADYear)
      : (systemMode === 'BS' ? 'वि.सं. ' : 'ई.सं. ') + toNepaliDigits(systemMode === 'BS' ? activeBSYear : activeADYear))
    : activeMonthTitle;

  const selectedWeek = useMemo(() => {
    const index = gridData.days.findIndex((day) => day.isoDate === selectedDayInfo?.isoDate);
    const start = index < 0 ? 0 : Math.floor(index / 7) * 7;
    return gridData.days.slice(start, start + 7);
  }, [gridData.days, selectedDayInfo?.isoDate]);

  const selectedDayInGrid = useMemo(
    () => gridData.days.find((day) => day.isoDate === selectedDayInfo?.isoDate) || null,
    [gridData.days, selectedDayInfo?.isoDate]
  );

  const handlePrevious = () => {
    if (viewType === 'day') navigateSelectedDate(-1);
    else if (viewType === 'week') navigateSelectedDate(-7);
    else if (viewType === 'year') navigateMonth(-12);
    else navigateMonth(-1);
  };
  const handleNext = () => {
    if (viewType === 'day') navigateSelectedDate(1);
    else if (viewType === 'week') navigateSelectedDate(7);
    else if (viewType === 'year') navigateMonth(12);
    else navigateMonth(1);
  };

  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  const viewOptions: Array<{ id: CalendarViewType | 'converter'; en: string; ne: string }> = [
    { id: 'month', en: 'Month', ne: 'महिना' },
    { id: 'week', en: 'Week', ne: 'हप्ता' },
    { id: 'day', en: 'Day', ne: 'दिन' },
    { id: 'agenda', en: 'Agenda', ne: 'कार्यसूची' },
    { id: 'year', en: 'Year', ne: 'वर्ष' },
    { id: 'converter', en: 'Date converter', ne: 'मिति रूपान्तरण' },
  ];

  return (
    <main className="neb-page-shell neb-page-shell--wide calendar-page min-h-screen space-y-5 sm:space-y-7">
      <div className="flex items-center justify-between gap-3">
        <Link href="/" className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#176B45] hover:underline">
          <ArrowLeft className="h-4 w-4" />
          <span>{isEn ? 'Back to home' : 'गृहपृष्ठमा फर्कनुहोस्'}</span>
        </Link>
        <span className="hidden items-center gap-1.5 text-xs font-medium text-[#657269] sm:inline-flex">
          <Clock className="h-3.5 w-3.5 text-[#176B45]" />{isEn ? 'Asia/Kathmandu (UTC+05:45)' : 'नेपाल समय (UTC+०५:४५)'}
        </span>
      </div>

      <Breadcrumb items={[{ label: isEn ? 'Academic calendar' : 'शैक्षिक पात्रो' }]} />

      <section className="space-y-4 rounded-2xl border border-[#E2E8E3] bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold tracking-tight text-[#17231B] sm:text-3xl">
              {isEn ? 'Academic calendar' : 'शैक्षिक पात्रो'}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#526057]">
              {isEn
                ? 'Explore official holidays, festivals and published academic dates from one calendar.'
                : 'आधिकारिक बिदा, चाडपर्व तथा प्रकाशित शैक्षिक मितिहरू एउटै पात्रोमा हेर्नुहोस्।'}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 rounded-xl border border-[#E2E8E3] bg-[#F7FAF7] p-3">
            <span className="text-[11px] font-semibold text-[#657269]">{isEn ? 'Today in Nepal' : 'आजको मिति'}</span>
            <strong className="text-base font-bold text-[#176B45]">
              {isEn ? todayNepalInfo.formattedAD_EN : todayNepalInfo.formattedBS_NE}
            </strong>
            <span className="text-xs text-[#657269]">
              {isEn ? 'Tithi: ' + todayNepalInfo.tithi.nameEn : 'तिथि: ' + todayNepalInfo.tithi.nameNe}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#E8EEE9] pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-lg border border-[#D6E0D8] bg-[#F7FAF7] p-1" aria-label={isEn ? 'Calendar language' : 'पात्रोको भाषा'}>
              <button
                type="button" aria-pressed={language === 'en'} onClick={() => handleLanguageChange('en')}
                className={['min-h-10 rounded-md px-3 text-sm font-semibold transition-colors', language === 'en' ? 'bg-[#176B45] text-white shadow-sm' : 'text-[#526057] hover:bg-white'].join(' ')}
              {isEn ? 'English' : 'अंग्रेजी'}</button>
              <button
                type="button" aria-pressed={language === 'ne'} onClick={() => handleLanguageChange('ne')}
                className={['min-h-10 rounded-md px-3 text-sm font-semibold transition-colors', language === 'ne' ? 'bg-[#176B45] text-white shadow-sm' : 'text-[#526057] hover:bg-white'].join(' ')}
              {isEn ? 'Nepali' : 'नेपाली'}</button>
            </div>
            {viewType !== 'converter' && <div className="flex items-center gap-2">
              <button type="button" onClick={handlePrevious} aria-label={isEn ? 'Previous period' : 'अघिल्लो अवधि'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6E0D8] bg-white text-[#405046] hover:bg-[#F3F7F3]">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button type="button" onClick={handleGoToday} className="min-h-10 rounded-lg border border-[#C9D8CD] bg-white px-3 text-sm font-semibold text-[#176B45] hover:bg-[#F3F7F3]">
                {isEn ? 'Today' : 'आज'}
              </button>
              <button type="button" onClick={handleNext} aria-label={isEn ? 'Next period' : 'अर्को अवधि'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6E0D8] bg-white text-[#405046] hover:bg-[#F3F7F3]">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>}
          </div>

          {viewType !== 'converter' && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="break-words text-xl font-extrabold tracking-tight text-[#17231B] sm:text-2xl">{activePeriodTitle}</h2>
                {viewType === 'month' && (
                  <p className="mt-0.5 text-xs text-[#657269]">
                    {isEn ? baseGridData.totalDays + ' days in this month' : 'यो महिनामा ' + activeMonthDayCount + ' दिन'}
                  </p>
                )}
                {(viewType === 'day' || viewType === 'week') && selectedDayInfo && (
                  <p className="mt-0.5 text-xs text-[#657269]">
                    {isEn ? selectedDayInfo.formattedAD_EN : selectedDayInfo.formattedBS_NE}
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none" role="group" aria-label={isEn ? 'Calendar views' : 'पात्रो दृश्यहरू'}>
            {viewOptions.map((view) => (
              <button key={view.id} type="button" aria-pressed={viewType === view.id} onClick={() => setViewType(view.id)}
                className={['min-h-10 shrink-0 rounded-lg px-3 text-xs font-semibold transition-colors sm:text-sm', viewType === view.id ? 'bg-[#176B45] text-white' : 'border border-[#D6E0D8] bg-white text-[#526057] hover:bg-[#F3F7F3]'].join(' ')}>
                {isEn ? view.en : view.ne}
              </button>
            ))}
          </div>

          <CalendarSearch language={language} onSelectResult={handleSelectSearchResult} />
        </div>
      </section>

      {managedCalendarLoading && (
        <SkeletonCalendarEvents label={isEn ? 'Loading published academic events' : 'प्रकाशित शैक्षिक कार्यक्रम लोड हुँदैछ'} />
      )}
      {managedCalendarError && (
        <div role="alert" className="flex flex-col gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 sm:flex-row sm:items-center sm:justify-between">
          <p>{isEn
            ? 'Published academic events could not be loaded. Built-in calendar dates are still available.'
            : 'प्रकाशित शैक्षिक कार्यक्रम लोड हुन सकेनन्। पात्रोका आधारभूत मितिहरू भने उपलब्ध छन्।'}</p>
          <button type="button" onClick={() => setManagedCalendarRetry((retry) => retry + 1)}
            disabled={managedCalendarLoading} className="min-h-11 shrink-0 rounded-lg border border-amber-400 bg-white px-4 text-sm font-semibold text-amber-950 hover:bg-amber-100 disabled:opacity-60">
            {isEn ? 'Retry' : 'पुनः प्रयास गर्नुहोस्'}
          </button>
        </div>
      )}

      {viewType === 'month' && (
        <section className="space-y-4">
          <CalendarMonthGrid gridData={gridData} language={language} systemMode={systemMode}
            selectedDate={selectedDayInGrid as DayCellData | null} onSelectDate={handleSelectDay} />

          <section className="space-y-3 rounded-2xl border border-[#E2E8E3] bg-white p-4 sm:hidden">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#17231B]">{isEn ? 'Selected day' : 'छानिएको दिन'}</h3>
                <p className="mt-0.5 break-words text-xs text-[#657269]">
                  {selectedDayInfo ? (isEn ? selectedDayInfo.formattedAD_EN : selectedDayInfo.formattedBS_NE) : ''}
                </p>
              </div>
              <button type="button" onClick={openModal} className="min-h-10 shrink-0 rounded-lg border border-[#C9D8CD] px-3 text-xs font-semibold text-[#176B45]">
                {isEn ? 'Details' : 'विवरण'}
              </button>
            </div>
            {selectedDayInfo?.events.length ? (
              <ul className="divide-y divide-[#E8EEE9]">
                {selectedDayInfo.events.map((event) => (
                  <li key={event.id} className="py-3 first:pt-1 last:pb-1">
                    <p className="break-words text-sm font-semibold text-[#17231B]">{isEn ? event.title : (event.nepaliTitle?.trim() || event.title)}</p>
                    <p className="mt-1 text-[11px] text-[#657269]">
                      {isEn ? event.category : event.category === 'Public Holidays' ? 'सार्वजनिक बिदा' : event.category === 'Board Examinations' ? 'बोर्ड परीक्षा' : event.category === 'Academic Deadlines' ? 'शैक्षिक समयसीमा' : event.category === 'Results' ? 'नतिजा' : 'कार्यक्रम'}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-2 text-sm text-[#657269]">{isEn ? 'No events recorded for this date.' : 'यस मितिका लागि कुनै कार्यक्रम छैन।'}</p>
            )}
          </section>
        </section>
      )}

      {viewType === 'week' && (
        <CalendarWeekView days={selectedWeek} language={language} systemMode={systemMode}
          selectedDate={selectedDayInfo?.isoDate || null} onSelectDate={handleSelectDay} />
      )}

      {viewType === 'day' && (
        <CalendarDayView dayInfo={selectedDayInfo} language={language} onOpenDetails={openModal} />
      )}

      {viewType === 'agenda' && (
        <CalendarAgendaView events={allMonthEvents} language={language}
          onSelectEventDate={(isoDate) => {
            updateSelectedIsoDate(isoDate);
            setViewType('day');
          }} />
      )}

      {viewType === 'year' && (
        <CalendarYearView
          year={systemMode === 'BS' ? activeBSYear : activeADYear}
          language={language} systemMode={systemMode}
          onSelectMonth={(month) => {
            if (systemMode === 'BS') {
              try { updateSelectedDate(getDailyCalendarInfo(activeBSYear, month, 1)); } catch { /* Unsupported year. */ }
            } else {
              const iso = String(activeADYear) + '-' + String(month).padStart(2, '0') + '-01';
              const info = dateInfoFromIso(iso);
              if (info) updateSelectedDate(info);
            }
            setViewType('month');
          }}
          onSelectDate={(day) => { handleSelectDay(day); setViewType('day'); }}
        />
      )}

      {viewType === 'converter' && (
        <CalendarDateConverter language={language} onOpenInCalendar={handleOpenConvertedDate} />
      )}

      <CalendarDayModal dayInfo={selectedDayInfo} language={language} isOpen={isModalOpen} onClose={closeModal} />
    </main>
  );
}
