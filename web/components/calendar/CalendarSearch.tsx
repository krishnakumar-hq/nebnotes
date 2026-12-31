'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search as SearchIcon, X, ArrowRight } from 'lucide-react';
import { CalendarLanguage, SearchFilterOptions, SearchResultItem } from '../../../shared/types/calendar';
import { searchCalendarData } from '../../../shared/utils/calendarEngine';

interface CalendarSearchProps {
  language: CalendarLanguage;
  onSelectResult: (result: SearchResultItem) => void;
}

function eventCategoryLabel(category: string | undefined, isEn: boolean) {
  if (!category) return isEn ? 'Event' : 'कार्यक्रम';
  if (isEn) return category;
  const labels: Record<string, string> = {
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

export function CalendarSearch({ language, onSelectResult }: CalendarSearchProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'holiday' | 'festival' | 'tithi' | 'exam'>('all');
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const isEn = language === 'en';

  const filterOptions: SearchFilterOptions = useMemo(() => {
    if (activeFilter === 'holiday') return { holidayOnly: true };
    if (activeFilter === 'tithi') return { tithiType: 'all' };
    if (activeFilter === 'festival') return { category: 'Religious Festivals' };
    if (activeFilter === 'exam') return { category: 'Board Examinations' };
    return {};
  }, [activeFilter]);

  const results = useMemo(() => query.trim() ? searchCalendarData(query, filterOptions) : [], [query, filterOptions]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (result: SearchResultItem) => {
    onSelectResult(result);
    setIsOpen(false);
  };

  return (
    <div ref={searchContainerRef} className="relative w-full">
      <label className="relative flex min-w-0 items-center">
        <span className="sr-only">{isEn ? 'Search calendar dates and events' : 'पात्रोका मिति तथा कार्यक्रम खोज्नुहोस्'}</span>
        <SearchIcon className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#657269]" />
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={isEn
            ? 'Search dates, festivals, examinations or holidays'
            : 'मिति, चाडपर्व, परीक्षा वा बिदा खोज्नुहोस्'}
          className="min-h-11 w-full rounded-xl border border-[#D6E0D8] bg-white py-2.5 pl-10 pr-12 text-sm text-[#17231B] placeholder:text-[#7B887F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45]"
        />
        {query && (
          <button
            type="button"
            onClick={() => { setQuery(''); setIsOpen(false); }}
            aria-label={isEn ? 'Clear search' : 'खोज मेटाउनुहोस्'}
            className="absolute right-2 inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#657269] hover:bg-[#F1F5F1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#176B45]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </label>

      {isOpen && query.trim() && (
        <div className="absolute left-0 right-0 top-full z-40 mt-2 flex max-h-[min(26rem,70dvh)] flex-col overflow-hidden rounded-xl border border-[#D6E0D8] bg-white shadow-xl">
          <div className="flex items-center gap-2 overflow-x-auto border-b border-[#E2E8E3] bg-[#F7FAF7] px-3 py-2 text-xs">
            <span className="shrink-0 font-semibold text-[#657269]">{isEn ? 'Filter' : 'छनोट'}</span>
            {([
              { id: 'all', label: isEn ? 'All' : 'सबै' },
              { id: 'holiday', label: isEn ? 'Holidays' : 'बिदा' },
              { id: 'festival', label: isEn ? 'Festivals' : 'चाडपर्व' },
              { id: 'tithi', label: isEn ? 'Tithis' : 'तिथि' },
              { id: 'exam', label: isEn ? 'Examinations' : 'परीक्षा' },
            ] as const).map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={[
                  'min-h-8 shrink-0 rounded-md px-2.5 font-semibold',
                  activeFilter === filter.id ? 'bg-[#176B45] text-white' : 'bg-white text-[#526057] hover:bg-[#EDF5EF]',
                ].join(' ')}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="overflow-y-auto divide-y divide-[#E8EEE9]">
            {results.length ? results.map((item, index) => {
              const title = isEn ? item.title : (item.nepaliTitle?.trim() || item.title);
              const date = isEn ? item.dateAD : item.dateBS;
              const tithi = isEn ? item.tithiNameEn : item.tithiNameNe;
              return (
                <button
                  key={item.isoDate + '-' + item.type + '-' + index}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className="flex min-h-16 w-full items-center justify-between gap-3 p-3.5 text-left hover:bg-[#F7FAF7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#176B45]"
                >
                  <span className="min-w-0 space-y-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#F1F5F1] px-2 py-0.5 text-[10px] font-semibold text-[#405046]">
                        {item.type === 'holiday'
                          ? (isEn ? 'Holiday' : 'बिदा')
                          : item.type === 'tithi'
                            ? (isEn ? 'Tithi' : 'तिथि')
                            : item.type === 'event'
                              ? eventCategoryLabel(item.category, isEn)
                              : (isEn ? 'Date' : 'मिति')}
                      </span>
                      <span className="text-[11px] font-semibold text-[#657269]">{date}</span>
                    </span>
                    <span className="block break-words text-sm font-bold text-[#17231B]">{title}</span>
                    {tithi && <span className="block text-[11px] text-[#657269]">{tithi}</span>}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#657269]" />
                </button>
              );
            }) : (
              <div className="space-y-1 p-6 text-center text-sm text-[#657269]">
                <p className="font-semibold text-[#17231B]">{isEn ? 'No matches found' : 'कुनै नतिजा फेला परेन'}</p>
                <p>{isEn ? 'Try another date or event name.' : 'अर्को मिति वा कार्यक्रमको नामबाट खोज्नुहोस्।'}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
