'use client';

import React, { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle, XCircle, RotateCcw, Award, ArrowRight, HelpCircle } from 'lucide-react';
import { SolvedQuestion } from '../../shared';
import { MathRenderer } from './MathRenderer';
import { analyticsTracker } from '../lib/analytics/tracker';
import { NumberOdometer } from './ui/motion/AnimatedPrimitives';

interface QuizPlayerProps {
  questions: SolvedQuestion[];
  quizTitle: string;
  assessmentId?: string;
}

export const QuizPlayer: React.FC<QuizPlayerProps> = ({ questions, quizTitle, assessmentId }) => {
  const mcqQuestions = questions.filter(
    (q) => q.type === 'mcq' && q.options && q.options.length > 0 && q.correctOptionKey
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const questionStartRef = useRef<number>(Date.now());
  const quizStartRef = useRef<number>(Date.now());
  const quizSessionIdRef = useRef<string>(`qs_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`);
  const attemptedCountRef = useRef<number>(0);

  if (mcqQuestions.length === 0) {
    return (
      <div className="p-8 text-center bg-cream-50 rounded-2xl border border-cream-200">
        <HelpCircle className="w-10 h-10 text-gray-400 mx-auto mb-2" />
        <p className="text-sm font-semibold text-nepal-navy">
          No gradeable multiple-choice questions are available here yet. Questions without a published answer key are not included in scored practice.
        </p>
      </div>
    );
  }

  const currentQ = mcqQuestions[currentIndex];

  const handleSelect = (key: string) => {
    if (isAnswered) return;
    setSelectedOption(key);
    setIsAnswered(true);

    const timeTakenMs = Math.max(0, Date.now() - questionStartRef.current);
    const isCorrect = key === currentQ.correctOptionKey;
    attemptedCountRef.current += 1;

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    analyticsTracker.trackMcqAttempt({
      questionId: currentQ.id,
      selectedOption: key,
      timeTakenMs,
      quizSessionId: quizSessionIdRef.current,
      isCorrect,
      context: {
        subjectId: currentQ.subjectId,
        unitId: currentQ.chapterId,
        lessonId: currentQ.chapterId,
        topicId: currentQ.topicTitle || currentQ.chapterId,
        gradeOrProgramme: currentQ.grade,
        educationLevel: 'school',
      },
    });
  };

  const handleNext = () => {
    if (currentIndex + 1 < mcqQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      questionStartRef.current = Date.now();
    } else {
      setQuizCompleted(true);
      const durationSeconds = Math.max(1, Math.round((Date.now() - quizStartRef.current) / 1000));
      analyticsTracker.trackQuizAttempt({
        assessmentId,
        quizTitle,
        quizSessionId: quizSessionIdRef.current,
        totalQuestions: mcqQuestions.length,
        attemptedQuestions: attemptedCountRef.current,
        skippedQuestions: Math.max(0, mcqQuestions.length - attemptedCountRef.current),
        correctAnswers: score,
        incorrectAnswers: Math.max(0, attemptedCountRef.current - score),
        durationSeconds,
        status: 'completed',
        context: {
          subjectId: mcqQuestions[0]?.subjectId,
          unitId: mcqQuestions[0]?.chapterId,
          lessonId: mcqQuestions[0]?.chapterId,
          gradeOrProgramme: mcqQuestions[0]?.grade,
          educationLevel: 'school',
        },
      });
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizCompleted(false);
    questionStartRef.current = Date.now();
    quizStartRef.current = Date.now();
    attemptedCountRef.current = 0;
    quizSessionIdRef.current = `qs_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  };

  if (quizCompleted) {
    const percentage = Math.round((score / mcqQuestions.length) * 100);
    return (
      <div className="bg-white rounded-3xl p-8 border border-cream-200 shadow-card text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-soft">
          <Award className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-nepal-navy">Quiz Completed!</h3>
        <p className="text-sm text-nepal-slate">
          You scored <span className="font-bold text-nepal-teal"><NumberOdometer value={score} className="inline-flex" /></span> out of{' '}
          <span className="font-bold"><NumberOdometer value={mcqQuestions.length} className="inline-flex" /></span> ({percentage}%)
        </p>

        <div className="w-full bg-cream-200 rounded-full h-3 overflow-hidden max-w-xs mx-auto">
          <div
            className="bg-emerald-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <p className="text-xs text-gray-500 max-w-sm mx-auto">
          {percentage >= 80
            ? 'Outstanding understanding! Your conceptual grasp of this unit is aligned with top NEB standards.'
            : percentage >= 50
            ? 'Good attempt! Review the flashcards and verified notes to strengthen formulas and definitions.'
            : 'Review the chapter step-by-step examples and try again.'}
        </p>

        <button
          onClick={handleRestart}
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-nepal-teal text-white text-xs font-semibold hover:bg-nepal-teal-dark transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Retake Quiz</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-card space-y-6">
      {/* Header and Progress Bar */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-nepal-teal">
            Practice Quiz • {quizTitle}
          </span>
          <h4 className="text-sm font-semibold text-nepal-navy mt-0.5">
            Question {currentIndex + 1} of {mcqQuestions.length}
          </h4>
        </div>
        <div className="text-xs font-bold text-nepal-slate">
          Score: <NumberOdometer value={score} className="inline-flex" /> / {currentIndex + (isAnswered ? 1 : 0)}
        </div>
      </div>

      <div className="w-full bg-cream-100 rounded-full h-2">
        <div
          className="bg-nepal-teal h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / mcqQuestions.length) * 100}%` }}
        />
      </div>

      {/* Question Statement */}
      <div key={currentQ.id} className="quiz-question-panel text-sm sm:text-base font-semibold text-nepal-navy leading-relaxed">
        <MathRenderer content={currentQ.questionText} />
      </div>

      {/* Options List */}
      <div className="space-y-2.5">
        {currentQ.options?.map((opt) => {
          const isSelected = selectedOption === opt.key;
          const isCorrect = opt.key === currentQ.correctOptionKey;

          let btnClass = 'border-cream-300 bg-cream-50/50 hover:bg-cream-100 text-nepal-navy';
          if (isAnswered) {
            if (isCorrect) {
              btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
            } else if (isSelected) {
              btnClass = 'border-rose-400 bg-rose-50 text-rose-900';
            } else {
              btnClass = 'border-cream-200 opacity-60 text-gray-500';
            }
          }

          return (
            <button
              key={opt.key}
              type="button"
              aria-label={`Option ${opt.key}: ${opt.text}`}
              aria-pressed={isSelected}
              onClick={() => handleSelect(opt.key)}
              disabled={isAnswered}
              className={`w-full text-left p-4 rounded-2xl border text-xs sm:text-sm transition-all flex items-start justify-between gap-3 ${btnClass}`}
            >
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 rounded-lg bg-white border border-cream-300 flex items-center justify-center font-bold text-xs shrink-0 text-nepal-slate">
                  {opt.key}
                </span>
                <span className="pt-0.5">
                  <MathRenderer content={opt.text} />
                </span>
              </div>
              {isAnswered && (
                <div>
                  {isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : isSelected ? (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  ) : null}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Answer Explanation Box */}
      {isAnswered && (
        <div role="status" className="p-4 rounded-2xl bg-cream-50 border border-cream-200 animate-in fade-in duration-200 space-y-2">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-nepal-teal">
            <CheckCircle className="w-4 h-4" />
            <span>Detailed Conceptual Explanation:</span>
          </div>
          <p className="text-xs text-nepal-slate leading-relaxed">
            <MathRenderer content={currentQ.mcqExplanation || currentQ.finalAnswer} />
          </p>
        </div>
      )}

      {/* Action footer */}
      {isAnswered && (
        <div className="flex justify-end pt-2">
          <button
            onClick={handleNext}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-nepal-teal text-white text-xs font-semibold hover:bg-nepal-teal-dark shadow-card transition-all"
          >
            <span>{currentIndex + 1 === mcqQuestions.length ? 'View Final Result' : 'Next Question'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
