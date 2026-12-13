import assert from 'node:assert/strict';
import { normalizeStoredLatex } from '../web/lib/latexNormalization';

const raw = "\\\\[ \\\\text{Range}=\\\\left\\\\{\\\\frac{1}{2}\\\\right\\\\} \\\\]";
const expected = "\\[ \\text{Range}=\\left\\{\\frac{1}{2}\\right\\} \\]";
assert.equal(normalizeStoredLatex(raw), expected, 'double-escaped display math should be repaired');

const inline = "Value: \\\\(x=\\\\frac{1}{2}\\\\)";
const inlineExpected = "Value: \\(x=\\frac{1}{2}\\)";
assert.equal(normalizeStoredLatex(inline), inlineExpected, 'double-escaped inline math should be repaired');

const rowSpacing = "a \\\\[8pt] b";
assert.equal(normalizeStoredLatex(rowSpacing), rowSpacing, 'intentional TeX row spacing should be preserved');
const code = "Inline `\\\\frac{1}{2}`";
assert.equal(normalizeStoredLatex(code), code, 'inline code should not be changed');
const fenced = "```tex\\n\\\\frac{1}{2}\\n```";
assert.equal(normalizeStoredLatex(fenced), fenced, 'fenced code should not be changed');

process.stdout.write('LaTeX normalization checks passed.\\n');
