'use client';

import React from 'react';
import { CalendarLanguage, DayDetailInfo } from '../../../shared/types/calendar';
import { Clock, ExternalLink, Sunrise, Sunset } from 'lucide-react';

interface CalendarDayViewProps {
  dayInfo: DayDetailInfo | null;
  language: CalendarLanguage;
  onOpenDetails: () => void;
}

export function CalendarDayView({ dayInfo, language, onOpenDetails }: CalendarDayViewProps) {
  const isEn = language === 'en';
  if (!dayInfo) return null;

  const titleFor = (event: DayDetailInfo['events'][number]) =>
    isEn ? event.title : (event.nepaliTitle?.trim() || event.title);
  const categoryName = (category: string) => {
    if (isEn) return category;
    const labels: Record<string, string> = {
      'Public Holidays': 'सार्वजनिक बिदा', 'Religious Festivals': 'धार्मिक पर्व',
      'National Observances': 'राष्ट्रिय दिवस', 'Board Examinations': 'बोर्ड परीक्षा',
      'Academic Deadlines': 'शैक्षिक समयसीमा', 'Cultural Events': 'सांस्कृतिक कार्यक्रम',
      Results: 'नतिजा',
    };
    return labels[category] || category;
  };
  const audienceName = (value: string) => {
    if (isEn) return value;
    const labels: Record<string, string> = {
      'Grade 10 / SEE': 'कक्षा १० / एसईई',
      'Grade 11': 'कक्षा ११',
      'Grade 12': 'कक्षा १२',
      'Grades 6–10': 'कक्षा ६–१०',
      'All': 'सबै तह',
      'All Grades': 'सबै कक्षा',
    };
    return labels[value] || value;
  };
  const dateLabel = isEn ? dayInfo.formattedAD_EN : dayInfo.formattedBS_NE;

  return (
    <section className="space-y-4" aria-label={isEn ? 'Daily schedule' : 'दैनिक कार्यतालिका'}>
      <header className="flex flex-wrap items-end justify-between gap-3 rounded-2xl border border-[#E2E8E3] bg-white p-4 sm:p-5">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#657269]">{isEn ? 'Selected date' : 'छानिएको मिति'}</p>
          <h2 className="mt-1 break-words text-xl font-extrabold tracking-tight text-[#17231B] sm:text-2xl">{dateLabel}</h2>
          {dayInfo.isToday && <span className="mt-2 inline-flex text-xs font-semibold text-[#176B45]">{isEn ? 'Today' : 'आज'}</span>}
        </div>
        <button
          type="button"
          onClick={onOpenDetails}
          className="min-h-11 rounded-lg border border-[#C9D8CD] px-4 text-sm font-semibold text-[#176B45] hover:bg-[#F2F7F3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45]"
        >
          {isEn ? 'Open full day details' : 'दिनको पूरा विवरण खोल्नुहोस्'}
        </button>
      </header>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E2E8E3] bg-white p-3">
          <p className="text-xs text-[#657269]">{isEn ? 'Tithi' : 'तिथि'}</p>
          <p className="mt-1 font-semibold text-[#17231B]">{isEn ? dayInfo.tithi.nameEn : dayInfo.tithi.nameNe}</p>
          <p className="mt-1 text-xs text-[#657269]">{isEn ? dayInfo.tithi.pakshaEn : dayInfo.tithi.pakshaNe}</p>
        </div>
        <div className="rounded-xl border border-[#E2E8E3] bg-white p-3">
          <p className="inline-flex items-center gap-1 text-xs text-[#657269]"><Sunrise className="h-3.5 w-3.5" />{isEn ? 'Sunrise' : 'सूर्योदय'}</p>
          <p className="mt-1 font-semibold text-[#17231B]">{isEn ? dayInfo.solarTimes.sunriseEn : dayInfo.solarTimes.sunriseNe}</p>
        </div>
        <div className="rounded-xl border border-[#E2E8E3] bg-white p-3">
          <p className="inline-flex items-center gap-1 text-xs text-[#657269]"><Sunset className="h-3.5 w-3.5" />{isEn ? 'Sunset' : 'सूर्यास्त'}</p>
          <p className="mt-1 font-semibold text-[#17231B]">{isEn ? dayInfo.solarTimes.sunsetEn : dayInfo.solarTimes.sunsetNe}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E2E8E3] bg-white">
        <div className="flex items-center justify-between gap-2 border-b border-[#E2E8E3] px-4 py-3">
          <h3 className="font-bold text-[#17231B]">{isEn ? 'Events and deadlines' : 'कार्यक्रम तथा समयसीमा'}</h3>
          <span className="text-xs text-[#657269]">{dayInfo.events.length}</span>
        </div>
        {dayInfo.events.length ? (
          <ul className="divide-y divide-[#E8EEE9]">
            {dayInfo.events.map((event) => (
              <li key={event.id} className="space-y-2 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={[
                    'rounded-md px-2 py-1 text-[11px] font-semibold',
                    event.isPublicHoliday ? 'bg-[#FCE9E8] text-[#922018]' :
                      event.category === 'Board Examinations' || event.category === 'Academic Deadlines' || event.category === 'Results'
                        ? 'bg-[#EAF1FB] text-[#174A83]' : 'bg-[#F4F0E5] text-[#76520E]',
                  ].join(' ')}>
                    {categoryName(event.category)}
                  </span>
                  {event.applicableGrade && <span className="text-xs text-[#657269]">{audienceName(event.applicableGrade)}</span>}
                </div>
                <h4 className="break-words font-semibold text-[#17231B]">{titleFor(event)}</h4>
                {isEn && event.description && <p className="text-sm leading-relaxed text-[#526057]">{event.description}</p>}
                {event.sourceUrl && (event.sourceUrl.startsWith('https://') || event.sourceUrl.startsWith('/')) && (
                  <a
                    href={event.sourceUrl}
                    target={event.sourceUrl.startsWith('https://') ? '_blank' : undefined}
                    rel={event.sourceUrl.startsWith('https://') ? 'noopener noreferrer' : undefined}
                    className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-[#176B45] underline-offset-2 hover:underline"
                  >
                    {isEn ? 'Open source' : 'स्रोत खोल्नुहोस्'} <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="p-6 text-center text-sm text-[#657269]">
            {isEn ? 'No events are recorded for this date.' : 'यस मितिका लागि कुनै कार्यक्रम अभिलेख गरिएको छैन।'}
          </p>
        )}
      </div>
      <p className="inline-flex items-center gap-1 text-[11px] text-[#768279]"><Clock className="h-3 w-3" />{isEn ? 'Asia/Kathmandu (UTC+05:45)' : 'नेपाल समय (UTC+०५:४५)'}</p>
    </section>
  );
}
