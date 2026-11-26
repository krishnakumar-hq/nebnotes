import React from 'react';
import { StyleSheet, View, Text, TextStyle, ViewStyle } from 'react-native';
import { THEME } from '../theme';

interface MathRendererMobileProps {
  content: string;
  style?: TextStyle;
  containerStyle?: ViewStyle;
  isBlock?: boolean;
}

/**
 * LaTeX symbol to clean Unicode conversion dictionary
 */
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
  '\\rightarrow': '→',
  '\\to': '→',
  '\\leftarrow': '←',
  '\\leftrightarrow': '↔',
  '\\Rightarrow': '⇒',
  '\\implies': '⇒',
  '\\iff': '⇔',
  '\\cup': '∪',
  '\\cap': '∩',
  '\\in': '∈',
  '\\notin': '∉',
  '\\subset': '⊂',
  '\\dots': '…',
  '\\cdots': '⋯',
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
  '\\textbf': '',
  '\\text': '',
  '\\mathrm': '',
  '\\mathbf': '',
  '\\mathit': '',
  '\\quad': '  ',
  '\\qquad': '    ',
  '\\,': ' ',
  '\\;': ' ',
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
  'n': 'ⁿ',
  'i': 'ⁱ',
  'gamma': 'ᵞ',
  '\\gamma': 'ᵞ',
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
  'o': 'ₒ',
  'x': 'ₓ',
  'i': 'ᵢ',
  'j': 'ⱼ',
  'k': 'ₖ',
  'l': 'ₗ',
  'm': 'ₘ',
  'n': 'ₙ',
  'p': 'ₚ',
  's': 'ₛ',
  't': 'ₜ',
};

/**
 * Formats a LaTeX string into clean, readable Unicode mathematics
 */
export function formatLatexToUnicode(latex: string): string {
  if (!latex) return '';

  let res = latex.trim();

  // Strip enclosing math delimiters
  if (res.startsWith('$$') && res.endsWith('$$')) {
    res = res.slice(2, -2).trim();
  } else if (res.startsWith('\\[') && res.endsWith('\\]')) {
    res = res.slice(2, -2).trim();
  } else if (res.startsWith('$') && res.endsWith('$')) {
    res = res.slice(1, -1).trim();
  } else if (res.startsWith('\\(') && res.endsWith('\\)')) {
    res = res.slice(2, -2).trim();
  }

  // Handle matrix / determinants: \begin{vmatrix} ... \end{vmatrix}
  const vmatrixMatch = res.match(/\\begin\{vmatrix\}([\s\S]*?)\\end\{vmatrix\}/);
  if (vmatrixMatch) {
    const rows = vmatrixMatch[1].trim().split('\\\\').map((r) =>
      r.trim().split('&').map((c) => formatLatexToUnicode(c.trim())).join('   ')
    );
    const matrixStr = rows.map((r) => `|  ${r}  |`).join('\n');
    res = res.replace(/\\begin\{vmatrix\}[\s\S]*?\\end\{vmatrix\}/, '\n' + matrixStr + '\n');
  }

  // Handle radicals: \sqrt{...} or \sqrt[n]{...}
  res = res.replace(/\\sqrt\[(.*?)\]\{(.*?)\}/g, (_match, n, radicand) => {
    return `${n}√(${formatLatexToUnicode(radicand)})`;
  });
  res = res.replace(/\\sqrt\{(.*?)\}/g, (_match, radicand) => {
    return `√(${formatLatexToUnicode(radicand)})`;
  });

  // Handle fractions: \frac{numerator}{denominator}
  res = res.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, (_match, num, den) => {
    const formattedNum = formatLatexToUnicode(num);
    const formattedDen = formatLatexToUnicode(den);
    return `(${formattedNum}) / (${formattedDen})`;
  });

  // Handle nested fractions second pass
  res = res.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, (_match, num, den) => {
    return `(${formatLatexToUnicode(num)}) / (${formatLatexToUnicode(den)})`;
  });

  // Handle superscripts: x^{2} or x^2 or x^\gamma
  res = res.replace(/\^\{([^{}]+)\}/g, (_match, exp) => {
    if (exp === '\\gamma' || exp === 'gamma') return 'ᵞ';
    let mapped = '';
    for (const char of exp) {
      mapped += SUPERSCRIPTS[char] || `^${char}`;
    }
    return mapped;
  });
  res = res.replace(/\^([0-9a-z])/g, (_match, char) => {
    return SUPERSCRIPTS[char] || `^${char}`;
  });

  // Handle subscripts: a_{11} or x_0
  res = res.replace(/_\{([^{}]+)\}/g, (_match, sub) => {
    let mapped = '';
    for (const char of sub) {
      mapped += SUBSCRIPTS[char] || `_${char}`;
    }
    return mapped;
  });
  res = res.replace(/_([0-9a-z])/g, (_match, char) => {
    return SUBSCRIPTS[char] || `_${char}`;
  });

  // Replace standard symbols
  for (const [sym, val] of Object.entries(LATEX_SYMBOLS)) {
    res = res.split(sym).join(val);
  }

  // Handle aligned environments, row spacing \\[8pt], and boxed answers
  res = res.replace(/\\begin\{aligned\}/g, '').replace(/\\end\{aligned\}/g, '');
  res = res.replace(/\\begin\{cases\}/g, '').replace(/\\end\{cases\}/g, '');
  res = res.replace(/\\{1,2}\[[0-9.]+(?:pt|em|px|ex)\]/g, '\n');
  res = res.replace(/\\boxed\{([^{}]+)\}/g, '[$1]');
  res = res.replace(/\\boxed\{([\s\S]+)\}/g, '[$1]');
  res = res.replace(/&/g, ' ');
  res = res.replace(/\\\\/g, '\n');

  // Remove leftover LaTeX wrappers like \text{...} and braces
  res = res.replace(/\\(?:text|textbf|mathrm|mathbf)\{([^{}]+)\}/g, '$1');
  res = res.replace(/\{([^{}]+)\}/g, '$1');
  res = res.replace(/\n{3,}/g, '\n\n');

  return res.trim();
}

/**
 * Mobile Math & Markdown Renderer component
 */
export const MathRendererMobile: React.FC<MathRendererMobileProps> = ({
  content,
  style,
  containerStyle,
  isBlock = false,
}) => {
  if (!content) return null;

  // Direct formula block
  if (isBlock) {
    const formatted = formatLatexToUnicode(content);
    return (
      <View style={[styles.equationBox, containerStyle]}>
        <Text style={[styles.equationText, style]}>{formatted}</Text>
      </View>
    );
  }

  // Split into multi-line display math blocks ($$...$$ or \begin{aligned}...\end{aligned}) and text blocks first
  const normalizedContent = content.replace(/\\n(?!(?:eq|u|abla|ot|ewline|oindent|ormalsize)\b)/g, '\n');
  const segments: Array<{ type: 'block' | 'text'; value: string }> = [];
  const blockRegex = /\$\$([\s\S]*?)\$\$|(\\begin\{(?:aligned|cases)\}[\s\S]*?\\end\{(?:aligned|cases)\})/g;
  let lastEnd = 0;
  let bMatch: RegExpExecArray | null;
  while ((bMatch = blockRegex.exec(normalizedContent)) !== null) {
    if (bMatch.index > lastEnd) {
      segments.push({ type: 'text', value: normalizedContent.slice(lastEnd, bMatch.index) });
    }
    segments.push({ type: 'block', value: (bMatch[1] ?? bMatch[2] ?? '').trim() });
    lastEnd = bMatch.index + bMatch[0].length;
  }
  if (lastEnd < normalizedContent.length) {
    segments.push({ type: 'text', value: normalizedContent.slice(lastEnd) });
  }

  return (
    <View style={[styles.container, containerStyle]}>
      {segments.map((seg, segIdx) => {
        if (seg.type === 'block') {
          const formatted = formatLatexToUnicode(seg.value);
          return (
            <View key={`blk-${segIdx}`} style={[styles.equationBox, containerStyle]}>
              <Text style={[styles.equationText, style]}>{formatted}</Text>
            </View>
          );
        }

        const lines = seg.value.split('\n');
        return lines.map((line, lineIdx) => {
          const trimmed = line.trim();

          // Empty line
          if (!trimmed) {
            return <View key={`${segIdx}-${lineIdx}`} style={styles.spacer} />;
          }

          // Headings: ###
          if (trimmed.startsWith('### ')) {
            return (
              <Text key={`${segIdx}-${lineIdx}`} style={styles.h3}>
                {trimmed.replace(/^###\s+/, '')}
              </Text>
            );
          }
          if (trimmed.startsWith('## ')) {
            return (
              <Text key={`${segIdx}-${lineIdx}`} style={styles.h2}>
                {trimmed.replace(/^##\s+/, '')}
              </Text>
            );
          }

          // Bullet point
          const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('* ');
          const textContent = isBullet ? trimmed.substring(2) : trimmed;

          // Process bold tokens and inline math tokens in text
          const tokens: Array<{ type: 'text' | 'bold' | 'math' | 'code'; value: string }> = [];
          let remaining = textContent;

          while (remaining.length > 0) {
            // Check for bold: **text**
            const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
            // Check for math: $math$
            const mathMatch = remaining.match(/\$([^\$]+?)\$/);
            // Check for code: `code`
            const codeMatch = remaining.match(/`([^`]+?)`/);

            let firstIdx = -1;
            let matchType: 'bold' | 'math' | 'code' | null = null;
            let matchedStr = '';
            let innerVal = '';

            if (boldMatch && boldMatch.index !== undefined) {
              firstIdx = boldMatch.index;
              matchType = 'bold';
              matchedStr = boldMatch[0];
              innerVal = boldMatch[1];
            }
            if (mathMatch && mathMatch.index !== undefined && (firstIdx === -1 || mathMatch.index < firstIdx)) {
              firstIdx = mathMatch.index;
              matchType = 'math';
              matchedStr = mathMatch[0];
              innerVal = mathMatch[1];
            }
            if (codeMatch && codeMatch.index !== undefined && (firstIdx === -1 || codeMatch.index < firstIdx)) {
              firstIdx = codeMatch.index;
              matchType = 'code';
              matchedStr = codeMatch[0];
              innerVal = codeMatch[1];
            }

            if (matchType === null || firstIdx === -1) {
              tokens.push({ type: 'text', value: remaining });
              break;
            }

            if (firstIdx > 0) {
              tokens.push({ type: 'text', value: remaining.substring(0, firstIdx) });
            }

            tokens.push({ type: matchType, value: innerVal });
            remaining = remaining.substring(firstIdx + matchedStr.length);
          }

          return (
            <View key={`${segIdx}-${lineIdx}`} style={[styles.lineRow, isBullet && styles.bulletRow]}>
              {isBullet && <Text style={styles.bulletDot}>• </Text>}
              <Text style={[styles.baseText, style]}>
                {tokens.map((token, tIdx) => {
                  if (token.type === 'bold') {
                    return (
                      <Text key={tIdx} style={styles.boldText}>
                        {token.value}
                      </Text>
                    );
                  }
                  if (token.type === 'math') {
                    return (
                      <Text key={tIdx} style={styles.mathInlineText}>
                        {formatLatexToUnicode(token.value)}
                      </Text>
                    );
                  }
                  if (token.type === 'code') {
                    return (
                      <Text key={tIdx} style={styles.codeText}>
                        {token.value}
                      </Text>
                    );
                  }
                  return <Text key={tIdx}>{token.value}</Text>;
                })}
              </Text>
            </View>
          );
        });
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
  },
  spacer: {
    height: 8,
  },
  lineRow: {
    marginVertical: 2,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 8,
  },
  bulletDot: {
    fontSize: 14,
    color: THEME.colors.teal,
    marginRight: 4,
    lineHeight: 20,
  },
  baseText: {
    fontSize: 14,
    lineHeight: 22,
    color: THEME.colors.textPrimary,
  },
  boldText: {
    fontWeight: '700',
    color: THEME.colors.tealDark,
  },
  mathInlineText: {
    fontFamily: 'serif',
    fontStyle: 'italic',
    color: THEME.colors.teal, // Teal accent
    fontWeight: '600',
  },
  codeText: {
    fontFamily: 'monospace',
    backgroundColor: '#F1F5F9',
    color: THEME.colors.tealDark,
    fontSize: 12,
  },
  h2: {
    fontSize: 16,
    fontWeight: '700',
    color: THEME.colors.tealDark,
    marginTop: 10,
    marginBottom: 4,
  },
  h3: {
    fontSize: 15,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
    marginTop: 8,
    marginBottom: 4,
  },
  equationBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  equationText: {
    fontFamily: 'serif',
    fontSize: 15,
    color: '#0F172A',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '500',
  },
});
