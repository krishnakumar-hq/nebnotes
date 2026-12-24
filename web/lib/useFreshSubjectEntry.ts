'use client';

import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';

type FreshNavigationDetail = { pathname?: string };
type StoredNavigationState<T> = { entryId: string; value: T };

export const NAVIGATION_ENTRY_ID_PREFIX = 'nebnotes:navigation:entry-id:';

function getEntryId(route: string): string {
  try {
    return window.sessionStorage.getItem(NAVIGATION_ENTRY_ID_PREFIX + route) || 'initial';
  } catch {
    return 'initial';
  }
}

function readStoredState<T>(storageKey: string, route: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (!raw) return fallback;
    const stored = JSON.parse(raw) as StoredNavigationState<T>;
    return stored.entryId === getEntryId(route) ? stored.value : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Keeps a subject's filter/search state tied to one browser-history visit.
 * Popstate returns to the previous entry ID and restores its filters; a fresh
 * push into the same subject receives a new ID and starts from the default.
 */
export function useNavigationMemoryState<T>(
  subjectId: string,
  stateKey: string,
  defaultValue: T,
): [T, Dispatch<SetStateAction<T>>] {
  const route = '/subjects/' + subjectId;
  const storageKey = 'nebnotes:navigation:state:' + subjectId + ':' + stateKey;
  const defaultRef = useRef(defaultValue);
  defaultRef.current = defaultValue;

  const [value, setValue] = useState<T>(() =>
    readStoredState(storageKey, route, defaultValue)
  );

  useEffect(() => {
    const validateEntry = () => {
      try {
        const raw = window.sessionStorage.getItem(storageKey);
        if (!raw) return;
        const stored = JSON.parse(raw) as StoredNavigationState<T>;
        if (stored.entryId !== getEntryId(route)) {
          setValue(defaultRef.current);
        }
      } catch {
        // Default state is safe if storage is unavailable or malformed.
      }
    };

    const handleFreshNavigation = (event: Event) => {
      const detail = (event as CustomEvent<FreshNavigationDetail>).detail;
      if (detail?.pathname === route) {
        setValue(defaultRef.current);
      }
    };

    validateEntry();
    window.addEventListener('nebnotes:fresh-navigation', handleFreshNavigation);
    return () => {
      window.removeEventListener('nebnotes:fresh-navigation', handleFreshNavigation);
    };
  }, [route, storageKey]);

  useEffect(() => {
    try {
      const state: StoredNavigationState<T> = {
        entryId: getEntryId(route),
        value,
      };
      window.sessionStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Navigation still works without optional filter-state persistence.
    }
  }, [route, storageKey, value]);

  return [value, setValue];
}
