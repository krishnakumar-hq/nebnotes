'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { useAuth } from '../../lib/authContext';
import { getActiveStreakCount } from '../../lib/studyStreak';
import { dataStore } from '../../lib/dataStore';
import { UserBookmark, UserStudyProgress } from '../../../shared';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Flame,
  Award,
  BookOpen,
  ArrowRight,
  Trash2,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';

export default function StudentDashboardPage() {
  const { user, profile } = useAuth();
  const [bookmarks, setBookmarks] = useState<UserBookmark[]>([]);
  const [progress, setProgress] = useState<Record<string, UserStudyProgress>>({});
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(45);

  const realStreak = getActiveStreakCount(profile?.streak);

  useEffect(() => {
    setBookmarks(dataStore.getBookmarks());
    setProgress(dataStore.getProgress());
  }, []);

  const completedChaptersCount = Object.values(progress).filter((p) => p.notesRead).length;

  const handleRemoveBookmark = (resourceId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dataStore.toggleBookmark({
      resourceId,
      resourceType: 'notes',
      title: '',
      subjectId: '',
    });
    setBookmarks(dataStore.getBookmarks());
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Personal Study Dashboard' }]} />

      {/* Unverified Email Warning Banner */}
      {user && !user.emailVerified && (
        <div className="bg-amber-50 border border-amber-200 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-900 shadow-soft">
          <div className="flex items-start sm:items-center space-x-3">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <span className="font-bold">Email Unverified: </span>
              <span>Your student account email ({user.email}) has not been verified yet.</span>
            </div>
          </div>
          <Link
            href="/auth/verify-email"
            className="inline-flex items-center space-x-1.5 font-bold text-[#0071E3] hover:underline shrink-0"
          >
            <span>Verify or Check Status</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Profile & Streak Overview */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
              Student Workspace
            </span>
            <span className="text-xs text-gray-400 font-medium">
              Class {profile?.preferences?.targetGrade || '12'}
              {profile?.preferences?.targetStream && profile.preferences.targetStream !== 'general'
                ? ` • ${profile.preferences.targetStream.charAt(0).toUpperCase() + profile.preferences.targetStream.slice(1)} Stream`
                : ''}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
            Welcome back, {profile?.displayName || user?.displayName || 'Student'}
          </h1>
          <p className="text-xs sm:text-sm text-nepal-slate">
            Track your chapter milestones, saved questions, and revision priorities for Class {profile?.preferences?.targetGrade || '12'}.
          </p>
        </div>

        {/* Stats Pill */}
        <div className="flex items-center gap-4 bg-cream-50 p-4 rounded-2xl border border-cream-200 shrink-0">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 text-amber-500 font-bold text-lg">
              <Flame className="w-5 h-5 fill-amber-500" />
              <span>{realStreak}</span>
            </div>
            <span className="text-[10px] text-gray-400 uppercase font-semibold">
              {realStreak === 0 ? 'Start Streak' : `${realStreak}-Day Streak`}
            </span>
          </div>
          <div className="w-px h-8 bg-cream-300" />
          <div className="text-center">
            <div className="text-nepal-teal font-bold text-lg">
              {completedChaptersCount}
            </div>
            <span className="text-[10px] text-gray-400 uppercase font-semibold">
              Units Mastered
            </span>
          </div>
          <div className="w-px h-8 bg-cream-300" />
          <div className="text-center">
            <div className="text-nepal-navy font-bold text-lg">
              {bookmarks.length}
            </div>
            <span className="text-[10px] text-gray-400 uppercase font-semibold">
              Saved Items
            </span>
          </div>
        </div>
      </div>

      {/* Bookmarked Questions & Resources */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-nepal-navy flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-nepal-teal fill-nepal-teal" />
            <span>Saved Questions & Revision Notes ({bookmarks.length})</span>
          </h2>
          <span className="text-xs text-gray-400">
            Click to reopen saved item
          </span>
        </div>

        {bookmarks.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-cream-200 text-center space-y-3">
            <Bookmark className="w-10 h-10 text-gray-300 mx-auto" />
            <h4 className="text-sm font-semibold text-nepal-navy">
              No saved study items yet
            </h4>
            <p className="text-xs text-nepal-slate max-w-sm mx-auto">
              Tap the Bookmark button while studying any chapter note, numerical solution, or assignment to save it for quick pre-exam review.
            </p>
            <Link
              href="/subjects"
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-nepal-teal text-white text-xs font-semibold hover:bg-nepal-teal-dark"
            >
              <span>Explore Curriculum Notes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {bookmarks.map((bm) => (
              <div
                key={bm.id}
                className="bg-white rounded-2xl p-4 border border-cream-200 shadow-soft hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cream-100 text-nepal-slate uppercase">
                      {bm.resourceType.replace('_', ' ')}
                    </span>
                    <button
                      onClick={(e) => handleRemoveBookmark(bm.resourceId, e)}
                      className="text-gray-400 hover:text-rose-500 p-1"
                      title="Remove Bookmark"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-nepal-navy line-clamp-2">
                    {bm.title}
                  </h4>
                  <span className="text-[10px] text-gray-400 block">
                    Saved on {new Date(bm.savedAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="pt-3 mt-3 border-t border-cream-100 flex justify-end">
                  <Link
                    href={
                      bm.resourceType === 'notes' && bm.chapterId
                        ? `/subjects/${bm.subjectId}/chapters/${bm.chapterId}`
                        : `/${bm.resourceType.replace('_', '-')}`
                    }
                    className="text-xs font-bold text-nepal-teal hover:underline flex items-center gap-1"
                  >
                    <span>Open Resource</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Completed Chapters Matrix */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-nepal-navy flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Chapter Progress Checklist</span>
        </h2>

        {completedChaptersCount === 0 ? (
          <div className="p-6 bg-cream-50 rounded-2xl border border-cream-200 text-xs text-nepal-slate">
            You haven&apos;t marked any chapters as completed yet. As you finish reading units, toggle the &apos;Mark Completed&apos; badge at the top of the note to see your progress here!
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-5 border border-cream-200 shadow-soft space-y-2">
            {Object.entries(progress)
              .filter(([_, p]) => p.notesRead)
              .map(([chapId, p]) => {
                const chap = dataStore.getChapterById(chapId);
                const sub = dataStore.getSubjectById(p.subjectId);
                return (
                  <div
                    key={chapId}
                    className="flex items-center justify-between p-3 rounded-xl bg-cream-50/70 border border-cream-200 text-xs"
                  >
                    <div>
                      <span className="font-bold text-nepal-navy block">
                        {chap?.title || chapId}
                      </span>
                      <span className="text-gray-400 text-[11px]">
                        {sub?.name} • Unit {chap?.number || 1}
                      </span>
                    </div>
                    <span className="text-emerald-700 font-bold flex items-center gap-1 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Completed
                    </span>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}
