import katex from 'katex';
import { normalizeLatexBackslashes, normalizePlainMathExponents } from '../lib/normalizeLatex';

function stripDelimiters(source: string): string {
  let value = normalizeLatexBackslashes(source.trim());
  const slash = String.fromCharCode(92);
  if (value.startsWith(slash + '[')) value = value.slice(2);
  if (value.endsWith(slash + ']')) value = value.slice(0, -2);
  if (value.startsWith(slash + '(')) value = value.slice(2);
  if (value.endsWith(slash + ')')) value = value.slice(0, -2);
  return value.trim();
}

const exponentCases = [
  [String.raw`10^-9`, String.raw`10^{-9}`],
  [String.raw`1.1 \times 10^25`, String.raw`1.1 \times 10^{25}`],
  [String.raw`\alpha^2`, String.raw`\alpha^{2}`],
] as const;

for (const [source, expected] of exponentCases) {
  const normalized = normalizePlainMathExponents(source);
  if (normalized !== expected) throw new Error('Plain exponent normalization mismatch: ' + source + ' -> ' + normalized);
  katex.renderToString(normalized, { throwOnError: true, trust: false, strict: false });
}

const cases = [
  {
    name: 'legacy display delimiters, fractions and set braces',
    source: String.raw`\\[ \text{Range}=\left\\{\frac12,\frac13,\frac14\right\\} \\]`,
    expected: String.raw`\text{Range}=\left\{\frac12,\frac13,\frac14\right\}`,
    display: true,
  },
  {
    name: 'legacy inline inverse mapping',
    source: String.raw`\\( (1,\frac12)\\rightarrow(\frac12,1) \\)`,
    expected: String.raw`(1,\frac12)\rightarrow(\frac12,1)`,
    display: false,
  },
  {
    name: 'canonical fraction',
    source: String.raw`\frac{x+1}{5}`,
    expected: String.raw`\frac{x+1}{5}`,
    display: false,
  },
  {
    name: 'negative scientific exponent',
    source: String.raw`10^{-9}`,
    expected: String.raw`10^{-9}`,
    display: false,
  },
  {
    name: 'multi-digit scientific exponent',
    source: String.raw`1.1 \times 10^{25}`,
    expected: String.raw`1.1 \times 10^{25}`,
    display: false,
  },
  {
    name: 'preserve aligned row break and spacing',
    source: String.raw`\begin{aligned} a &= b \\[8pt] c &= d \end{aligned}`,
    expected: String.raw`\begin{aligned} a &= b \\[8pt] c &= d \end{aligned}`,
    display: true,
  },
];

for (const item of cases) {
  const normalized = stripDelimiters(item.source);
  if (normalized !== item.expected) throw new Error(`Normalization mismatch in ${item.name}: ${normalized}`);
  const html = katex.renderToString(normalized, { displayMode: item.display, throwOnError: true, trust: false, strict: false });
  if (html.includes('katex-error')) throw new Error(`KaTeX error in ${item.name}`);
}
console.log('Math rendering regression cases passed.');
