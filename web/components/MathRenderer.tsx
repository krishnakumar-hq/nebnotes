'use client';

import React, { useMemo } from 'react';
import katex from 'katex';

interface MathRendererProps {
  content: string;
  className?: string;
  block?: boolean;
}

/**
 * Parses markdown tables into clean responsive HTML tables
 */
function parseMarkdownTables(text: string): string {
  const lines = text.split('\n');
  const result: string[] = [];
  let inTable = false;
  let tableHeader: string[] = [];
  let tableRows: string[][] = [];

  const flushTable = () => {
    if (!inTable) return;
    let tableHtml = '<div class="overflow-x-auto my-4 rounded-xl border border-[#9aaeb5] bg-white shadow-xs"><table class="w-full text-sm text-left border-collapse border border-[#9aaeb5] chemistry-grid-table min-w-[500px]">';
    const renderCell = (cell: string) => {
      let rendered = cell.replace(/\$([^$]+)\$/g, (_match, formula: string) => {
        try {
          return `<span class="inline-katex inline-block whitespace-nowrap">${katex.renderToString(formula, { throwOnError: false, output: 'html' })}</span>`;
        } catch {
          return formula;
        }
      });
      rendered = rendered.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      rendered = rendered.replace(/&lt;br\s*\/?&gt;/gi, '<br/>');
      rendered = rendered.replace(/&lt;sub&gt;(.*?)&lt;\/sub&gt;/gi, '<sub>$1</sub>');
      rendered = rendered.replace(/&lt;sup&gt;(.*?)&lt;\/sup&gt;/gi, '<sup>$1</sup>');
      return rendered;
    };
    if (tableHeader.length > 0) {
      tableHtml += '<thead class="bg-slate-100/90 text-slate-900 text-xs sm:text-sm font-bold"><tr>';
      tableHeader.forEach((h) => {
        tableHtml += `<th scope="col" class="px-4 py-2.5 font-bold text-slate-900 border border-[#9aaeb5] bg-slate-100/90">${renderCell(h)}</th>`;
      });
      tableHtml += '</tr></thead>';
    }
    tableHtml += '<tbody class="bg-white text-slate-800">';
    tableRows.forEach((row) => {
      tableHtml += '<tr class="hover:bg-slate-50/70 transition-colors">';
      row.forEach((cell) => {
        tableHtml += `<td class="px-4 py-2.5 text-xs sm:text-sm border border-[#9aaeb5]">${renderCell(cell)}</td>`;
      });
      tableHtml += '</tr>';
    });
    tableHtml += '</tbody></table></div>';
    result.push(tableHtml);
    inTable = false;
    tableHeader = [];
    tableRows = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('|') && line.endsWith('|')) {
      const cells = line
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());

      const isSeparator = cells.every((c) => /^:?-+:?$/.test(c));

      if (!inTable) {
        if (i + 1 < lines.length) {
          const nextLine = lines[i + 1].trim();
          if (nextLine.startsWith('|') && nextLine.endsWith('|')) {
            const nextCells = nextLine.slice(1, -1).split('|').map((c) => c.trim());
            if (nextCells.every((c) => /^:?-+:?$/.test(c))) {
              inTable = true;
              tableHeader = cells;
              tableRows = [];
              i++; // skip separator line
              continue;
            }
          }
        }
      } else {
        if (isSeparator) continue;
        tableRows.push(cells);
        continue;
      }
    }

    if (inTable) {
      flushTable();
    }

    result.push(lines[i]);
  }

  if (inTable) {
    flushTable();
  }

  return result.join('\n');
}

/**
 * Parses simple inline markdown (bold, italic, code, line breaks, tables) into an HTML string
 * ensuring zero raw markdown tokens leak out to the student.
 */
function renderMarkdownText(text: string): string {
  // Escape HTML entities to prevent XSS
  let html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Format chemical reaction arrows outside math blocks
  html = html.replace(/\s+-&gt;\s+/g, ' &rarr; ');
  html = html.replace(/\s+&lt;=&gt;\s+|\s+⇌\s+/g, ' &#8652; ');

  // Headings: #### down to # (parsed before bold/italic)
  const headingId = (title: string) => `lesson-${title.toLowerCase().replace(/&amp;/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
  html = html.replace(/^####\s+(.*$)/gim, (_match, title: string) => `<h4 id="${headingId(title)}" class="text-sm sm:text-base font-bold text-[#1D1D1F] mt-3 mb-1">${title}</h4>`);
  html = html.replace(/^###\s+(.*$)/gim, (_match, title: string) => `<h3 id="${headingId(title)}" class="text-base sm:text-lg font-bold text-[#1D1D1F] mt-3.5 mb-1.5">${title}</h3>`);
  html = html.replace(/^##\s+(.*$)/gim, (_match, title: string) => `<h2 id="${headingId(title)}" class="text-lg sm:text-xl font-bold text-[#1D1D1F] mt-4 mb-2 scroll-mt-24">${title}</h2>`);
  html = html.replace(/^#\s+(.*$)/gim, '<h1 class="text-xl sm:text-2xl font-bold text-[#1D1D1F] mt-5 mb-2.5">$1</h1>');

  // Blockquotes: > Quote (escaped to &gt;)
  html = html.replace(/^&gt;\s+(.*$)/gim, '<blockquote class="border-l-4 border-[#0071E3] pl-4 py-1 my-2 bg-[#F5F5F7] rounded-r-xl text-[#424245] italic">$1</blockquote>');

  // Horizontal rules: --- or ***
  html = html.replace(/^(?:---|___|\*\*\*)\s*$/gim, '<hr class="my-4 border-[#E5E5EA]" />');

  // Bold: **text** or __text__
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-[#1D1D1F]">$1</strong>');
  html = html.replace(/__(.+?)__/g, '<strong class="font-semibold text-[#1D1D1F]">$1</strong>');

  // Italic: *text* or _text_
  html = html.replace(/\*([^*]+?)\*/g, '<em class="italic">$1</em>');
  html = html.replace(/_([^_]+?)_/g, '<em class="italic">$1</em>');

  // Inline code: `code`
  html = html.replace(/`([^`]+?)`/g, '<code class="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-xs text-[#0071E3] font-medium">$1</code>');

  // Same-page links provide working lesson table-of-contents navigation.
  html = html.replace(/\[([^\]]+)\]\(#([a-z0-9-]+)\)/gi, '<a href="#$2" class="text-emerald-800 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-950">$1</a>');

  // Bullet points: lines starting with - or * or •
  html = html.replace(/^\s*[-*•]\s+(.*$)/gim, '<li class="ml-4 list-disc text-[#1D1D1F]">$1</li>');

  // Numbered lists: 1. 2. etc
  html = html.replace(/^\s*(\d+)\.\s+(.*$)/gim, '<li class="ml-4 list-decimal text-[#1D1D1F]"><span class="font-semibold">$1.</span> $2</li>');

  // Parse Markdown Tables before replacing line breaks
  html = parseMarkdownTables(html);

  // Line breaks (ignore empty divs inside table html)
  html = html.replace(/\n\n/g, '<div class="h-2.5"></div>');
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
 * Also catches unescaped LaTeX commands (\mathrm{...}, \beta^-, etc.)
 */
function parseMathSegments(rawText: string): Segment[] {
  const segments: Segment[] = [];
  let remaining = rawText;

  while (remaining.length > 0) {
    type Candidate = { type: 'block' | 'inline'; startIdx: number; endIdx: number; math: string; leadText: string };
    const candidates: Candidate[] = [];
    const lineAt = (index: number) => remaining.slice(0, index).split('\n').pop()?.trim() ?? '';
    const isTableMath = (index: number) => lineAt(index).startsWith('|') && lineAt(index).endsWith('|');

    // Find $$
    const rawDblDollarIdx = remaining.indexOf('$$');
    const dblDollarIdx = rawDblDollarIdx !== -1 && !isTableMath(rawDblDollarIdx) ? rawDblDollarIdx : -1;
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
    const rawBracketIdx = remaining.indexOf('\\[');
    const bracketIdx = rawBracketIdx !== -1 && !isTableMath(rawBracketIdx) ? rawBracketIdx : -1;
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
      if (isTableMath(dollar)) {
        const lineEnd = remaining.indexOf('\n', dollar);
        sIdx = lineEnd === -1 ? remaining.length : lineEnd + 1;
        continue;
      }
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

    // Find unescaped standalone LaTeX patterns in chemistry/physics (e.g. \beta^-, \mathrm{...}, {}_1^3\mathrm{H})
    const unescapedRegex = /(?:\\(?:d?frac)\s*\{[^{}]*\}\s*\{[^{}]*\}|\\sqrt(?:\[[^\]]*\])?\{[^{}]*\}|\\mathrm\{[^{}]+\}|\{\}_\d\^\d\\mathrm\{[^{}]+\}|\^\{\d+\}_\{\d+\}\\mathrm\{[^{}]+\}|\\beta\^-(?:\[\w+\])?|\\Delta\s*[A-Za-z]+|\\rightarrow|\\rightleftharpoons)/;
    const unescapedMatch = remaining.match(unescapedRegex);
    if (unescapedMatch && unescapedMatch.index !== undefined) {
      candidates.push({
        type: 'inline',
        startIdx: unescapedMatch.index,
        endIdx: unescapedMatch.index + unescapedMatch[0].length,
        math: unescapedMatch[0],
        leadText: remaining.substring(0, unescapedMatch.index),
      });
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

function cleanMath(str: string): string {
  let s = str.trim();
  // Restore accidental JS escape control characters
  s = s.replace(/[\u0008]egin/g, '\\begin');
  s = s.replace(/[\u0008]ullet/g, '\\bullet');
  s = s.replace(/[\u0008]eta/g, '\\beta');
  s = s.replace(/[\u000c]rac/g, '\\frac');
  s = s.replace(/[\u0009]ext/g, '\\text');
  // Fix unescaped percentage signs in math (e.g. 1% HgSO4 -> 1\% HgSO4)
  s = s.replace(/(?<!\\)%/g, '\\%');
  // Fix double escaped superscript circles or bullets
  s = s.replace(/\^\\\\circ/g, '^{\\circ}');
  s = s.replace(/\^\\circ/g, '^{\\circ}');
  s = s.replace(/\^\\\\bullet/g, '^{\\bullet}');
  s = s.replace(/\^\\bullet/g, '^{\\bullet}');
  // If \begin{aligned} was used, ensure it is safely unpacked
  s = s.replace(/\\begin\{aligned\}([\s\S]*?)\\end\{aligned\}/g, (_m, inner) => inner.trim());
  return s;
}

function safeKatexRender(math: string, displayMode: boolean): string {
  const cleaned = cleanMath(math);
  try {
    return katex.renderToString(cleaned, {
      displayMode,
      throwOnError: false,
      output: 'htmlAndMathml',
      strict: false,
    });
  } catch {
    const fallbackText = cleaned
      .replace(/\\mathrm\{([^{}]+)\}/g, '$1')
      .replace(/\\text\{([^{}]+)\}/g, '$1')
      .replace(/\\[a-zA-Z]+/g, ' ')
      .replace(/[{}\\]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return displayMode
      ? `<div class="katex-display math-display-wrapper my-3 font-medium">${fallbackText}</div>`
      : `<span class="inline-katex inline-block px-0.5 font-medium">${fallbackText}</span>`;
  }
}

function renderMathToString(content: string, block: boolean = false): string {
  if (!content) return '';

  if (block) {
    return `<div class="katex-display math-display-wrapper">${safeKatexRender(content, true)}</div>`;
  }

  const segments = parseMathSegments(content);
  return segments
    .map((seg) => {
      if (seg.type === 'text') {
        return `<span>${renderMarkdownText(seg.content)}</span>`;
      } else if (seg.type === 'block-math') {
        return `<div class="katex-display math-display-wrapper my-3">${safeKatexRender(seg.content, true)}</div>`;
      } else if (seg.type === 'inline-math') {
        return `<span class="inline-katex inline-block px-0.5">${safeKatexRender(seg.content, false)}</span>`;
      }
      return '';
    })
    .join('');
}

export const MathRenderer: React.FC<MathRendererProps> = ({
  content,
  className = '',
  block = false,
}) => {
  const renderedHtml = useMemo(() => renderMathToString(content || '', block), [content, block]);

  return (
    <div
      className={`math-content text-[#1D1D1F] leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
};
