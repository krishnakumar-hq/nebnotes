'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCw, ChevronLeft, ChevronRight, Lightbulb, Check, RotateCcw } from 'lucide-react';
import { Flashcard } from '../../shared';
import { MathRenderer } from './MathRenderer';
import { AnimatedCheckmark, NumberOdometer } from './ui/motion/AnimatedPrimitives';

interface FlashcardDeckProps {
  cards: Flashcard[];
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({ cards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [knownCards, setKnownCards] = useState<Set<number>>(() => new Set());
  const [reviewCards, setReviewCards] = useState<Set<number>>(() => new Set());
  const prefersReducedMotion = useReducedMotion();

  if (cards.length === 0) {
    return (
      <div className="p-8 text-center bg-cream-50 rounded-2xl border border-cream-200 text-xs text-nepal-slate">
        No flashcards available for this section yet.
      </div>
    );
  }

  const current = cards[currentIndex];
  const currentStatus = knownCards.has(currentIndex)
    ? 'known'
    : reviewCards.has(currentIndex)
      ? 'review'
      : null;

  const markCard = (status: 'known' | 'review') => {
    setKnownCards((previous) => {
      const next = new Set(previous);
      if (status === 'known') next.add(currentIndex);
      else next.delete(currentIndex);
      return next;
    });
    setReviewCards((previous) => {
      const next = new Set(previous);
      if (status === 'review') next.add(currentIndex);
      else next.delete(currentIndex);
      return next;
    });
  };

  const handleNext = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  return (
    <div className="max-w-xl mx-auto space-y-4">
      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-nepal-slate px-1">
        <span className="font-semibold uppercase tracking-wider text-nepal-teal">
          Flashcard Recall • {current.category}
        </span>
        <div className="flex items-center gap-3">
          <span
            className="font-medium"
            role="status"
            aria-live="polite"
            aria-label={`${knownCards.size} known · ${reviewCards.size} to review`}
          >
            <NumberOdometer value={knownCards.size} /> known · <NumberOdometer value={reviewCards.size} /> to review
          </span>
          <span className="font-bold"><NumberOdometer value={currentIndex + 1} /> / <NumberOdometer value={cards.length} /></span>
        </div>
      </div>

      {/* Flip Card Container */}
      <motion.button
        type="button"
        onClick={() => setIsFlipped((flipped) => !flipped)}
        aria-pressed={isFlipped}
        aria-label={`${isFlipped ? 'Show question' : 'Reveal answer'}: ${current.front}`}
        className="min-h-[260px] w-full rounded-3xl border-2 border-cream-200 bg-white p-6 text-left shadow-card transition-colors hover:border-nepal-teal/50 sm:min-h-[280px] sm:p-8"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: [0.2, 0.7, 0.2, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div style={{ transform: isFlipped ? 'rotateY(180deg)' : undefined }}>
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-cream-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-nepal-navy">
              {isFlipped ? 'Answer & Explanation' : 'Prompt / Question'}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-gray-500">
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isFlipped ? 'Tap to return' : 'Tap to reveal'}</span>
            </span>
          </div>

          <div className="py-8 text-center">
            <div className="text-base font-bold leading-relaxed text-nepal-navy sm:text-lg">
              <MathRenderer content={isFlipped ? current.back : current.front} />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-cream-100 pt-3 text-[11px] text-gray-500">
            <span>{isFlipped ? 'Answer revealed' : 'Think of your answer before revealing'}</span>
            {currentStatus && isFlipped && (
              <span className="inline-flex items-center gap-1 font-semibold text-nepal-teal">
                {currentStatus === 'known' ? <AnimatedCheckmark size={15} /> : <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
                {currentStatus === 'known' ? 'Marked known' : 'Marked to review'}
              </span>
            )}
          </div>
        </div>
      </motion.button>

      {!isFlipped && current.hint && (
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setShowHint((visible) => !visible)}
            aria-expanded={showHint}
            aria-controls="flashcard-hint"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-amber-800 hover:bg-amber-50"
          >
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            {showHint ? 'Hide hint' : 'Show hint'}
          </button>
          {showHint && (
            <p id="flashcard-hint" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900" role="status">
              <strong>Hint:</strong> {current.hint}
            </p>
          )}
        </div>
      )}

      {isFlipped && (
        <div className="grid grid-cols-2 gap-3" aria-label="Flashcard recall rating">
          <button
            type="button"
            onClick={() => markCard('review')}
            aria-pressed={currentStatus === 'review'}
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
              currentStatus === 'review'
                ? 'border-amber-600 bg-amber-50 text-amber-900'
                : 'border-cream-300 bg-white text-nepal-navy hover:bg-cream-50'
            }`}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Study again
          </button>
          <button
            type="button"
            onClick={() => markCard('known')}
            aria-pressed={currentStatus === 'known'}
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
              currentStatus === 'known'
                ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                : 'border-cream-300 bg-white text-nepal-navy hover:bg-cream-50'
            }`}
          >
            {currentStatus === 'known' ? <AnimatedCheckmark size={17} /> : <Check className="h-4 w-4" aria-hidden="true" />}
            I knew this
          </button>
        </div>
      )}

      {/* Navigation Controls */}
      <div className="flex items-center justify-center gap-3 pt-1">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous flashcard"
          className="p-2.5 rounded-xl border border-cream-300 bg-white hover:bg-cream-100 text-nepal-navy transition-all shadow-soft"
          title="Previous Card"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setIsFlipped(!isFlipped)}
          className="px-5 py-2.5 rounded-xl bg-cream-200 hover:bg-cream-300 text-nepal-navy text-xs font-semibold transition-all"
        >
          {isFlipped ? 'Show Question' : 'Reveal Answer'}
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next flashcard"
          className="p-2.5 rounded-xl border border-cream-300 bg-white hover:bg-cream-100 text-nepal-navy transition-all shadow-soft"
          title="Next Card"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
