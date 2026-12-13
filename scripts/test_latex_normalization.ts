import assert from 'node:assert/strict';
import { normalizeStoredLatex } from '../web/lib/latexNormalization';

const slash = String.fromCharCode(92);
const raw = slash + slash + '[ ' + slash + slash + 'text{Range}=' + slash + slash + 'left' + slash + slash + '{' + slash + slash + 'frac{1}{2}' + slash + slash + 'right' + slash + slash + '} ' + slash + slash + ']';
const expected = slash + '[ ' + slash + 'text{Range}=' + slash + 'left' + slash + '{' + slash + 'frac{1}{2}' + slash + 'right' + slash + '} ' + slash + ']';
assert.equal(normalizeStoredLatex(raw), expected, 'double-escaped display math should be repaired');

const inline = 'Value: ' + slash + slash + '(x=' + slash + slash + 'frac{1}{2}' + slash + slash + ')';
const inlineExpected = 'Value: ' + slash + '(x=' + slash + 'frac{1}{2}' + slash + ')';
assert.equal(normalizeStoredLatex(inline), inlineExpected, 'double-escaped inline math should be repaired');

const rowSpacing = 'a ' + slash + slash + '[8pt] b';
assert.equal(normalizeStoredLatex(rowSpacing), rowSpacing, 'intentional TeX row spacing should be preserved');
const inlineCode = 'Inline `' + slash + slash + 'frac{1}{2}`';
assert.equal(normalizeStoredLatex(inlineCode), inlineCode, 'inline code should not be changed');
const newline = String.fromCharCode(10);
const fenced = '```tex' + newline + slash + slash + 'frac{1}{2}' + newline + '```';
assert.equal(normalizeStoredLatex(fenced), fenced, 'fenced code should not be changed');

process.stdout.write('LaTeX normalization checks passed.' + newline);
