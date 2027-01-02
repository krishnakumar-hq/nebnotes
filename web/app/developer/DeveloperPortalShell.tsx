'use client';

import React, { useEffect, useLayoutEffect, useState } from 'react';
import Link from 'next/link';
import { Moon, Sun } from 'lucide-react';
import styles from './developer-portal-theme.module.css';

type DeveloperTheme = 'light' | 'dark';

const useHydrationSafeLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function DeveloperPortalShell({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<DeveloperTheme>('light');
  const [themeReady, setThemeReady] = useState(false);

  useHydrationSafeLayoutEffect(() => {
    try {
      const storedTheme = window.localStorage.getItem('nebnotes-developer-theme');
      if (storedTheme === 'light' || storedTheme === 'dark') {
        setTheme(storedTheme);
      }
    } catch {
      // Keep the developer console available with the default theme when storage is unavailable.
    } finally {
      setThemeReady(true);
    }
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    try {
      window.localStorage.setItem('nebnotes-developer-theme', theme);
    } catch {
      // Theme changes remain available for the current visit.
    }
  }, [theme, themeReady]);

  const nextTheme = theme === 'light' ? 'dark' : 'light';

  return (
    <div className={styles.root} data-developer-theme={theme}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/developer" className={styles.brand}>
            NEB Notes <span>Technical Operations</span>
          </Link>
          <nav aria-label="Developer portal navigation" className={styles.navigation}>
            <Link href="/developer#runtime" className={styles.navLink}>Runtime</Link>
            <Link href="/developer#database" className={styles.navLink}>Database</Link>
            <Link href="/developer#security" className={styles.navLink}>Security</Link>
            <Link href="/" className={styles.publicLink}>Public site</Link>
            <button
              type="button"
              onClick={() => setTheme(nextTheme)}
              aria-label={`Switch developer portal to ${nextTheme} theme`}
              aria-pressed={theme === 'dark'}
              title={`Switch to ${nextTheme} theme`}
              className={styles.themeButton}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
          </nav>
        </div>
      </header>
      <main id="main-content" className={styles.main}>{children}</main>
    </div>
  );
}
