'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { Breadcrumb } from '../../components/Breadcrumb';
import {
  CalendarLanguage, CalendarSystemMode, CalendarEventItem,
  CalendarEventCategory, CalendarHolidayScope, DayCellData, DayDetailInfo,
  MonthGridData,
} from '../../../shared/types/calendar';
import {
  BS_MONTHS_NE, BS_MONTHS_EN, AD_MONTHS_EN, AD_MONTHS_NE, toNepaliDigits,
  getDailyCalendarInfo, getDailyCalendarInfoFromAD, generateBSMonthGrid, generateADMonthGrid,
} from '../../../shared/utils/calendarEngine';
import { NepaliDate } from 'nepdate-core';
import { CalendarMonthGrid } from '../../components/calendar/CalendarMonthGrid';
import { CalendarDayModal } from '../../components/calendar/CalendarDayModal';

const CALENDAR_PREFERENCES_STORAGE_KEY = 'nebnotes:calendar-preferences:v1';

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

function getEventCategoryLabel(category: CalendarEventCategory, isEn: boolean): string {
  if (isEn) return category;
  const labels: Record<CalendarEventCategory, string> = {
    'Public Holidays': 'सार्वजनिक बिदा',
    'Religious Festivals': 'धार्मिक पर्व',
    'National Observances': 'राष्ट्रिय दिवस',
    'Board Examinations': 'बोर्ड परीक्षा',
    'Academic Deadlines': 'शैक्षिक समयसीमा',
    'Cultural Events': 'सांस्कृतिक कार्यक्रम',
    Results: 'नतिजा',
  };
  return labels[category] || category;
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
      }
    } catch {
      // If storage is unavailable, use the stable Month view and English defaults.
    } finally {
      setCalendarPreferencesReady(true);
    }
  }, []);

  useEffect(() => {
    if (!calendarPreferencesReady) return;
    try {
      window.localStorage.setItem(
        CALENDAR_PREFERENCES_STORAGE_KEY,
        JSON.stringify({ systemMode: language === 'ne' ? 'BS' : 'AD', language })
      );
    } catch {
      // Browser storage is optional; the calendar remains usable without it.
    }
  }, [calendarPreferencesReady, language]);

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
    if (selectedDayInfo !== enriched) setSelectedDayInfo(enriched);
  }, [gridData.days, selectedDayInfo]);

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

  const handleGoToday = () => {
    updateSelectedDate(todayNepalInfo);
    setIsModalOpen(false);
  };
  const handleSelectDay = (day: DayCellData) => {
    updateSelectedDate(day);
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
  const selectedDayInGrid = useMemo(
    () => gridData.days.find((day) => day.isoDate === selectedDayInfo?.isoDate) || null,
    [gridData.days, selectedDayInfo?.isoDate]
  );

  const selectedDateDisplay = selectedDayInfo
    ? (isEn
      ? selectedDayInfo.formattedAD_EN + ' · ' + selectedDayInfo.formattedBS_EN
      : selectedDayInfo.formattedBS_NE + ' · ' + selectedDayInfo.formattedAD_NE)
    : '';
  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  return (
    <main className="neb-page-shell neb-page-shell--wide calendar-page min-h-dvh space-y-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:space-y-5">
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
      <section className="space-y-3 rounded-xl border border-[#E2E8E3] bg-white p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-lg font-extrabold tracking-tight text-[#17231B] sm:text-xl">{isEn ? 'Academic calendar' : 'शैक्षिक पात्रो'}</h1>
          <div className="inline-flex shrink-0 rounded-lg border border-[#D6E0D8] bg-[#F7FAF7] p-1" role="group" aria-label={isEn ? 'Calendar language' : 'पात्रोको भाषा'}>
            <button type="button" aria-pressed={language === 'en'} onClick={() => handleLanguageChange('en')}
              className={['min-h-10 rounded-md px-3 text-sm font-semibold transition-colors', language === 'en' ? 'bg-[#176B45] text-white shadow-sm' : 'text-[#526057] hover:bg-white'].join(' ')}>English</button>
            <button type="button" aria-pressed={language === 'ne'} onClick={() => handleLanguageChange('ne')}
              className={['min-h-10 rounded-md px-3 text-sm font-semibold transition-colors', language === 'ne' ? 'bg-[#176B45] text-white shadow-sm' : 'text-[#526057] hover:bg-white'].join(' ')}>नेपाली</button>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EEE9] pt-3">
          <div className="min-w-0">
            <h2 aria-live="polite" className="calendar-month-title break-words text-xl font-extrabold tracking-tight text-[#17231B] sm:text-2xl">{activeMonthTitle}</h2>
            <p className="mt-0.5 text-xs text-[#657269]">{isEn ? baseGridData.totalDays + ' days' : 'दिन: ' + activeMonthDayCount}</p>
          </div>
          <nav className="flex shrink-0 items-center gap-1.5" aria-label={isEn ? 'Month navigation' : 'महिना नेभिगेसन'}>
            <button type="button" onClick={() => navigateMonth(-1)} aria-label={isEn ? 'Previous month' : 'अघिल्लो महिना'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6E0D8] bg-white text-[#405046] hover:bg-[#F3F7F3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45]"><ChevronLeft className="h-4 w-4" /></button>
            <button type="button" onClick={handleGoToday}
              className="min-h-10 rounded-lg border border-[#C9D8CD] bg-white px-3 text-sm font-semibold text-[#176B45] hover:bg-[#F3F7F3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45]">{isEn ? 'Today' : 'आज'}</button>
            <button type="button" onClick={() => navigateMonth(1)} aria-label={isEn ? 'Next month' : 'अर्को महिना'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6E0D8] bg-white text-[#405046] hover:bg-[#F3F7F3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45]"><ChevronRight className="h-4 w-4" /></button>
          </nav>
        </div>
        {managedCalendarLoading && <p role="status" aria-label={isEn ? 'Loading published academic events' : 'प्रकाशित शैक्षिक कार्यक्रम लोड हुँदैछ'} className="text-xs text-[#657269]">{isEn ? 'Updating published events…' : 'प्रकाशित कार्यक्रम अद्यावधिक हुँदैछ…'}</p>}
        {managedCalendarError && (
          <div role="alert" className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-950">
            <p>{isEn ? 'Published academic events could not be loaded. Built-in calendar dates and observances remain available.' : 'प्रकाशित कार्यक्रम लोड हुन सकेनन्। पात्रोका आधारभूत मितिहरू उपलब्ध छन्।'}</p>
            <button type="button" aria-label={isEn ? 'Retry event updates' : 'कार्यक्रम अद्यावधिक पुनः प्रयास गर्नुहोस्'} onClick={() => setManagedCalendarRetry((retry) => retry + 1)} disabled={managedCalendarLoading} className="min-h-9 shrink-0 font-semibold underline underline-offset-2 disabled:opacity-60">{isEn ? 'Retry' : 'पुनः प्रयास'}</button>
          </div>
        )}
      </section>
      <div className="space-y-3 calendar-content-transition">
        <CalendarMonthGrid gridData={gridData} language={language} systemMode={systemMode}
          selectedDate={selectedDayInGrid as DayCellData | null} onSelectDate={handleSelectDay} />
        <section className="space-y-3 rounded-xl border border-[#E2E8E3] bg-white p-3 sm:p-4" aria-labelledby="calendar-selected-day-title">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 id="calendar-selected-day-title" className="text-sm font-bold text-[#17231B]">{isEn ? 'Selected date' : 'छानिएको मिति'}</h3>
              <p className="mt-1 break-words text-xs leading-relaxed text-[#657269]">{selectedDateDisplay}</p>
            </div>
            <button type="button" onClick={openModal}
              className="min-h-10 shrink-0 rounded-lg border border-[#C9D8CD] px-3 text-xs font-semibold text-[#176B45] hover:bg-[#F3F7F3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45]">{isEn ? 'Full date details' : 'पूरा मिति विवरण'}</button>
          </div>
          {selectedDayInfo?.events.length ? (
            <ul className="divide-y divide-[#E8EEE9]">
              {selectedDayInfo.events.map((event) => (
                <li key={event.id} className="flex flex-wrap items-start justify-between gap-2 py-2 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="break-words text-sm font-semibold text-[#17231B]">{isEn ? event.title : (event.nepaliTitle?.trim() || event.title)}</p>
                    <span className="mt-1 inline-flex rounded-md bg-[#F1F5F1] px-2 py-0.5 text-[11px] font-medium text-[#526057]">{getEventCategoryLabel(event.category, isEn)}</span>
                  </div>
                  <span className="shrink-0 text-[11px] text-[#657269]">
                    {event.verificationStatus === 'official' ? (isEn ? 'Official' : 'आधिकारिक')
                      : event.verificationStatus === 'cross_checked' ? (isEn ? 'Cross-checked' : 'दोहोर्‍याएर जाँच')
                      : event.verificationStatus === 'provisional' ? (isEn ? 'Provisional' : 'प्रारम्भिक')
                      : (isEn ? 'Unverified' : 'अपुष्ट')}
                  </span>
                </li>
              ))}
            </ul>
          ) : <p className="text-sm text-[#657269]">{isEn ? 'No events are recorded for this date.' : 'यस मितिका लागि कुनै कार्यक्रम अभिलेख गरिएको छैन।'}</p>}
        </section>
      </div>
      <CalendarDayModal dayInfo={selectedDayInfo} language={language} isOpen={isModalOpen} onClose={closeModal} />
    </main>
  );
}
