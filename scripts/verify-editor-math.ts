import assert from 'node:assert/strict';
import { editorMathIssues } from '../web/lib/editorMathDiagnostics';
import { adminStorageDiagnostic } from '../web/lib/adminStorageDiagnostics';

for (const source of [
  '$x^2 + \\frac{1}{2}$',
  '$$\\begin{pmatrix}1 & 2 \\\\ 3 & 4\\end{pmatrix}$$',
  '\\(\\sqrt{x}\\)',
  '\\[\\int_0^1 x^2\\,dx\\]',
  '`$not math`',
]) assert.deepEqual(editorMathIssues(source), [], source);

assert.equal(editorMathIssues('$\\unknowncommand{x}$').length, 1);
assert.equal(editorMathIssues('$$x + 1').length, 1);
assert.equal(editorMathIssues('Text \\(x^2').length, 1);
assert.equal(adminStorageDiagnostic(new Error('no such table: managed_calendar_events'), 'Calendar').code, 'STORAGE_TABLE_MISSING');
assert.equal(adminStorageDiagnostic(new Error('no such column: date_iso'), 'Calendar').code, 'STORAGE_COLUMN_MISSING');
assert.equal(adminStorageDiagnostic(new Error('network timeout'), 'Contest').code, 'STORAGE_CONNECTION');
assert.equal(adminStorageDiagnostic(new Error('private query text'), 'Contest').code, 'STORAGE_QUERY_FAILED');
console.log('Editor math diagnostics passed.');
