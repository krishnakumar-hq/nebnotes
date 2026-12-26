'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';

export const ADMIN_PORTAL_HISTORY_MARKER = '__nebNotesAdminPortalHistory';

const STUDENT_PORTAL_PATH = '/dashboard';

type AdminPortalExitContextValue = {
  requestAdminPortalExit: () => void;
};

const AdminPortalExitContext = createContext<AdminPortalExitContextValue | null>(null);

function isAdminPath(pathname: string | null): boolean {
  return pathname === '/admin' || Boolean(pathname?.startsWith('/admin/'));
}

function isAdminWorkspacePath(pathname: string | null): boolean {
  return isAdminPath(pathname) && pathname !== '/admin/login' && !pathname?.startsWith('/admin/login/');
}

function currentHref(): string {
  return window.location.pathname + window.location.search + window.location.hash;
}

function historyState(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
}

export function useAdminPortalExit(): AdminPortalExitContextValue {
  const context = useContext(AdminPortalExitContext);
  if (!context) {
    throw new Error('useAdminPortalExit must be used inside AdminPortalNavigationGuard.');
  }
  return context;
}

export function AdminPortalNavigationGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [exitError, setExitError] = useState<string | null>(null);
  const leavingRef = useRef(false);
  const dialogOpenRef = useRef(false);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const guardInstalledRef = useRef(false);
  const confirmedExitRef = useRef(false);
  const lastAdminHrefRef = useRef('/admin');

  const requestAdminPortalExit = useCallback(() => {
    if (confirmedExitRef.current || dialogOpenRef.current) return;
    dialogOpenRef.current = true;
    setExitError(null);
    setDialogOpen(true);
  }, []);

  const cancelExit = useCallback(() => {
    dialogOpenRef.current = false;
    setDialogOpen(false);
  }, []);

  const confirmExit = useCallback(async () => {
    if (confirmedExitRef.current || leavingRef.current) return;
    leavingRef.current = true;
    setLeaving(true);
    setExitError(null);

    try {
      // Clear only the HttpOnly admin-area cookie. Firebase authentication remains active.
      const response = await fetch('/api/admin/session', {
        method: 'DELETE',
        credentials: 'same-origin',
        cache: 'no-store',
        keepalive: true,
      });
      if (!response.ok) {
        throw new Error('The administrator session could not be closed securely.');
      }

      confirmedExitRef.current = true;
      dialogOpenRef.current = false;
      setDialogOpen(false);
      router.replace(STUDENT_PORTAL_PATH);
    } catch {
      setExitError('Could not close the administrator session securely. You are still in the Admin Portal. Please try again.');
    } finally {
      leavingRef.current = false;
      setLeaving(false);
    }
  }, [router]);

  useEffect(() => {
    const isAdminLogin = pathname === '/admin/login' || Boolean(pathname?.startsWith('/admin/login/'));
    if (!isAdminWorkspacePath(pathname) || isAdminLogin) return;

    const href = currentHref();
    lastAdminHrefRef.current = href;

    if (!guardInstalledRef.current) {
      const state = historyState(window.history.state);
      // One protected history entry lets the user traverse all internal admin history
      // before the next Back/swipe attempt reaches the boundary of the portal.
      window.history.pushState(
        { ...state, [ADMIN_PORTAL_HISTORY_MARKER]: 'sentinel' },
        '',
        href
      );
      guardInstalledRef.current = true;
    } else {
      const state = historyState(window.history.state);
      const marker = state[ADMIN_PORTAL_HISTORY_MARKER];
      if (marker !== 'sentinel' && marker !== 'workspace') {
        window.history.replaceState(
          { ...state, [ADMIN_PORTAL_HISTORY_MARKER]: 'workspace' },
          '',
          href
        );
      }
    }

    const handlePopState = (event: PopStateEvent) => {
      const currentPath = window.location.pathname;
      if (!isAdminWorkspacePath(currentPath)) {
        if (!confirmedExitRef.current && lastAdminHrefRef.current) {
          const state = historyState(event.state);
          window.history.pushState(
            { ...state, [ADMIN_PORTAL_HISTORY_MARKER]: 'sentinel' },
            '',
            lastAdminHrefRef.current
          );
          requestAdminPortalExit();
        }
        return;
      }

      const state = historyState(event.state);
      const marker = state[ADMIN_PORTAL_HISTORY_MARKER];
      if (marker === 'sentinel' || marker === 'workspace') {
        lastAdminHrefRef.current = currentHref();
        return;
      }

      // The browser has reached the original entry for this admin visit. Restore
      // an admin history entry and ask before allowing the user into the student area.
      const restoreHref = currentHref();
      lastAdminHrefRef.current = restoreHref;
      window.history.pushState(
        { ...state, [ADMIN_PORTAL_HISTORY_MARKER]: 'sentinel' },
        '',
        restoreHref
      );
      requestAdminPortalExit();
    };

    const handleDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>('a[href]');
      if (!anchor || anchor.hasAttribute('download')) return;

      const targetWindow = anchor.getAttribute('target');
      if (targetWindow && targetWindow.toLowerCase() !== '_self') return;

      let destination: URL;
      try {
        destination = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (destination.protocol !== 'http:' && destination.protocol !== 'https:') return;
      if (destination.origin === window.location.origin && isAdminWorkspacePath(destination.pathname)) return;

      // Keep same-tab navigation inside the admin guard until the user confirms.
      event.preventDefault();
      event.stopPropagation();
      requestAdminPortalExit();
    };

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (confirmedExitRef.current || !isAdminWorkspacePath(window.location.pathname)) return;
      event.preventDefault();
      event.returnValue = '';
    };

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('click', handleDocumentClick, true);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleDocumentClick, true);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [pathname, requestAdminPortalExit]);

  useEffect(() => {
    if (!dialogOpen) return;

    cancelButtonRef.current?.focus();

    const handleDialogKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        cancelExit();
        return;
      }

      if (event.key !== 'Tab') return;
      const dialog = document.getElementById('admin-portal-exit-dialog');
      const buttons = dialog?.querySelectorAll<HTMLButtonElement>('button:not([disabled])');
      if (!buttons?.length) return;

      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleDialogKeyDown);
    return () => document.removeEventListener('keydown', handleDialogKeyDown);
  }, [dialogOpen, cancelExit]);

  return (
    <AdminPortalExitContext.Provider value={{ requestAdminPortalExit }}>
      {children}
      {dialogOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-slate-950/55 px-4 py-6 backdrop-blur-sm">
          <section
            id="admin-portal-exit-dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="admin-portal-exit-title"
            aria-describedby="admin-portal-exit-description"
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <h2 id="admin-portal-exit-title" className="text-lg font-bold text-slate-900">
              Leave the Admin Portal?
            </h2>
            <p id="admin-portal-exit-description" className="mt-2 text-sm leading-relaxed text-slate-600">
              You will return to the Student Dashboard. Your account will remain signed in;
              this action does not log you out of NEB Notes.
            </p>
            {exitError && (
              <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
                {exitError}
              </p>
            )}
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                ref={cancelButtonRef}
                type="button"
                onClick={cancelExit}
                disabled={leaving}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmExit}
                disabled={leaving}
                className="rounded-xl bg-[#B4232D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#941B24] disabled:cursor-wait disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
              >
                {leaving ? 'Closing Admin Session…' : 'Go to Student Dashboard'}
              </button>
            </div>
          </section>
        </div>
      )}
    </AdminPortalExitContext.Provider>
  );
}
