'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * SiteNotice – Authoritative Announcement Popup for NEB Notes Nepal
 *
 * Operational Requirements:
 * • Displays when a visitor opens the website.
 * • Image is the primary/exclusive content of the popup (no extraneous text/ads).
 * • Close (×) button is strictly HIDDEN for the first 10 seconds.
 * • Close (×) button appears after 10 seconds, allowing immediate manual dismissal.
 * • Automatically dismisses after exactly 30 seconds if not closed earlier.
 * • Mounted in root layout, preventing repeat popping during client-side navigation.
 * • Properly clears all timers on unmount to prevent memory leaks or duplicate triggers.
 */

// Replaceable public poster image asset:
export const NOTICE_IMAGE_SRC = '/notice/site-notice-v2.webp';

const CLOSE_BUTTON_DELAY_MS = 10_000; // 10 seconds before × button becomes visible/active
const AUTO_DISMISS_DELAY_MS = 30_000; // 30 seconds automatic dismissal

export default function SiteNotice() {
  const [visible, setVisible] = useState(false);
  const [canClose, setCanClose] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const closeButtonTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoDismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismiss = useCallback(() => {
    setVisible(false);
    if (closeButtonTimerRef.current) {
      clearTimeout(closeButtonTimerRef.current);
      closeButtonTimerRef.current = null;
    }
    if (autoDismissTimerRef.current) {
      clearTimeout(autoDismissTimerRef.current);
      autoDismissTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();

    img.onload = () => {
      if (cancelled) return;
      setImageLoaded(true);
      setVisible(true);

      // Show close button after exactly 10 seconds
      closeButtonTimerRef.current = setTimeout(() => {
        if (!cancelled) {
          setCanClose(true);
        }
      }, CLOSE_BUTTON_DELAY_MS);

      // Auto dismiss popup after exactly 30 seconds
      autoDismissTimerRef.current = setTimeout(() => {
        if (!cancelled) {
          dismiss();
        }
      }, AUTO_DISMISS_DELAY_MS);
    };

    img.onerror = () => {
      if (!cancelled) {
        setImageLoaded(false);
        setVisible(false);
      }
    };

    img.src = NOTICE_IMAGE_SRC;

    return () => {
      cancelled = true;
      img.onload = null;
      img.onerror = null;
      if (closeButtonTimerRef.current) {
        clearTimeout(closeButtonTimerRef.current);
        closeButtonTimerRef.current = null;
      }
      if (autoDismissTimerRef.current) {
        clearTimeout(autoDismissTimerRef.current);
        autoDismissTimerRef.current = null;
      }
    };
  }, [dismiss]);

  // Enable Escape key dismissal ONLY after close button is active (10s)
  useEffect(() => {
    if (!canClose || !visible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canClose, visible, dismiss]);

  if (!visible || !imageLoaded) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Official Website Announcement"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity animate-fadeIn"
        onClick={() => {
          // If close is unlocked, clicking backdrop also dismisses
          if (canClose) dismiss();
        }}
      />

      {/* Notice Card containing the supplied poster image */}
      <div
        className={[
          'relative z-10 w-[92vw] max-w-sm sm:max-w-md max-h-[88vh]',
          'overflow-hidden rounded-2xl bg-white shadow-2xl',
          'animate-slideDown flex items-center justify-center',
        ].join(' ')}
      >
        {/* Close Button — strictly revealed ONLY after 10 seconds */}
        {canClose && (
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close Announcement"
            className={[
              'absolute top-2.5 right-2.5 z-20',
              'flex h-9 w-9 items-center justify-center',
              'rounded-full bg-black/60 hover:bg-black/85 text-white',
              'shadow-lg border border-white/20',
              'focus:outline-none focus:ring-2 focus:ring-emerald-500',
              'transition-all duration-200 cursor-pointer animate-fadeIn',
              'text-xl font-bold leading-none',
            ].join(' ')}
          >
            ×
          </button>
        )}

        {/* Poster Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={NOTICE_IMAGE_SRC}
          alt="NEB Notes Nepal Announcement"
          className="block w-full h-auto max-h-[88vh] object-contain select-none"
          draggable={false}
        />
      </div>
    </div>
  );
}
