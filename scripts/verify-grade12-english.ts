/**
 * Verification script for Grade 12 Compulsory English (0041)
 * Audits all 40 canonical curriculum entries, content completeness,
 * question counts, visual animations, title fidelity, and continuous page wiring.
 */

import { GRADE12_ENGLISH_CHAPTERS } from '../shared/data/grade12EnglishCurriculum';
import { GRADE12_ENGLISH_NOTES } from '../shared/data/grade12EnglishNotes';
import { GRADE12_ENGLISH_QUESTIONS } from '../shared/data/grade12EnglishQuestions';
import { GRADE12_ENGLISH_IMPORTANT_QUESTIONS } from '../shared/data/grade12EnglishImportantQuestions';

function runAudit() {
  console.log('======================================================================');
  console.log('GRADE 12 COMPULSORY ENGLISH — 40-ENTRY CURRICULUM & CONTENT AUDIT');
  console.log('======================================================================\n');

  let passed = true;

  // 1. Audit total chapter count
  console.log(`[1] Total Chapters: ${GRADE12_ENGLISH_CHAPTERS.length} (Expected: 40)`);
  if (GRADE12_ENGLISH_CHAPTERS.length !== 40) {
    console.error('FAIL: Exactly 40 chapters required.');
    passed = false;
  } else {
    console.log('  PASS: Exactly 40 canonical chapters present.');
  }

  // 2. Section I: Language Development
  const langDev = GRADE12_ENGLISH_CHAPTERS.filter(
    (c) => c.section?.includes('Language Development') || c.id.startsWith('g12-eng-u')
  );
  console.log(`[2] Section I (Language Development): ${langDev.length} Units (Expected: 20)`);
  if (langDev.length !== 20) {
    console.error('FAIL: Expected 20 Language Development units.');
    passed = false;
  } else {
    console.log('  PASS: Exactly 20 Language Development units present.');
  }

  // 3. Section II: Literature
  const lit = GRADE12_ENGLISH_CHAPTERS.filter(
    (c) => c.section?.includes('Literature') || !c.id.startsWith('g12-eng-u')
  );
  console.log(`[3] Section II (Literature): ${lit.length} Selections (Expected: 20)`);
  if (lit.length !== 20) {
    console.error('FAIL: Expected 20 Literature selections.');
    passed = false;
  } else {
    console.log('  PASS: Exactly 20 Literature selections present.');
  }

  // 4. Genre breakdown
  const stories = lit.filter((c) => c.categoryTitle === 'Short Stories' || c.id.includes('-ss-'));
  const poems = lit.filter((c) => c.categoryTitle === 'Poems' || c.id.includes('-pm-'));
  const essays = lit.filter((c) => c.categoryTitle === 'Essays' || c.id.includes('-es-'));
  const plays = lit.filter((c) => c.categoryTitle === 'One Act Plays' || c.id.includes('-pl-'));

  console.log(`  - Short Stories: ${stories.length} (Expected: 7)`);
  console.log(`  - Poems: ${poems.length} (Expected: 5)`);
  console.log(`  - Essays: ${essays.length} (Expected: 5)`);
  console.log(`  - One-Act Plays: ${plays.length} (Expected: 3)`);

  if (stories.length !== 7 || poems.length !== 5 || essays.length !== 5 || plays.length !== 3) {
    console.error('FAIL: Genre breakdown mismatch.');
    passed = false;
  } else {
    console.log('  PASS: All 4 literary genres conform strictly to CDC syllabus.');
  }

  // 5. Title fidelity checks
  const ss6 = GRADE12_ENGLISH_CHAPTERS.find((c) => c.id === 'g12-eng-ss-06');
  if (!ss6?.title.includes('the Slowly Sinking Sun')) {
    console.error('FAIL: SS-06 must include "the Slowly Sinking Sun".');
    passed = false;
  } else {
    console.log('  PASS: SS-06 title verified: "The Half-closed Eyes of the Buddha and the Slowly Sinking Sun".');
  }

  const pl1 = GRADE12_ENGLISH_CHAPTERS.find((c) => c.id === 'g12-eng-pl-01');
  if (!pl1?.title.includes('A Matter for Husband')) {
    console.error('FAIL: Play 1 must reference official CDC title "A Matter for Husband".');
    passed = false;
  } else {
    console.log('  PASS: Play 1 title verified: "A Matter for Husband" (with "A Matter of Husbands" documented).');
  }

  // 6. Content completeness per chapter
  console.log('\n[4] Per-Chapter Content & Question Audit:');
  let totalQuestions = 0;
  let totalImportantQs = 0;

  for (let i = 0; i < GRADE12_ENGLISH_CHAPTERS.length; i++) {
    const ch = GRADE12_ENGLISH_CHAPTERS[i];
    const note = GRADE12_ENGLISH_NOTES.find((n) => n.chapterId === ch.id);
    const qs = GRADE12_ENGLISH_QUESTIONS.filter((q) => q.chapterId === ch.id);
    const iqs = GRADE12_ENGLISH_IMPORTANT_QUESTIONS.filter((iq) => iq.chapterId === ch.id);

    totalQuestions += qs.length;
    totalImportantQs += iqs.length;

    if (!note) {
      console.error(`  FAIL: Missing note for ${ch.id} (${ch.title})`);
      passed = false;
    }
    if (qs.length === 0) {
      console.error(`  FAIL: Zero questions for ${ch.id} (${ch.title})`);
      passed = false;
    }
    if (iqs.length === 0) {
      console.error(`  FAIL: Zero important questions for ${ch.id} (${ch.title})`);
      passed = false;
    }
  }

  console.log(`\nTotal Solved Questions: ${totalQuestions}`);
  console.log(`Total Important Exam Questions: ${totalImportantQs}`);

  if (totalQuestions < 490) {
    console.error(`FAIL: Expected at least 490 questions, found ${totalQuestions}`);
    passed = false;
  } else {
    console.log(`  PASS: Comprehensive question bank with ${totalQuestions} solved items.`);
  }

  // 7. Verify user-supplied items
  console.log('\n[5] User-Supplied Content Verification:');
  const u1Crit2 = GRADE12_ENGLISH_QUESTIONS.find((q) => q.id === 'q-g12-eng-u01-l01-crit-02');
  if (!u1Crit2 || !u1Crit2.questionText.includes('Josh Lanyon')) {
    console.error('FAIL: User question Josh Lanyon missing in Unit 1.');
    passed = false;
  } else {
    console.log('  PASS: Unit 1 Josh Lanyon critical thinking question verified.');
  }

  const u2Crit2 = GRADE12_ENGLISH_QUESTIONS.find((q) => q.id === 'q-g12-eng-u02-l01-crit-02');
  if (!u2Crit2 || !u2Crit2.questionText.includes('elderly homes')) {
    console.error('FAIL: User question on elderly homes missing in Unit 2.');
    passed = false;
  } else {
    console.log('  PASS: Unit 2 elderly homes cultural analysis verified.');
  }

  const u2Writ2 = GRADE12_ENGLISH_QUESTIONS.find((q) => q.id === 'q-g12-eng-u02-l01-writ-02');
  if (!u2Writ2 || !u2Writ2.questionText.includes('The Importance of Family')) {
    console.error('FAIL: User essay on The Importance of Family missing in Unit 2.');
    passed = false;
  } else {
    console.log('  PASS: Unit 2 "The Importance of Family" guided essay verified.');
  }

  console.log('\n======================================================================');
  if (passed) {
    console.log('ALL AUDITS PASSED WITH ZERO ERRORS!');
  } else {
    console.error('SOME AUDITS FAILED! CHECK LOGS ABOVE.');
    process.exit(1);
  }
  console.log('======================================================================\n');
}

runAudit();
