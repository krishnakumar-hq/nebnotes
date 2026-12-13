'use client';

import React, { useMemo } from 'react';
import katex from 'katex';
import { escapeHtml } from '../lib/securityUtils';
import { normalizeLatexBackslashes } from '../lib/normalizeLatex';

interface MathRendererProps {
  content?: string;
  math?: string;
  className?: string;
  block?: boolean;
  inline?: boolean;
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
          return `<span class="inline-katex inline-block whitespace-nowrap">${katex.renderToString(formula, { throwOnError: false, output: 'html', trust: false, maxSize: 500, maxExpand: 1000 })}</span>`;
        } catch {
          return escapeHtml(formula);
        }
      });
      rendered = rendered.replace(/\\\*/g, '&#42;').replace(/\\_/g, '&#95;');
      rendered = rendered.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
      rendered = rendered.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      rendered = rendered.replace(/\*([^*]+?)\*/g, '<em>$1</em>');
      rendered = rendered.replace(/`([^`]+?)`/g, '<code class="px-1 py-0.5 rounded bg-slate-100 font-mono text-xs text-[#0071E3]">$1</code>');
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

  // Render only repository-hosted educational images. External image URLs and
  // arbitrary HTML are intentionally not accepted from lesson Markdown.
  html = html.replace(/!\[([^\]\n]*)\]\((\/images\/(?:notes|csit)\/[A-Za-z0-9._/-]+)\)/g, (_match, rawAlt: string, src: string) => {
    if (src.includes('..') || src.includes('//')) return _match;
    const alt = rawAlt.replace(/\"/g, '&quot;').replace(/'/g, '&#39;');
    return '<figure class="my-5 w-full"><img src="' + src + '" alt="' + alt + '" loading="lazy" decoding="async" class="mx-auto block h-auto max-h-[560px] max-w-full rounded-xl object-contain" /></figure>';
  });

  // Only allow the editor's strict YouTube/Vimeo token. Never render arbitrary iframe or HTML from lesson text.
  html = html.replace(
    /@\[(?:video)\]\((https:\/\/(?:www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}|youtu\.be\/[A-Za-z0-9_-]{11}|vimeo\.com\/[0-9]{1,20}))\)/g,
    (_match, videoUrl: string) =>
      '<div class="my-4"><a href="' + videoUrl + '" target="_blank" rel="noopener noreferrer" aria-label="Open educational video in a new tab" class="inline-flex items-center gap-2 rounded-xl border border-[#D8E4DA] bg-[#F5F9F5] px-4 py-3 font-semibold text-[#176B36] underline underline-offset-2 hover:bg-[#EAF3EA]">▶ Watch educational video <span class="text-xs font-normal text-[#5B6B5E]">(opens in a new tab)</span></a></div>'
  );

  const inlineCode: string[] = [];
  html = html.replace(/`([^`\n]+?)`/g, (_match, code: string) => {
    const marker = `\uE000INLINECODE${inlineCode.length}END\uE001`;
    inlineCode.push(
      `<code class="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-xs text-[#0071E3] font-medium">${code}</code>`
    );
    return marker;
  });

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

  // Protect escaped markdown characters (e.g. \* in grammar ungrammaticality markers)
  html = html.replace(/\\\*/g, '&#42;').replace(/\\_/g, '&#95;');

  // Bullet points: lines starting with - or * or • (parse BEFORE italic so '* item' never collides with *italic*)
  html = html.replace(/^\s*[-*•]\s+(.*$)/gim, '<li class="ml-4 list-disc text-[#1D1D1F]">$1</li>');

  // Numbered lists: 1. 2. etc
  html = html.replace(/^\s*(\d+)\.\s+(.*$)/gim, '<li class="ml-4 list-decimal text-[#1D1D1F]"><span class="font-semibold">$1.</span> $2</li>');

  // Bold + Italic: ***text*** (standalone)
  html = html.replace(/(?<!\*)\*\*\*([^*\n]+?)\*\*\*(?!\*)/g, '<strong class="font-semibold text-[#1D1D1F]"><em class="italic">$1</em></strong>');

  // Bold: **text** or __text__ (within a line so unclosed ** never swallows paragraphs)
  html = html.replace(/\*\*([^\n]+?)\*\*/g, '<strong class="font-semibold text-[#1D1D1F]">$1</strong>');
  html = html.replace(/__([^\n]+?)__/g, '<strong class="font-semibold text-[#1D1D1F]">$1</strong>');

  // Italic: *text* or _text_ (within a line; _text_ respects word boundaries)
  html = html.replace(/\*([^*\n]+?)\*/g, '<em class="italic">$1</em>');
  html = html.replace(/(?<![a-zA-Z0-9])_([^_\n]+?)_(?![a-zA-Z0-9])/g, '<em class="italic">$1</em>');

  // Same-page links provide working lesson table-of-contents navigation.
  html = html.replace(/\[([^\]]+)\]\(#([a-z0-9-]+)\)/gi, '<a href="#$2" class="text-emerald-800 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-950">$1</a>');

  // Parse Markdown Tables before replacing line breaks
  html = parseMarkdownTables(html);

  // Line breaks (ignore empty divs inside table html)
  html = html.replace(/\n\n/g, '<div class="h-2.5"></div>');
  html = html.replace(/\n/g, '<br/>');

  return inlineCode.reduce(
    (rendered, code, index) => rendered.split(`\uE000INLINECODE${index}END\uE001`).join(code),
    html
  );
}

function findBackslashDelimiter(
  text: string,
  delimiter: '[' | ']' | '(' | ')',
  from = 0,
): { start: number; end: number } | null {
  let cursor = from;
  while (cursor < text.length) {
    const start = text.indexOf('\\', cursor);
    if (start === -1) return null;
    let end = start;
    while (end < text.length && text[end] === '\\') end++;
    if (text[end] === delimiter) {
      const after = text.slice(end);
      // A TeX row-spacing argument (\\[8pt]) is not a display-math opener.
      if (!(delimiter === '[' && /^\[[0-9.]+(?:pt|em|px|ex|mm|cm)\]/.test(after))) {
        return { start, end: end + 1 };
      }
    }
    cursor = end + 1;
  }
  return null;
}

interface MathItem {
  id: string;
  type: 'inline' | 'block';
  math: string;
}

function tokenizeMath(rawText: string): { tokenizedText: string; mathItems: MathItem[] } {
  const mathItems: MathItem[] = [];
  let tokenizedText = '';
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

    // Find canonical or legacy over-escaped \[...\] display delimiters.
    const bracketOpen = findBackslashDelimiter(remaining, '[');
    if (bracketOpen) {
      const bracketClose = findBackslashDelimiter(remaining, ']', bracketOpen.end);
      if (bracketClose) {
        candidates.push({
          type: 'block',
          startIdx: bracketOpen.start,
          endIdx: bracketClose.end,
          math: remaining.substring(bracketOpen.end, bracketClose.start),
          leadText: remaining.substring(0, bracketOpen.start),
        });
      }
    }

    // Find standalone \begin{aligned|align|align*|cases}...\end{...} without $$ delimiters
    const envMatch = remaining.match(/\\begin\{(aligned|align\*?|cases)\}[\s\S]*?\\end\{\1\}/);
    if (envMatch && envMatch.index !== undefined) {
      candidates.push({
        type: 'block',
        startIdx: envMatch.index,
        endIdx: envMatch.index + envMatch[0].length,
        math: envMatch[0],
        leadText: remaining.substring(0, envMatch.index),
      });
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
      // Look for closing single dollar (stop search at paragraph breaks)
      let closeD = dollar + 1;
      let foundClose = -1;
      while (closeD < remaining.length) {
        if (remaining[closeD] === '$' && remaining[closeD - 1] !== '\\' && remaining[closeD + 1] !== '$') {
          foundClose = closeD;
          break;
        }
        if (remaining[closeD] === '\n' && remaining[closeD + 1] === '\n') {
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

    // Find canonical or legacy over-escaped \( ... \) inline delimiters.
    const parenOpen = findBackslashDelimiter(remaining, '(');
    if (parenOpen) {
      const parenClose = findBackslashDelimiter(remaining, ')', parenOpen.end);
      if (parenClose) {
        candidates.push({
          type: 'inline',
          startIdx: parenOpen.start,
          endIdx: parenClose.end,
          math: remaining.substring(parenOpen.end, parenClose.start),
          leadText: remaining.substring(0, parenOpen.start),
        });
      }
    }

    // Find unescaped standalone LaTeX patterns in chemistry/physics/calculus (e.g. \beta^-, \mathrm{...}, \theta, \vec{F}, \text{...})
    const unescapedRegex = /(?:\\(?:d?frac)\s*\{[^{}]*\}\s*\{[^{}]*\}|\\sqrt(?:\[[^\]]*\])?\{[^{}]*\}|\\(?:mathrm|mathbf|text)\{[^{}]*\}|\\(?:vec|hat)\{[^{}]*\}|\\(?:int|sum|prod|lim)(?:_[^{}\s]+|\^[^{}\s]+|\{[^{}]*\})*|\\(?:Delta|theta|tau|mu|alpha|beta|gamma|omega|rho|lambda|sigma|phi|pi|psi|eta|zeta)\b|\\(?:times|cdot|approx|implies|rightarrow|rightleftharpoons|propto|le|ge|pm|to|ne|infty)\b|\\(?:sin|cos|tan|sec|csc|cot|log|ln)\b|\\quad\b|\{\}_\d\^\d\\mathrm\{[^{}]+\}|\^\{\d+\}_\{\d+\}\\mathrm\{[^{}]+\}|\\beta\^-(?:\[\w+\])?)/;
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
      tokenizedText += remaining;
      break;
    }

    candidates.sort((a, b) => a.startIdx - b.startIdx);
    const earliest = candidates[0];

    tokenizedText += earliest.leadText;
    const tokenId = `KATEXPHMATH${mathItems.length}END`;
    mathItems.push({
      id: tokenId,
      type: earliest.type,
      math: earliest.math.trim(),
    });
    tokenizedText += tokenId;

    remaining = remaining.substring(earliest.endIdx);
  }

  return { tokenizedText, mathItems };
}

function cleanMath(str: string): string {
  let s = normalizeLatexBackslashes(str.trim());
  // Strip outer delimiters if present so KaTeX never receives redundant nested delimiters
  s = s.replace(/^\$\$+/, '').replace(/\$\$+$/, '').trim();
  s = s.replace(/^\\\[/, '').replace(/\\\]$/, '').trim();
  s = s.replace(/^\$+/, '').replace(/\$+$/, '').trim();
  s = s.replace(/^\\\(/, '').replace(/\\\)$/, '').trim();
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
  // Normalize LaTeX align environments to KaTeX-compatible aligned
  s = s.replace(/\\begin\{align\*?\}/g, '\\begin{aligned}');
  s = s.replace(/\\end\{align\*?\}/g, '\\end{aligned}');
  // Repair accidental single-backslash \[8pt] row-spacing or literal \n inside aligned blocks (never touch \ne, \neq, \nu, \nabla, \not)
  s = s.replace(/(?<!\\)\\(\[[0-9.]+(?:pt|em|px|ex)\])/g, '\\\\$1');
  s = s.replace(/\\n(?=\\(?:begin|end)|f\(|f'|&=|\s)/g, '\n');
  return s;
}

/**
 * Ensures chained display equations occupy their own visual line with vertically aligned '='
 */
function alignDisplayMath(s: string): string {
  if (
    s.includes('\\begin{aligned}') ||
    s.includes('\\begin{cases}') ||
    s.includes('\\begin{matrix}') ||
    s.includes('\\begin{pmatrix}') ||
    s.includes('\\begin{bmatrix}') ||
    s.includes('\\begin{vmatrix}') ||
    s.includes('\\iff') ||
    s.includes('\\implies')
  ) {
    if (s.includes('\\begin{aligned}') && !s.includes('pt]')) {
      return s.replace(/\\\\(?!\s*\[)/g, '\\\\[8pt]');
    }
    return s;
  }

  // Find top-level '=' at brace/paren/bracket depth 0
  let braceDepth = 0;
  let parenDepth = 0;
  let bracketDepth = 0;
  const splitIndices: number[] = [];

  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    if (char === '{') braceDepth++;
    else if (char === '}') braceDepth = Math.max(0, braceDepth - 1);
    else if (char === '(') parenDepth++;
    else if (char === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (char === '[') bracketDepth++;
    else if (char === ']') bracketDepth = Math.max(0, bracketDepth - 1);
    else if (char === '=' && braceDepth === 0 && parenDepth === 0 && bracketDepth === 0) {
      const prev = i > 0 ? s[i - 1] : '';
      const next = i < s.length - 1 ? s[i + 1] : '';
      if (!/[!<>:=]/.test(prev) && next !== '=') {
        splitIndices.push(i);
      }
    }
  }

  const trimmed = s.trim();
  const startsWithEq = trimmed.startsWith('=');
  if (splitIndices.length <= 1 && !startsWithEq) {
    return s;
  }

  let parts: string[] = [];
  let lastIdx = 0;
  for (const idx of splitIndices) {
    parts.push(s.substring(lastIdx, idx).trim());
    lastIdx = idx + 1;
  }
  parts.push(s.substring(lastIdx).trim());
  parts = parts.filter((p) => p.length > 0);

  if (parts.length < 2 && !startsWithEq) return s;

  let lines: string[] = [];
  if (startsWithEq) {
    lines = parts.map((p) => '&= ' + p);
  } else {
    lines.push(parts[0] + ' &= ' + parts[1]);
    for (let i = 2; i < parts.length; i++) {
      lines.push('&= ' + parts[i]);
    }
  }

  return '\\begin{aligned}\n' + lines.join(' \\\\[8pt]\n') + '\n\\end{aligned}';
}

function latexFallbackText(source: string): string {
  return source
    .replace(/\\(?:left|right|displaystyle|textstyle)\b/g, '')
    .replace(/\\(?:text|mathrm|mathbf)\{([^{}]*)\}/g, '$1')
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)')
    .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
    .replace(/\\(?:rightarrow|to)\b/g, '→')
    .replace(/\\(?:neq|ne)\b/g, '≠')
    .replace(/\\(?:le|leq)\b/g, '≤')
    .replace(/\\(?:ge|geq)\b/g, '≥')
    .replace(/\\cdot\b/g, '·')
    .replace(/\\times\b/g, '×')
    .replace(/\\pi\b/g, 'π')
    .replace(/\\infty\b/g, '∞')
    .replace(/\\([{}])/g, '$1')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function safeKatexRender(math: string, displayMode: boolean): string {
  let cleaned = cleanMath(math);
  if (displayMode) cleaned = alignDisplayMath(cleaned);
  try {
    // Throw on parse errors instead of emitting KaTeX's red raw-TeX error span.
    return katex.renderToString(cleaned, {
      displayMode,
      throwOnError: true,
      output: 'htmlAndMathml',
      strict: false,
      trust: false,
      maxSize: 500,
      maxExpand: 1000,
    });
  } catch {
    const fallbackText = escapeHtml(latexFallbackText(cleaned));
    return displayMode
      ? '<div class="katex-display math-display-wrapper my-3 font-medium" role="note">' + fallbackText + '</div>'
      : '<span class="inline-katex inline-block px-0.5 font-medium" role="note">' + fallbackText + '</span>';
  }
}

/**
 * Ensures formula string is formatted as display math ($$...$$)
 */
export function ensureDisplayMath(formula: string): string {
  if (!formula) return '';
  const trimmed = formula.trim();
  if (trimmed.startsWith('$') || /^\\\\+\\[/.test(trimmed)) return trimmed;
  if (trimmed.startsWith('$') && trimmed.endsWith('$') && !trimmed.slice(1, -1).includes('$')) {
    return `$$${trimmed.slice(1, -1)}$$`;
  }
  return `$$${trimmed}$$`;
}

/**
 * Ensures value/parameter string with LaTeX markup is formatted as math ($...$)
 */
export function ensureInlineMath(val: string): string {
  if (!val) return '';
  const trimmed = val.trim();
  if (trimmed.startsWith('
  if (/\\(?:text|times|cdot|frac|sqrt|vec|hat|theta|tau|mu|Delta|alpha|beta|gamma|omega|approx|implies|le|ge|pm)\b|[=><]/.test(trimmed)) {
    return `$${trimmed}$`;
  }
  return trimmed;
}

function renderMathToString(content: string, block: boolean = false): string {
  if (!content) return '';

  // Defensive normalization for accidental literal \n sequences (never touch \ne, \neq, \nu, \nabla, \not, \newline, \noindent)
  const normalizedInput = content.replace(/\\n(?=\\(?:begin|end)|[A-Z][a-z]|\*\*)/g, '\n');

  if (block) {
    const stripped = cleanMath(normalizedInput);
    return `<div class="katex-display math-display-wrapper my-2 overflow-x-auto">${safeKatexRender(stripped, true)}</div>`;
  }

  const { tokenizedText, mathItems } = tokenizeMath(normalizedInput);
  let html = renderMarkdownText(tokenizedText);

  for (const item of mathItems) {
    if (item.type === 'block') {
      const rendered = `<div class="katex-display math-display-wrapper my-3 overflow-x-auto">${safeKatexRender(item.math, true)}</div>`;
      html = html.replace(item.id, () => rendered);
    } else {
      const rendered = `<span class="inline-katex inline-block px-0.5">${safeKatexRender(item.math, false)}</span>`;
      html = html.replace(item.id, () => rendered);
    }
  }

  // Clean redundant <br/> adjacent to display math wrappers
  html = html.replace(/<br\s*\/?>\s*(<div class="katex-display)/g, '$1');
  html = html.replace(/(<\/div>)\s*<br\s*\/?>/g, '$1');

  return html;
}

export const MathRenderer: React.FC<MathRendererProps> = ({
  content,
  math,
  className = '',
  block = false,
  inline = false,
}) => {
  const rawText = content ?? math ?? '';
  // Check if formula is a raw LaTeX expression missing standard dollar/bracket delimiters
  const hasDelimiters = rawText.includes('
  const isPureLatexFormula = !hasDelimiters && (
    rawText.startsWith('\\') ||
    /\\(?:lim|frac|dfrac|sqrt|sum|int|begin|left|alpha|beta|theta|pi|sin|cos|tan|log|ln)\b/.test(rawText)
  ) && !rawText.includes('\n\n') && !rawText.startsWith('#');

  const normalizedContent = (isPureLatexFormula || (!content && Boolean(math) && !hasDelimiters))
    ? (block ? `$$${rawText}$$` : `$${rawText}$`)
    : rawText;

  const renderedHtml = useMemo(() => renderMathToString(normalizedContent || '', block), [normalizedContent, block]);

  if (inline) {
    return (
      <span
        className={`math-content text-[#1D1D1F] leading-relaxed inline ${className}`}
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
    );
  }

  return (
    <div
      className={`math-content text-[#1D1D1F] leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
};
) || /^\\\\+[([]/.test(trimmed)) return trimmed;
  if (/\\(?:text|times|cdot|frac|sqrt|vec|hat|theta|tau|mu|Delta|alpha|beta|gamma|omega|approx|implies|le|ge|pm)\b|[=><]/.test(trimmed)) {
    return `$${trimmed}$`;
  }
  return trimmed;
}

function renderMathToString(content: string, block: boolean = false): string {
  if (!content) return '';

  // Defensive normalization for accidental literal \n sequences (never touch \ne, \neq, \nu, \nabla, \not, \newline, \noindent)
  const normalizedInput = content.replace(/\\n(?=\\(?:begin|end)|[A-Z][a-z]|\*\*)/g, '\n');

  if (block) {
    const stripped = cleanMath(normalizedInput);
    return `<div class="katex-display math-display-wrapper my-2 overflow-x-auto">${safeKatexRender(stripped, true)}</div>`;
  }

  const { tokenizedText, mathItems } = tokenizeMath(normalizedInput);
  let html = renderMarkdownText(tokenizedText);

  for (const item of mathItems) {
    if (item.type === 'block') {
      const rendered = `<div class="katex-display math-display-wrapper my-3 overflow-x-auto">${safeKatexRender(item.math, true)}</div>`;
      html = html.replace(item.id, () => rendered);
    } else {
      const rendered = `<span class="inline-katex inline-block px-0.5">${safeKatexRender(item.math, false)}</span>`;
      html = html.replace(item.id, () => rendered);
    }
  }

  // Clean redundant <br/> adjacent to display math wrappers
  html = html.replace(/<br\s*\/?>\s*(<div class="katex-display)/g, '$1');
  html = html.replace(/(<\/div>)\s*<br\s*\/?>/g, '$1');

  return html;
}

export const MathRenderer: React.FC<MathRendererProps> = ({
  content,
  math,
  className = '',
  block = false,
  inline = false,
}) => {
  const rawText = content ?? math ?? '';
  // Check if formula is a raw LaTeX expression missing standard dollar/bracket delimiters
  const hasDelimiters = rawText.includes('$') || rawText.includes('\\(') || rawText.includes('\\[');
  const isPureLatexFormula = !hasDelimiters && (
    rawText.startsWith('\\') ||
    /\\(?:lim|frac|dfrac|sqrt|sum|int|begin|left|alpha|beta|theta|pi|sin|cos|tan|log|ln)\b/.test(rawText)
  ) && !rawText.includes('\n\n') && !rawText.startsWith('#');

  const normalizedContent = (isPureLatexFormula || (!content && Boolean(math) && !hasDelimiters))
    ? (block ? `$$${rawText}$$` : `$${rawText}$`)
    : rawText;

  const renderedHtml = useMemo(() => renderMathToString(normalizedContent || '', block), [normalizedContent, block]);

  if (inline) {
    return (
      <span
        className={`math-content text-[#1D1D1F] leading-relaxed inline ${className}`}
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
    );
  }

  return (
    <div
      className={`math-content text-[#1D1D1F] leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
};
) || /\\\\+[([]/.test(rawText);
  const isPureLatexFormula = !hasDelimiters && (
    rawText.startsWith('\\') ||
    /\\(?:lim|frac|dfrac|sqrt|sum|int|begin|left|alpha|beta|theta|pi|sin|cos|tan|log|ln)\b/.test(rawText)
  ) && !rawText.includes('\n\n') && !rawText.startsWith('#');

  const normalizedContent = (isPureLatexFormula || (!content && Boolean(math) && !hasDelimiters))
    ? (block ? `$$${rawText}$$` : `$${rawText}$`)
    : rawText;

  const renderedHtml = useMemo(() => renderMathToString(normalizedContent || '', block), [normalizedContent, block]);

  if (inline) {
    return (
      <span
        className={`math-content text-[#1D1D1F] leading-relaxed inline ${className}`}
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
    );
  }

  return (
    <div
      className={`math-content text-[#1D1D1F] leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
};
) || /^\\\\+[([]/.test(trimmed)) return trimmed;
  if (/\\(?:text|times|cdot|frac|sqrt|vec|hat|theta|tau|mu|Delta|alpha|beta|gamma|omega|approx|implies|le|ge|pm)\b|[=><]/.test(trimmed)) {
    return `$${trimmed}$`;
  }
  return trimmed;
}

function renderMathToString(content: string, block: boolean = false): string {
  if (!content) return '';

  // Defensive normalization for accidental literal \n sequences (never touch \ne, \neq, \nu, \nabla, \not, \newline, \noindent)
  const normalizedInput = content.replace(/\\n(?=\\(?:begin|end)|[A-Z][a-z]|\*\*)/g, '\n');

  if (block) {
    const stripped = cleanMath(normalizedInput);
    return `<div class="katex-display math-display-wrapper my-2 overflow-x-auto">${safeKatexRender(stripped, true)}</div>`;
  }

  const { tokenizedText, mathItems } = tokenizeMath(normalizedInput);
  let html = renderMarkdownText(tokenizedText);

  for (const item of mathItems) {
    if (item.type === 'block') {
      const rendered = `<div class="katex-display math-display-wrapper my-3 overflow-x-auto">${safeKatexRender(item.math, true)}</div>`;
      html = html.replace(item.id, () => rendered);
    } else {
      const rendered = `<span class="inline-katex inline-block px-0.5">${safeKatexRender(item.math, false)}</span>`;
      html = html.replace(item.id, () => rendered);
    }
  }

  // Clean redundant <br/> adjacent to display math wrappers
  html = html.replace(/<br\s*\/?>\s*(<div class="katex-display)/g, '$1');
  html = html.replace(/(<\/div>)\s*<br\s*\/?>/g, '$1');

  return html;
}

export const MathRenderer: React.FC<MathRendererProps> = ({
  content,
  math,
  className = '',
  block = false,
  inline = false,
}) => {
  const rawText = content ?? math ?? '';
  // Check if formula is a raw LaTeX expression missing standard dollar/bracket delimiters
  const hasDelimiters = rawText.includes('$') || rawText.includes('\\(') || rawText.includes('\\[');
  const isPureLatexFormula = !hasDelimiters && (
    rawText.startsWith('\\') ||
    /\\(?:lim|frac|dfrac|sqrt|sum|int|begin|left|alpha|beta|theta|pi|sin|cos|tan|log|ln)\b/.test(rawText)
  ) && !rawText.includes('\n\n') && !rawText.startsWith('#');

  const normalizedContent = (isPureLatexFormula || (!content && Boolean(math) && !hasDelimiters))
    ? (block ? `$$${rawText}$$` : `$${rawText}$`)
    : rawText;

  const renderedHtml = useMemo(() => renderMathToString(normalizedContent || '', block), [normalizedContent, block]);

  if (inline) {
    return (
      <span
        className={`math-content text-[#1D1D1F] leading-relaxed inline ${className}`}
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
    );
  }

  return (
    <div
      className={`math-content text-[#1D1D1F] leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
};
