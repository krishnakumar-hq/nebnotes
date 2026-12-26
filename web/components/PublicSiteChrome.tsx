'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function PublicSiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPrivatePortal = pathname?.startsWith('/admin') || pathname?.startsWith('/developer');
  const privateLayoutOwnsMain = pathname === '/admin' || pathname?.startsWith('/developer');
  const previousPathnameRef = useRef<string | null>(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);

  useEffect(() => {
    if (!pathname) return;
    const previousPathname = previousPathnameRef.current;
    if (previousPathname && previousPathname !== pathname) setHasNavigated(true);
    previousPathnameRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    if (isPrivatePortal) document.documentElement.dataset.theme = 'light';
  }, [isPrivatePortal]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      {!isPrivatePortal && <Navbar />}
      {privateLayoutOwnsMain ? (
        children
      ) : (
        <main
          key={pathname || '/'}
          id="main-content"
          className={isPrivatePortal ? 'portal-site-main' : hasNavigated ? 'public-site-main public-route-enter' : 'public-site-main'}
        >
          {children}
        </main>
      )}
      {!isPrivatePortal && <Footer />}
    </>
  );
}
