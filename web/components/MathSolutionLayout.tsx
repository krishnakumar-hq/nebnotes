'use client';

import React from 'react';
import { MathRenderer } from './MathRenderer';

export interface SolutionRow {
  math: string;
  explanation?: string;
}

/**
 * Splits a raw step string into coordinated mathematical working (left)
 * and concise student-friendly explanation (right).
 */
export function splitStepIntoWorkingAndExplanation(rawStep: string): SolutionRow {
  if (!rawStep) return { math: '' };

  // Normalize literal \n sequences outside LaTeX commands
  const step = rawStep
    .replace(/\\n(?!(?:eq|u|abla|ot|ewline|oindent|ormalsize)\b)/g, '\n')
    .replace(/^\*\*Step\s*\d+\s*:?\s*/i, '**')
    .trim();

  // Extract display math blocks ($$...$$ or standalone \begin{aligned}...\end{aligned})
  const mathBlocks: string[] = [];
  let explanationText = step.replace(
    /\$\$([\s\S]*?)\$\$|(\\begin\{(?:aligned|align\*?|cases)\}[\s\S]*?\\end\{(?:aligned|align\*?|cases)\})/g,
    (fullMatch, g1, g2) => {
      const inner = (g1 ?? g2 ?? '').trim();
      if (inner) {
        mathBlocks.push(`$$\n${inner}\n$$`);
      }
      return '';
    }
  );

  // Clean trailing colons or redundant whitespace in explanation
  explanationText = explanationText
    .replace(/\*\*([^*]+?):\*\*/g, '$1.')
    .replace(/\*\*([^*]+?)\*\*/g, '$1')
    .replace(/:\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (mathBlocks.length > 0) {
    return {
      math: mathBlocks.join('\n'),
      explanation: explanationText || undefined,
    };
  }

  // Fallback: if there are no display math blocks, check if the entire line is a single math expression
  const trimmed = step.trim();
  if (trimmed.startsWith('$') && trimmed.endsWith('$') && trimmed.indexOf('$', 1) === trimmed.length - 1) {
    return { math: `$$${trimmed.slice(1, -1)}$$` };
  }

  return {
    math: '',
    explanation: step.replace(/\*\*([^*]+?)\*\*/g, '$1'),
  };
}

interface MathSolutionLayoutProps {
  steps: string[];
  figure?: React.ReactNode;
  finalAnswer: string;
  formatBoxedAnswer: (ans: string) => string;
}

/**
 * Renders one continuous solution area inside a single question container:
 * - Left column (primary): line-by-line vertically aligned mathematical working
 * - Right column (supporting): aligned explanation in a restrained accent
 * - Responsive: stacks cleanly on mobile with zero horizontal overflow
 */
export const MathSolutionLayout: React.FC<MathSolutionLayoutProps> = ({
  steps,
  figure,
  finalAnswer,
  formatBoxedAnswer,
}) => {
  const rows = steps.map(splitStepIntoWorkingAndExplanation);

  return (
    <div className="pt-3 border-t border-slate-100 space-y-4 math-solution-area">
      <div className="text-sm font-bold text-slate-800">Solution</div>

      {/* Continuous mathematical working & coordinated explanations */}
      <div className="divide-y divide-slate-100/80">
        {rows.map((row, idx) => {
          const hasMath = row.math.trim().length > 0;
          const hasExplanation = Boolean(row.explanation && row.explanation.trim().length > 0);

          if (!hasMath && !hasExplanation) return null;

          // Pure explanation row (e.g. concluding remark)
          if (!hasMath && hasExplanation) {
            return (
              <div key={idx} className="py-2.5 text-sm sm:text-[15px] text-[#3A3A3C] leading-relaxed">
                <MathRenderer content={row.explanation!} />
              </div>
            );
          }

          // Pure math row without separate explanation
          if (hasMath && !hasExplanation) {
            return (
              <div key={idx} className="py-2 min-w-0 overflow-x-auto">
                <MathRenderer content={row.math} />
              </div>
            );
          }

          // Coordinated two-column row: Math on Left, Explanation on Right (stacks naturally on mobile)
          return (
            <div
              key={idx}
              className="py-2.5 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_270px] lg:grid-cols-[minmax(0,1fr)_310px] gap-2.5 md:gap-5 items-start"
            >
              <div className="min-w-0 overflow-x-auto">
                <MathRenderer content={row.math} />
              </div>
              <div className="md:border-l-2 md:border-emerald-500/35 md:pl-3.5 py-1 px-2.5 md:px-0 bg-emerald-50/45 md:bg-transparent rounded-lg md:rounded-none text-xs sm:text-[13px] text-[#424245] leading-relaxed">
                <MathRenderer content={row.explanation!} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Optional question-specific accurate figure */}
      {figure && <div className="pt-2">{figure}</div>}

      {/* Clean, clearly distinguishable final answer */}
      <div className="pt-2 flex flex-wrap items-center justify-between gap-3 bg-emerald-50/75 border border-emerald-200/70 rounded-xl px-4 py-3">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
          Answer
        </span>
        <div className="text-emerald-950 font-bold text-base sm:text-lg min-w-0 overflow-x-auto">
          <MathRenderer content={formatBoxedAnswer(finalAnswer)} />
        </div>
      </div>
    </div>
  );
};
