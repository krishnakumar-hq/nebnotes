'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { dataStore } from '../lib/dataStore';
import { useAuth } from '../lib/authContext';
import { analyticsTracker } from '../lib/analytics/tracker';

interface ChapterProgressTrackerProps {
  chapterId: string;
  subjectId: string;
}

export const ChapterProgressTracker: React.FC<ChapterProgressTrackerProps> = ({
  chapterId,
  subjectId,
}) => {
  const { user, recordStudyActivity } = useAuth();
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const progress = dataStore.getProgress();
    setCompleted(Boolean(progress[chapterId]?.notesRead));
  }, [chapterId]);

  const handleToggle = () => {
    const newState = dataStore.toggleChapterCompleted(chapterId, subjectId);
    setCompleted(newState);

    if (newState) {
      analyticsTracker.trackEvent('lesson_completed', {
        progressPercent: 100,
        immediate: true,
        context: {
          subjectId,
          unitId: chapterId,
          lessonId: chapterId,
          educationLevel: 'school',
        },
      });
    } else {
      analyticsTracker.trackEvent('lesson_uncompleted', {
        progressPercent: 0,
        immediate: true,
        context: {
          subjectId,
          unitId: chapterId,
          lessonId: chapterId,
          educationLevel: 'school',
        },
      });
    }

    if (newState && user) {
      recordStudyActivity().catch((err) => {
        console.warn('Could not update study streak on chapter complete:', err);
      });
    }
  };

  return (
    <button
      onClick={handleToggle}
      className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
        completed
          ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
          : 'bg-white border-cream-300 text-nepal-slate hover:bg-cream-100'
      }`}
      title={completed ? 'Mark as In Progress' : 'Mark Chapter Completed'}
    >
      {completed ? (
        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
      ) : (
        <Circle className="w-4 h-4 text-gray-400" />
      )}
      <span>{completed ? 'Chapter Completed' : 'Mark Completed'}</span>
    </button>
  );
};
