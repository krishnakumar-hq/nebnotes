'use client';


import React, { useState } from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { AvatarFanout } from '../../components/ui/motion/AnimatedPrimitives';
import { useToast } from '../../components/ui/motion/ToastProvider';
import { useAuth } from '../../lib/authContext';
import {
  MessageSquare,
  Search,
  Filter,
  PlusCircle,
  ThumbsUp,
  ShieldCheck,
  Flag,
  CheckCircle2,
  Lock,
  ArrowLeft,
  ChevronRight,
  BookOpen,
} from 'lucide-react';

interface CommunityPost {
  id: string;
  title: string;
  question: string;
  grade: string;
  subject: string;
  authorName: string;
  authorRole: 'student' | 'verified_teacher' | 'moderator';
  createdAt: string;
  upvotes: number;
  answersCount: number;
  hasVerifiedAnswer: boolean;
  tags: string[];
}

const SAMPLE_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    title: 'How to calculate limiting reagent when both reactants have different stoichiometric ratios?',
    question:
      'In a reaction between 10g of Hydrogen and 64g of Oxygen to produce water ($2H_2 + O_2 \\rightarrow 2H_2O$), which is the limiting reagent and how much water in grams is formed? Step-by-step mole calculation needed.',
    grade: 'Grade 11',
    subject: 'Chemistry',
    authorName: 'Aayush K.',
    authorRole: 'student',
    createdAt: '2 hours ago',
    upvotes: 14,
    answersCount: 2,
    hasVerifiedAnswer: true,
    tags: ['Stoichiometry', 'Limiting Reagent', 'Unit 2'],
  },
  {
    id: 'post-2',
    title: 'Bank Reconciliation Statement: Treatment of direct debit by bank for insurance premium',
    question:
      'When preparing a BRS starting from Pass Book favorable balance, if the bank has directly paid insurance premium of NPR 5,000 as per standing instructions but not entered in cash book, should it be added or deducted?',
    grade: 'Grade 11',
    subject: 'Accountancy',
    authorName: 'Sunita S.',
    authorRole: 'student',
    createdAt: '5 hours ago',
    upvotes: 9,
    answersCount: 1,
    hasVerifiedAnswer: true,
    tags: ['BRS', 'Cash Book', 'Pass Book'],
  },
  {
    id: 'post-3',
    title: 'Confusion on Lenz\'s law direction in a solenoid when north pole approaches',
    question:
      'According to Lenz\'s law, does the induced current create an opposing north pole or south pole on the front face when the bar magnet north pole is pushed inside the coil?',
    grade: 'Grade 12',
    subject: 'Physics',
    authorName: 'Prashant T.',
    authorRole: 'student',
    createdAt: '1 day ago',
    upvotes: 21,
    answersCount: 3,
    hasVerifiedAnswer: true,
    tags: ['Electromagnetic Induction', 'Lenz Law', 'Faraday'],
  },
];

export default function CommunityPage() {
  const { user } = useAuth();
  const toast = useToast();
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [isPosting, setIsPosting] = useState<boolean>(false);
  const [title, setTitle] = useState('');
  const [question, setQuestion] = useState('');
  const [subject, setSubject] = useState('Physics');
  const [grade, setGrade] = useState('Grade 11');
  const [posts, setPosts] = useState<CommunityPost[]>(SAMPLE_POSTS);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = posts.filter((p) => {
    if (selectedSubject !== 'All' && p.subject !== selectedSubject) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.question.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !question.trim()) return;

    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      title: title.trim(),
      question: question.trim(),
      grade,
      subject,
      authorName: user?.displayName || user?.email?.split('@')[0] || 'Student',
      authorRole: 'student',
      createdAt: 'Just now',
      upvotes: 1,
      answersCount: 0,
      hasVerifiedAnswer: false,
      tags: [subject, grade],
    };

    setPosts([newPost, ...posts]);
    toast('Your question is visible in this session only; community publishing is not connected yet.', 'info');
    setTitle('');
    setQuestion('');
    setIsPosting(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-white min-h-screen">
      {/* Back to Home Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0071E3] hover:underline transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      <Breadcrumb items={[{ label: 'Student Community & Q&A' }]} />

      {/* Hero Header */}
      <div className="bg-white rounded-2xl p-7 sm:p-9 border border-[#E5E5EA] shadow-apple-sm space-y-3">
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20 uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Academic Discussion & Doubt Clearing</span>
          </span>
          <span className="text-xs text-[#86868B] hidden sm:inline">• Moderated Community</span>
          <div className="ml-auto flex items-center gap-2">
            <AvatarFanout
              label="Visible discussion contributors"
              items={filteredPosts.slice(0, 5).map((post) => ({
                label: post.authorName,
                initials: post.authorName.split(/\s+/).map((part) => part[0] || '').join('').slice(0, 2).toUpperCase(),
              }))}
            />
            <span className="hidden text-[10px] font-semibold text-[#6E6E73] sm:inline">Contributors</span>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1D1D1F] tracking-tight leading-tight">
              Ask & Resolve Academic Doubts
            </h1>
            <p className="text-[17px] sm:text-[18px] text-[#6E6E73] max-w-2xl leading-relaxed mt-1">
              Collaborate with fellow students and verified educators across Nepal. Discuss challenging numerical steps, conceptual paradoxes, and curriculum questions.
            </p>
          </div>

          <button
            onClick={() => setIsPosting(!isPosting)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-semibold text-sm shadow-apple-sm transition-all self-start sm:self-auto shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{isPosting ? 'Cancel Question' : 'Ask a Question'}</span>
          </button>
        </div>

        {/* Community Guidelines Pill */}
        <div className="p-3.5 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] text-xs text-[#6E6E73] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#2E7D32] shrink-0" />
          <span>
            Strict Academic Policy: Respectful questions only. No spam, advertisements, or exam room leaks.
          </span>
        </div>
      </div>

      {/* Ask Question Form Modal / Expandable Card */}
      {isPosting && (
        <section className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-[#0071E3] shadow-apple-card space-y-4">
          <h2 className="text-xl font-bold text-[#1D1D1F]">Post Your Academic Question</h2>
          {user ? (
            <form onSubmit={handlePostSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#1D1D1F] mb-1">Grade Level</label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#D2D2D7] bg-[#F5F5F7] font-medium"
                  >
                    <option>Grade 11</option>
                    <option>Grade 12</option>
                    <option>Grade 10 (SEE)</option>
                    <option>Grade 9</option>
                    <option>Grade 8 (BLE)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#1D1D1F] mb-1">Subject</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#D2D2D7] bg-[#F5F5F7] font-medium"
                  >
                    <option>Physics</option>
                    <option>Chemistry</option>
                    <option>Mathematics</option>
                    <option>Biology</option>
                    <option>Accountancy</option>
                    <option>Economics</option>
                    <option>Computer Science</option>
                    <option>English</option>
                    <option>Nepali</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#1D1D1F] mb-1">Question Title / Main Problem</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. How to derive the expression for time period of a simple pendulum?"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#D2D2D7] focus:border-[#0071E3] outline-none font-medium"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#1D1D1F] mb-1">Full Problem Description & What You Tried</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Provide all given numerical values, equations, and where you are getting stuck..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#D2D2D7] focus:border-[#0071E3] outline-none font-normal"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPosting(false)}
                  className="px-5 py-2.5 rounded-full border border-[#D2D2D7] text-[#6E6E73] font-semibold hover:bg-[#F5F5F7]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#0071E3] text-white font-semibold hover:bg-[#0077ED] shadow-apple-sm"
                >
                  Publish Question
                </button>
              </div>
            </form>
          ) : (
            <div className="p-6 rounded-xl bg-[#F5F5F7] text-center space-y-3">
              <Lock className="w-8 h-8 text-[#86868B] mx-auto" />
              <p className="text-sm font-semibold text-[#1D1D1F]">
                Please sign in to post questions or answers to the community.
              </p>
              <div className="flex items-center justify-center gap-3">
                <Link
                  href="/auth/login"
                  className="px-5 py-2 rounded-full bg-[#0071E3] text-white text-xs font-semibold hover:bg-[#0077ED]"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/register"
                  className="px-5 py-2 rounded-full border border-[#D2D2D7] text-[#1D1D1F] text-xs font-semibold hover:bg-white"
                >
                  Create Free Account
                </Link>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Filter Chips Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {['All', 'Physics', 'Chemistry', 'Mathematics', 'Biology', 'Accountancy', 'Economics'].map((sub) => (
            <button
              key={sub}
              onClick={() => setSelectedSubject(sub)}
              className={`px-3.5 py-1.5 rounded-full font-semibold transition-all shrink-0 ${
                selectedSubject === sub
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F] border border-[#E5E5EA]'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        {/* Quick Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#86868B]" />
          <input
            type="text"
            placeholder="Search questions or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] text-xs outline-none focus:bg-white focus:border-[#0071E3]"
          />
        </div>
      </div>

      {/* Questions Feed */}
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-2xl border border-[#E5E5EA] shadow-apple-sm p-6 sm:p-7 hover:border-[#D2D2D7] transition-all space-y-4"
          >
            <div className="flex items-center justify-between text-xs text-[#86868B]">
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-[#1D1D1F]">{post.authorName}</span>
                {post.authorRole === 'verified_teacher' && (
                  <span className="px-2 py-0.5 rounded-full bg-[#0071E3]/10 text-[#0071E3] font-bold text-[10px]">
                    Verified Teacher
                  </span>
                )}
                <span>• {post.createdAt}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] font-semibold border border-[#E5E5EA]">
                  {post.grade}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] font-semibold border border-[#E5E5EA]">
                  {post.subject}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-lg sm:text-xl font-bold text-[#1D1D1F] tracking-tight hover:text-[#0071E3] cursor-pointer transition-colors">
                {post.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#3A3A3C] leading-relaxed">
                {post.question}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#FAF8F8] text-[#6E6E73] border border-[#E5E5EA]"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E5E5EA] flex items-center justify-between text-xs">
              <div className="flex items-center space-x-4">
                <button
                  type="button"
                  onClick={() => {
                    setPosts(
                      posts.map((p) =>
                        p.id === post.id ? { ...p, upvotes: p.upvotes + 1 } : p
                      )
                    );
                  }}
                  className="flex items-center space-x-1.5 text-[#6E6E73] hover:text-[#0071E3] font-semibold transition-colors"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{post.upvotes} Upvotes</span>
                </button>

                <span className="flex items-center space-x-1 text-[#6E6E73]">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{post.answersCount} Answers</span>
                </span>

                {post.hasVerifiedAnswer && (
                  <span className="hidden sm:inline-flex items-center gap-1 text-[#2E7D32] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Answer Available</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                className="text-xs font-semibold text-[#0071E3] hover:underline"
              >
                Join Discussion →
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
