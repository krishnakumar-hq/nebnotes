'use client';

import React from 'react';
import { MathRenderer } from './MathRenderer';
import { normalizeStoredLatex } from '../lib/latexNormalization';

export interface SolutionTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface SolutionStep {
  id?: string;
  heading: string;
  explanation?: string;
  equations?: string[];
  table?: SolutionTable;
  figure?: React.ReactNode;
}

export interface WorkedSolution {
  steps: SolutionStep[];
  finalAnswer: string;
  conclusion?: string;
}

/**
 * Normalizes a display math string so it is always wrapped in $$...$$.
 */
function ensureDisplayMath(eq: string): string {
  const trimmed = eq.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('$$') && trimmed.endsWith('$$')) return trimmed;
  if (trimmed.startsWith('$') && trimmed.endsWith('$')) {
    return `$$\n${trimmed.slice(1, -1).trim()}\n$$`;
  }
  return `$$\n${trimmed}\n$$`;
}

/**
 * Converts a legacy raw step string into a structured SolutionStep:
 * - Explanation/heading on top
 * - Each display equation on its own vertical block line below
 */
export function parseRawStepToSolutionStep(rawStep: string, index: number): SolutionStep {
  const normalized = normalizeStoredLatex(
    (rawStep || '')
      .replace(/\\n(?!(?:eq|u|abla|otin|ot|ewline|oindent|ormalsize)\\b)/g, '\\n')
      .trim()
  );

  const equations: string[] = [];
  const textWithoutDisplay = normalized.replace(
    /\$\$([\s\S]*?)\$\$|\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)|(\\begin\{(?:aligned|align\*?|cases)\}[\s\S]*?\\end\{(?:aligned|align\*?|cases)\})/g,
    (_full, dollarMath, bracketMath, inlineMath, environmentMath) => {
      const inner = (dollarMath ?? bracketMath ?? inlineMath ?? environmentMath ?? '').trim();
      if (inner) equations.push(`$\n${inner}\n$`);
      return '';
    },
  );

  // Extract optional "Step N: ..." heading
  const cleanText = textWithoutDisplay
    .replace(/\*\*([^*]+?)\*\*/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const stepPrefixMatch = cleanText.match(/^(Step\s*\d+\s*:\s*[^\n]+)(?:\n([\s\S]*))?$/i);
  if (stepPrefixMatch) {
    return {
      id: `step-${index + 1}`,
      heading: stepPrefixMatch[1].trim(),
      explanation: stepPrefixMatch[2]?.trim() || undefined,
      equations: equations.length > 0 ? equations : undefined,
    };
  }

  return {
    id: `step-${index + 1}`,
    heading: cleanText || `Step ${index + 1}:`,
    equations: equations.length > 0 ? equations : undefined,
  };
}

interface MathSolutionLayoutProps {
  steps?: string[];
  structuredSteps?: SolutionStep[];
  figure?: React.ReactNode;
  finalAnswer: string;
  conclusion?: string;
  formatBoxedAnswer: (ans: string) => string;
}

/**
 * Textbook-style vertical mathematical solution renderer:
 * - Plain vertical flow (no nested cards or boxes around steps/equations)
 * - Every step shows its heading/explanation above and display equations below
 * - Real HTML tables for numerical methods
 * - Final Answer and Conclusion clearly presented at the end
 * - Always visible on initial load (no hidden/collapsible answers)
 */
export const MathSolutionLayout: React.FC<MathSolutionLayoutProps> = ({
  steps = [],
  structuredSteps,
  figure,
  finalAnswer,
  conclusion,
  formatBoxedAnswer,
}) => {
  const resolvedSteps: SolutionStep[] =
    structuredSteps && structuredSteps.length > 0
      ? structuredSteps
      : steps.map((s, idx) => parseRawStepToSolutionStep(s, idx));

  return (
    <div className="pt-3 space-y-5 math-solution-area">
      <div className="text-sm font-bold uppercase tracking-wider text-[#1D1D1F]">
        Solution:
      </div>

      <div className="space-y-5">
        {resolvedSteps.map((step, idx) => {
          const hasEqs = Boolean(step.equations && step.equations.length > 0);
          return (
            <div key={step.id || idx} className="math-solution-step space-y-2" style={{ animationDelay: `${Math.min(idx * 35, 245)}ms` }}>
              {step.heading && (
                <div className="text-sm sm:text-[15px] font-semibold text-[#1D1D1F] leading-relaxed">
                  <MathRenderer content={step.heading} />
                </div>
              )}

              {step.explanation && (
                <div className="text-sm sm:text-[15px] text-[#3A3A3C] leading-relaxed">
                  <MathRenderer content={step.explanation} />
                </div>
              )}

              {hasEqs && (
                <div className="space-y-2 pl-0 sm:pl-2">
                  {step.equations!.map((eq, eqIdx) => (
                    <div key={eqIdx} className="min-w-0 overflow-x-auto py-0.5">
                      <MathRenderer content={ensureDisplayMath(eq)} />
                    </div>
                  ))}
                </div>
              )}

              {step.table && (
                <div className="my-3 overflow-x-auto">
                  <table className="min-w-full border-collapse text-xs sm:text-sm text-[#1D1D1F]">
                    {step.table.caption && (
                      <caption className="text-left text-xs font-medium text-[#6E6E73] pb-1.5">
                        {step.table.caption}
                      </caption>
                    )}
                    <thead>
                      <tr className="border-y border-[#D2D2D7] bg-[#F5F5F7]">
                        {step.table.headers.map((h, hIdx) => (
                          <th
                            key={hIdx}
                            className={`px-3 py-2 font-semibold ${hIdx === 0 ? 'text-left' : 'text-right'}`}
                          >
                            <MathRenderer content={h} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E5EA]">
                      {step.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[#FAF8F5]">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3 py-1.5 font-mono ${cIdx === 0 ? 'text-left font-sans' : 'text-right'}`}
                            >
                              <MathRenderer content={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {step.figure && <div className="pt-2">{step.figure}</div>}
            </div>
          );
        })}
      </div>

      {figure && <div className="pt-2">{figure}</div>}

      <div className="pt-2 space-y-2">
        <div className="text-sm font-bold text-[#1D1D1F]">Final Answer:</div>
        <div className="text-[#1D1D1F] font-semibold text-base sm:text-lg min-w-0 overflow-x-auto pl-0 sm:pl-2">
          <MathRenderer content={formatBoxedAnswer(finalAnswer)} />
        </div>
      </div>

      {conclusion && (
        <div className="pt-1 text-sm sm:text-[15px] text-[#3A3A3C] leading-relaxed">
          <span className="font-bold text-[#1D1D1F] mr-1.5">Conclusion:</span>
          <MathRenderer content={conclusion} />
        </div>
      )}
    </div>
  );
};
