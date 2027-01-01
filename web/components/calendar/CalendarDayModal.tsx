'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Calendar as CalendarIcon, Clock, Sunrise, Sunset, Sparkles, X, ExternalLink } from 'lucide-react';
import { CalendarEventItem, CalendarLanguage, DayDetailInfo } from '../../../shared/types/calendar';
import { getDailyCalendarInfoFromAD, toNepaliDigits } from '../../../shared/utils/calendarEngine';
import { sanitizeCalendarSourceUrl } from '../../lib/securityUtils';

interface CalendarDayModalProps {
  dayInfo: DayDetailInfo | null;
  language: CalendarLanguage;
  isOpen: boolean;
  onClose: () => void;
}

function categoryName(event: CalendarEventItem, isEn: boolean) {
  if (isEn) return event.category;
  const labels: Record<string, string> = {
    'Public Holidays': 'सार्वजनिक बिदा',
    'Religious Festivals': 'धार्मिक पर्व',
    'National Observances': 'राष्ट्रिय दिवस',
    'Board Examinations': 'बोर्ड परीक्षा',
    'Academic Deadlines': 'शैक्षिक समयसीमा',
    'Cultural Events': 'सांस्कृतिक कार्यक्रम',
    'Results': 'नतिजा',
  };
  return labels[event.category] || event.category;
}

function scopeName(scope: string, isEn: boolean) {
  if (isEn) return scope;
  const labels: Record<string, string> = {
    Nationwide: 'देशव्यापी',
    'Kathmandu Valley': 'काठमाडौं उपत्यका',
    'Community Specific': 'समुदाय विशेष',
    Regional: 'क्षेत्रीय',
    'Women Only': 'महिला कर्मचारीका लागि',
    'Government Offices Only': 'सरकारी कार्यालय',
    'Nationwide Public Holiday': 'देशव्यापी सार्वजनिक बिदा',
    'Provincial / Community': 'प्रदेश / समुदाय विशेष',
    'Religious Community Specific': 'धार्मिक समुदाय विशेष',
    'Government Office Holiday': 'सरकारी कार्यालय बिदा',
    'Kathmandu Valley Only': 'काठमाडौं उपत्यका मात्र',
    'Community-Specific Holiday': 'समुदाय विशेष बिदा',
    'Women-Specific Holiday': 'महिला कर्मचारीका लागि बिदा',
  };
  return labels[scope] || scope;
}

function audienceName(value: string, isEn: boolean) {
  if (isEn) return value;
  const labels: Record<string, string> = {
    'Grade 6': 'कक्षा ६', 'Grade 7': 'कक्षा ७', 'Grade 8': 'कक्षा ८',
    'Grade 9': 'कक्षा ९', 'Grade 10 / SEE': 'कक्षा १० / एसईई',
    'Grade 11': 'कक्षा ११', 'Grade 12': 'कक्षा १२',
    'All': 'सबै तह', 'All Grades': 'सबै कक्षा',
  };
  return labels[value] || value;
}

function eventDateLabel(event: CalendarEventItem, isEn: boolean): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(event.isoDate);
  if (!match) return isEn ? event.dateAD : event.dateBS;
  try {
    const info = getDailyCalendarInfoFromAD(Number(match[1]), Number(match[2]), Number(match[3]));
    return isEn ? info.formattedAD_EN + ' · ' + info.formattedBS_EN
      : info.formattedBS_NE + ' · ' + info.formattedAD_NE;
  } catch {
    return isEn ? event.dateAD : event.dateBS;
  }
}

function statusName(value: string, isEn: boolean) {
  if (isEn) return value;
  const labels: Record<string, string> = {
    published: 'प्रकाशित', active: 'सक्रिय', completed: 'सम्पन्न',
    upcoming: 'आगामी', cancelled: 'रद्द', draft: 'मस्यौदा',
    official: 'आधिकारिक', provisional: 'प्रारम्भिक',
  };
  return labels[value.toLowerCase()] || value;
}

export function CalendarDayModal({ dayInfo, language, isOpen, onClose }: CalendarDayModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isEn = language === 'en';

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    let ownsHistoryEntry = false;
    try {
      const currentState = window.history.state && typeof window.history.state === 'object'
        ? window.history.state : {};
      window.history.pushState({ ...currentState, calendarDayModal: true }, '', window.location.href);
      ownsHistoryEntry = true;
    } catch {
      // The dialog still works when history state cannot be changed.
    }

    const handlePopState = () => {
      ownsHistoryEntry = false;
      onClose();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (ownsHistoryEntry && window.history.state?.calendarDayModal) window.history.back();
        else onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )).filter((element) => element.offsetParent !== null);
      if (!focusable.length) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleKeyDown);
    window.requestAnimationFrame(() => closeRef.current?.focus());

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (ownsHistoryEntry && window.history.state?.calendarDayModal) window.history.back();
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen || !dayInfo) return null;

  const primaryDateLabel = isEn ? dayInfo.formattedAD_EN : dayInfo.formattedBS_NE;
  const secondaryDateLabel = isEn ? dayInfo.formattedBS_EN : dayInfo.formattedAD_NE;

  const closeDialog = () => {
    if (window.history.state?.calendarDayModal) window.history.back();
    else onClose();
  };

  return (
    <div
      className="calendar-day-modal fixed inset-0 z-[100] flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeDialog();
      }}
    >
      <section
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="calendar-day-modal-title"
        aria-describedby="calendar-day-modal-description"
        tabIndex={-1}
        className="calendar-day-modal-panel flex max-h-[94dvh] min-h-0 w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-[#DCE5DE] bg-white shadow-2xl outline-none sm:max-h-[88dvh] sm:rounded-2xl"
      >
        <header className="flex shrink-0 items-start justify-between gap-3 border-b border-[#E2E8E3] bg-[#F7FAF7] px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <div className="mb-1 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#176B45]">
              <CalendarIcon className="h-4 w-4" />
              <span>{isEn ? 'Day details' : 'दिनको विवरण'}</span>
              {dayInfo.isToday && <span className="rounded-md bg-[#E7F2EA] px-2 py-0.5 text-[#176B45]">{isEn ? 'Today' : 'आज'}</span>}
              {dayInfo.isPublicHoliday && <span className="rounded-md bg-[#FCE9E8] px-2 py-0.5 text-[#922018]">{isEn ? 'Public holiday' : 'सार्वजनिक बिदा'}</span>}
              {!dayInfo.isPublicHoliday && dayInfo.isWeeklyHoliday && <span className="rounded-md bg-[#FCE9E8] px-2 py-0.5 text-[#922018]">{isEn ? 'Weekly holiday' : 'साप्ताहिक बिदा'}</span>}
            </div>
            <h2 id="calendar-day-modal-title" className="break-words text-lg font-extrabold leading-snug tracking-tight text-[#17231B] sm:text-2xl">
              {primaryDateLabel}
            </h2>
            <p className="mt-1 break-words text-xs text-[#526057]">{secondaryDateLabel}</p>
            <p id="calendar-day-modal-description" className="mt-1 text-xs text-[#657269]">{isEn ? 'Both A.D. and B.S. dates · Asia/Kathmandu (UTC+05:45)' : 'ई.सं. र वि.सं. दुवै मिति · नेपाल समय (UTC+०५:४५)'}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={closeDialog}
            aria-label={isEn ? 'Close day details' : 'दिनको विवरण बन्द गर्नुहोस्'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D6E0D8] bg-white text-[#405046] hover:bg-[#EDF5EF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45]"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <section className="rounded-xl border border-[#E2E8E3] bg-[#FBFCFB] p-3">
              <p className="text-xs text-[#657269]">{isEn ? 'Tithi' : 'तिथि'}</p>
              <p className="mt-1 font-bold text-[#17231B]">{isEn ? dayInfo.tithi.nameEn : dayInfo.tithi.nameNe}</p>
              <p className="mt-1 text-xs text-[#657269]">{isEn ? dayInfo.tithi.pakshaEn : dayInfo.tithi.pakshaNe}</p>
              <span className="mt-2 inline-flex text-[11px] font-medium text-[#176B45]">
                {dayInfo.tithi.status === 'official'
                  ? (isEn ? 'Verified Panchanga' : 'प्रमाणित पञ्चाङ्ग')
                  : (isEn ? 'Provisional data' : 'प्रारम्भिक विवरण')}
              </span>
            </section>
            <section className="rounded-xl border border-[#E2E8E3] bg-[#FBFCFB] p-3">
              <p className="inline-flex items-center gap-1 text-xs text-[#657269]"><Sunrise className="h-3.5 w-3.5" />{isEn ? 'Sunrise' : 'सूर्योदय'}</p>
              <p className="mt-1 font-bold text-[#17231B]">{isEn ? dayInfo.solarTimes.sunriseEn : dayInfo.solarTimes.sunriseNe}</p>
            </section>
            <section className="rounded-xl border border-[#E2E8E3] bg-[#FBFCFB] p-3">
              <p className="inline-flex items-center gap-1 text-xs text-[#657269]"><Sunset className="h-3.5 w-3.5" />{isEn ? 'Sunset' : 'सूर्यास्त'}</p>
              <p className="mt-1 font-bold text-[#17231B]">{isEn ? dayInfo.solarTimes.sunsetEn : dayInfo.solarTimes.sunsetNe}</p>
            </section>
          </div>

          {dayInfo.nepalSambat && (
            <p className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E2E8E3] px-3 py-2 text-xs">
              <span className="text-[#657269]">{isEn ? 'Nepal Sambat' : 'नेपाल संवत्'}</span>
              <strong className="text-[#17231B]">{isEn ? String(dayInfo.nepalSambat.year) : dayInfo.nepalSambat.yearNe}</strong>
            </p>
          )}

          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="inline-flex items-center gap-2 text-sm font-bold text-[#17231B]">
                <Sparkles className="h-4 w-4 text-[#9B6A13]" />
                {isEn ? 'Events and observances' : 'चाडपर्व तथा कार्यक्रम'}
              </h3>
              <span className="text-xs text-[#657269]">{dayInfo.events.length}</span>
            </div>

            {dayInfo.events.length ? dayInfo.events.map((event) => {
              const title = isEn ? event.title : (event.nepaliTitle?.trim() || event.title);
              const academic = event.category === 'Board Examinations' ||
                event.category === 'Academic Deadlines' || event.category === 'Results';
              const verificationLabel = event.verificationStatus === 'official'
                ? (isEn ? 'Official' : 'आधिकारिक')
                : event.verificationStatus === 'cross_checked'
                  ? (isEn ? 'Cross-checked' : 'दोहोर्‍याएर जाँच')
                  : event.verificationStatus === 'provisional'
                    ? (isEn ? 'Provisional' : 'प्रारम्भिक')
                    : (isEn ? 'Unverified' : 'अपुष्ट');
              const sourceLink = sanitizeCalendarSourceUrl(event.sourceUrl);

              return (
                <article key={event.id} className="space-y-3 rounded-xl border border-[#E2E8E3] bg-white p-3.5 sm:p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={[
                      'rounded-md px-2 py-1 text-[11px] font-semibold',
                      event.isPublicHoliday ? 'bg-[#FCE9E8] text-[#922018]' :
                        academic ? 'bg-[#EAF1FB] text-[#174A83]' : 'bg-[#F4F0E5] text-[#76520E]',
                    ].join(' ')}>
                      {categoryName(event, isEn)}
                    </span>
                    <span className="text-[11px] text-[#657269]">{scopeName(event.scope, isEn)}</span>
                    <span className="rounded-md bg-[#F1F5F1] px-2 py-1 text-[11px] font-semibold text-[#405046]">{verificationLabel}</span>
                  </div>

                  <h4 className="break-words text-base font-bold leading-snug text-[#17231B]">{title}</h4>
                  <p className="break-words text-xs text-[#657269]">{isEn ? 'Event date: ' : 'कार्यक्रम मिति: '}{eventDateLabel(event, isEn)}</p>
                  <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                    {event.applicableGrade && (
                      <p><span className="text-[#657269]">{isEn ? 'Audience: ' : 'लक्षित समूह: '}</span><strong className="font-semibold text-[#405046]">{audienceName(event.applicableGrade, isEn)}</strong></p>
                    )}
                    {event.status && (
                      <p><span className="text-[#657269]">{isEn ? 'Event status: ' : 'कार्यक्रम स्थिति: '}</span><strong className="font-semibold text-[#405046]">{statusName(event.status, isEn)}</strong></p>
                    )}
                    {event.lastVerifiedDate && (
                      <p><span className="text-[#657269]">{isEn ? 'Last checked: ' : 'अन्तिम जाँच: '}</span><strong className="font-semibold text-[#405046]">{isEn ? event.lastVerifiedDate : toNepaliDigits(event.lastVerifiedDate)}</strong></p>
                    )}
                  </div>

                  {isEn && event.description && (
                    <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-[#526057]">{event.description}</p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8EEE9] pt-2 text-xs">
                    <span className="break-words text-[#657269]">
                      {isEn ? 'Official source: ' : 'आधिकारिक स्रोत: '}
                      <strong className="font-semibold text-[#405046]">{event.officialSource}</strong>
                    </span>
                    {sourceLink ? (
                      <a
                        href={sourceLink.href}
                        target={sourceLink.external ? '_blank' : undefined}
                        rel={sourceLink.external ? 'noopener noreferrer' : undefined}
                        className="inline-flex min-h-9 items-center gap-1 font-semibold text-[#176B45] underline-offset-2 hover:underline"
                      >
                        {isEn ? 'Open original notice' : 'मूल सूचना खोल्नुहोस्'} <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (academic ? (
                      <Link href="/notices" className="inline-flex min-h-9 items-center gap-1 font-semibold text-[#176B45] underline-offset-2 hover:underline">
                        {isEn ? 'Open notice board' : 'सूचना पाटी खोल्नुहोस्'} <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    ) : null)}
                  </div>
                </article>
              );
            }) : (
              <div className="rounded-xl border border-dashed border-[#D6E0D8] p-6 text-center text-sm text-[#657269]">
                {isEn ? 'No events are recorded for this date.' : 'यस मितिका लागि कुनै कार्यक्रम अभिलेख गरिएको छैन।'}
              </div>
            )}
          </section>
        </div>

        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-[#E2E8E3] bg-[#F7FAF7] px-4 py-3 sm:px-6">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[11px] text-[#657269]">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{isEn ? 'NEB Notes Nepal · Asia/Kathmandu' : 'NEB Notes Nepal · नेपाल समय'}</span>
          </span>
          <button
            type="button"
            onClick={closeDialog}
            className="min-h-10 shrink-0 rounded-lg bg-[#176B45] px-4 text-sm font-semibold text-white hover:bg-[#125638] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45]"
          >
            {isEn ? 'Close' : 'बन्द गर्नुहोस्'}
          </button>
        </footer>
      </section>
    </div>
  );
}
