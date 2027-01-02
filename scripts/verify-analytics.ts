import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { ActiveStudyTimer } from '../web/lib/analytics/activeTimer';
import { listAssessmentIds, resolveAssessmentDefinition } from '../web/lib/analytics/assessmentManifest';
import { resolveCurriculumContextFromPath } from '../web/lib/analytics/curriculumContext';
import { validateMcqAttemptServer } from '../web/lib/analytics/mcqAnswerKey';
import { buildPublishedMcqAssessmentDefinitions, filterPublishedMcqs, toStudentVisibleMcq } from '../web/lib/publishedMcqs';
import { MCQ_ANSWER_KEY_MAP } from '../shared/data/mcqAnswerKeyMap';
import { deriveStudentKey } from '../web/lib/analytics/pseudonym';
import {
  deleteStudentAnalyticsData,
  escapeCsvCell,
  getAdminAnalyticsData,
  getStudentDashboardData,
  ingestAnalyticsBatch,
  runRetentionCleanup,
  updateStudentPreferences,
} from '../web/lib/analytics/service';
import { computeStreakFromDates, isMeaningfulStudyDay } from '../web/lib/analytics/streakEngine';
import {
  getSubjectDisplayName,
  getUnitDisplayName,
  loadQuestionDetailAsync,
  resolveLessonHref,
} from '../web/lib/analytics/curriculumLookup';
import type { D1DatabaseLike, D1PreparedStatementLike } from '../web/lib/analytics/types';
import { getNepalDateString, isConsecutiveDay } from '../web/lib/studyStreak';
import { POST as eventsPost } from '../web/app/api/analytics/events/route';
import { GET as studentGet } from '../web/app/api/analytics/student/route';
import { GET as adminGet } from '../web/app/api/analytics/admin/route';
import { GET as adminExportGet } from '../web/app/api/analytics/admin/export/route';
import { NextRequest } from 'next/server';

function createSqliteD1Adapter(sqlDb: DatabaseSync): D1DatabaseLike {
  const makeStatement = (query: string, boundValues: unknown[] = []): D1PreparedStatementLike => {
    const normalizedSql = query.replace(/\?(\d+)/g, '?$1');
    return {
      bind(...values: unknown[]) {
        return makeStatement(normalizedSql, values);
      },
      async first<T = Record<string, unknown>>(colName?: string): Promise<T | null> {
        const stmt = sqlDb.prepare(normalizedSql);
        const row = stmt.get(...(boundValues as any[])) as Record<string, unknown> | undefined;
        if (!row) return null;
        if (colName) return (row[colName] as T) ?? null;
        return row as T;
      },
      async run() {
        const stmt = sqlDb.prepare(normalizedSql);
        const info = stmt.run(...(boundValues as any[]));
        return { success: true, meta: { changes: Number(info.changes) } };
      },
      async all<T = Record<string, unknown>>() {
        const stmt = sqlDb.prepare(normalizedSql);
        const rows = stmt.all(...(boundValues as any[])) as T[];
        return { success: true, results: rows, meta: {} };
      },
    };
  };

  return {
    prepare(query: string) {
      return makeStatement(query);
    },
    async batch(statements: D1PreparedStatementLike[]) {
      const results: Array<{ success: boolean; results?: unknown[] }> = [];
      for (const s of statements) {
        const r = await s.run();
        results.push({ success: r.success, results: r.results });
      }
      return results;
    },
  };
}

async function runTests() {
  console.log('==========================================================');
  console.log('NEB NOTES NEPAL — LEARNING ANALYTICS TEST SUITE');
  console.log('==========================================================');

  // Initialize real D1 schema in in-memory SQLite
  const sqlite = new DatabaseSync(':memory:');
  const migrationSql = fs.readFileSync(
    path.resolve('migrations/0001_learning_analytics.sql'),
    'utf8'
  );
  const migration2Sql = fs.readFileSync(
    path.resolve('migrations/0002_quiz_verification_and_optout.sql'),
    'utf8'
  );
  const migration13Sql = fs.readFileSync(
    path.resolve('migrations/0013_admin_portal_contests_and_activity.sql'),
    'utf8'
  );
  sqlite.exec(migrationSql);
  sqlite.exec(migration2Sql);
  sqlite.exec(migration13Sql);
  const d1 = createSqliteD1Adapter(sqlite);
  (globalThis as unknown as Record<string, unknown>).__MOCK_ANALYTICS_DB__ = d1;

  // 1. Server-side MCQ validation & fake client-supplied correctness rejection
  const validChem = validateMcqAttemptServer('chem-u1-mcq-1', '0');
  assert.equal(validChem.isCorrect, true);
  assert.equal(validChem.verificationSource, 'server_registry');

  const wrongChem = validateMcqAttemptServer('chem-u1-mcq-1', '2');
  assert.equal(wrongChem.isCorrect, false);

  const unverifiedMcq = validateMcqAttemptServer('unknown-fake-qid', '0');
  assert.equal(unverifiedMcq.isCorrect, false);
  assert.equal(unverifiedMcq.verificationSource, 'unverified_client');
  console.log('PASS [1]: Server-side MCQ answer validation rejects unverified/fake correctness');

  // 1b. Published Studio MCQs: exact curriculum scope, server-only answer keys and assessment totals.
  const studioQuestion = {
    id: 'published-g12-physics-c25-001',
    programme: 'school',
    grade: '12',
    stream: 'science',
    subjectId: 'g12-sci-physics',
    chapterId: 'g12-phy-c25',
    topicTitle: 'Earthquake',
    subtopicTitle: 'Magnitude scales',
    questionText: 'Which scale measures earthquake magnitude?',
    options: [
      { key: 'A', text: 'Beaufort scale' },
      { key: 'B', text: 'Richter scale' },
      { key: 'C', text: 'Celsius scale' },
      { key: 'D', text: 'Mohs scale' },
    ],
    correctOptionKey: 'B',
    finalAnswer: 'Option B: Richter scale',
    mcqExplanation: 'The Richter scale measures earthquake magnitude.',
    status: 'published',
    marks: 1,
    difficulty: 'easy',
  };
  const visibleStudioQuestion = toStudentVisibleMcq(studioQuestion);
  assert.equal(visibleStudioQuestion.id, studioQuestion.id);
  assert.equal('correctOptionKey' in visibleStudioQuestion, false);
  assert.equal('finalAnswer' in visibleStudioQuestion, false);
  assert.equal('mcqExplanation' in visibleStudioQuestion, false);
  assert.deepEqual(
    filterPublishedMcqs([studioQuestion, { ...studioQuestion, id: 'draft-id', status: 'draft' }, { ...studioQuestion, id: 'other-chapter', chapterId: 'g12-phy-c24' }], {
      programme: 'school', grade: '12', stream: 'science', subjectId: 'g12-sci-physics', chapterId: 'g12-phy-c25',
    }).map((item) => item.id),
    [studioQuestion.id],
  );
  const studioManifest = buildPublishedMcqAssessmentDefinitions([
    studioQuestion,
    { ...studioQuestion, id: 'published-g12-physics-c25-002' },
    { ...studioQuestion, id: 'draft-only', status: 'draft' },
  ]);
  assert.equal(studioManifest.length, 1);
  assert.equal(studioManifest[0].assessmentId, 'published-mcq:school:12:science:g12-sci-physics:g12-phy-c25');
  assert.deepEqual(studioManifest[0].expectedQuestionIds, [
    'published-g12-physics-c25-001',
    'published-g12-physics-c25-002',
  ]);
  console.log('PASS [1b]: Published MCQ API whitelist hides answer keys and scopes by exact lesson');

  // 1c. End-to-end D1 storage: a published registry answer is server-graded and written to the student's attempt row.
  const studioSqlite = new DatabaseSync(':memory:');
  studioSqlite.exec(migrationSql);
  studioSqlite.exec(migration2Sql);
  studioSqlite.exec(migration13Sql);
  const studioD1 = createSqliteD1Adapter(studioSqlite);
  const studioTestId = 'published-test-server-grade-001';
  (MCQ_ANSWER_KEY_MAP as Record<string, readonly string[]>)[studioTestId] = ['B'];
  const studioAttempt = await ingestAnalyticsBatch(
    {
      sessionId: 'session-studio-mcq-test',
      platform: 'web',
      mcqAttempts: [{
        attemptId: 'attempt-studio-mcq-test-001',
        sessionId: 'session-studio-mcq-test',
        platform: 'web',
        context: {
          educationLevel: 'school',
          gradeOrProgramme: '12',
          subjectId: 'g12-sci-physics',
          unitId: 'g12-phy-c25',
          lessonId: 'g12-phy-c25',
          topicId: 'Earthquake',
          resourceId: studioTestId,
        },
        questionId: studioTestId,
        selectedOption: 'B',
        timeTakenMs: 1200,
        attemptNumber: 1,
        quizSessionId: 'quiz-studio-mcq-test',
      }],
    },
    { studentKey: 'stu_published_mcq_test', educationLevel: 'school', gradeOrProgramme: '12' },
    studioD1,
  );
  assert.equal(studioAttempt.storedMcqs, 1);
  assert.equal(studioAttempt.results?.[0]?.isCorrect, true);
  const storedStudioAttempt = studioSqlite.prepare(
    'SELECT student_key, question_id, selected_option, correct_option, is_correct, verification_source FROM mcq_attempts WHERE attempt_id = ?'
  ).get('attempt-studio-mcq-test-001') as Record<string, unknown>;
  assert.equal(storedStudioAttempt.student_key, 'stu_published_mcq_test');
  assert.equal(storedStudioAttempt.question_id, studioTestId);
  assert.equal(storedStudioAttempt.selected_option, 'B');
  assert.equal(String(storedStudioAttempt.correct_option).toLowerCase(), 'b');
  assert.equal(storedStudioAttempt.is_correct, 1);
  assert.equal(storedStudioAttempt.verification_source, 'server_registry');
  const managedId = 'managed-mcq-server-test';
  const managedAttempt = await ingestAnalyticsBatch(
    {
      sessionId: 'session-managed-mcq-test', platform: 'web',
      mcqAttempts: [{
        attemptId: 'attempt-managed-mcq-test', sessionId: 'session-managed-mcq-test', platform: 'web',
        context: {
          educationLevel: 'school', gradeOrProgramme: '12', subjectId: 'g12-sci-physics',
          unitId: 'g12-phy-c25', lessonId: 'g12-phy-c25', topicId: 'Earthquake', resourceId: managedId,
        },
        questionId: managedId, selectedOption: 'B', timeTakenMs: 1000, attemptNumber: 1,
        quizSessionId: 'quiz-managed-mcq-test',
      }],
    },
    { studentKey: 'stu_managed_mcq_test', educationLevel: 'school', gradeOrProgramme: '12' },
    studioD1,
    { mcqKeys: new Map([[managedId, 'B']]), assessments: new Map() },
  );
  assert.equal(managedAttempt.storedMcqs, 1);
  assert.equal(managedAttempt.results?.[0]?.isCorrect, true);
  assert.equal(managedAttempt.results?.[0]?.verificationSource, 'server_registry');
  studioSqlite.close();
  delete (MCQ_ANSWER_KEY_MAP as Record<string, readonly string[]>)[studioTestId];
  console.log('PASS [1c]: Server-graded published MCQ attempts persist to authenticated student D1 rows');


  // 2. Active Study Timer: visibility, focus, and idle exclusion
  const t0 = 1_700_000_000_000;
  const timer = new ActiveStudyTimer({ idleThresholdMs: 60_000, now: t0, isVisible: true, isFocused: true });
  // Active for 45 seconds
  assert.equal(timer.consumeAccumulatedSeconds(t0 + 45_000), 45);
  // Idle for 120 seconds without interaction -> only remaining 15s up to 60s idle deadline should count!
  assert.equal(timer.consumeAccumulatedSeconds(t0 + 165_000), 15);
  // Tab hidden -> 0 seconds counted
  timer.setVisibility(false, t0 + 170_000);
  assert.equal(timer.consumeAccumulatedSeconds(t0 + 230_000), 0);
  // Tab visible, window blurred -> 0 seconds counted
  timer.setVisibility(true, t0 + 240_000);
  timer.setFocus(false, t0 + 240_000);
  assert.equal(timer.consumeAccumulatedSeconds(t0 + 300_000), 0);
  console.log('PASS [2]: ActiveStudyTimer excludes background-tab, blurred-window, and idle time');

  // 3. Nepal timezone day boundaries & streak calculation
  const nepalBeforeMidnight = getNepalDateString(new Date('2026-12-01T18:10:00Z')); // 23:55 NPT
  const nepalAfterMidnight = getNepalDateString(new Date('2026-12-01T18:20:00Z'));  // 00:05 NPT next day
  assert.equal(nepalBeforeMidnight, '2026-12-01');
  assert.equal(nepalAfterMidnight, '2026-12-02');
  assert.equal(isConsecutiveDay(nepalBeforeMidnight, nepalAfterMidnight), true);

  assert.equal(isMeaningfulStudyDay({ activeSeconds: 60, mcqAttempted: 1, lessonsCompleted: 0, quizzesCompleted: 0 }), false);
  assert.equal(isMeaningfulStudyDay({ activeSeconds: 300, mcqAttempted: 0, lessonsCompleted: 0, quizzesCompleted: 0 }), true);
  assert.equal(isMeaningfulStudyDay({ activeSeconds: 20, mcqAttempted: 3, lessonsCompleted: 0, quizzesCompleted: 0 }), true);

  const streak = computeStreakFromDates(['2026-11-30', '2026-12-01', '2026-12-02'], '2026-12-02');
  assert.equal(streak.currentStreak, 3);
  assert.equal(streak.longestStreak, 3);
  assert.equal(streak.totalActiveDays, 3);
  console.log('PASS [3]: Asia/Kathmandu timezone boundaries & meaningful-day streak rules verified');

  // 4. Universal Curriculum Context Resolution (Grades 6-12 & Bachelor's Semesters 1-8)
  const g6Ctx = resolveCurriculumContextFromPath('/grades/6');
  assert.equal(g6Ctx.educationLevel, 'school');
  assert.equal(g6Ctx.gradeOrProgramme, '6');

  const g11Ctx = resolveCurriculumContextFromPath('/subjects/g11-sci-chem/chapters/g11-che-c01');
  assert.equal(g11Ctx.educationLevel, 'school');
  assert.equal(g11Ctx.gradeOrProgramme, '11');
  assert.equal(g11Ctx.subjectId, 'g11-sci-chem');
  assert.equal(g11Ctx.lessonId, 'g11-che-c01');

  const bachCtx = resolveCurriculumContextFromPath('/bachelors/csit/3', new URLSearchParams('courseId=csc206&unit=2'));
  assert.equal(bachCtx.educationLevel, 'bachelors');
  assert.equal(bachCtx.gradeOrProgramme, 'csit');
  assert.equal(bachCtx.semester, 3);
  assert.equal(bachCtx.subjectId, 'csc206');
  assert.equal(bachCtx.unitId, 'unit-2');
  console.log('PASS [4]: Universal curriculum context covers Grades 6-12 and Bachelor Semesters 1-8');

  // 5. Multi-student ingestion, fake client isCorrect override, idempotency, and isolation
  const stuA = await deriveStudentKey('firebase-uid-student-a');
  const stuB = await deriveStudentKey('firebase-uid-student-b');
  assert.notEqual(stuA, stuB);
  assert.ok(stuA.startsWith('stu_'));

  const batchResA = await ingestAnalyticsBatch(
    {
      sessionId: 'sess_a_1',
      platform: 'web',
      events: [
        {
          eventId: 'evt_a_1',
          sessionId: 'sess_a_1',
          eventType: 'lesson_completed',
          context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'g11-sci-chem', unitId: 'g11-che-c01', lessonId: 'g11-che-c01' },
          durationSeconds: 320,
          progressPercent: 100,
        },
      ],
      mcqAttempts: [
        {
          attemptId: 'mcq_a_1',
          sessionId: 'sess_a_1',
          context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'g11-sci-chem', unitId: 'g11-che-c01', lessonId: 'g11-che-c01', topicId: 'unit-1' },
          questionId: 'chem-u1-mcq-1',
          selectedOption: '0',
          timeTakenMs: 4200,
          attemptNumber: 1,
          isCorrect: false, // Client lies; server must mark true!
        },
        {
          attemptId: 'mcq_a_2',
          sessionId: 'sess_a_1',
          context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'g11-sci-chem', unitId: 'g11-che-c01', lessonId: 'g11-che-c01', topicId: 'unit-1' },
          questionId: 'chem-u1-mcq-3',
          selectedOption: '2', // Wrong (correct is 0)
          timeTakenMs: 6500,
          attemptNumber: 1,
          isCorrect: true, // Client lies; server must mark false!
        },
      ],
    },
    { studentKey: stuA, educationLevel: 'school', gradeOrProgramme: '11' },
    d1
  );

  assert.equal(batchResA.storedEvents, 1);
  assert.equal(batchResA.storedMcqs, 2);
  assert.equal(batchResA.results?.[0].isCorrect, true);
  assert.equal(batchResA.results?.[1].isCorrect, false);

  // Duplicate idempotency test: re-submitting same eventId & attemptId must store 0 new rows!
  const dupRes = await ingestAnalyticsBatch(
    {
      sessionId: 'sess_a_1',
      events: [
        {
          eventId: 'evt_a_1',
          sessionId: 'sess_a_1',
          eventType: 'lesson_completed',
          context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'g11-sci-chem', unitId: 'g11-che-c01', lessonId: 'g11-che-c01' },
          durationSeconds: 320,
        },
      ],
      mcqAttempts: [
        {
          attemptId: 'mcq_a_1',
          sessionId: 'sess_a_1',
          context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'g11-sci-chem' },
          questionId: 'chem-u1-mcq-1',
          selectedOption: '0',
          timeTakenMs: 4200,
        },
      ],
    },
    { studentKey: stuA },
    d1
  );
  assert.equal(dupRes.storedEvents, 0);
  assert.equal(dupRes.storedMcqs, 0);

  // Student B (Bachelor's Sem 3) + Anonymous visitor
  await ingestAnalyticsBatch(
    {
      sessionId: 'sess_b_1',
      platform: 'mobile',
      mcqAttempts: [
        {
          attemptId: 'mcq_b_1',
          sessionId: 'sess_b_1',
          context: { educationLevel: 'bachelors', gradeOrProgramme: 'csit', semester: 3, subjectId: 'csc206', unitId: 'unit-1' },
          questionId: 'chem-u1-mcq-1',
          selectedOption: '0',
          timeTakenMs: 3100,
        },
      ],
    },
    { studentKey: stuB, educationLevel: 'bachelors', gradeOrProgramme: 'csit', semester: 3 },
    d1
  );

  await ingestAnalyticsBatch(
    {
      sessionId: 'sess_anon_1',
      events: [
        {
          eventId: 'evt_anon_1',
          sessionId: 'sess_anon_1',
          eventType: 'page_view',
          context: { educationLevel: 'school', gradeOrProgramme: '10', subjectId: 'see-math' },
        },
      ],
    },
    null,
    d1
  );

  const dashA = await getStudentDashboardData(stuA, d1);
  const dashB = await getStudentDashboardData(stuB, d1);
  assert.equal(dashA.overview.totalMcqAttempted, 2);
  assert.equal(dashA.overview.totalMcqCorrect, 1);
  assert.equal(dashA.overview.overallAccuracy, 50);
  assert.equal(dashA.overview.totalStudySeconds, 320);
  assert.equal(dashA.overview.currentStreak, 1);
  assert.equal(dashB.overview.totalMcqAttempted, 1);
  assert.equal(dashB.overview.overallAccuracy, 100);
  console.log('PASS [5]: Multi-student isolation, server correctness override, idempotency, and anonymous separation verified');

  // 6. Admin Analytics & CSV Formula Injection Protection
  const adminAll = await getAdminAnalyticsData({}, d1);
  assert.equal(adminAll.overview?.totalRegisteredStudents, 2);
  assert.equal(adminAll.overview?.totalMcqAttempts, 3);
  assert.equal(adminAll.overview?.anonymousSessions, 1);

  const adminBach = await getAdminAnalyticsData({ educationLevel: 'bachelors', semester: 3 }, d1);
  assert.equal(adminBach.overview?.totalMcqAttempts, 1);
  assert.equal(escapeCsvCell('=CMD("calc")'), '"\'=CMD(""calc"")"');
  console.log('PASS [6]: Admin analytics filtering and CSV formula-injection protection verified');

  // 7. API Security: Unauthenticated / invalid token / oversized payload / unauthorized admin
  const unauthStudentReq = new NextRequest('https://nebnotes.pages.dev/api/analytics/student');
  const unauthStudentRes = await studentGet(unauthStudentReq);
  assert.equal(unauthStudentRes.status, 401);

  const unauthAdminReq = new NextRequest('https://nebnotes.pages.dev/api/analytics/admin');
  const unauthAdminRes = await adminGet(unauthAdminReq);
  assert.equal(unauthAdminRes.status, 401);

  const unauthExportReq = new NextRequest('https://nebnotes.pages.dev/api/analytics/admin/export');
  const unauthExportRes = await adminExportGet(unauthExportReq);
  assert.equal(unauthExportRes.status, 401);

  const badTokenReq = new NextRequest('https://nebnotes.pages.dev/api/analytics/events', {
    method: 'POST',
    headers: { Authorization: 'Bearer invalid.token.here' },
    body: JSON.stringify({ sessionId: 'sess_x', events: [] }),
  });
  const badTokenRes = await eventsPost(badTokenReq);
  assert.equal(badTokenRes.status, 401);

  const hugeBody = JSON.stringify({ sessionId: 'sess_x', padding: 'a'.repeat(70_000) });
  const oversizedReq = new NextRequest('https://nebnotes.pages.dev/api/analytics/events', {
    method: 'POST',
    body: hugeBody,
  });
  const oversizedRes = await eventsPost(oversizedReq);
  assert.equal(oversizedRes.status, 413);
  console.log('PASS [7]: API security (401 on unauth/invalid tokens, 413 on oversized payload) verified');

  // 8. Retention cleanup & Student Data Deletion
  const cleanup = await runRetentionCleanup('admin_test', 90, d1);
  assert.equal(cleanup.deletedEvents, 0); // Recent events preserved
  const deleted = await deleteStudentAnalyticsData(stuA, d1);
  assert.equal(deleted, true);
  const retainedAccount = await d1.prepare(
    'SELECT account_status, deleted_at FROM analytics_users WHERE student_key = ?1'
  ).bind(stuA).first<{ account_status: string; deleted_at: string | null }>();
  assert.ok(retainedAccount, 'learning activity deletion must preserve the student account-control row');
  assert.equal(retainedAccount.account_status, 'active', 'learning activity deletion must preserve account status');
  const dashAAfterDelete = await getStudentDashboardData(stuA, d1);
  assert.equal(dashAAfterDelete.overview.totalMcqAttempted, 0);
  console.log('PASS [8]: Retention policy & student analytics deletion verified');

  // 9. Secret fail-closed, trusted Pages forwarding, and missing ANALYTICS_DB 503 check
  const { getAnalyticsPepper } = await import('../web/lib/analytics/d1Client');
  const prevMock = (globalThis as unknown as Record<string, unknown>).__MOCK_ANALYTICS_DB__;
  const prevPepper = process.env.ANALYTICS_PSEUDONYM_PEPPER;
  delete (globalThis as unknown as Record<string, unknown>).__MOCK_ANALYTICS_DB__;
  delete process.env.ANALYTICS_PSEUDONYM_PEPPER;
  assert.throws(() => getAnalyticsPepper(), /ANALYTICS_PSEUDONYM_PEPPER/);

  const forwardedPepper = 'test-only-pages-forwarded-pepper-value';
  const forwardedHeaders = new Headers({
    'x-nebnotes-internal-analytics-pepper': forwardedPepper,
  });
  assert.equal(
    getAnalyticsPepper(forwardedHeaders, 'https://nebnotes.pages.dev/api/analytics/events'),
    forwardedPepper,
  );
  process.env.ANALYTICS_PSEUDONYM_PEPPER = 'worker-test-only-different-pepper';
  assert.equal(
    getAnalyticsPepper(forwardedHeaders, 'https://nebnotes.pages.dev/api/analytics/events'),
    forwardedPepper,
    'The Pages secret remains authoritative for public Pages requests',
  );
  assert.equal(
    getAnalyticsPepper(new Headers(), 'https://nebnotes.thisiskrishnashah.workers.dev/api/analytics/events'),
    'worker-test-only-different-pepper',
    'Direct Worker requests may use a configured Worker secret',
  );
  delete process.env.ANALYTICS_PSEUDONYM_PEPPER;
  assert.throws(
    () => getAnalyticsPepper(forwardedHeaders, 'https://nebnotes.thisiskrishnashah.workers.dev/api/analytics/events'),
    /ANALYTICS_PSEUDONYM_PEPPER/,
  );
  assert.throws(
    () => getAnalyticsPepper(forwardedHeaders, 'https://attacker.example/api/analytics/events'),
    /ANALYTICS_PSEUDONYM_PEPPER/,
  );

  const adminAnalyticsRouteSource = fs.readFileSync(path.resolve('web/app/api/analytics/admin/route.ts'), 'utf8');
  assert.doesNotMatch(
    adminAnalyticsRouteSource,
    /deriveStudentKey\(auth\.uid\)/,
    'Both admin analytics GET and POST routes must pass the Pages request context',
  );

  const gatewaySource = fs.readFileSync(path.resolve('web/pages-gateway/_worker.js'), 'utf8');
  assert.match(gatewaySource, /headers\.delete\(ANALYTICS_PEPPER_HEADER\)/);
  assert.match(gatewaySource, /headers\.set\(ANALYTICS_PEPPER_HEADER, pepper\.trim\(\)\)/);
  assert.match(gatewaySource, /ANALYTICS_PEPPER_PATH_PREFIXES\.some/);

  const requiredPepperPrefixes = [
    "/api/analytics",
    "/api/admin/auth-events",
    "/api/admin/students",
    "/api/bachelors",
    "/api/contact",
    "/api/student/support-tickets",
    "/api/profile-picture",
    "/api/published-mcqs",
  ];
  for (const prefix of requiredPepperPrefixes) {
    assert.ok(gatewaySource.includes(`"${prefix}"`), `Pages gateway forwards its trusted identity secret for ${prefix}`);
  }

  // Exercise the real Pages gateway: it must replace client-supplied headers
  // with the encrypted Pages runtime value on each identity-dependent API.
  const gatewayModuleUrl = `data:text/javascript;base64,${Buffer.from(gatewaySource).toString('base64')}`;
  const { default: pagesGateway } = await import(gatewayModuleUrl);
  let forwardedRequest: Request | null = null;
  const fakeService = {
    async fetch(request: Request) {
      forwardedRequest = request;
      return new Response('ok');
    },
  };
  const originalBody = JSON.stringify({ sessionId: 'gateway-secret-forwarding-test' });
  const gatewayRequest = new Request('https://nebnotes.pages.dev/api/analytics/events', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-nebnotes-internal-analytics-pepper': 'attacker-value' },
    body: originalBody,
  });
  await pagesGateway.fetch(gatewayRequest, {
    NEB_NOTES_WORKER: fakeService,
    ANALYTICS_PSEUDONYM_PEPPER: forwardedPepper,
  });
  assert.ok(forwardedRequest);
  assert.equal(forwardedRequest.headers.get('x-nebnotes-internal-analytics-pepper'), forwardedPepper);
  assert.equal(await forwardedRequest.text(), originalBody);

  const identityDependentRoutes = [
    '/api/bachelors/resources?courseId=csit-2079-csc115&unitNumber=2',
    '/api/bachelors/media/protected/example.pdf',
    '/api/published-mcqs?subjectId=csc115&unitNumber=2',
    '/api/profile-picture/session',
    '/api/contact',
    '/api/student/support-tickets',
    '/api/admin/students',
    '/api/auth/profile-bootstrap',
    '/api/admin/auth-events',
  ];
  for (const route of identityDependentRoutes) {
    forwardedRequest = null;
    const request = new Request(`https://nebnotes.pages.dev${route}`, {
      headers: { 'x-nebnotes-internal-analytics-pepper': 'attacker-value' },
    });
    await pagesGateway.fetch(request, {
      NEB_NOTES_WORKER: fakeService,
      ANALYTICS_PSEUDONYM_PEPPER: forwardedPepper,
    });
    assert.ok(forwardedRequest, `Gateway forwarded ${route}`);
    assert.equal(
      forwardedRequest.headers.get('x-nebnotes-internal-analytics-pepper'),
      forwardedPepper,
      `Gateway replaced browser-supplied secret for ${route}`,
    );
  }

  // When the Pages secret is absent, the gateway must strip a spoofed value.
  forwardedRequest = null;
  const noSecretRequest = new Request('https://nebnotes.pages.dev/api/analytics/events', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-nebnotes-internal-analytics-pepper': 'attacker-value' },
    body: '{}',
  });
  await pagesGateway.fetch(noSecretRequest, { NEB_NOTES_WORKER: fakeService });
  assert.ok(forwardedRequest);
  assert.equal(forwardedRequest.headers.get('x-nebnotes-internal-analytics-pepper'), null);

  if (prevPepper === undefined) delete process.env.ANALYTICS_PSEUDONYM_PEPPER;
  else process.env.ANALYTICS_PSEUDONYM_PEPPER = prevPepper;

  const missingDbReq = new NextRequest('https://nebnotes.pages.dev/api/analytics/events', {
    method: 'POST',
    body: JSON.stringify({
      sessionId: 'sess_no_db',
      events: [{ eventId: 'evt_no_db', sessionId: 'sess_no_db', eventType: 'page_view', context: { educationLevel: 'school', gradeOrProgramme: '10' } }],
    }),
  });
  const missingDbRes = await eventsPost(missingDbReq);
  assert.equal(missingDbRes.status, 503);

  (globalThis as unknown as Record<string, unknown>).__MOCK_ANALYTICS_DB__ = prevMock;
  console.log('PASS [9]: ANALYTICS_PSEUDONYM_PEPPER fail-closed & missing ANALYTICS_DB 503 verified');

  // 10. Anonymous Isolation, Unverified MCQ Separation, Server Quiz Marks, Mistake History, Opt-Out & UI Checks
  {
    // 10a. Anonymous MCQ & quiz submissions must NOT create student records
    const anonRes = await ingestAnalyticsBatch(
      {
        sessionId: 'sess_anon_block_test',
        events: [
          {
            eventId: 'evt_anon_pv',
            sessionId: 'sess_anon_block_test',
            eventType: 'page_view',
            context: { educationLevel: 'platform', gradeOrProgramme: 'general' },
          },
        ],
        mcqAttempts: [
          {
            attemptId: 'mcq_anon_1',
            sessionId: 'sess_anon_block_test',
            context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'chemistry' },
            questionId: 'chem-u1-mcq-1',
            selectedOption: '0',
            timeTakenMs: 1000,
          },
        ],
        quizAttempts: [
          {
            quizAttemptId: 'quiz_anon_1',
            sessionId: 'sess_anon_block_test',
            context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'chemistry' },
            totalQuestions: 5,
            attemptedQuestions: 5,
            skippedQuestions: 0,
            correctAnswers: 5,
            incorrectAnswers: 0,
            durationSeconds: 30,
            status: 'completed',
          },
        ],
      },
      null,
      d1
    );
    assert.equal(anonRes.storedEvents, 1);
    assert.equal(anonRes.storedMcqs, 0, 'Anonymous MCQ must not be stored');
    assert.equal(anonRes.storedQuizzes, 0, 'Anonymous quiz must not be stored');

    // 10b. Server-validated quiz marks & unverified MCQ separation
    const stuKey = await deriveStudentKey('firebase-uid-quiz-test');
    const qSessId = 'qs_verified_test_1';
    const candidateAssessments = listAssessmentIds()
      .map((id) => resolveAssessmentDefinition(id)!)
      .filter((d) => d && d.totalQuestions >= 2)
      .sort((a, b) => a.totalQuestions - b.totalQuestions);
    const quiz10Def = candidateAssessments[0];
    assert.ok(quiz10Def, 'Expected an authoritative assessment with >= 2 questions');
    const quiz10Mcqs = quiz10Def.expectedQuestionIds.map((qId, idx) => {
      const k = MCQ_ANSWER_KEY_MAP[qId];
      assert.ok(k && k.length > 0, `Missing key for ${qId}`);
      const correctOpt = k[0];
      const wrongOpt = ['0', '1', '2', '3'].find((opt) => !k.includes(opt)) || '9';
      return {
        attemptId: `mcq_q_${idx}`,
        sessionId: 'sess_quiz_stu',
        quizSessionId: qSessId,
        context: { educationLevel: 'school' as const, gradeOrProgramme: '11', subjectId: quiz10Def.subjectId, unitId: quiz10Def.chapterId || 'unit-1', topicId: 'stoichiometry' },
        questionId: qId,
        selectedOption: idx === 0 ? correctOpt : wrongOpt,
        timeTakenMs: 1500,
      };
    });
    const expectedWrongCount = quiz10Def.totalQuestions - 1;
    const expectedOverviewAcc = Math.round((1 / quiz10Def.totalQuestions) * 100);
    const expectedAcc = Math.round((1 / quiz10Def.totalQuestions) * 1000) / 10;

    await ingestAnalyticsBatch(
      {
        sessionId: 'sess_quiz_stu',
        mcqAttempts: [
          ...quiz10Mcqs,
          {
            attemptId: 'mcq_unverified_1',
            sessionId: 'sess_quiz_stu',
            context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: quiz10Def.subjectId, unitId: quiz10Def.chapterId || 'unit-1' },
            questionId: 'nonexistent-unverified-q',
            selectedOption: '1',
            timeTakenMs: 1200,
          },
        ],
        quizAttempts: [
          {
            quizAttemptId: 'quiz_verified_1',
            sessionId: 'sess_quiz_stu',
            assessmentId: quiz10Def.assessmentId,
            quizSessionId: qSessId,
            quizTitle: 'Unit 1 Check',
            context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: quiz10Def.subjectId, unitId: quiz10Def.chapterId || 'unit-1' },
            totalQuestions: quiz10Def.totalQuestions,
            attemptedQuestions: quiz10Def.totalQuestions,
            skippedQuestions: 0,
            correctAnswers: quiz10Def.totalQuestions, // Fabricated client score; server must calculate 1/maxMarks!
            incorrectAnswers: 0,
            durationSeconds: 45,
            status: 'completed',
          },
          {
            quizAttemptId: 'quiz_unverified_agg',
            sessionId: 'sess_quiz_stu',
            quizTitle: 'Self-Reported Quiz',
            context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: quiz10Def.subjectId },
            totalQuestions: 5,
            attemptedQuestions: 5,
            skippedQuestions: 0,
            correctAnswers: 5, // No assessmentId/quizSessionId -> must be unverified_self_reported with 0 verified marks
            incorrectAnswers: 0,
            durationSeconds: 20,
            status: 'completed',
          },
        ],
      },
      { studentKey: stuKey },
      d1
    );

    const stuDash = await getStudentDashboardData(stuKey, d1);
    assert.equal(stuDash.overview.totalMcqAttempted, quiz10Def.totalQuestions + 1);
    assert.equal(stuDash.overview.totalMcqCorrect, 1);
    assert.equal(stuDash.overview.totalMcqIncorrect, expectedWrongCount, 'Unverified MCQ must NOT count as incorrect');
    assert.equal(stuDash.overview.unverifiedMcqAttempted, 1);
    assert.equal(stuDash.overview.overallAccuracy, expectedOverviewAcc, 'Accuracy must exclude unverified MCQs');
    assert.equal(stuDash.mistakeHistory?.length, expectedWrongCount);
    assert.equal(stuDash.unitPerformance?.length, 1);

    const verifiedQuiz = stuDash.quizResults?.find((q) => q.quizAttemptId === 'quiz_verified_1');
    assert.ok(verifiedQuiz);
    assert.equal(verifiedQuiz.marksObtained, 1, 'Server must override fabricated score -> 1');
    assert.equal(verifiedQuiz.maxMarks, quiz10Def.maxMarks);
    assert.equal(verifiedQuiz.accuracyPercent, expectedAcc);
    assert.equal(verifiedQuiz.verificationStatus, 'server_verified');
    assert.equal(verifiedQuiz.questions.length, quiz10Def.totalQuestions);

    const unverifiedQuiz = stuDash.quizResults?.find((q) => q.quizAttemptId === 'quiz_unverified_agg');
    assert.ok(unverifiedQuiz);
    assert.equal(unverifiedQuiz.verificationStatus, 'unverified_self_reported');
    assert.equal(unverifiedQuiz.marksObtained, 0);

    // 10c. Server-persisted opt-out stops future writes while preserving existing history
    await updateStudentPreferences(stuKey, { analyticsOptOut: true }, d1);
    const optedOutRes = await ingestAnalyticsBatch(
      {
        sessionId: 'sess_quiz_stu',
        mcqAttempts: [
          {
            attemptId: 'mcq_blocked_optout',
            sessionId: 'sess_quiz_stu',
            context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'chemistry' },
            questionId: 'chem-u1-mcq-1',
            selectedOption: '0',
            timeTakenMs: 500,
          },
        ],
      },
      { studentKey: stuKey },
      d1
    );
    assert.equal(optedOutRes.storedMcqs, 0, 'Opt-out must stop future MCQ writes');
    const dashAfterOptOut = await getStudentDashboardData(stuKey, d1);
    assert.equal(dashAfterOptOut.overview.analyticsOptOut, true);
    assert.equal(dashAfterOptOut.overview.totalMcqAttempted, quiz10Def.totalQuestions + 1, 'Existing history must remain readable');

    // 10d. Verify answer-key mappings across Physics, Math, Chemistry, Computer, CSIT
    assert.equal(validateMcqAttemptServer('math-c1-mcq-1-l1', 'b').verificationSource, 'server_registry');
    assert.equal(validateMcqAttemptServer('phy-c1-mcq-1', '0').verificationSource, 'server_registry');
    assert.equal(validateMcqAttemptServer('csc115-u6-csit-2079-csc115-u6-mcqs-0', '2').isCorrect, true);

    // 10e. UI component verification for StudentAnalyticsSection
    const uiSrc = fs.readFileSync(path.resolve('web/components/StudentAnalyticsSection.tsx'), 'utf8');
    assert.ok(uiSrc.includes('My Quiz Results &amp; Marks'));
    assert.ok(uiSrc.includes('My Mistakes &amp; Revision'));
    assert.ok(uiSrc.includes('My Curriculum Progress'));
    assert.ok(uiSrc.includes('My Subject Performance'));
    assert.ok(!uiSrc.includes('Pseudonymous ID:'));
    assert.ok(!uiSrc.includes('user.uid'));

    console.log('PASS [10]: Anonymous isolation, quiz scoring, unverified separation, opt-out, answer keys & UI verified');

    // 11. Anonymous Event Allowlist, Duplicate Quiz Question Protection, Skipped Questions & Mistake Lookup
    {
      // 11a. Anonymous fabricated study_time_ping & lesson_completed must be blocked
      const anonFakeRes = await ingestAnalyticsBatch(
        {
          sessionId: 'sess_anon_fake_events',
          events: [
            {
              eventId: 'evt_anon_fake_time',
              sessionId: 'sess_anon_fake_events',
              eventType: 'study_time_ping',
              durationSeconds: 300,
              context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'physics' },
            },
            {
              eventId: 'evt_anon_fake_lesson',
              sessionId: 'sess_anon_fake_events',
              eventType: 'lesson_completed',
              progressPercent: 100,
              context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'physics', lessonId: 'g11-phy-c01' },
            },
          ],
        },
        null,
        d1
      );
      assert.equal(anonFakeRes.storedEvents, 0, 'Anonymous study_time_ping & lesson_completed must be blocked');

      // 11b. Duplicate quiz question submissions cannot inflate marks; skipped questions handled accurately
      const stuKey2 = await deriveStudentKey('firebase-uid-quiz-dedup');
      const dupSessionId = 'qs_dup_and_skip_test';
      await ingestAnalyticsBatch(
        {
          sessionId: 'sess_dup_quiz',
          mcqAttempts: [
            {
              attemptId: 'mcq_dup_1a',
              sessionId: 'sess_dup_quiz',
              quizSessionId: dupSessionId,
              context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'chemistry' },
              questionId: 'chem-u1-mcq-1', // correct '0'
              selectedOption: '0',
              timeTakenMs: 1000,
            },
            {
              attemptId: 'mcq_dup_1b',
              sessionId: 'sess_dup_quiz',
              quizSessionId: dupSessionId,
              context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'chemistry' },
              questionId: 'chem-u1-mcq-1', // duplicate question in same quiz session
              selectedOption: '0',
              timeTakenMs: 500,
            },
          ],
          quizAttempts: [
            {
              quizAttemptId: 'quiz_dup_skip_1',
              sessionId: 'sess_dup_quiz',
              quizSessionId: dupSessionId,
              quizTitle: 'Dedup & Skip Quiz',
              context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'chemistry' },
              totalQuestions: 4,
              attemptedQuestions: 1,
              skippedQuestions: 3,
              correctAnswers: 4, // fabricated
              incorrectAnswers: 0,
              durationSeconds: 30,
              status: 'completed',
            },
          ],
        },
        { studentKey: stuKey2 },
        d1
      );
      const dash2 = await getStudentDashboardData(stuKey2, d1);
      const dupQuiz = dash2.quizResults?.find((q) => q.quizAttemptId === 'quiz_dup_skip_1');
      assert.ok(dupQuiz);
      assert.equal(dupQuiz.marksObtained, 0, 'Quiz without authoritative assessmentId must be unverified');
      assert.equal(dupQuiz.maxMarks, 0);
      assert.equal(dupQuiz.verificationStatus, 'unverified_self_reported');

      // 11c. Curriculum & Mistake Lookup deep-link + question content resolution
      assert.ok(getSubjectDisplayName('csc115').includes('C Programming'));
      assert.ok(getUnitDisplayName('csc115', 'unit-6').includes('Arrays'));
      assert.equal(
        resolveLessonHref({ educationLevel: 'bachelors', subjectId: 'csc115', unitId: 'unit-6', semester: 1 }),
        '/bachelors/csit/semester-1/csc115-c-programming/unit-6'
      );
      const originalFetch = globalThis.fetch;
      globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
        if (String(input).startsWith('/api/school-lesson-mcqs?')) {
          return Response.json({ items: [{ id: 'physics:g11-phy-c01:mcq-1-1', questionText: 'Physics test question',
            options: [{ key: 'A', text: 'First' }, { key: 'B', text: 'Second' }] }] });
        }
        if (String(input) === '/api/school-lesson-mcqs' && init?.method === 'POST') {
          return Response.json({ correctOption: 'A', explanation: 'Physics test explanation' });
        }
        return originalFetch(input, init);
      }) as typeof fetch;
      try {
        const resolvedPhy = await loadQuestionDetailAsync('phy-c1-mcq-1', '1', '0');
        assert.ok(resolvedPhy && resolvedPhy.questionText.length > 5, 'Should resolve Physics question text');
        assert.equal(resolvedPhy.explanation, 'Physics test explanation');
      } finally {
        globalThis.fetch = originalFetch;
      }

      console.log('PASS [11]: Anonymous allowlist, unverified quiz fallback, and mistake/curriculum lookup verified');
    }

    // 12. Mobile anonymous rejection, authoritative assessment manifest, multi-batching, and reversible completion
    {
      // 12a. Mobile anonymous MCQ attempt must be rejected (storedMcqs === 0)
      const mobileAnonRes = await ingestAnalyticsBatch(
        {
          sessionId: 'sess_mobile_anon',
          platform: 'mobile',
          mcqAttempts: [
            {
              attemptId: 'mcq_mobile_anon_1',
              sessionId: 'sess_mobile_anon',
              platform: 'mobile',
              context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'physics' },
              questionId: 'phy-c1-mcq-1',
              selectedOption: '0',
              timeTakenMs: 1200,
            },
          ],
        },
        null,
        d1
      );
      assert.equal(mobileAnonRes.storedMcqs, 0, 'Anonymous mobile MCQs must not be stored');

      // 12b. Authoritative assessment manifest validation: fabricated totalQuestions & outside questions rejected, dual percentages computed
      const stuKeyAuth = await deriveStudentKey('firebase-uid-auth-manifest');
      const validIds = listAssessmentIds().filter((id) => id.startsWith('unit-quiz:'));
      assert.ok(validIds.length > 0, 'Authoritative assessment manifest must contain unit-quiz assessments');
      const targetDef = resolveAssessmentDefinition(
        validIds.find((id) => (resolveAssessmentDefinition(id)?.totalQuestions ?? 0) >= 2) || validIds[0]
      );
      assert.ok(targetDef && targetDef.expectedQuestionIds.length >= 2);
      const q0 = targetDef.expectedQuestionIds[0];
      const q0Key = MCQ_ANSWER_KEY_MAP[q0];
      assert.ok(q0Key && q0Key.length > 0, `Expected ${q0} in MCQ_ANSWER_KEY_MAP`);

      const authQuizSession = 'qs_auth_manifest_1';
      await ingestAnalyticsBatch(
        {
          sessionId: 'sess_auth_manifest',
          mcqAttempts: [
            {
              attemptId: 'mcq_auth_q0_1',
              sessionId: 'sess_auth_manifest',
              quizSessionId: authQuizSession,
              context: { educationLevel: 'school', gradeOrProgramme: '12', subjectId: targetDef.subjectId },
              questionId: q0,
              selectedOption: q0Key[0],
              timeTakenMs: 1500,
            },
            {
              attemptId: 'mcq_auth_q0_dup',
              sessionId: 'sess_auth_manifest',
              quizSessionId: authQuizSession,
              context: { educationLevel: 'school', gradeOrProgramme: '12', subjectId: targetDef.subjectId },
              questionId: q0,
              selectedOption: q0Key[0],
              timeTakenMs: 900,
            },
            {
              attemptId: 'mcq_auth_outside',
              sessionId: 'sess_auth_manifest',
              quizSessionId: authQuizSession,
              context: { educationLevel: 'school', gradeOrProgramme: '12', subjectId: targetDef.subjectId },
              questionId: 'outside-fabricated-q-999',
              selectedOption: '0',
              timeTakenMs: 500,
            },
          ],
          quizAttempts: [
            {
              quizAttemptId: 'quiz_auth_manifest_1',
              sessionId: 'sess_auth_manifest',
              assessmentId: targetDef.assessmentId,
              quizSessionId: authQuizSession,
              quizTitle: 'Authoritative Quiz Test',
              context: { educationLevel: 'school', gradeOrProgramme: '12', subjectId: targetDef.subjectId },
              totalQuestions: 1, // fabricated client total (smaller than manifest)
              attemptedQuestions: 3,
              skippedQuestions: 0,
              correctAnswers: 3,
              incorrectAnswers: 0,
              durationSeconds: 45,
              status: 'completed',
            },
          ],
        },
        { studentKey: stuKeyAuth },
        d1
      );

      const authDash = await getStudentDashboardData(stuKeyAuth, d1);
      const authQuiz = authDash.quizResults?.find((q) => q.quizAttemptId === 'quiz_auth_manifest_1');
      assert.ok(authQuiz);
      assert.equal(authQuiz.maxMarks, targetDef.maxMarks, 'maxMarks must come from server manifest, not client totalQuestions');
      assert.equal(authQuiz.marksObtained, 1, 'Duplicates & outside questions must not earn marks');
      assert.equal(authQuiz.verifiedQuestions, 1);
      assert.equal(authQuiz.verificationStatus, 'partial_verified');
      assert.equal(authQuiz.verifiedAnswerAccuracy, 100);
      assert.equal(
        authQuiz.assessmentPercentage,
        Math.round((1 / targetDef.maxMarks) * 1000) / 10
      );

      // 12c. Multi-batch 25 MCQ ingestion + idempotent quiz finalization retry
      const batchQuizSession = 'qs_batch_25_test';
      const batch1Mcqs = Array.from({ length: 20 }, (_, i) => ({
        attemptId: `mcq_batch_${i}`,
        sessionId: 'sess_batch_25',
        quizSessionId: batchQuizSession,
        context: { educationLevel: 'school' as const, gradeOrProgramme: '11', subjectId: 'physics' },
        questionId: `batch-q-${i}`,
        selectedOption: '0',
        timeTakenMs: 800,
      }));
      const batch2Mcqs = Array.from({ length: 5 }, (_, i) => ({
        attemptId: `mcq_batch_${20 + i}`,
        sessionId: 'sess_batch_25',
        quizSessionId: batchQuizSession,
        context: { educationLevel: 'school' as const, gradeOrProgramme: '11', subjectId: 'physics' },
        questionId: `batch-q-${20 + i}`,
        selectedOption: '0',
        timeTakenMs: 800,
      }));
      const b1 = await ingestAnalyticsBatch({ sessionId: 'sess_batch_25', mcqAttempts: batch1Mcqs }, { studentKey: stuKeyAuth }, d1);
      const b2 = await ingestAnalyticsBatch(
        {
          sessionId: 'sess_batch_25',
          mcqAttempts: batch2Mcqs,
          quizAttempts: [
            {
              quizAttemptId: 'quiz_batch_25_1',
              sessionId: 'sess_batch_25',
              quizSessionId: batchQuizSession,
              quizTitle: 'Batch 25 Quiz',
              context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'physics' },
              totalQuestions: 25,
              attemptedQuestions: 25,
              skippedQuestions: 0,
              correctAnswers: 25,
              incorrectAnswers: 0,
              durationSeconds: 90,
              status: 'completed',
            },
          ],
        },
        { studentKey: stuKeyAuth },
        d1
      );
      const bRetry = await ingestAnalyticsBatch(
        {
          sessionId: 'sess_batch_25',
          quizAttempts: [
            {
              quizAttemptId: 'quiz_batch_25_1',
              sessionId: 'sess_batch_25',
              quizSessionId: batchQuizSession,
              quizTitle: 'Batch 25 Quiz',
              context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'physics' },
              totalQuestions: 25,
              attemptedQuestions: 25,
              skippedQuestions: 0,
              correctAnswers: 25,
              incorrectAnswers: 0,
              durationSeconds: 90,
              status: 'completed',
            },
          ],
        },
        { studentKey: stuKeyAuth },
        d1
      );
      assert.equal(b1.storedMcqs, 20);
      assert.equal(b2.storedMcqs, 5);
      assert.equal(b2.storedQuizzes, 1);
      assert.equal(bRetry.storedQuizzes, 0, 'Idempotent quiz retry must not duplicate quiz record');

      // 12d. Reversible lesson completion preserves historical MCQs and prevents daily_activity inflation
      const stuKeyRev = await deriveStudentKey('firebase-uid-reversible');
      await ingestAnalyticsBatch(
        {
          sessionId: 'sess_rev_1',
          events: [
            {
              eventId: 'evt_rev_complete_1',
              sessionId: 'sess_rev_1',
              eventType: 'lesson_completed',
              progressPercent: 100,
              context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'chemistry', unitId: 'ch1', lessonId: 'ch1' },
            },
            {
              eventId: 'evt_rev_complete_dup',
              sessionId: 'sess_rev_1',
              eventType: 'lesson_completed',
              progressPercent: 100,
              context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'chemistry', unitId: 'ch1', lessonId: 'ch1' },
            },
          ],
          mcqAttempts: [
            {
              attemptId: 'mcq_rev_hist_1',
              sessionId: 'sess_rev_1',
              context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'chemistry', unitId: 'ch1', lessonId: 'ch1' },
              questionId: 'chem-u1-mcq-1',
              selectedOption: '0',
              timeTakenMs: 1000,
            },
          ],
        },
        { studentKey: stuKeyRev },
        d1
      );
      let revDash = await getStudentDashboardData(stuKeyRev, d1);
      assert.equal(revDash.overview.lessonsCompleted, 1);
      const revDailyBefore = await d1
        .prepare(`SELECT lessons_completed FROM daily_activity WHERE student_key = ?1`)
        .bind(stuKeyRev)
        .first<{ lessons_completed: number }>();
      assert.equal(revDailyBefore?.lessons_completed, 1, 'Duplicate lesson_completed must not inflate daily_activity');

      await ingestAnalyticsBatch(
        {
          sessionId: 'sess_rev_1',
          events: [
            {
              eventId: 'evt_rev_uncomplete_1',
              sessionId: 'sess_rev_1',
              eventType: 'lesson_uncompleted',
              progressPercent: 0,
              context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: 'chemistry', unitId: 'ch1', lessonId: 'ch1' },
            },
          ],
        },
        { studentKey: stuKeyRev },
        d1
      );
      revDash = await getStudentDashboardData(stuKeyRev, d1);
      assert.equal(revDash.overview.lessonsCompleted, 0, 'Uncompleting a lesson must revert completedLessons to 0');
      assert.equal(revDash.overview.totalMcqAttempted, 1, 'Uncompleting a lesson must preserve historical MCQ attempts');

      console.log('PASS [12]: Mobile anon block, authoritative manifest, multi-batching, and reversible completion verified');
    }
  }

  console.log('==========================================================');
  console.log('ALL 12 ANALYTICS TEST SUITES PASSED.');
  console.log('==========================================================');
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
