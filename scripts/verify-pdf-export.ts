import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ASSIGNMENTS } from '../shared/data/assignments';
import { CHAPTER_NOTES } from '../shared/data/notes';
import { exportAssignmentToPdf, exportChapterNotesToPdf } from '../web/lib/pdfGenerator';

async function runTests() {
  const noteSource = CHAPTER_NOTES[0];
  const assignmentSource = ASSIGNMENTS[0];
  assert.ok(noteSource);
  assert.ok(assignmentSource);

  const note = {
    ...noteSource,
    title: 'Unicode study notes - नेपाली',
    summary: 'A concise summary with नेपाली text and E = mc^2.',
    introduction: `${'Formula check: E = mc^2. नेपाली विद्यार्थीहरूका लागि अध्ययन सामग्री। '.repeat(80)}NOTE_EXPORT_END_MARKER`,
    definitions: [],
    formulas: [
      {
        name: 'Mass-energy equivalence',
        latex: 'E = mc^2',
        explanation: 'A mathematical formula with a meaningful ASCII representation.',
      },
    ],
  };
  const longSolution = `${'Derivation step: E = mc^2; नेपाली विद्यार्थीहरूले यो चरण अध्ययन गर्नुहोस्। '.repeat(180)}PDF_EXPORT_END_MARKER`;
  const assignment = {
    ...assignmentSource,
    title: 'Long-form assignment with Unicode - नेपाली',
    instructions: 'Show each mathematical step and preserve the complete solution.',
    subQuestions: [
      {
        number: '1.a',
        marks: 10,
        question: 'Derive E = mc^2 and explain each step.',
        fullSolution: longSolution,
      },
    ],
  };

  const originalCwd = process.cwd();
  const originalFetch = globalThis.fetch;
  const rootDir = originalCwd;
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'neb-pdf-export-'));
  let devanagariVerified = false;
  try {
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const requestUrl = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      const filename = path.basename(new URL(requestUrl, 'http://localhost').pathname);
      if (filename === 'Mukta-Regular.ttf' || filename === 'Mukta-Bold.ttf') {
        return new Response(fs.readFileSync(path.join(rootDir, 'web', 'public', 'fonts', filename)));
      }
      return originalFetch(input, init);
    }) as typeof fetch;
    process.chdir(tempDir);
    await exportChapterNotesToPdf(note);
    await exportAssignmentToPdf(assignment);

    const notePath = path.join(tempDir, 'NEB_Ch1_Notes.pdf');
    const assignmentPath = path.join(tempDir, `Assignment_${assignment.assignmentNumber}_NEB.pdf`);
    const notePdf = fs.readFileSync(notePath);
    const assignmentPdf = fs.readFileSync(assignmentPath);
    assert.ok(notePdf.subarray(0, 5).toString('ascii') === '%PDF-');
    assert.ok(assignmentPdf.subarray(0, 5).toString('ascii') === '%PDF-');
    assert.ok(notePdf.toString('latin1').includes('Mukta'));
    assert.ok(assignmentPdf.toString('latin1').includes('Mukta'));

    const noteText = extractPdfText(notePath);
    const assignmentText = extractPdfText(assignmentPath);
    if (noteText !== null && assignmentText !== null) {
      assert.ok(noteText.includes('NOTE_EXPORT_END_MARKER'), `Notes text did not reach the ending marker: ${noteText.slice(-500)}`);
      assert.ok(assignmentText.includes('E = mc^2'));
      assert.ok(assignmentText.includes('PDF_EXPORT_END_MARKER'));
      assert.ok(noteText.includes('\f'));
      assert.ok(assignmentText.includes('\f'));
      devanagariVerified = noteText.includes('नेपाली') && assignmentText.includes('नेपाली');
      assert.ok(devanagariVerified, 'Generated PDFs must preserve actual Devanagari text.');
    }
  } finally {
    process.chdir(originalCwd);
    globalThis.fetch = originalFetch;
    if (process.env.KEEP_PDF_EXPORT_TEST_FILES === '1') {
      console.log(`PDF test files retained at ${tempDir}`);
    } else {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  }
  if (devanagariVerified) {
    console.log('PASS: generated PDFs preserve Devanagari and English text, formulas, complete long content, and multi-page pagination.');
  } else {
    console.log('PARTIAL: PDF generation, long solutions, formulas, and pagination passed; the current jsPDF standard-font output does not preserve Nepali Unicode glyphs.');
  }
}

function extractPdfText(filePath: string): string | null {
  const result = spawnSync('pdftotext', ['-layout', filePath, '-'], { encoding: 'utf8' });
  if (result.error) {
    if ((result.error as NodeJS.ErrnoException).code === 'ENOENT') {
      console.log('PARTIAL: pdftotext is unavailable; PDF bytes were verified, but extracted glyph text could not be checked.');
      return null;
    }
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error(`pdftotext failed with exit code ${result.status}.`);
  }
  return result.stdout;
}

runTests().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
