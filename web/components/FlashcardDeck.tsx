'use client';

import React, { useState } from 'react';
import { RotateCw, ChevronLeft, ChevronRight, Lightbulb, Check } from 'lucide-react';
import { Flashcard } from '../../shared';
import { MathRenderer } from './MathRenderer';

interface FlashcardDeckProps {
  cards: Flashcard[];
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({ cards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);

  if (cards.length === 0) {
    return (
      <div className="p-8 text-center bg-cream-50 rounded-2xl border border-cream-200 text-xs text-nepal-slate">
        No flashcards available for this section yet.
      </div>
    );
  }

  const current = cards[currentIndex];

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
      <div className="flex items-center justify-between text-xs text-nepal-slate px-1">
        <span className="font-semibold uppercase tracking-wider text-nepal-teal">
          Flashcard Recall • {current.category}
        </span>
        <span className="font-bold">
          {currentIndex + 1} / {cards.length}
        </span>
      </div>

      {/* Flip Card Container */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="cursor-pointer min-h-[260px] sm:min-h-[280px] bg-white rounded-3xl p-6 sm:p-8 border-2 border-cream-200 hover:border-nepal-teal/50 shadow-card transition-all duration-300 flex flex-col justify-between relative group"
      >
        {/* Top Tag and Flip indicator */}
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cream-100 text-nepal-navy">
            {isFlipped ? 'Answer & Explanation' : 'Prompt / Question'}
          </span>
          <div className="flex items-center space-x-1 text-[11px] text-gray-400 group-hover:text-nepal-teal transition-colors">
            <RotateCw className="w-3.5 h-3.5" />
            <span>Click to flip</span>
          </div>
        </div>

        {/* Content Body */}
        <div className="py-6 text-center">
          <div className="text-base sm:text-lg font-bold text-nepal-navy leading-relaxed">
            <MathRenderer content={isFlipped ? current.back : current.front} />
          </div>

          {/* Hint section */}
          {!isFlipped && showHint && current.hint && (
            <div className="mt-4 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 text-center animate-in fade-in duration-200">
              💡 <strong>Hint:</strong> {current.hint}
            </div>
          )}
        </div>

        {/* Bottom Bar inside Card */}
        <div className="flex items-center justify-between pt-2 border-t border-cream-100 text-[11px] text-gray-400">
          {!isFlipped && current.hint ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowHint(!showHint);
              }}
              className="text-amber-700 hover:underline flex items-center gap-1 font-medium"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
            </button>
          ) : (
            <span />
          )}
          <span>Tap anywhere to reveal</span>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-center space-x-4 pt-1">
        <button
          onClick={handlePrev}
          className="p-2.5 rounded-xl border border-cream-300 bg-white hover:bg-cream-100 text-nepal-navy transition-all shadow-soft"
          title="Previous Card"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={() => setIsFlipped(!isFlipped)}
          className="px-5 py-2.5 rounded-xl bg-cream-200 hover:bg-cream-300 text-nepal-navy text-xs font-semibold transition-all"
        >
          {isFlipped ? 'Show Question' : 'Reveal Answer'}
        </button>

        <button
          onClick={handleNext}
          className="p-2.5 rounded-xl border border-cream-300 bg-white hover:bg-cream-100 text-nepal-navy transition-all shadow-soft"
          title="Next Card"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
