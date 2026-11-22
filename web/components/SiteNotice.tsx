'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * SiteNotice – a single-image announcement popup shown once per page load.
 *
 * Behaviour
 * ─────────
 * • Appears automatically when the website is first opened.
 * • Displayed at the top-center of the viewport over a subtle backdrop.
 * • The close (×) button is hidden for the first 10 seconds.
 * • The notice auto-dismisses after 30 seconds.
 * • Remains mounted across internal navigation and appears again after reload.
 * • If the image fails to load the popup is never shown.
 */

const NOTICE_IMAGE_SRC = '/notice/site-notice.jpg';
const CLOSE_DELAY_MS = 10_000; // show × after 10 s
const AUTO_DISMISS_MS = 30_000; // auto-close after 30 s

export default function SiteNotice() {
  const [visible, setVisible] = useState(false);
  const [closeEnabled, setCloseEnabled] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Refs for cleanup
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismiss = useCallback(() => {
    setVisible(false);
    // Clean up timers
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (dismissTimerRef.current) {
      clearTimeout(dismissTimerRef.current);
      dismissTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();

    img.onload = () => {
      if (cancelled) return;

      setImageLoaded(true);
      setVisible(true);

      // Start timers
      closeTimerRef.current = setTimeout(() => {
        setCloseEnabled(true);
      }, CLOSE_DELAY_MS);

      dismissTimerRef.current = setTimeout(() => {
        dismiss();
      }, AUTO_DISMISS_MS);
    };

    img.onerror = () => {
      if (!cancelled) {
        setImageLoaded(false);
      }
    };

    img.src = NOTICE_IMAGE_SRC;

    return () => {
      cancelled = true;
      img.onload = null;
      img.onerror = null;
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    };
  }, [dismiss]);

  useEffect(() => {
    if (!closeEnabled) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeEnabled, dismiss]);

  if (!visible || !imageLoaded) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] flex items-start justify-center pt-4 sm:pt-8 px-4"
      role="dialog"
      aria-label="Site announcement"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />

      {/* Notice card */}
      <div
        className={[
          'pointer-events-auto relative z-10 w-[92vw] max-w-md max-h-[88vh]',
          'overflow-hidden rounded-apple-lg',
          'bg-white shadow-apple-elevated',
          'animate-slideDown',
        ].join(' ')}
      >
        {/* Close button – only rendered after 10 s */}
        {closeEnabled && (
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close announcement"
            className={[
              'pointer-events-auto absolute top-2 right-2 z-20',
              'flex h-8 w-8 items-center justify-center',
              'rounded-full bg-black/50 text-white',
              'hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white/60',
              'transition-colors duration-200 cursor-pointer',
              'text-lg font-bold leading-none',
            ].join(' ')}
          >
            ×
          </button>
        )}

        {/* Notice image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={NOTICE_IMAGE_SRC}
          alt="NEB Notes Nepal — Coming Soon announcement"
          className="block w-full h-auto max-h-[85vh] object-contain mx-auto"
          draggable={false}
        />
      </div>
    </div>
  );
}
