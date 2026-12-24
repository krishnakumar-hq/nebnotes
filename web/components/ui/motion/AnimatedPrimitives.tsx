'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export function NumberOdometer({
  value,
  className = '',
  locale = 'en-US',
}: {
  value: number;
  className?: string;
  locale?: string;
}) {
  const safeValue = Number.isFinite(value) ? Math.round(value) : 0;
  const formatted = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(Math.abs(safeValue));
  const display = safeValue < 0 ? `-${formatted}` : formatted;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <span className={`number-odometer ${className}`} role="img" aria-label={display}>
      <span className="number-odometer__visual" aria-hidden="true">
        {Array.from(display).map((character, index) => {
          if (!/^[0-9]$/.test(character)) {
            return <span className="number-odometer__separator" key={`sep-${index}`}>{character}</span>;
          }
          const digit = Number(character);
          return (
            <span className="number-odometer__digit" key={`digit-${index}`}>
              <span className="number-odometer__column" style={{ transform: `translateY(-${mounted ? digit : 0}em)` }}>
                {Array.from({ length: 10 }, (_, number) => (
                  <span className="number-odometer__number" key={number}>{number}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

export function DurationOdometer({
  seconds,
  className = '',
}: {
  seconds: number;
  className?: string;
}) {
  const safeSeconds = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  if (safeSeconds < 60) {
    return (
      <span className={`duration-odometer ${className}`} role="img" aria-label={`${safeSeconds}s`}>
        <span aria-hidden="true"><NumberOdometer value={safeSeconds} />s</span>
      </span>
    );
  }

  const totalMinutes = Math.floor(safeSeconds / 60);
  if (totalMinutes < 60) {
    return (
      <span className={`duration-odometer ${className}`} role="img" aria-label={`${totalMinutes}m`}>
        <span aria-hidden="true"><NumberOdometer value={totalMinutes} />m</span>
      </span>
    );
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const label = minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;

  return (
    <span className={`duration-odometer ${className}`} role="img" aria-label={label}>
      <span aria-hidden="true">
        <NumberOdometer value={hours} />h
        {minutes > 0 && <> <NumberOdometer value={minutes} />m</>}
      </span>
    </span>
  );
}

const SCRAMBLE_CHARACTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function ScrambleText({ text, className = '' }: { text: string; className?: string }) {
  const [displayText, setDisplayText] = useState(text);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      setDisplayText(text);
      return;
    }

    let frame = 0;
    const totalFrames = 18;
    setDisplayText(text.replace(/[A-Za-z]/g, '·'));
    const interval = window.setInterval(() => {
      frame += 1;
      const resolvedCharacters = Math.floor((frame / totalFrames) * text.length);
      const next = Array.from(text).map((character, index) => {
        if (!/[A-Za-z]/.test(character) || index < resolvedCharacters) return character;
        return SCRAMBLE_CHARACTERS[Math.floor(Math.random() * SCRAMBLE_CHARACTERS.length)];
      }).join('');
      setDisplayText(next);
      if (frame >= totalFrames) {
        window.clearInterval(interval);
        setDisplayText(text);
      }
    }, 38);

    return () => window.clearInterval(interval);
  }, [text, prefersReducedMotion]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
}

export function AnimatedCheckmark({ size = 22, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`animated-checkmark ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle className="animated-checkmark__circle" cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path className="animated-checkmark__tick" d="m7.5 12.2 3 3 6-6.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export interface AvatarFanoutItem {
  label: string;
  initials: string;
  imageUrl?: string | null;
}

export function AvatarFanout({ items, label = 'Discussion contributors' }: { items: AvatarFanoutItem[]; label?: string }) {
  const visible = items.slice(0, 5);
  if (!visible.length) return null;

  return (
    <div className="avatar-fanout" role="group" aria-label={label}>
      {visible.map((item, index) => (
        <span
          key={`${item.label}-${index}`}
          className="avatar-fanout__item"
          style={{ zIndex: visible.length - index }}
          title={item.label}
          aria-label={item.label}
          role="img"
        >
          {item.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.imageUrl} alt="" referrerPolicy="no-referrer" />
          ) : (
            <span aria-hidden="true">{item.initials}</span>
          )}
        </span>
      ))}
    </div>
  );
}

export interface DepthCarouselItem {
  id: string;
  title: string;
  description?: string;
  href: string;
}

export function DepthCarousel({ items, label = 'Recommended learning resources' }: { items: DepthCarouselItem[]; label?: string }) {
  const [activeIndex, setActiveIndex] = useState(items.length > 1 ? 1 : 0);
  const prefersReducedMotion = useReducedMotion();
  const safeActiveIndex = Math.max(0, Math.min(activeIndex, items.length - 1));
  if (!items.length) return null;

  const visibleItems = items.length > 2
    ? [-1, 0, 1].map((offset) => ({
        item: items[(safeActiveIndex + offset + items.length) % items.length],
        offset,
      }))
    : items.map((item, index) => ({ item, offset: index === safeActiveIndex ? 0 : index === 0 ? -1 : 1 }));

  const move = (direction: -1 | 1) => {
    setActiveIndex((current) => (Math.max(0, Math.min(current, items.length - 1)) + direction + items.length) % items.length);
  };

  return (
    <section className="depth-carousel space-y-3" aria-label={label}>
      {items.length > 1 && (
        <div className="flex items-center justify-end gap-2">
          <button type="button" onClick={() => move(-1)} aria-label="Previous recommended subject" className="depth-carousel__control">
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next recommended subject" className="depth-carousel__control">
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
      <div className={`grid items-stretch gap-2 ${visibleItems.length === 1 ? 'grid-cols-1' : visibleItems.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {visibleItems.map(({ item, offset }) => {
          const isActive = offset === 0;
          return (
            <motion.div
              key={item.id}
              layout
              animate={{
                scale: prefersReducedMotion || isActive ? 1 : 0.92,
                opacity: prefersReducedMotion || isActive ? 1 : 0.78,
                filter: prefersReducedMotion || isActive ? 'blur(0px)' : 'blur(0.7px)',
                y: prefersReducedMotion || isActive ? 0 : 0,
              }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: [0.2, 0.7, 0.2, 1] }}
              className="min-w-0"
            >
              <Link
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={`depth-carousel__card flex h-full min-h-28 flex-col justify-between rounded-2xl border border-[#D5E0D7] bg-white p-3 sm:p-4 shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32] ${isActive ? 'is-active' : ''}`}
              >
                <span className="text-xs sm:text-sm font-bold leading-snug text-nepal-navy">{item.title}</span>
                {item.description && <span className="mt-2 line-clamp-2 text-[10px] sm:text-xs text-nepal-slate">{item.description}</span>}
                <span className="mt-3 inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold text-nepal-teal">
                  Explore materials <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{items[safeActiveIndex]?.title} selected</p>
    </section>
  );
}

export function SwipeActionRow({
  children,
  actionLabel = 'Remove',
  onAction,
}: {
  children: React.ReactNode;
  actionLabel?: string;
  onAction: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [offset, setOffset] = useState(0);
  const touchStart = React.useRef<number | null>(null);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('[data-swipe-ignore]')) {
      touchStart.current = null;
      return;
    }
    touchStart.current = event.touches[0]?.clientX ?? null;
  };
  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;
    const delta = (event.touches[0]?.clientX ?? touchStart.current) - touchStart.current;
    setOffset(Math.max(-104, Math.min(0, delta + (open ? -104 : 0))));
  };
  const handleTouchEnd = () => {
    if (touchStart.current === null) return;
    setOpen(offset < -48 || (open && offset < -20));
    setOffset(0);
    touchStart.current = null;
  };

  return (
    <div className="swipe-action-row">
      <button
        type="button"
        className="swipe-action-row__action"
        onClick={() => { setOpen(false); onAction(); }}
        disabled={!open}
        tabIndex={open ? 0 : -1}
        aria-hidden={!open}
      >
        {actionLabel}
      </button>
      <div
        className="swipe-action-row__content"
        style={{ transform: `translateX(${open ? -104 : offset}px)` }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        {children}
      </div>
    </div>
  );
}

