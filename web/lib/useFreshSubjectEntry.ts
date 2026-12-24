'use client';

import { useEffect, useRef } from 'react';

type FreshNavigationDetail = { pathname?: string };

export function useFreshSubjectEntry(subjectId: string, reset: () => void): void {
  const resetRef = useRef(reset);
  resetRef.current = reset;

  useEffect(() => {
    const handleFreshNavigation = (event: Event) => {
      const detail = (event as CustomEvent<FreshNavigationDetail>).detail;
      if (detail && detail.pathname === '/subjects/' + subjectId) {
        resetRef.current();
      }
    };

    window.addEventListener('nebnotes:fresh-navigation', handleFreshNavigation);
    return () => {
      window.removeEventListener('nebnotes:fresh-navigation', handleFreshNavigation);
    };
  }, [subjectId]);
}
