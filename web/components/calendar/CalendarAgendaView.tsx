'use client';

import React, { useMemo, useState } from 'react';
import { CalendarEventItem, CalendarLanguage } from '../../../shared/types/calendar';
import { ExternalLink, Filter, Search } from 'lucide-react';
import { toNepaliDigits } from '../../../shared/utils/calendarEngine';

interface CalendarAgendaViewProps {
  events: CalendarEventItem[];
  language: CalendarLanguage;
  onSelectEventDate: (isoDate: string) => void;
}

function todayInKathmanduIso() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kathmandu',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return values.year + '-' + values.month + '-' + values.day;
}

function eventTimelineLabel(event: CalendarEventItem, todayIso: string, isEn: boolean) {
  if (event.status === 'Completed') return isEn ? 'Completed' : 'सम्पन्न';
  const start = event.startIsoDate || event.isoDate;
  const end = event.endIsoDate || start;
  if (start <= todayIso && end >= todayIso) return isEn ? 'Current' : 'हाल जारी';
  if (start > todayIso) return isEn ? 'Upcoming' : 'आगामी';
  return isEn ? 'Past' : 'बितेको';
}

function eventStatusLabel(status: NonNullable<CalendarEventItem['status']>, isEn: boolean) {
  if (isEn) return status;
  const labels: Record<string, string> = {
    Confirmed: 'पुष्टि भएको',
    'Scheduled Window': 'निर्धारित अवधि',
    Tentative: 'अस्थायी',
    Completed: 'सम्पन्न',
    Updated: 'अद्यावधिक',
    Postponed: 'स्थगित',
  };
  return labels[status] || status;
}

function categoryLabel(category: string, isEn: boolean) {
  if (isEn) {
    return category === 'Results' ? 'Results' : category === 'School Events' ? 'School events' : category;
  }
  const labels: Record<string, string> = {
    'Public Holidays': 'सार्वजनिक बिदा',
    'Religious Festivals': 'धार्मिक पर्व',
    'National Observances': 'राष्ट्रिय दिवस',
    'Board Examinations': 'बोर्ड परीक्षा',
    'Academic Deadlines': 'शैक्षिक समयसीमा',
    'Cultural Events': 'सांस्कृतिक कार्यक्रम',
    'School Events': 'विद्यालय कार्यक्रम',
    'Results': 'नतिजा',
  };
  return labels[category] || category;
}

function gradeLabel(grade: string, isEn: boolean) {
  if (isEn) return grade;
  const labels: Record<string, string> = {
    'All': 'सबै तह',
    'Grade 10 / SEE': 'कक्षा १० / एसईई',
    'Grade 11': 'कक्षा ११',
    'Grade 12': 'कक्षा १२',
    'Grades 6–10': 'कक्षा ६–१०',
    'All Grades': 'सबै कक्षा',
  };
  return labels[grade] || grade;
}

function scopeLabel(scope: string, isEn: boolean) {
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
  };
  return labels[scope] || scope;
}

export function CalendarAgendaView({ events, language, onSelectEventDate }: CalendarAgendaViewProps) {
  const isEn = language === 'en';
  const todayIso = todayInKathmanduIso();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedGrade, setSelectedGrade] = useState('All');
  const [query, setQuery] = useState('');

  const availableCategories = useMemo(
    () => Array.from(new Set(events.map((event) => event.category))).sort(),
    [events]
  );
  const availableGrades = useMemo(
    () => Array.from(new Set(events.map((event) => event.applicableGrade).filter((grade): grade is NonNullable<typeof grade> => Boolean(grade && grade !== 'All')))).sort(),
    [events]
  );

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return events
      .filter((event) => {
        if (selectedCategory !== 'All' && event.category !== selectedCategory) return false;
        if (selectedGrade !== 'All' && event.applicableGrade !== selectedGrade) return false;
        if (normalizedQuery) {
          const title = isEn ? event.title : (event.nepaliTitle?.trim() || event.title);
          const searchText = [title, event.category, event.officialSource, isEn ? event.description : '']
            .join(' ').toLocaleLowerCase();
          if (!searchText.includes(normalizedQuery)) return false;
        }
        return true;
      })
      .sort((a, b) => (a.startIsoDate || a.isoDate).localeCompare(b.startIsoDate || b.isoDate));
  }, [events, selectedCategory, selectedGrade, query, isEn]);

  const grouped = useMemo(() => {
    const groups = new Map<string, CalendarEventItem[]>();
    for (const event of filtered) {
      const key = event.startIsoDate || event.isoDate;
      const current = groups.get(key) || [];
      current.push(event);
      groups.set(key, current);
    }
    return Array.from(groups.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  return (
    <section className="space-y-4" aria-label={isEn ? 'Calendar agenda' : 'पात्रो कार्यसूची'}>
      <div className="space-y-3 rounded-2xl border border-[#E2E8E3] bg-white p-3 sm:p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 text-sm font-bold text-[#17231B]">
            <Filter className="h-4 w-4 text-[#176B45]" />
            {isEn ? 'Filter events' : 'कार्यक्रम छान्नुहोस्'}
          </span>
          <span className="text-xs text-[#657269]">{filtered.length} {isEn ? 'matching events' : 'मिल्दो कार्यक्रम'}</span>
        </div>

        <label className="relative block">
          <span className="sr-only">{isEn ? 'Search events' : 'कार्यक्रम खोज्नुहोस्'}</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#657269]" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={isEn ? 'Search event title, category or source' : 'कार्यक्रम, वर्ग वा स्रोतबाट खोज्नुहोस्'}
            className="min-h-11 w-full rounded-lg border border-[#D6E0D8] bg-white pl-10 pr-3 text-sm text-[#17231B] placeholder:text-[#7B887F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45]"
          />
        </label>

        {availableCategories.length > 0 && (
          <div className="flex flex-wrap gap-2" aria-label={isEn ? 'Event categories' : 'कार्यक्रमका वर्ग'}>
            <button
              type="button"
              aria-pressed={selectedCategory === 'All'}
              onClick={() => setSelectedCategory('All')}
              className={[
                'min-h-9 rounded-lg px-3 text-xs font-semibold',
                selectedCategory === 'All' ? 'bg-[#176B45] text-white' : 'border border-[#D6E0D8] text-[#526057] hover:bg-[#F3F7F3]',
              ].join(' ')}
            >
              {isEn ? 'All events' : 'सबै कार्यक्रम'}
            </button>
            {availableCategories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={[
                  'min-h-9 rounded-lg border px-3 text-xs font-semibold',
                  selectedCategory === category ? 'border-[#176B45] bg-[#EDF5EF] text-[#145638]' : 'border-[#D6E0D8] text-[#526057] hover:bg-[#F3F7F3]',
                ].join(' ')}
              >
                {categoryLabel(category, isEn)}
              </button>
            ))}
          </div>
        )}

        {availableGrades.length > 0 && (
          <label className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#526057]">
            <span>{isEn ? 'Academic level' : 'शैक्षिक तह'}</span>
            <select
              value={selectedGrade}
              onChange={(event) => setSelectedGrade(event.target.value)}
              className="min-h-10 max-w-full rounded-lg border border-[#D6E0D8] bg-white px-3 text-sm text-[#17231B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45]"
            >
              <option value="All">{isEn ? 'All supported levels' : 'सबै उपलब्ध तह'}</option>
              {availableGrades.map((grade) => <option key={grade} value={grade}>{gradeLabel(grade, isEn)}</option>)}
            </select>
          </label>
        )}
      </div>

      {grouped.length ? (
        <div className="space-y-5">
          {grouped.map(([dateKey, items]) => (
            <section key={dateKey} className="space-y-2">
              <h3 className="sticky top-0 z-[1] border-b border-[#E2E8E3] bg-[#F5F8F5]/95 px-1 py-2 text-sm font-bold text-[#405046] backdrop-blur-sm">
                {isEn ? (items[0].dateAD || dateKey) : (items[0].dateBS || dateKey)}
              </h3>
              <div className="space-y-2">
                {items.map((event) => {
                  const title = isEn ? event.title : (event.nepaliTitle?.trim() || event.title);
                  const isAcademic = event.category === 'Board Examinations' ||
                    event.category === 'Academic Deadlines' || event.category === 'Results';
                  return (
                    <article key={event.id} className="rounded-xl border border-[#E2E8E3] bg-white p-4 shadow-sm">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={[
                          'rounded-md px-2 py-1 text-[11px] font-semibold',
                          event.isPublicHoliday ? 'bg-[#FCE9E8] text-[#922018]' :
                            isAcademic ? 'bg-[#EAF1FB] text-[#174A83]' : 'bg-[#F4F0E5] text-[#76520E]',
                        ].join(' ')}>
                          {categoryLabel(event.category, isEn)}
                        </span>
                        {event.scope && <span className="text-xs text-[#657269]">{scopeLabel(event.scope, isEn)}</span>}
                        {event.applicableGrade && event.applicableGrade !== 'All' && (
                          <span className="text-xs text-[#657269]">{gradeLabel(event.applicableGrade, isEn)}</span>
                        )}
                        <span className={[
                          'text-[11px] font-semibold',
                          event.verificationStatus === 'official' ? 'text-[#176B45]' :
                            event.verificationStatus === 'cross_checked' ? 'text-[#245C9A]' :
                              event.verificationStatus === 'provisional' ? 'text-[#8A5B0B]' : 'text-[#657269]',
                        ].join(' ')}>
                          {event.verificationStatus === 'official'
                            ? (isEn ? 'Official' : 'आधिकारिक')
                            : event.verificationStatus === 'cross_checked'
                              ? (isEn ? 'Cross-checked' : 'दोहोर्‍याएर जाँच')
                              : event.verificationStatus === 'provisional'
                                ? (isEn ? 'Provisional' : 'प्रारम्भिक')
                                : (isEn ? 'Unverified' : 'अपुष्ट')}
                        </span>
                        <span className="rounded-md bg-[#F1F5F1] px-2 py-1 text-[11px] font-semibold text-[#405046]">
                          {eventTimelineLabel(event, todayIso, isEn)}
                        </span>
                        {event.status && (
                          <span className="text-[11px] font-medium text-[#657269]">
                            {eventStatusLabel(event.status, isEn)}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectEventDate(event.startIsoDate || event.isoDate)}
                        className="mt-2 block min-h-10 w-full break-words text-left text-base font-bold leading-snug text-[#17231B] hover:text-[#176B45] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45]"
                      >
                        {title}
                      </button>

                      {isEn && event.description && (
                        <p className="mt-1 text-sm leading-relaxed text-[#526057]">{event.description}</p>
                      )}

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8EEE9] pt-2 text-[11px] text-[#657269]">
                        <span>
                          {isEn ? 'Source: ' : 'स्रोत: '}
                          <strong className="font-semibold text-[#405046]">{event.officialSource}</strong>
                          {event.lastVerifiedDate ? ' · ' + (isEn ? 'Checked: ' : 'जाँच: ') + (isEn ? event.lastVerifiedDate : toNepaliDigits(event.lastVerifiedDate)) : ''}
                        </span>
                        {event.sourceUrl && (event.sourceUrl.startsWith('https://') || event.sourceUrl.startsWith('/')) && (
                          <a
                            href={event.sourceUrl}
                            target={event.sourceUrl.startsWith('https://') ? '_blank' : undefined}
                            rel={event.sourceUrl.startsWith('https://') ? 'noopener noreferrer' : undefined}
                            className="inline-flex min-h-9 items-center gap-1 font-semibold text-[#176B45] underline-offset-2 hover:underline"
                          >
                            {isEn ? 'Original notice' : 'मूल सूचना'} <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[#D6E0D8] bg-white p-8 text-center text-sm text-[#657269]">
          {isEn ? 'No events match these filters.' : 'यी छनोटसँग मिल्ने कार्यक्रम भेटिएनन्।'}
        </div>
      )}
    </section>
  );
}
