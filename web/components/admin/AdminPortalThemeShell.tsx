'use client';

import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import styles from './AdminPortalTheme.module.css';

type AdminTheme = 'light' | 'dark';

const useHydrationSafeLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function AdminPortalThemeShell({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<AdminTheme>('light');
  const [themeReady, setThemeReady] = useState(false);

  useHydrationSafeLayoutEffect(() => {
    try {
      const storedTheme = window.localStorage.getItem('nebnotes-admin-theme');
      if (storedTheme === 'light' || storedTheme === 'dark') {
        setTheme(storedTheme);
      }
    } catch {
      // The admin portal remains usable with the default light theme when storage is unavailable.
    } finally {
      setThemeReady(true);
    }
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    try {
      window.localStorage.setItem('nebnotes-admin-theme', theme);
    } catch {
      // Theme changes remain available for the current visit when storage is unavailable.
    }
  }, [theme, themeReady]);

  const nextTheme = theme === 'light' ? 'dark' : 'light';

  return (
    <div className={styles.root} data-admin-theme={theme}>
      <div className={styles.toolbar}>
        <button
          type="button"
          onClick={() => setTheme(nextTheme)}
          aria-label={`Switch admin portal to ${nextTheme} theme`}
          aria-pressed={theme === 'dark'}
          title={`Switch to ${nextTheme} theme`}
          className={styles.themeButton}
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          <span>{theme === 'dark' ? 'Light theme' : 'Dark theme'}</span>
        </button>
      </div>
      {children}
    </div>
  );
}
