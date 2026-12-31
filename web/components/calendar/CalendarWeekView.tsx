'use client';

import React from 'react';
import { CalendarLanguage, CalendarSystemMode, DayCellData } from '../../../shared/types/calendar';
import { WEEKDAYS_EN, WEEKDAYS_NE, toNepaliDigits } from '../../../shared/utils/calendarEngine';
import { Sunrise, Sunset } from 'lucide-react';

interface CalendarWeekViewProps {
  days: DayCellData[];
  language: CalendarLanguage;
  systemMode: CalendarSystemMode;
  selectedDate: string | null;
  onSelectDate: (day: DayCellData) => void;
}

export function CalendarWeekView({
  days,
  language,
  systemMode,
  selectedDate,
  onSelectDate,
}: CalendarWeekViewProps) {
  const isEn = language === 'en';
  const weekdays = isEn ? WEEKDAYS_EN : WEEKDAYS_NE;
  const numberFor = (day: DayCellData) => {
    const value = systemMode === 'BS' ? day.dayBS : day.dayAD;
    return isEn ? String(value) : toNepaliDigits(value);
  };
  const dateFor = (day: DayCellData) => isEn ? day.formattedAD_EN : day.formattedBS_NE;
  const eventTitle = (event: DayCellData['events'][number]) =>
    isEn ? event.title : (event.nepaliTitle?.trim() || event.title);

  return (
    <section className="space-y-3" aria-label={isEn ? 'Weekly calendar' : 'साप्ताहिक पात्रो'}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-bold text-[#17231B] sm:text-lg">
          {isEn ? 'Seven-day schedule' : 'सात-दिने कार्यतालिका'}
        </h3>
        <p className="text-xs text-[#657269]">
          {isEn ? 'Select a day to see its full details.' : 'विस्तृत विवरण हेर्न दिन छान्नुहोस्।'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-7">
        {days.map((day) => (
          <button
            key={day.isoDate}
            type="button"
            aria-pressed={selectedDate === day.isoDate}
            onClick={() => onSelectDate(day)}
            className={[
              'flex min-h-[118px] min-w-0 flex-col gap-2 rounded-xl border p-3 text-left transition-colors sm:min-h-[220px]',
              'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45]',
              selectedDate === day.isoDate ? 'border-[#176B45] bg-[#EDF5EF]' :
                day.isToday ? 'border-[#7AA68A] bg-[#F4F8F4]' :
                  day.isPublicHoliday || day.weekday === 6 ? 'border-[#E8C9C7] bg-[#FFF8F7]' : 'border-[#E2E8E3] bg-white hover:bg-[#F7FAF7]',
            ].join(' ')}
          >
            <span className="flex w-full items-center justify-between gap-2 border-b border-[#E2E8E3] pb-2">
              <span className={[
                'text-xs font-semibold',
                day.weekday === 6 || day.isPublicHoliday ? 'text-[#A52B24]' : 'text-[#59665D]',
              ].join(' ')}>
                {weekdays[day.weekday]}
              </span>
              {day.isToday && <span className="text-[10px] font-bold text-[#176B45]">{isEn ? 'Today' : 'आज'}</span>}
            </span>

            <span className="flex w-full items-baseline justify-between gap-2">
              <span className="text-2xl font-extrabold text-[#17231B]">{numberFor(day)}</span>
              <span className="text-[10px] font-medium text-[#657269]">{dateFor(day)}</span>
            </span>

            <span className="text-xs font-medium text-[#4F5E54]">
              {isEn ? day.tithi.nameEn : day.tithi.nameNe}
            </span>
            <span className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-[#657269]">
              <span className="inline-flex items-center gap-1">
                <Sunrise className="h-3 w-3" />
                {isEn ? day.solarTimes.sunriseEn : day.solarTimes.sunriseNe}
              </span>
              <span className="inline-flex items-center gap-1">
                <Sunset className="h-3 w-3" />
                {isEn ? day.solarTimes.sunsetEn : day.solarTimes.sunsetNe}
              </span>
            </span>

            <span className="mt-auto w-full space-y-1">
              {day.events.length ? day.events.map((event) => (
                <span
                  key={event.id}
                  className={[
                    'block whitespace-normal break-words rounded-md px-2 py-1 text-[11px] font-semibold leading-snug',
                    event.isPublicHoliday ? 'bg-[#FCE9E8] text-[#922018]' :
                      event.category === 'Board Examinations' || event.category === 'Academic Deadlines' || event.category === 'Results'
                        ? 'bg-[#EAF1FB] text-[#174A83]' : 'bg-[#F4F0E5] text-[#76520E]',
                  ].join(' ')}
                >
                  {eventTitle(event)}
                </span>
              )) : (
                <span className="block pt-1 text-[10px] text-[#7A867D]">
                  {isEn ? 'No events listed' : 'कार्यक्रम उल्लेख छैन'}
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
