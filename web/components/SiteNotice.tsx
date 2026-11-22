'use client';

import { useState, useEffect, useRef } from 'react';

const NOTICE_IMAGE_SRC = '/notice/site-notice-v2.webp';
const DISPLAY_DURATION_MS = 5_000; // auto-dismiss after exactly 5 seconds

export default function SiteNotice() {
  const [visible, setVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();

    img.onload = () => {
      if (cancelled) return;
      setImageLoaded(true);
      setVisible(true);

      timerRef.current = setTimeout(() => {
        setVisible(false);
      }, DISPLAY_DURATION_MS);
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
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  if (!visible || !imageLoaded) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-label="Announcement"
    >
      {/* Subtle backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Notice Card containing ONLY the supplied image */}
      <div
        className={[
          'relative z-10 w-[92vw] max-w-sm sm:max-w-md max-h-[85vh]',
          'overflow-hidden rounded-2xl bg-white shadow-2xl',
          'animate-slideDown flex items-center justify-center',
        ].join(' ')}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={NOTICE_IMAGE_SRC}
          alt="NEB Notes Nepal Announcement"
          className="block w-full h-auto max-h-[85vh] object-contain"
          draggable={false}
        />
      </div>
    </div>
  );
}
