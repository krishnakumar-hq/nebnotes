import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { THEME } from '../theme';

interface MathRendererMobileProps {
  content: string;
  style?: TextStyle;
  containerStyle?: ViewStyle;
  isBlock?: boolean;
  fontSize?: number;
}

const LATEX_SYMBOLS: Record<string, string> = {
  '\\alpha': 'α',
  '\\beta': 'β',
  '\\gamma': 'γ',
  '\\Gamma': 'Γ',
  '\\delta': 'δ',
  '\\Delta': 'Δ',
  '\\epsilon': 'ε',
  '\\varepsilon': 'ε',
  '\\zeta': 'ζ',
  '\\eta': 'η',
  '\\theta': 'θ',
  '\\Theta': 'Θ',
  '\\iota': 'ι',
  '\\kappa': 'κ',
  '\\lambda': 'λ',
  '\\Lambda': 'Λ',
  '\\mu': 'μ',
  '\\nu': 'ν',
  '\\xi': 'ξ',
  '\\pi': 'π',
  '\\Pi': 'Π',
  '\\rho': 'ρ',
  '\\sigma': 'σ',
  '\\Sigma': 'Σ',
  '\\tau': 'τ',
  '\\upsilon': 'υ',
  '\\phi': 'φ',
  '\\Phi': 'Φ',
  '\\chi': 'χ',
  '\\psi': 'ψ',
  '\\omega': 'ω',
  '\\Omega': 'Ω',
  '\\degree': '°',
  '\\circ': '°',
  '\\pm': '±',
  '\\mp': '∓',
  '\\times': '×',
  '\\cdot': '·',
  '\\div': '÷',
  '\\le': '≤',
  '\\leq': '≤',
  '\\ge': '≥',
  '\\geq': '≥',
  '\\neq': '≠',
  '\\ne': '≠',
  '\\approx': '≈',
  '\\equiv': '≡',
  '\\propto': '∝',
  '\\infty': '∞',
  '\\int': '∫',
  '\\sum': '∑',
  '\\prod': '∏',
  '\\partial': '∂',
  '\\nabla': '∇',
  '\\rightleftharpoons': '⇌',
  '\\longrightarrow': '⟶',
  '\\rightarrow': '→',
  '\\xrightarrow': '→',
  '\\to': '→',
  '\\leftarrow': '←',
  '\\leftrightarrow': '↔',
  '\\Rightarrow': '⇒',
  '\\implies': '⇒',
  '\\iff': '⇔',
  '\\uparrow': '↑',
  '\\downarrow': '↓',
  '\\cup': '∪',
  '\\cap': '∩',
  '\\in': '∈',
  '\\notin': '∉',
  '\\subset': '⊂',
  '\\subseteq': '⊆',
  '\\forall': '∀',
  '\\exists': '∃',
  '\\therefore': '∴',
  '\\because': '∵',
  '\\dots': '…',
  '\\cdots': '⋯',
  '\\ldots': '…',
  '\\lim': 'lim',
  '\\ln': 'ln',
  '\\log': 'log',
  '\\sin': 'sin',
  '\\cos': 'cos',
  '\\tan': 'tan',
  '\\sec': 'sec',
  '\\csc': 'csc',
  '\\cot': 'cot',
  '\\left': '',
  '\\right': '',
  '\\quad': '  ',
  '\\qquad': '    ',
  '\\ ': ' ',
  '\\,': ' ',
  '\\;': ' ',
  '\\:': ' ',
  '\\%': '%',
};

const SUPERSCRIPTS: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  '+': '⁺',
  '-': '⁻',
  '=': '⁼',
  '(': '⁽',
  ')': '⁾',
  '/': '⁄',
  'a': 'ᵃ',
  'b': 'ᵇ',
  'c': 'ᶜ',
  'd': 'ᵈ',
  'e': 'ᵉ',
  'f': 'ᶠ',
  'g': 'ᵍ',
  'h': 'ʰ',
  'i': 'ⁱ',
  'j': 'ʲ',
  'k': 'ᵏ',
  'l': 'ˡ',
  'm': 'ᵐ',
  'n': 'ⁿ',
  'o': 'ᵒ',
  'p': 'ᵖ',
  'r': 'ʳ',
  's': 'ˢ',
  't': 'ᵗ',
  'u': 'ᵘ',
  'v': 'ᵛ',
  'w': 'ʷ',
  'x': 'ˣ',
  'y': 'ʸ',
  'z': 'ᶻ',
  'A': 'ᴬ',
  'B': 'ᴮ',
  'D': 'ᴰ',
  'E': 'ᴱ',
  'G': 'ᴳ',
  'H': 'ᴴ',
  'I': 'ᴵ',
  'J': 'ᴶ',
  'K': 'ᴷ',
  'L': 'ᴸ',
  'M': 'ᴹ',
  'N': 'ᴺ',
  'O': 'ᴼ',
  'P': 'ᴾ',
  'R': 'ᴿ',
  'T': 'ᵀ',
  'U': 'ᵁ',
  'V': 'ⱽ',
  'W': 'ᵂ',
};

const SUBSCRIPTS: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
  '+': '₊',
  '-': '₋',
  'a': 'ₐ',
  'e': 'ₑ',
  'h': 'ₕ',
  'i': 'ᵢ',
  'j': 'ⱼ',
  'k': 'ₖ',
  'l': 'ₗ',
  'm': 'ₘ',
  'n': 'ₙ',
  'o': 'ₒ',
  'p': 'ₚ',
  'r': 'ᵣ',
  's': 'ₛ',
  't': 'ₜ',
  'x': 'ₓ',
};

function toSuperscript(text: string): string {
  const cleaned = text.trim();
  if (cleaned === '\\gamma' || cleaned === 'gamma') return 'ᵞ';
  let out = '';
  for (const ch of cleaned) {
    if (ch === ' ') {
      out += ' ';
      continue;
    }
    if (!SUPERSCRIPTS[ch]) return `^(${cleaned})`;
    out += SUPERSCRIPTS[ch];
  }
  return out;
}

function toSubscript(text: string): string {
  const cleaned = text.trim();
  let out = '';
  for (const ch of cleaned) {
    if (ch === ' ') {
      out += ' ';
      continue;
    }
    if (!SUBSCRIPTS[ch]) return `_${cleaned}`;
    out += SUBSCRIPTS[ch];
  }
  return out;
}

/**
 * Extracts a balanced `{...}` group starting at `startIdx` (which must point to `{`).
 */
function readBalancedGroup(str: string, startIdx: number): { content: string; endIdx: number } | null {
  if (str[startIdx] !== '{') return null;
  let depth = 0;
  for (let i = startIdx; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) {
        return { content: str.slice(startIdx + 1, i), endIdx: i + 1 };
      }
    }
  }
  return null;
}

function replaceOneArgCommand(
  input: string,
  commandRegex: RegExp,
  replacer: (arg: string, optArg?: string) => string
): string {
  let res = input;
  let guard = 0;
  commandRegex.lastIndex = 0;
  while (guard++ < 60) {
    const match = commandRegex.exec(res);
    if (!match || match.index === undefined) break;
    const cmdStart = match.index;
    let cursor = cmdStart + match[0].length;
    while (cursor < res.length && res[cursor] === ' ') cursor++;

    let optArg: string | undefined;
    if (res[cursor] === '[') {
      const closeBracket = res.indexOf(']', cursor + 1);
      if (closeBracket > cursor) {
        optArg = res.slice(cursor + 1, closeBracket);
        cursor = closeBracket + 1;
        while (cursor < res.length && res[cursor] === ' ') cursor++;
      }
    }

    const grp = readBalancedGroup(res, cursor);
    if (!grp) {
      commandRegex.lastIndex = cursor;
      continue;
    }
    const replacement = replacer(grp.content, optArg);
    res = res.slice(0, cmdStart) + replacement + res.slice(grp.endIdx);
    commandRegex.lastIndex = cmdStart + replacement.length;
  }
  return res;
}

function replaceTwoArgCommand(
  input: string,
  commandRegex: RegExp,
  replacer: (arg1: string, arg2: string) => string
): string {
  let res = input;
  let guard = 0;
  commandRegex.lastIndex = 0;
  while (guard++ < 60) {
    const match = commandRegex.exec(res);
    if (!match || match.index === undefined) break;
    const cmdStart = match.index;
    let cursor = cmdStart + match[0].length;
    while (cursor < res.length && res[cursor] === ' ') cursor++;

    const grp1 = readBalancedGroup(res, cursor);
    if (!grp1) {
      commandRegex.lastIndex = cursor;
      continue;
    }
    cursor = grp1.endIdx;
    while (cursor < res.length && res[cursor] === ' ') cursor++;
    const grp2 = readBalancedGroup(res, cursor);
    if (!grp2) {
      commandRegex.lastIndex = cursor;
      continue;
    }

    const replacement = replacer(grp1.content, grp2.content);
    res = res.slice(0, cmdStart) + replacement + res.slice(grp2.endIdx);
    commandRegex.lastIndex = cmdStart + replacement.length;
  }
  return res;
}

/**
 * Formats a LaTeX string (including nested braces) into clean, readable Unicode notation.
 */
export function formatLatexToUnicode(latex: string): string {
  if (!latex) return '';

  let res = latex.trim();

  if (res.startsWith('$$') && res.endsWith('$$')) {
    res = res.slice(2, -2).trim();
  } else if (res.startsWith('\\[') && res.endsWith('\\]')) {
    res = res.slice(2, -2).trim();
  } else if (res.startsWith('$') && res.endsWith('$')) {
    res = res.slice(1, -1).trim();
  } else if (res.startsWith('\\(') && res.endsWith('\\)')) {
    res = res.slice(2, -2).trim();
  }

  // Unwrap \mathrm{...}, \text{...}, \textbf{...}, \mathbf{...}, \mathit{...}
  res = replaceOneArgCommand(
    res,
    /\\(?:mathrm|text|textbf|mathbf|mathit|operatorname|rm)\b/g,
    (arg) => arg
  );

  // Overline / bar / vec / hat (e.g. \overline{c^2}, \bar{E})
  res = replaceOneArgCommand(res, /\\(?:overline|bar)\b/g, (arg) => `${formatLatexToUnicode(arg)}̄`);
  res = replaceOneArgCommand(res, /\\(?:vec|hat|tilde)\b/g, (arg) => formatLatexToUnicode(arg));

  // Matrix / determinants
  const vmatrixMatch = res.match(/\\begin\{vmatrix\}([\s\S]*?)\\end\{vmatrix\}/);
  if (vmatrixMatch) {
    const rows = vmatrixMatch[1]
      .trim()
      .split('\\\\')
      .map((r) =>
        r
          .trim()
          .split('&')
          .map((c) => formatLatexToUnicode(c.trim()))
          .join('   ')
      );
    const matrixStr = rows.map((r) => `|  ${r}  |`).join('\n');
    res = res.replace(/\\begin\{vmatrix\}[\s\S]*?\\end\{vmatrix\}/, `\n${matrixStr}\n`);
  }

  // Radicals (\sqrt[n]{...} and \sqrt{...}) with nested braces support
  res = replaceOneArgCommand(res, /\\sqrt\b/g, (rad, n) => {
    const inner = formatLatexToUnicode(rad);
    return n ? `${n}√(${inner})` : `√(${inner})`;
  });

  // Fractions (\frac{...}{...} and \tfrac{...}{...} and \dfrac{...}{...}) with nested braces
  res = replaceTwoArgCommand(res, /\\[td]?frac\b/g, (num, den) => {
    const fNum = formatLatexToUnicode(num);
    const fDen = formatLatexToUnicode(den);
    const wrapNum = /[\s+\-/]/.test(fNum) ? `(${fNum})` : fNum;
    const wrapDen = /[\s+\-/]/.test(fDen) ? `(${fDen})` : fDen;
    return `${wrapNum}/${wrapDen}`;
  });

  // Reaction arrows with conditions
  res = replaceOneArgCommand(res, /\\xrightarrow\b/g, (above, below) => {
    const label = [above, below].filter(Boolean).join(', ');
    return label ? ` —[${formatLatexToUnicode(label)}]→ ` : ' → ';
  });

  // Boxed answers
  res = replaceOneArgCommand(res, /\\boxed\b/g, (arg) => `[ ${formatLatexToUnicode(arg)} ]`);

  // Balanced-brace superscripts & subscripts
  res = replaceOneArgCommand(res, /\^/g, (exp) => toSuperscript(formatLatexToUnicode(exp)));
  res = replaceOneArgCommand(res, /_/g, (sub) => toSubscript(formatLatexToUnicode(sub)));

  // Unbraced multi-char superscripts (e.g. T^-3, T^-2c, L^b+c, ^1/2, ^-1/2) and single-char
  res = res.replace(/\^(\-?\d+\/\d+|\-?\d+[a-zA-Z]?|[a-zA-Z](?:[+-][a-zA-Z])+)/g, (_m, exp) =>
    toSuperscript(exp)
  );
  res = res.replace(/\^([0-9a-zA-Z+\-])/g, (_m, ch) => SUPERSCRIPTS[ch] || `^${ch}`);
  res = res.replace(/_([0-9a-zA-Z+\-]+)/g, (_m, sub) => toSubscript(sub));

  // Replace standard symbols (longest first)
  const sortedKeys = Object.keys(LATEX_SYMBOLS).sort((a, b) => b.length - a.length);
  for (const sym of sortedKeys) {
    res = res.split(sym).join(LATEX_SYMBOLS[sym]);
  }

  res = res.replace(/\\begin\{(?:aligned|cases|array|pmatrix|bmatrix)\}/g, '');
  res = res.replace(/\\end\{(?:aligned|cases|array|pmatrix|bmatrix)\}/g, '');
  res = res.replace(/\\{1,2}\[[0-9.]+(?:pt|em|px|ex)\]/g, '\n');
  res = res.replace(/&/g, ' ');
  res = res.replace(/\\\\/g, '\n');

  // Strip remaining lone braces safely
  res = res.replace(/\{([^{}]+)\}/g, '$1');
  res = res.replace(/\{([^{}]+)\}/g, '$1');
  res = res.replace(/\n{3,}/g, '\n\n');

  return res.trim();
}

/**
 * Formats bare LaTeX fragments inside plain strings that lacked $...$ delimiters.
 */
function formatBareLatexIfNeeded(text: string): string {
  if (!text) return text;
  if (
    /\\(?:frac|tfrac|dfrac|sqrt|text|mathrm|textbf|times|cdot|pm|implies|rightarrow|propto|le|ge|approx|quad|rho|omega|alpha|beta|gamma|theta|lambda|pi|Delta|Sigma)\b/.test(
      text
    ) ||
    text.includes('\\\\') ||
    text.includes('\\ ') ||
    /[\^_]\{[^{}]+\}/.test(text) ||
    /\^[\-0-9a-zA-Z]/.test(text)
  ) {
    return formatLatexToUnicode(text);
  }
  return text;
}

interface InlineToken {
  type: 'text' | 'bold' | 'italic' | 'math' | 'code';
  value: string;
}

function tokenizeInline(line: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  let remaining = line;

  while (remaining.length > 0) {
    const boldMatch = remaining.match(/\*\*([\s\S]+?)\*\*/);
    const mathMatch = remaining.match(/\$([^\$]+?)\$/);
    const parenMathMatch = remaining.match(/\\\((.+?)\\\)/);
    const codeMatch = remaining.match(/`([^`]+?)`/);
    const italicMatch = remaining.match(/(?<!\*)\*([^*\n]+?)\*(?!\*)/);

    let firstIdx = -1;
    let matchType: InlineToken['type'] | null = null;
    let matchedStr = '';
    let innerVal = '';

    const candidates: Array<{ match: RegExpMatchArray | null; type: InlineToken['type'] }> = [
      { match: boldMatch, type: 'bold' },
      { match: mathMatch, type: 'math' },
      { match: parenMathMatch, type: 'math' },
      { match: codeMatch, type: 'code' },
      { match: italicMatch, type: 'italic' },
    ];

    for (const c of candidates) {
      if (c.match && c.match.index !== undefined) {
        if (firstIdx === -1 || c.match.index < firstIdx) {
          firstIdx = c.match.index;
          matchType = c.type;
          matchedStr = c.match[0];
          innerVal = c.match[1];
        }
      }
    }

    if (matchType === null || firstIdx === -1) {
      tokens.push({ type: 'text', value: remaining });
      break;
    }

    if (firstIdx > 0) {
      tokens.push({ type: 'text', value: remaining.slice(0, firstIdx) });
    }
    tokens.push({ type: matchType, value: innerVal });
    remaining = remaining.slice(firstIdx + matchedStr.length);
  }

  return tokens;
}

function renderNestedRuns(
  text: string,
  baseFontSize: number,
  extraStyle?: TextStyle
): React.ReactNode {
  const tokens = tokenizeInline(text);
  return tokens.map((token, idx) => {
    if (token.type === 'bold') {
      return (
        <Text key={idx} style={[styles.boldText, { fontSize: baseFontSize }, extraStyle]}>
          {renderNestedRuns(token.value, baseFontSize, { ...styles.boldText, ...extraStyle })}
        </Text>
      );
    }
    if (token.type === 'italic') {
      return (
        <Text key={idx} style={[styles.italicText, { fontSize: baseFontSize }, extraStyle]}>
          {renderNestedRuns(token.value, baseFontSize, { ...styles.italicText, ...extraStyle })}
        </Text>
      );
    }
    if (token.type === 'math') {
      return (
        <Text key={idx} style={[styles.mathInlineText, { fontSize: baseFontSize }]}>
          {formatLatexToUnicode(token.value)}
        </Text>
      );
    }
    if (token.type === 'code') {
      return (
        <Text key={idx} style={[styles.codeText, { fontSize: Math.max(12, baseFontSize - 2) }]}>
          {` ${token.value} `}
        </Text>
      );
    }
    return (
      <Text key={idx} style={extraStyle}>
        {formatBareLatexIfNeeded(token.value)}
      </Text>
    );
  });
}

function isTableDividerRow(line: string): boolean {
  const trimmed = line.trim();
  return /^\|(?:\s*:?-+:?\s*\|)+$/.test(trimmed);
}

function parseTableCells(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

const MathRendererMobileInner: React.FC<MathRendererMobileProps> = ({
  content,
  style,
  containerStyle,
  isBlock = false,
  fontSize = THEME.typography.sizes.base,
}) => {
  if (!content) return null;

  const lineHeight = Math.round(fontSize * 1.65);

  if (isBlock) {
    const formatted = formatLatexToUnicode(content);
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[styles.equationScroll, containerStyle]}
        contentContainerStyle={styles.equationBox}
      >
        <Text style={[styles.equationText, { fontSize: fontSize + 0.5 }, style]}>
          {formatted}
        </Text>
      </ScrollView>
    );
  }

  const normalizedContent = content.replace(
    /\\n(?!(?:eq|u|abla|ot|ewline|oindent|ormalsize)\b)/g,
    '\n'
  );

  const segments: Array<{ type: 'block' | 'text'; value: string }> = [];
  const blockRegex =
    /\$\$([\s\S]*?)\$\$|\\\[([\s\S]*?)\\\]|(\\begin\{(?:aligned|cases|vmatrix)\}[\s\S]*?\\end\{(?:aligned|cases|vmatrix)\})/g;
  let lastEnd = 0;
  let match: RegExpExecArray | null;
  while ((match = blockRegex.exec(normalizedContent)) !== null) {
    if (match.index > lastEnd) {
      segments.push({ type: 'text', value: normalizedContent.slice(lastEnd, match.index) });
    }
    segments.push({
      type: 'block',
      value: (match[1] ?? match[2] ?? match[3] ?? '').trim(),
    });
    lastEnd = match.index + match[0].length;
  }
  if (lastEnd < normalizedContent.length) {
    segments.push({ type: 'text', value: normalizedContent.slice(lastEnd) });
  }

  return (
    <View style={[styles.container, containerStyle]}>
      {segments.map((seg, segIdx) => {
        if (seg.type === 'block') {
          return (
            <ScrollView
              key={`blk-${segIdx}`}
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.equationScroll}
              contentContainerStyle={styles.equationBox}
            >
              <Text style={[styles.equationText, { fontSize: fontSize + 0.5 }, style]}>
                {formatLatexToUnicode(seg.value)}
              </Text>
            </ScrollView>
          );
        }

        const lines = seg.value.split('\n');
        const elements: React.ReactNode[] = [];
        let i = 0;

        while (i < lines.length) {
          const line = lines[i];
          const trimmed = line.trim();

          if (
            trimmed.startsWith('|') &&
            i + 1 < lines.length &&
            isTableDividerRow(lines[i + 1])
          ) {
            const headers = parseTableCells(trimmed);
            i += 2;
            const rows: string[][] = [];
            while (i < lines.length && lines[i].trim().startsWith('|')) {
              rows.push(parseTableCells(lines[i]));
              i++;
            }

            elements.push(
              <ScrollView
                key={`tbl-${segIdx}-${i}`}
                horizontal
                showsHorizontalScrollIndicator
                style={styles.tableScroll}
              >
                <View style={styles.table}>
                  <View style={styles.tableHeaderRow}>
                    {headers.map((h, hIdx) => (
                      <View key={hIdx} style={styles.tableHeaderCell}>
                        <Text style={styles.tableHeaderText}>
                          {renderNestedRuns(h, 13)}
                        </Text>
                      </View>
                    ))}
                  </View>
                  {rows.map((row, rIdx) => (
                    <View
                      key={rIdx}
                      style={[
                        styles.tableRow,
                        rIdx % 2 === 1 && styles.tableRowAlt,
                      ]}
                    >
                      {headers.map((_, cIdx) => (
                        <View key={cIdx} style={styles.tableCell}>
                          <Text style={styles.tableCellText}>
                            {renderNestedRuns(row[cIdx] ?? '', 13)}
                          </Text>
                        </View>
                      ))}
                    </View>
                  ))}
                </View>
              </ScrollView>
            );
            continue;
          }

          if (!trimmed) {
            elements.push(<View key={`sp-${segIdx}-${i}`} style={styles.spacer} />);
            i++;
            continue;
          }

          if (trimmed.startsWith('```')) {
            const codeLines: string[] = [];
            i++;
            while (i < lines.length && !lines[i].trim().startsWith('```')) {
              codeLines.push(lines[i]);
              i++;
            }
            i++;
            elements.push(
              <ScrollView
                key={`code-${segIdx}-${i}`}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.codeBlock}
              >
                <Text style={styles.codeBlockText}>{codeLines.join('\n')}</Text>
              </ScrollView>
            );
            continue;
          }

          if (trimmed.startsWith('##### ')) {
            elements.push(
              <Text key={`h5-${segIdx}-${i}`} style={styles.h4}>
                {renderNestedRuns(trimmed.slice(6), fontSize)}
              </Text>
            );
            i++;
            continue;
          }
          if (trimmed.startsWith('#### ')) {
            elements.push(
              <Text key={`h4-${segIdx}-${i}`} style={styles.h4}>
                {renderNestedRuns(trimmed.slice(5), fontSize)}
              </Text>
            );
            i++;
            continue;
          }
          if (trimmed.startsWith('### ')) {
            elements.push(
              <Text key={`h3-${segIdx}-${i}`} style={styles.h3}>
                {renderNestedRuns(trimmed.slice(4), fontSize + 1)}
              </Text>
            );
            i++;
            continue;
          }
          if (trimmed.startsWith('## ')) {
            elements.push(
              <Text key={`h2-${segIdx}-${i}`} style={styles.h2}>
                {renderNestedRuns(trimmed.slice(3), fontSize + 2)}
              </Text>
            );
            i++;
            continue;
          }

          if (trimmed.startsWith('> ')) {
            elements.push(
              <View key={`bq-${segIdx}-${i}`} style={styles.blockquote}>
                <Text
                  style={[
                    styles.blockquoteText,
                    { fontSize: fontSize - 0.5, lineHeight: Math.round((fontSize - 0.5) * 1.6) },
                  ]}
                >
                  {renderNestedRuns(trimmed.slice(2), fontSize - 0.5)}
                </Text>
              </View>
            );
            i++;
            continue;
          }

          const numMatch = trimmed.match(/^(\d+\.)\s+([\s\S]+)$/);
          if (numMatch) {
            elements.push(
              <View key={`num-${segIdx}-${i}`} style={styles.listRow}>
                <Text style={[styles.listMarker, { fontSize, lineHeight }]}>
                  {numMatch[1]}
                </Text>
                <Text style={[styles.baseText, { fontSize, lineHeight, flex: 1 }, style]}>
                  {renderNestedRuns(numMatch[2], fontSize, style)}
                </Text>
              </View>
            );
            i++;
            continue;
          }

          if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
            elements.push(
              <View key={`bul-${segIdx}-${i}`} style={styles.listRow}>
                <Text style={[styles.bulletDot, { fontSize, lineHeight }]}>•</Text>
                <Text style={[styles.baseText, { fontSize, lineHeight, flex: 1 }, style]}>
                  {renderNestedRuns(trimmed.slice(2), fontSize, style)}
                </Text>
              </View>
            );
            i++;
            continue;
          }

          elements.push(
            <Text
              key={`p-${segIdx}-${i}`}
              style={[styles.baseText, { fontSize, lineHeight, marginVertical: 2 }, style]}
            >
              {renderNestedRuns(trimmed, fontSize, style)}
            </Text>
          );
          i++;
        }

        return <React.Fragment key={`seg-${segIdx}`}>{elements}</React.Fragment>;
      })}
    </View>
  );
};

export const MathRendererMobile = React.memo(MathRendererMobileInner);

const styles = StyleSheet.create({
  container: {
    marginVertical: 2,
  },
  spacer: {
    height: 8,
  },
  baseText: {
    color: THEME.colors.textPrimary,
  },
  boldText: {
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  italicText: {
    fontStyle: 'italic',
    color: THEME.colors.textSecondary,
  },
  mathInlineText: {
    fontFamily: THEME.typography.fonts.serif,
    color: THEME.colors.primaryDark,
    fontWeight: '600',
  },
  codeText: {
    fontFamily: THEME.typography.fonts.mono,
    backgroundColor: THEME.colors.surfaceMuted,
    color: THEME.colors.primaryDark,
  },
  h2: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
    marginTop: 14,
    marginBottom: 6,
  },
  h3: {
    fontSize: 16.5,
    lineHeight: 24,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginTop: 12,
    marginBottom: 4,
  },
  h4: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
    marginTop: 10,
    marginBottom: 4,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 4,
    marginVertical: 3,
    gap: 8,
  },
  listMarker: {
    fontWeight: '700',
    color: THEME.colors.primary,
    minWidth: 22,
  },
  bulletDot: {
    color: THEME.colors.saffronDeep,
    fontWeight: '700',
    width: 12,
  },
  blockquote: {
    borderLeftWidth: 3,
    borderLeftColor: THEME.colors.saffron,
    backgroundColor: THEME.colors.saffronSoft,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginVertical: 8,
    borderRadius: THEME.borderRadius.xs,
  },
  blockquoteText: {
    color: THEME.colors.textPrimary,
  },
  equationScroll: {
    marginVertical: 8,
    backgroundColor: THEME.colors.surfaceMuted,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.sm,
  },
  equationBox: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    minWidth: '100%',
    justifyContent: 'center',
  },
  equationText: {
    fontFamily: THEME.typography.fonts.serif,
    color: THEME.colors.textPrimary,
    lineHeight: 24,
    fontWeight: '500',
  },
  codeBlock: {
    backgroundColor: THEME.colors.inkSurface,
    borderRadius: THEME.borderRadius.sm,
    padding: 12,
    marginVertical: 8,
  },
  codeBlockText: {
    fontFamily: THEME.typography.fonts.mono,
    fontSize: 12.5,
    lineHeight: 19,
    color: THEME.colors.textInverse,
  },
  tableScroll: {
    marginVertical: 10,
  },
  table: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.sm,
    overflow: 'hidden',
    backgroundColor: THEME.colors.canvas,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: THEME.colors.primarySoft,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.primaryBorder,
  },
  tableHeaderCell: {
    minWidth: 124,
    maxWidth: 200,
    paddingHorizontal: 10,
    paddingVertical: 9,
    borderRightWidth: 1,
    borderRightColor: THEME.colors.borderLight,
  },
  tableHeaderText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: THEME.colors.primaryDark,
    lineHeight: 18,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  tableRowAlt: {
    backgroundColor: THEME.colors.background,
  },
  tableCell: {
    minWidth: 124,
    maxWidth: 200,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRightWidth: 1,
    borderRightColor: THEME.colors.borderLight,
  },
  tableCellText: {
    fontSize: 12.5,
    color: THEME.colors.textPrimary,
    lineHeight: 19,
  },
});
