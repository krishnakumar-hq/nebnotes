'use client';

import React from 'react';
import {
  CalendarLanguage,
  CalendarSystemMode,
  DayCellData,
  MonthGridData,
} from '../../../shared/types/calendar';
import {
  WEEKDAYS_SHORT_EN,
  WEEKDAYS_SHORT_NE,
  toNepaliDigits,
} from '../../../shared/utils/calendarEngine';

interface CalendarMonthGridProps {
  gridData: MonthGridData;
  language: CalendarLanguage;
  systemMode: CalendarSystemMode;
  selectedDate: DayCellData | null;
  onSelectDate: (day: DayCellData) => void;
}

export function CalendarMonthGrid({
  gridData,
  language,
  systemMode,
  selectedDate,
  onSelectDate,
}: CalendarMonthGridProps) {
  const isEn = language === 'en';
  const weekdays = isEn ? WEEKDAYS_SHORT_EN : WEEKDAYS_SHORT_NE;
  const allWeekdays = isEn
    ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    : ['आइतबार', 'सोमबार', 'मङ्गलबार', 'बुधबार', 'बिहीबार', 'शुक्रबार', 'शनिबार'];

  return (
    <section
      className="calendar-month-grid overflow-hidden rounded-2xl border border-[#E5E5EA] bg-white shadow-apple-sm"
      aria-label={isEn ? 'Monthly calendar' : 'मासिक पात्रो'}
    >
      <div className="grid grid-cols-7 border-b border-[#E5E5EA] bg-[#FBFBFD] text-center">
        {weekdays.map((weekday, index) => (
          <div
            key={weekday}
            aria-label={allWeekdays[index]}
            className={[
              'calendar-weekday-label min-w-0 py-2.5 text-[11px] font-bold sm:py-3 sm:text-xs',
              index === 6 ? 'text-[#B42318]' : 'text-[#59665D]',
            ].join(' ')}
          >
            <span className="sm:hidden">{weekday}</span>
            <span className="hidden sm:inline">{allWeekdays[index]}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 divide-x divide-y divide-[#E5E5EA]">
        {gridData.days.map((day) => {
          const isSelected = selectedDate?.isoDate === day.isoDate;
          const isSaturday = day.weekday === 6;
          const hasHoliday = day.events.some((event) => event.isPublicHoliday);
          const hasExam = day.events.some((event) =>
            event.category === 'Board Examinations' ||
            event.category === 'Academic Deadlines' ||
            event.category === 'Results'
          );
          const primaryNumber = systemMode === 'BS'
            ? (isEn ? String(day.dayBS) : toNepaliDigits(day.dayBS))
            : (isEn ? String(day.dayAD) : toNepaliDigits(day.dayAD));
          const secondaryDay = systemMode === 'BS' ? day.dayAD : day.dayBS;
          const secondaryMonth = systemMode === 'BS'
            ? (isEn ? day.monthNameEnAD : day.monthNameNeAD)
            : (isEn ? day.monthNameEnBS : day.monthNameNeBS);
          const secondaryNumber = isEn ? String(secondaryDay) : toNepaliDigits(secondaryDay);
          const accessibleDate = isEn
            ? day.formattedAD_EN + '. ' + day.formattedBS_EN
            : day.formattedBS_NE + '। ' + day.formattedAD_NE;
          const eventNames = day.events.map((event) =>
            isEn ? event.title : (event.nepaliTitle?.trim() || event.title)
          );
          const firstEvent = eventNames[0];

          return (
            <button
              key={day.isoDate}
              type="button"
              aria-pressed={Boolean(isSelected)}
              aria-current={day.isToday ? 'date' : undefined}
              aria-label={[
                primaryNumber,
                accessibleDate,
                eventNames.length ? (isEn ? eventNames.join(', ') : eventNames.join('、')) : '',
              ].filter(Boolean).join('. ')}
              onClick={() => onSelectDate(day)}
              className={[
                'group relative flex min-h-[72px] min-w-0 flex-col gap-1 p-1 text-left transition-colors',
                'focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#176B45]',
                'sm:min-h-[116px] sm:gap-2 sm:p-2',
                !day.isCurrentMonth ? 'bg-[#F8FAF8] text-[#98A39B]' : 'bg-white hover:bg-[#F6F9F6]',
                isSelected ? 'z-[1] border-inset bg-[#EDF5EF] outline outline-1 outline-[#176B45]' : '',
              ].join(' ')}
            >
              <span className="flex w-full min-w-0 flex-col items-center justify-center gap-0.5 sm:items-start">
                <span className={[
                  'calendar-day-number inline-flex h-7 min-w-7 items-center justify-center rounded-full px-1 text-sm font-bold tabular-nums sm:h-8 sm:min-w-8 sm:text-base',
                  day.isToday ? 'bg-[#176B45] text-white'
                    : hasHoliday || isSaturday ? 'calendar-day-number--holiday text-[#B42318]'
                    : day.isCurrentMonth ? 'text-[#17231B]' : 'calendar-day-number--muted text-[#98A39B]',
                ].join(' ')}>
                  {primaryNumber}
                </span>
                <span className="calendar-day-secondary flex min-w-0 max-w-full flex-col items-center text-center text-[10px] leading-3 text-[#657269] sm:flex-row sm:gap-1 sm:text-[11px] sm:leading-normal sm:text-left">
                  <span className="shrink-0 tabular-nums">{secondaryNumber}</span>
                  <span className="max-w-full whitespace-normal break-words">{secondaryMonth}</span>
                </span>
              </span>

              <span className="hidden w-full min-w-0 space-y-1 sm:block">
                {day.events.slice(0, 2).map((event) => {
                  const title = isEn ? event.title : (event.nepaliTitle?.trim() || event.title);
                  const isAcademic = event.category === 'Board Examinations' ||
                    event.category === 'Academic Deadlines' || event.category === 'Results';
                  return (
                    <span
                      key={event.id}
                      title={title}
                      className={[
                        'block whitespace-normal break-words rounded px-1.5 py-1 text-[10px] font-semibold leading-snug',
                        event.isPublicHoliday
                          ? 'bg-[#FCE9E8] text-[#922018]'
                          : isAcademic
                            ? 'bg-[#EAF1FB] text-[#174A83]'
                            : 'bg-[#F4F0E5] text-[#76520E]',
                      ].join(' ')}
                    >
                      {title}
                    </span>
                  );
                })}
                {day.events.length > 2 && (
                  <span className="block text-[10px] font-medium text-[#59665D]">
                    {isEn ? '+' + (day.events.length - 2) + ' more' : '+' + toNepaliDigits(day.events.length - 2) + ' थप'}
                  </span>
                )}
              </span>

              <span className="mt-auto flex min-h-2 w-full items-center justify-center gap-1 sm:justify-end" aria-hidden="true">
                {hasHoliday && <span className="h-1.5 w-1.5 rounded-full bg-[#B42318]" />}
                {hasExam && <span className="h-1.5 w-1.5 rounded-full bg-[#245C9A]" />}
                {day.events.length > 0 && !hasHoliday && !hasExam && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9B6A13]" />
                )}
                <span className="sr-only">
                  {firstEvent ? (isEn ? 'Events: ' : 'कार्यक्रम: ') + eventNames.join(', ') : ''}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E5E5EA] bg-[#FBFCFB] px-3 py-2.5 text-[11px] text-[#526057] sm:px-4">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#B42318]" />
          {isEn ? 'Holiday' : 'बिदा'}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#245C9A]" />
          {isEn ? 'Exam / deadline' : 'परीक्षा / समयसीमा'}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#9B6A13]" />
          {isEn ? 'Other event' : 'अन्य कार्यक्रम'}
        </span>
      </div>
    </section>
  );
}
