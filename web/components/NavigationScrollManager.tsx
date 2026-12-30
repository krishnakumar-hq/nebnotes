'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { NAVIGATION_ENTRY_ID_PREFIX } from '../lib/useNavigationMemoryState';

type StoredScroll = { left: number; top: number };
type StoredEntry = { parent: string; historyLength: number; historyKey?: string };
type PendingNavigation = { from: string; to: string };

const SCROLL_PREFIX = 'nebnotes:navigation:scroll:';
const ENTRY_PREFIX = 'nebnotes:navigation:entry:';
const PENDING_KEY = 'nebnotes:navigation:pending';
const ENTRY_COUNTER_KEY = 'nebnotes:navigation:entry-counter';

function readJson<T>(key: string): T | null {
  try {
    const value = window.sessionStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : null;
  } catch {
    return null;
  }
}

function routeKey(pathname: string, search = window.location.search): string {
  return pathname + search;
}

function markFreshEntry(route: string): void {
  try {
    const previous = Number(window.sessionStorage.getItem(ENTRY_COUNTER_KEY) || '0');
    const next = previous + 1;
    window.sessionStorage.setItem(ENTRY_COUNTER_KEY, String(next));
    window.sessionStorage.setItem(NAVIGATION_ENTRY_ID_PREFIX + route.split('?')[0], String(next));
  } catch {
    // Without sessionStorage, default React state remains safe.
  }
}

function dispatchFreshNavigation(pathname: string): void {
  markFreshEntry(pathname);
  window.dispatchEvent(new CustomEvent('nebnotes:fresh-navigation', {
    detail: { pathname: pathname },
  }));
}

export function NavigationScrollManager() {
  const pathname = usePathname();
  const currentRouteRef = useRef(pathname || '/');
  const initializedRef = useRef(false);
  const pendingPopRef = useRef(false);
  const pendingPushRef = useRef(false);

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    let saveFrame = 0;
    let clearPendingTimer = 0;

    const savePosition = (key = currentRouteRef.current) => {
      try {
        const position: StoredScroll = { left: window.scrollX, top: window.scrollY };
        window.sessionStorage.setItem(SCROLL_PREFIX + key, JSON.stringify(position));
      } catch {
        // Storage restrictions must never block ordinary navigation.
      }
    };

    const onScroll = () => {
      if (pendingPushRef.current || pendingPopRef.current || saveFrame) return;
      saveFrame = window.requestAnimationFrame(() => {
        saveFrame = 0;
        savePosition();
      });
    };

    const onPopState = () => {
      pendingPopRef.current = true;
      pendingPushRef.current = false;
      if (clearPendingTimer) window.clearTimeout(clearPendingTimer);
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      const target = event.target;
      const anchor = target instanceof Element
        ? target.closest<HTMLAnchorElement>('a[href]')
        : null;
      if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;

      let destination: URL;
      try {
        destination = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (destination.origin !== window.location.origin) return;

      const from = currentRouteRef.current;
      const to = routeKey(destination.pathname, destination.search);
      if (to === from) return;

      savePosition(from);

      const entry = readJson<StoredEntry>(ENTRY_PREFIX + from);
      // The route's recorded parent is created only when this entry is pushed
      // by the app. Next.js may replace history state or adjust history metadata
      // after navigation, so historyKey/historyLength equality is not reliable.
      const isRecordedParent = Boolean(entry && entry.parent === to);

      if (isRecordedParent && window.history.length > 1) {
        event.preventDefault();
        pendingPopRef.current = true;
        window.history.back();
        return;
      }

      const pending: PendingNavigation = { from, to };
      try {
        window.sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));
      } catch {
        // Continue with ordinary navigation if storage is unavailable.
      }
      pendingPushRef.current = true;
      if (clearPendingTimer) window.clearTimeout(clearPendingTimer);
      clearPendingTimer = window.setTimeout(() => {
        pendingPushRef.current = false;
      }, 2000);
    };

    const onPageHide = () => savePosition();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onClick, true);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onClick, true);
      if (saveFrame) window.cancelAnimationFrame(saveFrame);
      if (clearPendingTimer) window.clearTimeout(clearPendingTimer);
    };
  }, []);

  useLayoutEffect(() => {
    if (!pathname) return;

    const nextRoute = routeKey(pathname);
    if (!initializedRef.current) {
      initializedRef.current = true;
      currentRouteRef.current = nextRoute;
      // A hard reload starts a new document entry; do not reuse stale parent
      // metadata from an earlier visit to the same route.
      try {
        window.sessionStorage.removeItem(ENTRY_PREFIX + nextRoute);
      } catch {
        // History navigation still works without optional storage.
      }
      const initialPathSegments = pathname.split('/').filter(Boolean);
      if (initialPathSegments.length === 2 && initialPathSegments[0] === 'subjects') {
        dispatchFreshNavigation(pathname);
      }
      return;
    }

    const previousRoute = currentRouteRef.current;
    if (nextRoute === previousRoute) return;
    currentRouteRef.current = nextRoute;

    if (pendingPopRef.current) {
      pendingPopRef.current = false;
      pendingPushRef.current = false;
      let attempts = 0;
      const restore = () => {
        window.requestAnimationFrame(() => {
          const saved = readJson<StoredScroll>(SCROLL_PREFIX + nextRoute);
          if (!saved) return;

          const maxTop = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          const restoredTop = Math.min(saved.top, maxTop);
          const root = document.documentElement;
          const previousScrollBehavior = root.style.scrollBehavior;
          // Global smooth scrolling is appropriate for user-triggered movement,
          // but history restoration must land at the saved coordinate deterministically.
          root.style.scrollBehavior = 'auto';
          window.scrollTo(saved.left, restoredTop);
          root.style.scrollBehavior = previousScrollBehavior;
          attempts += 1;

          // Dedicated lesson hubs can mount asynchronously; retry while content grows.
          if (restoredTop + 2 < saved.top && attempts < 120) restore();
        });
      };
      restore();
      return;
    }

    const pending = readJson<PendingNavigation>(PENDING_KEY);
    if (pending && pending.from === previousRoute && pending.to === nextRoute) {
      const historyKey = (window.history.state as { key?: string } | null)?.key;
      const entry: StoredEntry = {
        parent: previousRoute,
        historyLength: window.history.length,
        historyKey,
      };
      try {
        window.sessionStorage.setItem(ENTRY_PREFIX + nextRoute, JSON.stringify(entry));
        window.sessionStorage.removeItem(PENDING_KEY);
      } catch {
        // Continue without enhanced restoration if storage is unavailable.
      }
    }

    pendingPushRef.current = false;
    let userScrollIntent = false;
    const cancelTopReset = () => { userScrollIntent = true; };
    const onScrollKey = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) {
        userScrollIntent = true;
      }
    };
    window.addEventListener('wheel', cancelTopReset, { passive: true, once: true });
    window.addEventListener('touchstart', cancelTopReset, { passive: true, once: true });
    window.addEventListener('keydown', onScrollKey, { once: true });
    const resetFreshRouteToTop = () => {
      if (userScrollIntent || currentRouteRef.current !== nextRoute || window.location.hash) return;
      if (window.scrollY <= 0 && document.documentElement.scrollTop <= 0 && document.body.scrollTop <= 0) return;
      const root = document.documentElement;
      const priorScrollBehavior = root.style.scrollBehavior;
      // The global page uses smooth scrolling. Route resets must be immediate
      // so WebKit cannot animate from or restore the previous lesson-list Y.
      root.style.scrollBehavior = 'auto';
      root.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo(0, 0);
      root.style.scrollBehavior = priorScrollBehavior;
    };
    resetFreshRouteToTop();
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(resetFreshRouteToTop);
    });
    [50, 150, 300, 600].forEach((delay) => {
      window.setTimeout(resetFreshRouteToTop, delay);
    });
    window.setTimeout(() => {
      window.removeEventListener('wheel', cancelTopReset);
      window.removeEventListener('touchstart', cancelTopReset);
      window.removeEventListener('keydown', onScrollKey);
    }, 700);
    try {
      window.sessionStorage.removeItem(SCROLL_PREFIX + nextRoute);
    } catch {
      // Ignore storage restrictions.
    }
    dispatchFreshNavigation(pathname);
  }, [pathname]);

  return null;
}
