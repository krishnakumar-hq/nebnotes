'use client';

import React, { useCallback, useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Search,
  X,
  ArrowRight,
} from 'lucide-react';
import { EmptyState, ErrorState, LoadingState, reportNetworkFailure, reportNetworkRecovered } from './ui/states';

const SEARCH_PAGE_SIZE = 20;

type SearchScope = 'all' | 'school' | 'bachelors';

function buildSearchParams(
  query: string,
  scopeFilter: SearchScope,
  gradeFilter: string,
  semesterFilter: string,
  streamFilter: string,
  categoryFilter: string,
  offset: number
): URLSearchParams {
  const params = new URLSearchParams();
  params.set('q', query.trim());
  params.set('scope', scopeFilter);
  params.set('limit', String(SEARCH_PAGE_SIZE));
  params.set('offset', String(offset));
  if (scopeFilter !== 'bachelors' && gradeFilter !== 'all') params.set('grade', gradeFilter);
  if (scopeFilter !== 'school' && semesterFilter !== 'all') params.set('semester', semesterFilter);
  if (scopeFilter !== 'bachelors' && (gradeFilter === '11' || gradeFilter === '12') && streamFilter !== 'all') params.set('stream', streamFilter);
  if (scopeFilter === 'bachelors') params.set('programmeId', 'csit');
  if (categoryFilter !== 'all') params.set('category', categoryFilter);
  return params;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultScope?: 'all' | 'school' | 'bachelors';
  initialQuery?: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  defaultScope = 'all',
  initialQuery = '',
}) => {
  const [query, setQuery] = useState('');
  const [scopeFilter, setScopeFilter] = useState<'all' | 'school' | 'bachelors'>(defaultScope);
  const [gradeFilter, setGradeFilter] = useState<string>('all');
  const [semesterFilter, setSemesterFilter] = useState<string>('all');
  const [streamFilter, setStreamFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [results, setResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [retryNonce, setRetryNonce] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);
  const loadMoreSentinelRef = useRef<HTMLDivElement>(null);
  const loadMoreControllerRef = useRef<AbortController | null>(null);
  const closeRef = useRef(onClose);

  useEffect(() => { closeRef.current = onClose; }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      setScopeFilter(defaultScope);
      setQuery(initialQuery);
    } else {
      setQuery('');
      setResults([]);
      setIsSearching(false);
    }
  }, [isOpen, defaultScope, initialQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusInput = window.setTimeout(() => inputRef.current?.focus(), 0);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRef.current();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const controls = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
      ));
      if (!controls.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusInput);
      document.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    const trimmed = query.trim();
    loadMoreControllerRef.current?.abort();
    loadMoreControllerRef.current = null;
    setIsLoadingMore(false);
    setLoadMoreError(null);
    setTotalResults(0);
    setResults([]);
    setSearchError(null);
    if (!trimmed) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    const controller = new AbortController();
    setIsSearching(true);

    const timer = setTimeout(async () => {
      try {
        const params = buildSearchParams(
          trimmed,
          scopeFilter,
          gradeFilter,
          semesterFilter,
          streamFilter,
          categoryFilter,
          0
        );
        const response = await fetch(`/api/search?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Search failed (${response.status})`);
        }
        const payload = await response.json();
        setResults(Array.isArray(payload?.results) ? payload.results : []);
        setTotalResults(Number.isFinite(payload?.total) ? Math.max(0, Number(payload.total)) : 0);
        setSearchError(null);
        reportNetworkRecovered();
      } catch (err) {
        if ((err as Error)?.name !== 'AbortError') {
          setResults([]);
          setSearchError('Search could not be completed. Check your connection and try again.');
          if (typeof navigator !== 'undefined' && !navigator.onLine) {
            reportNetworkFailure();
          }
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsSearching(false);
        }
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
      loadMoreControllerRef.current?.abort();
      loadMoreControllerRef.current = null;
    };
  }, [query, scopeFilter, gradeFilter, semesterFilter, streamFilter, categoryFilter, retryNonce]);

  const loadMore = useCallback(async () => {
    if (isSearching || isLoadingMore || results.length >= totalResults || !query.trim()) return;
    if (loadMoreControllerRef.current) return;

    const controller = new AbortController();
    loadMoreControllerRef.current = controller;
    setIsLoadingMore(true);
    setLoadMoreError(null);

    try {
      const params = buildSearchParams(
        query,
        scopeFilter,
        gradeFilter,
        semesterFilter,
        streamFilter,
        categoryFilter,
        results.length
      );
      const response = await fetch(`/api/search?${params.toString()}`, { signal: controller.signal });
      if (!response.ok) throw new Error(`Search page failed (${response.status})`);
      const payload = await response.json();
      if (!controller.signal.aborted) {
        const nextResults = Array.isArray(payload?.results) ? payload.results : [];
        setResults((current) => {
          const merged = [...current];
          const seen = new Set(current.map((item) => String(item.id)));
          for (const item of nextResults) {
            const id = String(item.id);
            if (!seen.has(id)) {
              seen.add(id);
              merged.push(item);
            }
          }
          return merged;
        });
        setTotalResults(Number.isFinite(payload?.total) ? Math.max(0, Number(payload.total)) : totalResults);
        reportNetworkRecovered();
      }
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') {
        setLoadMoreError('More results could not be loaded. Check your connection and try again.');
        if (typeof navigator !== 'undefined' && !navigator.onLine) reportNetworkFailure();
      }
    } finally {
      if (loadMoreControllerRef.current === controller) loadMoreControllerRef.current = null;
      if (!controller.signal.aborted) setIsLoadingMore(false);
    }
  }, [
    query, scopeFilter, gradeFilter, semesterFilter, streamFilter, categoryFilter,
    results, totalResults, isSearching, isLoadingMore,
  ]);

  const hasMoreResults = results.length < totalResults;

  useEffect(() => {
    if (!isOpen || !hasMoreResults || isSearching || isLoadingMore || searchError || loadMoreError) return;
    const root = resultsContainerRef.current;
    const sentinel = loadMoreSentinelRef.current;
    if (!root || !sentinel || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) void loadMore();
    }, { root, rootMargin: '120px 0px' });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isOpen, hasMoreResults, isSearching, isLoadingMore, searchError, loadMoreError, loadMore]);

  if (!isOpen) return null;

  return (
    <div
      className="search-overlay-enter fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search learning resources"
        className="search-dialog-enter relative w-full max-w-2xl bg-white rounded-2xl shadow-apple-elevated border border-[#E5E5EA] overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Header */}
        <div className="p-4 border-b border-[#E5E5EA] flex items-center space-x-3 bg-white">
          <Search className="w-4 h-4 text-[#86868B] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            aria-label="Search learning resources"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search School (Grades 6–12) or Bachelor's CSIT courses (e.g. 'CSC115', 'Data Structures', 'torque')..."
            className="w-full bg-transparent border-none text-[#1D1D1F] placeholder:text-[#86868B] text-sm focus:outline-none focus:ring-0"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-[#86868B] hover:text-[#1D1D1F] p-1"
              aria-label="Clear search query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-[11px] font-medium bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#6E6E73] px-2 py-1 rounded-md border border-[#E5E5EA]"
          >
            ESC
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-4 py-2.5 bg-[#F5F5F7] border-b border-[#E5E5EA] flex flex-wrap items-center gap-2 text-xs">
          {/* Learning Section Scope */}
          <select
            aria-label="Learning section filter"
            value={scopeFilter}
            onChange={(e) => {
              const val = e.target.value as 'all' | 'school' | 'bachelors';
              setScopeFilter(val);
              if (val === 'bachelors') {
                setGradeFilter('all');
                setStreamFilter('all');
                setCategoryFilter('all');
              } else if (val === 'school') {
                setSemesterFilter('all');
              }
            }}
            className="bg-white border border-[#D2D2D7] text-[#1D1D1F] font-semibold rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-[#2E7D32]"
          >
            <option value="all">All Sections</option>
            <option value="school">School (Grades 6–12)</option>
            <option value="bachelors">Bachelor&apos;s (CSIT)</option>
          </select>

          {/* School Grade filter */}
          {scopeFilter !== 'bachelors' && (
            <select
              aria-label="Grade filter"
              value={gradeFilter}
              onChange={(e) => {
                const nextGrade = e.target.value;
                setGradeFilter(nextGrade);
                if (nextGrade !== '11' && nextGrade !== '12') setStreamFilter('all');
              }}
              className="bg-white border border-[#D2D2D7] text-[#1D1D1F] rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-[#0071E3]"
            >
              <option value="all">All Grades</option>
              <option value="12">Grade 12</option>
              <option value="11">Grade 11</option>
              <option value="10">Grade 10 (SEE)</option>
              <option value="9">Grade 9</option>
              <option value="8">Grade 8</option>
              <option value="7">Grade 7</option>
              <option value="6">Grade 6</option>
            </select>
          )}

          {scopeFilter !== 'bachelors' && (gradeFilter === '11' || gradeFilter === '12') && (
            <select aria-label="Higher secondary stream filter" value={streamFilter} onChange={(event) => setStreamFilter(event.target.value)} className="bg-white border border-[#D2D2D7] text-[#1D1D1F] rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-[#0071E3]">
              <option value="all">All Streams</option><option value="science">Science</option><option value="management">Management</option><option value="humanities">Humanities</option><option value="education">Education</option><option value="law">Law</option><option value="general">Compulsory only</option>
            </select>
          )}

          {/* Bachelor's Semester filter */}
          {scopeFilter !== 'school' && (
            <select
              aria-label="CSIT semester filter"
              value={semesterFilter}
              onChange={(e) => {
                setSemesterFilter(e.target.value);
                if (e.target.value !== 'all' && scopeFilter === 'all') {
                  setScopeFilter('bachelors');
                }
              }}
              className="bg-white border border-[#D2D2D7] text-[#1D1D1F] rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-[#2E7D32]"
            >
              <option value="all">All CSIT Semesters</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                <option key={s} value={String(s)}>
                  CSIT Semester {s}
                </option>
              ))}
            </select>
          )}

          {/* Resource Category filter */}
          {scopeFilter !== 'bachelors' && (
            <select
              aria-label="Resource type filter"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-white border border-[#D2D2D7] text-[#1D1D1F] rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-[#0071E3]"
            >
              <option value="all">All Resource Types</option>
              <option value="notes">Chapter Notes</option>
              <option value="solutions">Q&A Solutions</option>
              <option value="assignments">Assignments</option>
              <option value="important_questions">Important Questions</option>
              <option value="bachelors_course">Bachelor&apos;s Courses</option>
            </select>
          )}

          {results.length > 0 && (
            <span className="ml-auto text-[#2E7D32] font-semibold" role="status" aria-live="polite">
              Showing {results.length} of {totalResults} {totalResults === 1 ? 'match' : 'matches'}
            </span>
          )}
        </div>

        {/* Results Body */}
        <div
          ref={resultsContainerRef}
          className="overflow-y-auto p-4 space-y-2.5 flex-1 overscroll-contain"
          aria-busy={isSearching || isLoadingMore}
        >
          {query.trim() === '' ? (
            <div className="py-12 text-center">
              <div className="w-10 h-10 rounded-full bg-[#F5F5F7] text-[#86868B] flex items-center justify-center mx-auto mb-3">
                <Search className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-semibold text-[#1D1D1F] mb-1">
                Spotlight Curriculum Search
              </h4>
              <p className="text-xs text-[#6E6E73] max-w-md mx-auto leading-relaxed">
                Search across Grades 6–12 school chapters or B.Sc. CSIT courses by subject name, course code (e.g. CSC115, CSC264), or syllabus topic.
              </p>
            </div>
          ) : isSearching ? (
            <LoadingState
              variant="card"
              message="Searching curriculum..."
              detail="Matching grades, subjects, chapters, and CSIT courses."
            />
          ) : searchError ? (
            <ErrorState
              variant="card"
              title="Search unavailable"
              message={searchError}
              onRetry={() => setRetryNonce((n) => n + 1)}
              retryLabel="Retry search"
            />
          ) : results.length === 0 ? (
            <EmptyState
              variant="card"
              icon={<Search className="h-5 w-5" />}
              title={`No results found for "${query}"`}
              description='Try switching the section filter to "All Sections", using fewer words, or searching by course code (e.g. CSC115).'
              actionLabel="Reset filters"
              onAction={() => {
                setScopeFilter('all');
                setGradeFilter('all');
                setSemesterFilter('all');
                setCategoryFilter('all');
              }}
            />
          ) : (
            <>
            {results.map((item, idx) => {
              const isBachelor = item.learningSection === 'bachelors';
              return (
                <Link
                  href={item.url}
                  prefetch={false}
                  key={`${item.id}-${idx}`}
                  onClick={onClose}
                  className="block w-full text-left p-3.5 rounded-xl border border-[#E5E5EA] bg-white hover:border-[#D2D2D7] hover:bg-[#F5F5F7] active:scale-[0.995] transition-colors space-y-1 group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          isBachelor
                            ? 'bg-[#2E7D32]/10 text-[#2E7D32] border border-[#2E7D32]/20'
                            : 'bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20'
                        }`}
                      >
                        {isBachelor ? "Bachelor's" : 'School 6–12'}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA] uppercase">
                        {item.badgeText || String(item.category).replace('_', ' ')}
                      </span>
                      <span className="text-xs text-[#6E6E73]">
                        {isBachelor ? item.subjectName : `Class ${item.grade} • ${item.subjectName}`}
                      </span>
                    </div>
                    <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 text-[#86868B] group-hover:text-[#2E7D32] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>

                  <div className="text-[14px] font-semibold text-[#1D1D1F] group-hover:text-[#2E7D32] transition-colors line-clamp-1">
                    {item.title}
                  </div>

                  {(item.snippet || item.preview) && (
                    <p className="text-xs text-[#6E6E73] line-clamp-2 leading-relaxed">
                      {item.snippet || item.preview}
                    </p>
                  )}
                </Link>
              );
            })}
            {hasMoreResults && (
              <div ref={loadMoreSentinelRef} className="flex flex-col items-center gap-2 py-3">
                {loadMoreError ? (
                  <div className="flex flex-col items-center gap-2" role="alert">
                    <p className="text-sm text-[#6E6E73]">{loadMoreError}</p>
                    <button
                      type="button"
                      onClick={() => void loadMore()}
                      className="min-h-11 rounded-lg border border-[#D2D2D7] bg-white px-4 py-2 text-sm font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7]"
                    >
                      Retry loading more
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => void loadMore()}
                    disabled={isLoadingMore}
                    className="min-h-11 rounded-lg border border-[#D2D2D7] bg-white px-4 py-2 text-sm font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7] disabled:cursor-wait disabled:opacity-60"
                    aria-busy={isLoadingMore}
                  >
                    {isLoadingMore ? 'Loading more results…' : 'Load more results'}
                  </button>
                )}
              </div>
            )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
