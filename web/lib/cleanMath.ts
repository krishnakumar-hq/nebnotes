import { normalizeLatexBackslashes, normalizePlainMathExponents } from './normalizeLatex';

export function cleanMath(str: string): string {
  let s = normalizePlainMathExponents(normalizeLatexBackslashes(str.trim()));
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
