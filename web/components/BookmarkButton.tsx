'use client';

import React, { useState, useEffect } from 'react';
import { Bookmark } from 'lucide-react';
import { dataStore } from '../lib/dataStore';
import { ResourceCategory } from '../../shared';
import { analyticsTracker } from '../lib/analytics/tracker';
import { useToast } from './ui/motion/ToastProvider';

interface BookmarkButtonProps {
  resourceId: string;
  resourceType: ResourceCategory;
  title: string;
  subjectId: string;
  chapterId?: string;
  className?: string;
}

export const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  resourceId,
  resourceType,
  title,
  subjectId,
  chapterId,
  className = '',
}) => {
  const [isSaved, setIsSaved] = useState(false);
  const [animating, setAnimating] = useState(false);
  const toast = useToast();

  useEffect(() => {
    setIsSaved(dataStore.isBookmarked(resourceId));
  }, [resourceId]);

  const handleToggle = () => {
    setAnimating(true);
    const newState = dataStore.toggleBookmark({
      resourceId,
      resourceType,
      title,
      subjectId,
      chapterId,
    });
    setIsSaved(newState);
    toast(newState ? `Saved "${title}" for revision.` : `Removed "${title}" from saved items.`, 'success');
    if (newState) {
      analyticsTracker.trackEvent('lesson_bookmarked', {
        immediate: true,
        context: {
          subjectId,
          unitId: chapterId ?? null,
          lessonId: chapterId ?? null,
          resourceId,
        },
      });
    } else {
      analyticsTracker.trackEvent('lesson_unbookmarked', {
        immediate: true,
        context: {
          subjectId,
          unitId: chapterId ?? null,
          lessonId: chapterId ?? null,
          resourceId,
        },
      });
    }
    setTimeout(() => setAnimating(false), 300);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isSaved}
      className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
        isSaved
          ? 'bg-nepal-teal-soft border-nepal-teal/30 text-nepal-teal'
          : 'bg-white border-cream-300 text-nepal-slate hover:bg-cream-100'
      } ${animating ? 'scale-110' : 'scale-100'} ${className}`}
      title={isSaved ? 'Remove from Saved Study List' : 'Save for Revision'}
    >
      <Bookmark
        className={`w-3.5 h-3.5 transition-transform ${isSaved ? 'fill-nepal-teal text-nepal-teal' : 'text-nepal-slate'}`}
      />
      <span>{isSaved ? 'Saved' : 'Bookmark'}</span>
    </button>
  );
};
