'use client';

import React, { useMemo, useRef } from 'react';
import katex from 'katex';
import { escapeHtml } from '../lib/securityUtils';
import { normalizeLatexBackslashes } from '../lib/normalizeLatex';
import { InlinePdfMarkerHydrator } from './InlinePdfMarkerHydrator';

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
          return `<span class="inline-katex inline-block whitespace-nowrap">${safeKatexRender(formula, false)}</span>`;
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
function renderMarkdownText(text: string, mathItems: MathItem[] = []): string {
  const blockFragments: string[] = [];
  const blockMathIds = new Set(mathItems.filter((item) => item.type === 'block').map((item) => item.id));
  const tick = String.fromCharCode(96);
  const storeBlock = (html: string) => {
    const token = '\uE100BLOCK' + blockFragments.length + 'END\uE101';
    blockFragments.push(html);
    return token;
  };
  const escapeSource = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const slug = (value: string) => value.toLowerCase().replace(/&amp;/g, 'and').normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';

  function renderInline(source: string): string {
    let html = source;
    html = html.replace(
      /!\[([^\]\n]*)\]\((\/images\/(?:notes|csit|editor-content)\/[A-Za-z0-9._/-]+|\/notices\/[A-Za-z0-9._/-]+|\/api\/media\/school\/[A-Za-z0-9._/-]+|blob:[A-Za-z0-9:/._-]+)\)/g,
      (_match, alt: string, path: string) => {
        if (path.includes('..') || (!path.startsWith('blob:') && path.includes('//'))) return _match;
        return storeBlock('<figure class="my-5 w-full"><img src="' + path + '" alt="' + alt.replace(/"/g, '&quot;') + '" loading="lazy" decoding="async" class="mx-auto block h-auto max-h-[560px] max-w-full rounded-xl object-contain" /></figure>');
      }
    );
    html = html.replace(
      /@\[(?:video)\]\((\/videos\/editor-content\/[A-Za-z0-9._/-]+\.(?:mp4|webm)|\/api\/media\/school\/[A-Za-z0-9._/-]+\.(?:mp4|webm|mov)|blob:[A-Za-z0-9:/._-]+)(?:\|([^\)\n]*))?\)/g,
      (_match, path: string, caption: string) => {
        if (path.includes('..') || (!path.startsWith('blob:') && path.includes('//'))) return _match;
        const lower = path.toLowerCase();
        const mime = lower.endsWith('.webm') ? 'video/webm' : lower.endsWith('.mov') ? 'video/quicktime' : 'video/mp4';
        const type = path.startsWith('blob:') ? '' : ' type="' + mime + '"';
        const label = escapeHtml((caption || 'Educational video').trim());
        return storeBlock('<figure class="my-5 w-full"><video controls playsinline preload="metadata" class="w-full max-h-[560px] rounded-xl bg-black"><source src="' + path + '"' + type + ' /></video><figcaption class="mt-2 text-sm text-slate-600">' + label + '</figcaption></figure>');
      }
    );
    html = html.replace(
      /@\[(?:video)\]\((https:\/\/(?:www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}|youtu\.be\/[A-Za-z0-9_-]{11}|vimeo\.com\/[0-9]{1,20}))\)/g,
      (_match, url: string) => {
        const youtube = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
        const vimeo = url.match(/vimeo\.com\/([0-9]{1,20})/);
        const embed = youtube ? 'https://www.youtube-nocookie.com/embed/' + youtube[1]
          : vimeo ? 'https://player.vimeo.com/video/' + vimeo[1] : '';
        if (!embed) return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">Open educational video</a>';
        return storeBlock('<div class="my-5 w-full overflow-hidden rounded-xl bg-black" style="aspect-ratio:16/9"><iframe src="' + embed + '" title="Educational video" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen class="h-full w-full border-0"></iframe></div>');
      }
    );
    html = html.replace(
      /@\[(?:pdf)\]\((\/documents\/editor-content\/[A-Za-z0-9._/-]+\.pdf|\/api\/media\/school\/[A-Za-z0-9._/-]+\.pdf|blob:[A-Za-z0-9:/._-]+)(?:\|([^\)\n]*))?\)/gi,
      (_match, path: string, caption: string) => {
        if (path.includes('..') || (!path.startsWith('blob:') && path.includes('//'))) return _match;
        const label = escapeHtml((caption || 'PDF document').trim());
        return storeBlock('<div data-inline-pdf-src="' + path + '" data-inline-pdf-title="' + label + '" class="my-4 w-full" aria-label="' + label + '"></div>');
      }
    );
    html = html.replace(
      /@\[(?:audio)\]\((\/api\/media\/school\/[A-Za-z0-9._/-]+\.(?:mp3|m4a|ogg|wav|weba|webm)|blob:[A-Za-z0-9:/._-]+)(?:\|([^\)\n]*))?\)/g,
      (_match, path: string, caption: string) => {
        if (path.includes('..') || (!path.startsWith('blob:') && path.includes('//'))) return _match;
        const label = escapeHtml((caption || 'Audio resource').trim());
        return storeBlock('<figure class="my-5 rounded-xl border border-[#E5E5EA] bg-white p-4"><figcaption class="mb-2 text-sm font-semibold text-[#1D1D1F]">' + label + '</figcaption><audio controls preload="metadata" class="w-full"><source src="' + path + '" /></audio></figure>');
      }
    );
    html = html.replace(
      /@\[(?:slides)\]\((\/documents\/editor-content\/[A-Za-z0-9._/-]+\.pptx|\/api\/media\/school\/[A-Za-z0-9._/-]+\.pptx|blob:[A-Za-z0-9:/._-]+)(?:\|([^\)\n]*))?\)/gi,
      (_match, path: string, caption: string) => {
        if (path.includes('..') || (!path.startsWith('blob:') && path.includes('//'))) return _match;
        const label = escapeHtml((caption || 'PowerPoint slides').trim());
        return storeBlock('<div class="my-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"><div class="min-w-0"><p class="font-semibold text-slate-900">' + label + '</p><p class="text-xs text-slate-600">PowerPoint slide deck (.pptx)</p></div><a href="' + path + '" download class="inline-flex shrink-0 items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50">Download slides</a></div>');
      }
    );
    const codeTokens: string[] = [];
    const inlineCodePattern = new RegExp(tick + '([^' + tick + '\\n]+?)' + tick, 'g');
    html = html.replace(inlineCodePattern, (_match, code: string) => {
      const token = '\uE300CODE' + codeTokens.length + 'END\uE301';
      codeTokens.push('<code class="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] text-slate-800">' + code + '</code>');
      return token;
    });
    html = html.replace(/\s+-&gt;\s+/g, ' &rarr; ');
    html = html.replace(/\s+&lt;=&gt;\s+|\s+⇌\s+/g, ' &#8652; ');
    html = html.replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/|#)[^)\s]+)\)/g, (_match, label: string, href: string) => {
      if (href.startsWith('//') || href.includes('javascript:') || href.includes('..')) return label;
      const external = /^https?:\/\//i.test(href);
      return '<a href="' + href + '"' + (external ? ' target="_blank" rel="noopener noreferrer"' : '') + ' class="text-emerald-800 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-950">' + label + '</a>';
    });
    html = html.replace(/(?<!\*)\*\*\*([^*\n]+?)\*\*\*(?!\*)/g, '<strong><em>$1</em></strong>');
    html = html.replace(/\*\*([^\n]+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/__([^\n]+?)__/g, '<strong>$1</strong>');
    html = html.replace(/~~([^~\n]+?)~~/g, '<del>$1</del>');
    html = html.replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');
    html = html.replace(/(?<![a-zA-Z0-9])_([^_\n]+?)_(?![a-zA-Z0-9])/g, '<em>$1</em>');
    return codeTokens.reduce(
      (value, token, index) => value.split('\uE300CODE' + index + 'END\uE301').join(token),
      html
    );
  }

  function boldHeadingLevel(title: string): number {
    const hierarchy = title.match(/^(\d+(?:\.\d+)+)\s+/);
    if (hierarchy) return Math.min(6, hierarchy[1].split('.').length);
    if (/^[A-Z]\.\s+/.test(title)) return 4;
    if (/^\d+[.)]\s+/.test(title)) return 3;
    return 3;
  }
  function cells(line: string): string[] {
    return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
  }
  function isTableSeparator(line: string): boolean {
    const values = cells(line);
    return values.length > 0 && values.every((value) => /^:?-+:?$/.test(value));
  }

  const lines = escapeSource(text).split(/\r?\n/);
  const output: string[] = [];
  let paragraph: string[] = [];
  const flushParagraph = () => {
    if (!paragraph.length) return;
    const joined = paragraph.map((line) => line.trim()).filter(Boolean).join(' ');
    paragraph = [];
    if (!joined) return;
    const inline = renderInline(joined);
    if (blockMathIds.has(joined) || /^\uE100BLOCK\d+END\uE101$/.test(joined) || /^\uE100BLOCK\d+END\uE101$/.test(inline)) output.push(inline);
    else output.push('<p class="lesson-paragraph">' + inline + '</p>');
  };
  const addHeading = (level: number, title: string) => {
    flushParagraph();
    const safeLevel = Math.max(1, Math.min(6, level));
    output.push('<h' + safeLevel + ' id="lesson-' + slug(title) + '" class="lesson-heading lesson-heading-' + safeLevel + '">' + renderInline(title) + '</h' + safeLevel + '>');
  };

  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();
    const fencePattern = new RegExp('^\\s*(' + tick + '{3,}|~{3,})([A-Za-z0-9_-]*)\\s*(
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
  s = s.replace(/([A-Za-z0-9])\\s*\\^\\s*([+-]\\d+|\\d{2,})(?![\\w}])/g, '$1^{$2}');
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
  if (trimmed.startsWith('$$')) return trimmed;
  const bracket = trimmed.match(/^\\+\[([\s\S]*)\\+\]$/);
  if (bracket) return `$$${bracket[1]}$$`;
  const paren = trimmed.match(/^\\+\(([\s\S]*)\\+\)$/);
  if (paren) return `$$${paren[1]}$$`;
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
  if (trimmed.startsWith('$') || /^\\+[([]/.test(trimmed)) return trimmed;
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
  let html = renderMarkdownText(tokenizedText, mathItems);

  for (const item of mathItems) {
    if (item.type === 'block') {
      const rendered = safeKatexRender(item.math, true);
      html = html.replace(item.id, () => rendered);
    } else {
      const rendered = `<span class="inline-katex">${safeKatexRender(item.math, false)}</span>`;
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
  const hasDelimiters = rawText.includes('$') || /\\+[([]/.test(rawText);
  const isPureLatexFormula = !hasDelimiters && (
    rawText.startsWith('\\') ||
    /\\(?:lim|frac|dfrac|sqrt|sum|int|begin|left|alpha|beta|theta|pi|sin|cos|tan|log|ln)\b/.test(rawText)
  ) && !rawText.includes('\n\n') && !rawText.startsWith('#');

  const normalizedContent = (isPureLatexFormula || (!content && Boolean(math) && !hasDelimiters))
    ? (block ? `$$${rawText}$$` : `$${rawText}$`)
    : rawText;

  const renderedHtml = useMemo(() => renderMathToString(normalizedContent || '', block), [normalizedContent, block]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  if (inline) {
    return (
      <span className={`math-content text-[#1D1D1F] leading-relaxed inline ${className}`}>
        <span ref={containerRef as React.RefObject<HTMLSpanElement>} dangerouslySetInnerHTML={{ __html: renderedHtml }} />
        <InlinePdfMarkerHydrator key={renderedHtml} containerRef={containerRef} />
      </span>
    );
  }

  return (
    <div className={`math-content text-[#1D1D1F] leading-relaxed ${className}`}>
      <div ref={containerRef} dangerouslySetInnerHTML={{ __html: renderedHtml }} />
      <InlinePdfMarkerHydrator key={renderedHtml} containerRef={containerRef} />
    </div>
  );
};
);
    const fence = line.match(fencePattern);
    if (fence) {
      flushParagraph();
      const marker = fence[1][0];
      const minimumLength = fence[1].length;
      const language = fence[2];
      const code: string[] = [];
      index++;
      while (index < lines.length) {
        const candidate = lines[index].trim();
        if (candidate[0] === marker && candidate.length >= minimumLength && new RegExp('^' + marker + '{' + minimumLength + ',}(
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
  if (trimmed.startsWith('$$')) return trimmed;
  const bracket = trimmed.match(/^\\+\[([\s\S]*)\\+\]$/);
  if (bracket) return `$$${bracket[1]}$$`;
  const paren = trimmed.match(/^\\+\(([\s\S]*)\\+\)$/);
  if (paren) return `$$${paren[1]}$$`;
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
  if (trimmed.startsWith('$') || /^\\+[([]/.test(trimmed)) return trimmed;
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
  const hasDelimiters = rawText.includes('$') || /\\+[([]/.test(rawText);
  const isPureLatexFormula = !hasDelimiters && (
    rawText.startsWith('\\') ||
    /\\(?:lim|frac|dfrac|sqrt|sum|int|begin|left|alpha|beta|theta|pi|sin|cos|tan|log|ln)\b/.test(rawText)
  ) && !rawText.includes('\n\n') && !rawText.startsWith('#');

  const normalizedContent = (isPureLatexFormula || (!content && Boolean(math) && !hasDelimiters))
    ? (block ? `$$${rawText}$$` : `$${rawText}$`)
    : rawText;

  const renderedHtml = useMemo(() => renderMathToString(normalizedContent || '', block), [normalizedContent, block]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  if (inline) {
    return (
      <span className={`math-content text-[#1D1D1F] leading-relaxed inline ${className}`}>
        <span ref={containerRef as React.RefObject<HTMLSpanElement>} dangerouslySetInnerHTML={{ __html: renderedHtml }} />
        <InlinePdfMarkerHydrator key={renderedHtml} containerRef={containerRef} />
      </span>
    );
  }

  return (
    <div className={`math-content text-[#1D1D1F] leading-relaxed ${className}`}>
      <div ref={containerRef} dangerouslySetInnerHTML={{ __html: renderedHtml }} />
      <InlinePdfMarkerHydrator key={renderedHtml} containerRef={containerRef} />
    </div>
  );
};
).test(candidate)) {
          index++;
          break;
        }
        code.push(lines[index]);
        index++;
      }
      const languageClass = language ? ' class="language-' + language + '"' : '';
      output.push('<pre class="lesson-code-block"><code' + languageClass + '>' + code.join('\n') + '</code></pre>');
      continue;
    }
    if (!trimmed) {
      flushParagraph();
      index++;
      continue;
    }
    if (blockMathIds.has(trimmed)) {
      flushParagraph();
      output.push(trimmed);
      index++;
      continue;
    }
    const markdownHeading = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (markdownHeading) {
      addHeading(markdownHeading[1].length, markdownHeading[2]);
      index++;
      continue;
    }
    const boldHeading = trimmed.match(/^\*\*(.+?)\*\*$/);
    if (boldHeading) {
      addHeading(boldHeadingLevel(boldHeading[1]), boldHeading[1]);
      index++;
      continue;
    }
    if (/^Introduction$/i.test(trimmed) && output.length === 0) {
      addHeading(2, trimmed);
      index++;
      continue;
    }
    if (/^(?:---+|___+|\*\*\*)$/.test(trimmed)) {
      flushParagraph();
      output.push('<hr class="lesson-divider" />');
      index++;
      continue;
    }
    if (/^\|.*\|$/.test(trimmed) && index + 1 < lines.length && isTableSeparator(lines[index + 1])) {
      flushParagraph();
      const header = cells(trimmed);
      index += 2;
      const rows: string[][] = [];
      while (index < lines.length && /^\s*\|.*\|\s*$/.test(lines[index])) {
        rows.push(cells(lines[index]));
        index++;
      }
      let table = '<div class="lesson-table-wrap"><table class="lesson-table"><thead><tr>';
      header.forEach((cell) => { table += '<th scope="col">' + renderInline(cell) + '</th>'; });
      table += '</tr></thead><tbody>';
      rows.forEach((row) => {
        table += '<tr>';
        header.forEach((_cell, cellIndex) => { table += '<td>' + renderInline(row[cellIndex] || '') + '</td>'; });
        table += '</tr>';
      });
      table += '</tbody></table></div>';
      output.push(table);
      continue;
    }
    if (/^\s*&gt;\s+/.test(line)) {
      flushParagraph();
      const quote: string[] = [];
      while (index < lines.length && /^\s*&gt;\s+/.test(lines[index])) {
        quote.push(renderInline(lines[index].replace(/^\s*&gt;\s+/, '')));
        index++;
      }
      output.push('<blockquote class="lesson-blockquote"><p>' + quote.join(' ') + '</p></blockquote>');
      continue;
    }
    const bullet = trimmed.match(/^[-*+]\s+(.+)$/);
    const ordered = trimmed.match(/^(\d+)[.)]\s+(.+)$/);
    if (bullet || ordered) {
      flushParagraph();
      const isOrdered = Boolean(ordered);
      const start = ordered ? Number(ordered[1]) : 1;
      const items: string[] = [];
      while (index < lines.length) {
        const candidate = lines[index].trim();
        const item = isOrdered ? candidate.match(/^(\d+)[.)]\s+(.+)$/) : candidate.match(/^[-*+]\s+(.+)$/);
        if (!item) break;
        items.push('<li>' + renderInline(isOrdered ? item[2] : item[1]) + '</li>');
        index++;
      }
      const tag = isOrdered ? 'ol' : 'ul';
      const attrs = isOrdered && start !== 1 ? ' start="' + start + '"' : '';
      const listClass = isOrdered ? 'lesson-list lesson-ordered-list' : 'lesson-list lesson-bullet-list';
      output.push('<' + tag + attrs + ' class="' + listClass + '">' + items.join('') + '</' + tag + '>');
      continue;
    }
    paragraph.push(line);
    index++;
  }
  flushParagraph();
  return blockFragments.reduce(
    (value, fragment, index) => value.split('\uE100BLOCK' + index + 'END\uE101').join(fragment),
    output.join('\n')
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
  if (trimmed.startsWith('$$')) return trimmed;
  const bracket = trimmed.match(/^\\+\[([\s\S]*)\\+\]$/);
  if (bracket) return `$$${bracket[1]}$$`;
  const paren = trimmed.match(/^\\+\(([\s\S]*)\\+\)$/);
  if (paren) return `$$${paren[1]}$$`;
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
  if (trimmed.startsWith('$') || /^\\+[([]/.test(trimmed)) return trimmed;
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
  const hasDelimiters = rawText.includes('$') || /\\+[([]/.test(rawText);
  const isPureLatexFormula = !hasDelimiters && (
    rawText.startsWith('\\') ||
    /\\(?:lim|frac|dfrac|sqrt|sum|int|begin|left|alpha|beta|theta|pi|sin|cos|tan|log|ln)\b/.test(rawText)
  ) && !rawText.includes('\n\n') && !rawText.startsWith('#');

  const normalizedContent = (isPureLatexFormula || (!content && Boolean(math) && !hasDelimiters))
    ? (block ? `$$${rawText}$$` : `$${rawText}$`)
    : rawText;

  const renderedHtml = useMemo(() => renderMathToString(normalizedContent || '', block), [normalizedContent, block]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  if (inline) {
    return (
      <span className={`math-content text-[#1D1D1F] leading-relaxed inline ${className}`}>
        <span ref={containerRef as React.RefObject<HTMLSpanElement>} dangerouslySetInnerHTML={{ __html: renderedHtml }} />
        <InlinePdfMarkerHydrator key={renderedHtml} containerRef={containerRef} />
      </span>
    );
  }

  return (
    <div className={`math-content text-[#1D1D1F] leading-relaxed ${className}`}>
      <div ref={containerRef} dangerouslySetInnerHTML={{ __html: renderedHtml }} />
      <InlinePdfMarkerHydrator key={renderedHtml} containerRef={containerRef} />
    </div>
  );
};
