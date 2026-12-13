'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '../lib/authContext';
import { ActiveStudyTimer } from '../lib/analytics/activeTimer';
import { analyticsTracker } from '../lib/analytics/tracker';
import { trackAnalyticsEvent } from '../lib/consent';

export const AnalyticsTrackerProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user } = useAuth();
  const pathname = usePathname();
  const timerRef = useRef<ActiveStudyTimer | null>(null);
  const reachedMilestonesRef = useRef<Set<number>>(new Set());
  const userRef = useRef(user);
  userRef.current = user;

  useEffect(() => {
    analyticsTracker.init(async () => {
      if (!userRef.current) return null;
      try {
        return await userRef.current.getIdToken();
      } catch {
        return null;
      }
    });
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const timer = new ActiveStudyTimer({
      idleThresholdMs: 60_000,
      isVisible: document.visibilityState === 'visible',
      isFocused: typeof document.hasFocus === 'function' ? document.hasFocus() : true,
    });
    timerRef.current = timer;

    const onVisibility = () => {
      if (analyticsTracker.isOptedOut()) {
        timer.setVisibility(false);
        return;
      }
      const visible = document.visibilityState === 'visible';
      timer.setVisibility(visible);
      if (!visible) {
        const secs = timer.consumeAccumulatedSeconds();
        if (secs > 0) {
          analyticsTracker.trackEvent('study_time_ping', { durationSeconds: secs });
        }
        void analyticsTracker.flush(true);
      }
    };

    const onFocus = () => {
      if (analyticsTracker.isOptedOut()) return;
      timer.setFocus(true);
    };
    const onBlur = () => {
      timer.setFocus(false);
      if (analyticsTracker.isOptedOut()) {
        timer.consumeAccumulatedSeconds();
        return;
      }
      const secs = timer.consumeAccumulatedSeconds();
      if (secs > 0) {
        analyticsTracker.trackEvent('study_time_ping', { durationSeconds: secs });
      }
    };

    const onInteraction = () => {
      if (analyticsTracker.isOptedOut()) return;
      timer.recordInteraction();
    };

    const onPageHide = () => {
      if (analyticsTracker.isOptedOut()) {
        timer.consumeAccumulatedSeconds();
        return;
      }
      const secs = timer.consumeAccumulatedSeconds();
      if (secs > 0) {
        analyticsTracker.trackEvent('study_time_ping', { durationSeconds: secs });
      }
      void analyticsTracker.flush(true);
    };

    const onScroll = () => {
      if (analyticsTracker.isOptedOut()) return;
      timer.recordInteraction();
      const ctx = analyticsTracker.getCurrentContext();
      if (!ctx.lessonId && !ctx.subjectId) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.round((window.scrollY / maxScroll) * 100));
      for (const milestone of [25, 50, 75]) {
        if (pct >= milestone && !reachedMilestonesRef.current.has(milestone)) {
          reachedMilestonesRef.current.add(milestone);
          analyticsTracker.trackEvent('lesson_milestone', {
            progressPercent: milestone,
          });
        }
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('focus', onFocus);
    window.addEventListener('blur', onBlur);
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('pointerdown', onInteraction, { passive: true });
    window.addEventListener('keydown', onInteraction, { passive: true });
    window.addEventListener('touchstart', onInteraction, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const interval = setInterval(() => {
      if (analyticsTracker.isOptedOut()) {
        timer.consumeAccumulatedSeconds();
        return;
      }
      const secs = timer.consumeAccumulatedSeconds();
      if (secs > 0) {
        analyticsTracker.trackEvent('study_time_ping', { durationSeconds: secs });
      }
      void analyticsTracker.flush();
    }, 30_000);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('pointerdown', onInteraction);
      window.removeEventListener('keydown', onInteraction);
      window.removeEventListener('touchstart', onInteraction);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Track route navigation & curriculum context transitions
  useEffect(() => {
    if (!pathname) return;
    reachedMilestonesRef.current = new Set();

    if (analyticsTracker.isOptedOut()) {
      timerRef.current?.consumeAccumulatedSeconds();
      return;
    }

    if (timerRef.current) {
      const secs = timerRef.current.consumeAccumulatedSeconds();
      if (secs > 0) {
        analyticsTracker.trackEvent('study_time_ping', { durationSeconds: secs });
      }
    }

    const ctx = analyticsTracker.getCurrentContext();
    analyticsTracker.trackEvent('page_view', { context: ctx });
    if (pathname === '/dashboard') {
      trackAnalyticsEvent('student_dashboard_view');
    } else if (ctx.lessonId || ctx.subjectId || ctx.educationLevel === 'bachelors') {
      trackAnalyticsEvent('educational_resource_view', {
        education_level: ctx.educationLevel,
        page_path: pathname,
      });
    }

    if (pathname === '/dashboard') {
      analyticsTracker.trackEvent('dashboard_opened', { context: ctx });
    } else if (ctx.lessonId) {
      analyticsTracker.trackEvent('lesson_opened', { context: ctx });
    } else if (ctx.subjectId) {
      analyticsTracker.trackEvent('subject_opened', { context: ctx });
    } else if (ctx.educationLevel === 'bachelors' && ctx.semester) {
      analyticsTracker.trackEvent('semester_visited', { context: ctx });
    } else if (ctx.educationLevel === 'school' && ctx.gradeOrProgramme !== 'general') {
      analyticsTracker.trackEvent('grade_visited', { context: ctx });
    }
  }, [pathname]);

  return <>{children}</>;
};
