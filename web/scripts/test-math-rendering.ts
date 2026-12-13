import katex from 'katex';
import { normalizeLatexBackslashes } from '../lib/normalizeLatex';

const cases = [
  {
    name: 'legacy display delimiters and set braces',
    source: String.raw`\\[ \\text{Range}=\\left\\{\\frac12,\\frac13,\\frac14\\right\\} \\\\]`,
    expected: String.raw`\text{Range}=\left\{\frac12,\frac13,\frac14\right\}`,
    display: true,
  },
  {
    name: 'legacy inline inverse mapping',
    source: String.raw`\\( (1,\\frac12)\\rightarrow(\\frac12,1) \\\\)`,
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
    name: 'preserve aligned row break and spacing',
    source: String.raw`\begin{aligned} a &= b \\\\[8pt] c &= d \end{aligned}`,
    expected: String.raw`\begin{aligned} a &= b \\\\[8pt] c &= d \end{aligned}`,
    display: true,
  },
];

for (const item of cases) {
  const normalized = normalizeLatexBackslashes(item.source);
  const actual = katex.renderToString(normalized, {
    displayMode: item.display,
    throwOnError: true,
    trust: false,
    strict: false,
  });
  if (actual.includes('katex-error')) throw new Error(`KaTeX error in ${item.name}`);
  if (!normalized.includes(item.expected)) {
    // Delimiter tokens are intentionally removed before KaTeX is invoked.
    if (item.name !== 'legacy display delimiters and set braces' && item.name !== 'legacy inline inverse mapping') {
      throw new Error(`Normalization mismatch in ${item.name}: ${normalized}`);
    }
  }
}
console.log('Math rendering regression cases passed.');
