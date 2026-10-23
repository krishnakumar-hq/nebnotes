'use client';

import React, { useEffect, useRef } from 'react';
import katex from 'katex';

interface MathRendererProps {
  content: string;
  className?: string;
  block?: boolean;
}

/**
 * Parses simple inline markdown (bold, italic, code, line breaks) into an HTML string
 * ensuring zero raw markdown tokens leak out to the student.
 */
function renderMarkdownText(text: string): string {
  // Escape HTML entities to prevent XSS
  let html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Bold: **text** or __text__
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-nepal-navy">$1</strong>');
  html = html.replace(/__(.+?)__/g, '<strong class="font-semibold text-nepal-navy">$1</strong>');

  // Italic: *text* or _text_
  html = html.replace(/\*([^*]+?)\*/g, '<em class="italic">$1</em>');
  html = html.replace(/_([^_]+?)_/g, '<em class="italic">$1</em>');

  // Inline code: `code`
  html = html.replace(/`([^`]+?)`/g, '<code class="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-xs text-nepal-teal-dark font-medium">$1</code>');

  // Headings: ### Heading
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-base font-bold text-nepal-navy mt-3 mb-1">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-lg font-bold text-nepal-navy mt-4 mb-2">$1</h2>');

  // Bullet points: lines starting with - or *
  html = html.replace(/^\s*[-*]\s+(.*$)/gim, '<li class="ml-4 list-disc">$1</li>');

  // Line breaks
  html = html.replace(/\n\n/g, '<div class="h-2"></div>');
  html = html.replace(/\n/g, '<br/>');

  return html;
}

interface Segment {
  type: 'text' | 'inline-math' | 'block-math';
  content: string;
}

/**
 * Tokenizes content containing mixed Markdown and LaTeX delimiters:
 * $$...$$, \[...\], $...$, \(...\)
 */
function parseMathSegments(rawText: string): Segment[] {
  const segments: Segment[] = [];
  let remaining = rawText;

  while (remaining.length > 0) {
    type Candidate = { type: 'block' | 'inline'; startIdx: number; endIdx: number; math: string; leadText: string };
    const candidates: Candidate[] = [];

    // Find $$
    const dblDollarIdx = remaining.indexOf('$$');
    if (dblDollarIdx !== -1) {
      const closingIdx = remaining.indexOf('$$', dblDollarIdx + 2);
      if (closingIdx !== -1) {
        candidates.push({
          type: 'block',
          startIdx: dblDollarIdx,
          endIdx: closingIdx + 2,
          math: remaining.substring(dblDollarIdx + 2, closingIdx),
          leadText: remaining.substring(0, dblDollarIdx),
        });
      }
    }

    // Find \[
    const bracketIdx = remaining.indexOf('\\[');
    if (bracketIdx !== -1) {
      const closingBracket = remaining.indexOf('\\]', bracketIdx + 2);
      if (closingBracket !== -1) {
        candidates.push({
          type: 'block',
          startIdx: bracketIdx,
          endIdx: closingBracket + 2,
          math: remaining.substring(bracketIdx + 2, closingBracket),
          leadText: remaining.substring(0, bracketIdx),
        });
      }
    }

    // Find $ (single dollar inline, not $$)
    let sIdx = 0;
    while (sIdx < remaining.length) {
      const dollar = remaining.indexOf('$', sIdx);
      if (dollar === -1) break;
      if (remaining[dollar + 1] === '$') {
        sIdx = dollar + 2;
        continue;
      }
      // Look for closing single dollar
      let closeD = dollar + 1;
      let foundClose = -1;
      while (closeD < remaining.length) {
        if (remaining[closeD] === '$' && remaining[closeD - 1] !== '\\' && remaining[closeD + 1] !== '$') {
          foundClose = closeD;
          break;
        }
        if (remaining[closeD] === '\n') {
          break;
        }
        closeD++;
      }

      if (foundClose !== -1) {
        candidates.push({
          type: 'inline',
          startIdx: dollar,
          endIdx: foundClose + 1,
          math: remaining.substring(dollar + 1, foundClose),
          leadText: remaining.substring(0, dollar),
        });
        break;
      }
      sIdx = dollar + 1;
    }

    // Find \(
    const parenIdx = remaining.indexOf('\\(');
    if (parenIdx !== -1) {
      const closingParen = remaining.indexOf('\\)', parenIdx + 2);
      if (closingParen !== -1) {
        candidates.push({
          type: 'inline',
          startIdx: parenIdx,
          endIdx: closingParen + 2,
          math: remaining.substring(parenIdx + 2, closingParen),
          leadText: remaining.substring(0, parenIdx),
        });
      }
    }

    if (candidates.length === 0) {
      segments.push({ type: 'text', content: remaining });
      break;
    }

    candidates.sort((a, b) => a.startIdx - b.startIdx);
    const earliest = candidates[0];

    if (earliest.leadText.length > 0) {
      segments.push({ type: 'text', content: earliest.leadText });
    }

    segments.push({
      type: earliest.type === 'block' ? 'block-math' : 'inline-math',
      content: earliest.math.trim(),
    });

    remaining = remaining.substring(earliest.endIdx);
  }

  return segments;
}

export const MathRenderer: React.FC<MathRendererProps> = ({
  content,
  className = '',
  block = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = '';

    if (!content) return;

    if (block) {
      const blockDiv = document.createElement('div');
      blockDiv.className = 'katex-display math-display-wrapper';
      try {
        katex.render(content.trim(), blockDiv, {
          displayMode: true,
          throwOnError: false,
          output: 'htmlAndMathml',
          strict: false,
        });
      } catch {
        blockDiv.textContent = content;
      }
      containerRef.current.appendChild(blockDiv);
      return;
    }

    const segments = parseMathSegments(content);

    segments.forEach((seg) => {
      if (seg.type === 'text') {
        const textSpan = document.createElement('span');
        textSpan.innerHTML = renderMarkdownText(seg.content);
        containerRef.current?.appendChild(textSpan);
      } else if (seg.type === 'block-math') {
        const blockDiv = document.createElement('div');
        blockDiv.className = 'katex-display math-display-wrapper my-3';
        try {
          katex.render(seg.content, blockDiv, {
            displayMode: true,
            throwOnError: false,
            output: 'htmlAndMathml',
            strict: false,
          });
        } catch {
          blockDiv.textContent = seg.content;
        }
        containerRef.current?.appendChild(blockDiv);
      } else if (seg.type === 'inline-math') {
        const inlineSpan = document.createElement('span');
        inlineSpan.className = 'inline-katex inline-block px-0.5';
        try {
          katex.render(seg.content, inlineSpan, {
            displayMode: false,
            throwOnError: false,
            output: 'htmlAndMathml',
            strict: false,
          });
        } catch {
          inlineSpan.textContent = seg.content;
        }
        containerRef.current?.appendChild(inlineSpan);
      }
    });
  }, [content, block]);

  return (
    <div
      ref={containerRef}
      className={`math-content text-nepal-navy leading-relaxed ${className}`}
    />
  );
};
