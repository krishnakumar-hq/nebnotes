import { getNepalDateString } from '../studyStreak';
import { createSecureId } from '../secureIds';
import { resolveAssessmentDefinition, type AuthoritativeAssessmentDefinition } from './assessmentManifest';
import { checkAndIncrementUsage, getAnalyticsDb } from './d1Client';
import { validateMcqAttemptServer } from './mcqAnswerKey';
import { buildStreakBadges, computeStreakFromDates, isMeaningfulStudyDay } from './streakEngine';
import type {
  AnalyticsBatchPayload,
  D1DatabaseLike,
  IncomingLearningEvent,
  IncomingMcqAttempt,
  IncomingQuizAttempt,
  StudentDashboardData,
} from './types';

const MAX_EVENTS_PER_BATCH = 30;
const MAX_MCQS_PER_BATCH = 20;
const MAX_QUIZZES_PER_BATCH = 5;
const MAX_DURATION_SECONDS_PER_PING = 600;
const MAX_MCQ_TIME_MS = 600_000;

const LOW_PRIORITY_EVENTS = new Set([
  'page_view',
  'website_visit',
  'question_viewed',
  'search_used',
]);

const ANONYMOUS_ALLOWED_EVENTS = new Set([
  'page_view',
  'website_visit',
  'search_used',
]);

function clampInt(val: unknown, min: number, max: number, fallback = 0): number {
  if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
  return Math.max(min, Math.min(max, Math.round(val)));
}

function safeId(raw: unknown, maxLen = 120): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > maxLen) return null;
  if (!/^[a-zA-Z0-9:_\-./]+$/.test(trimmed)) return null;
  return trimmed;
}

function safeShortText(raw: unknown, maxLen = 80): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > maxLen) return null;
  return trimmed;
}

function getNepalDateDaysAgo(daysAgo: number): string {
  const d = new Date(Date.now() - daysAgo * 86_400_000);
  return getNepalDateString(d);
}

export async function ingestAnalyticsBatch(
  payload: AnalyticsBatchPayload,
  authStudent: { studentKey: string; educationLevel?: string; gradeOrProgramme?: string; semester?: number | null } | null,
  dbOverride?: D1DatabaseLike | null,
  serverDefinitions?: { mcqKeys: Map<string, string>; assessments: Map<string, AuthoritativeAssessmentDefinition> }
): Promise<{
  ok: boolean;
  storedEvents: number;
  storedMcqs: number;
  storedQuizzes: number;
  degradedMode: boolean;
  results?: Array<{ attemptId: string; isCorrect: boolean; correctOption: string | null; verificationSource: string }>;
}> {
  const db = dbOverride ?? getAnalyticsDb();
  const sessionId = safeId(payload.sessionId, 100);
  if (!sessionId) {
    throw new Error('Invalid sessionId.');
  }

  const events = Array.isArray(payload.events) ? payload.events.slice(0, MAX_EVENTS_PER_BATCH) : [];
  const mcqs = Array.isArray(payload.mcqAttempts) ? payload.mcqAttempts.slice(0, MAX_MCQS_PER_BATCH) : [];
  const quizzes = Array.isArray(payload.quizAttempts) ? payload.quizAttempts.slice(0, MAX_QUIZZES_PER_BATCH) : [];

  // Pre-validate MCQs server-side even if DB is temporarily unavailable
  const validatedMcqs = mcqs
    .map((m) => {
      const attemptId = safeId(m.attemptId);
      const questionId = safeId(m.questionId);
      const selectedOption = safeShortText(m.selectedOption, 32);
      const subjectId = safeId(m.context?.subjectId) || 'general';
      if (!attemptId || !questionId || !selectedOption) return null;
      const serverKey = serverDefinitions?.mcqKeys.get(questionId);
      const check = serverKey ? {
        isCorrect: serverKey.toLowerCase() === selectedOption.toLowerCase(),
        correctOption: serverKey.toLowerCase(),
        verificationSource: 'server_registry' as const,
      } : validateMcqAttemptServer(questionId, selectedOption);
      return { raw: m, attemptId, questionId, selectedOption, subjectId, check };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  if (!db) {
    const err = new Error('Analytics database binding (ANALYTICS_DB) is not available.');
    err.name = 'AnalyticsDatabaseUnavailableError';
    throw err;
  }

  const estimatedWrites = events.length + validatedMcqs.length * 2 + quizzes.length * 2 + 2;
  const quota = await checkAndIncrementUsage(db, {
    reads: 2,
    writes: estimatedWrites,
    requests: 1,
  });

  const nowIso = new Date().toISOString();
  const todayNepal = getNepalDateString();
  const studentKey = authStudent?.studentKey ?? null;
  const actorType = studentKey ? 'student' : 'anonymous';
  const platform = payload.platform === 'mobile' ? 'mobile' : 'web';

  // Ensure analytics_users row exists for authenticated student & check server-persisted opt-out
  if (studentKey) {
    await db
      .prepare(
        `INSERT INTO analytics_users (
           student_key, education_level, grade_or_programme, semester, created_at, updated_at
         ) VALUES (?1, ?2, ?3, ?4, ?5, ?5)
         ON CONFLICT(student_key) DO UPDATE SET
           education_level = COALESCE(excluded.education_level, analytics_users.education_level),
           grade_or_programme = COALESCE(excluded.grade_or_programme, analytics_users.grade_or_programme),
           semester = COALESCE(excluded.semester, analytics_users.semester),
           updated_at = excluded.updated_at`
      )
      .bind(
        studentKey,
        authStudent?.educationLevel ?? null,
        authStudent?.gradeOrProgramme ?? null,
        authStudent?.semester ?? null,
        nowIso
      )
      .run();

    const optOutRow = await db
      .prepare(`SELECT analytics_opt_out FROM analytics_users WHERE student_key = ?1`)
      .bind(studentKey)
      .first<{ analytics_opt_out: number }>()
      .catch(() => null);

    if (optOutRow?.analytics_opt_out === 1) {
      return {
        ok: true,
        storedEvents: 0,
        storedMcqs: 0,
        storedQuizzes: 0,
        degradedMode: quota.degradedMode,
        results: [],
      };
    }
  }

  // Upsert learning session; only link anonymous session if explicitly requested and unowned
  const isReturning = payload.isReturning ? 1 : 0;
  const entryPath = safeShortText(payload.entryPath, 160);
  await db
    .prepare(
      `INSERT INTO learning_sessions (
         session_id, actor_type, student_key, platform, is_returning, started_at, last_seen_at, entry_path
       ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?6, ?7)
       ON CONFLICT(session_id) DO UPDATE SET
         last_seen_at = excluded.last_seen_at,
         actor_type = CASE WHEN learning_sessions.student_key IS NULL AND ?8 = 1 AND excluded.student_key IS NOT NULL THEN 'student' ELSE learning_sessions.actor_type END,
         student_key = CASE WHEN learning_sessions.student_key IS NULL AND ?8 = 1 AND excluded.student_key IS NOT NULL THEN excluded.student_key ELSE learning_sessions.student_key END`
    )
    .bind(
      sessionId,
      actorType,
      studentKey,
      platform,
      isReturning,
      nowIso,
      entryPath,
      payload.linkSessionToAccount ? 1 : 0
    )
    .run();

  let storedEvents = 0;
  let storedMcqs = 0;
  let storedQuizzes = 0;

  let deltaActiveSeconds = 0;
  let deltaPageViews = 0;
  let deltaMcqAttempted = 0;
  let deltaMcqCorrect = 0;
  let deltaLessonsCompleted = 0;
  let deltaQuizzesCompleted = 0;

  // 1. Process learning events
  for (const ev of events) {
    const eventId = safeId(ev.eventId);
    if (!eventId) continue;

    // Anonymous visitors may only record explicitly permitted traffic/search events with 0 study duration
    if (!studentKey && !ANONYMOUS_ALLOWED_EVENTS.has(ev.eventType)) {
      continue;
    }

    if (quota.degradedMode && LOW_PRIORITY_EVENTS.has(ev.eventType)) {
      continue;
    }

    const durationSec = studentKey
      ? clampInt(ev.durationSeconds, 0, MAX_DURATION_SECONDS_PER_PING, 0)
      : 0;
    const progressPct =
      ev.progressPercent !== undefined && ev.progressPercent !== null
        ? clampInt(ev.progressPercent, 0, 100, 0)
        : null;
    const nepalDate = todayNepal;

    const insertRes = await db
      .prepare(
        `INSERT OR IGNORE INTO learning_events (
           event_id, session_id, student_key, actor_type, platform, event_type,
           education_level, grade_or_programme, semester, subject_id, unit_id, lesson_id,
           resource_id, duration_seconds, progress_percent, nepal_date, created_at
         ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17)`
      )
      .bind(
        eventId,
        sessionId,
        studentKey,
        actorType,
        ev.platform === 'mobile' ? 'mobile' : platform,
        ev.eventType,
        ev.context?.educationLevel || 'platform',
        safeShortText(ev.context?.gradeOrProgramme, 32) || 'general',
        ev.context?.semester ?? null,
        safeId(ev.context?.subjectId),
        safeId(ev.context?.unitId),
        safeId(ev.context?.lessonId),
        safeId(ev.context?.resourceId),
        durationSec,
        progressPct,
        nepalDate,
        nowIso
      )
      .run();

    const inserted = (insertRes.meta?.changes as number | undefined) ?? 1;
    if (inserted <= 0) continue;

    storedEvents += 1;
    deltaActiveSeconds += durationSec;
    if (ev.eventType === 'page_view' || ev.eventType === 'website_visit') {
      deltaPageViews += 1;
    }

    // Update lesson_progress for authenticated students on lesson events
    const lessonId = safeId(ev.context?.lessonId);
    const subjectId = safeId(ev.context?.subjectId);
    if (studentKey && lessonId && subjectId) {
      const progressKey = `${studentKey}:${lessonId}`;
      const isCompletion = ev.eventType === 'lesson_completed';
      const isUncompletion = ev.eventType === 'lesson_uncompleted';
      const isBookmark = ev.eventType === 'lesson_bookmarked' ? 1 : 0;
      const isUnbookmark = ev.eventType === 'lesson_unbookmarked' ? 1 : 0;
      const isRevisit = ev.eventType === 'lesson_opened' || ev.eventType === 'notes_opened' ? 1 : 0;
      const milestone = progressPct ?? (isCompletion ? 100 : 0);

      if (isCompletion) {
        const existingRow = await db
          .prepare(`SELECT completed FROM lesson_progress WHERE progress_key = ?1`)
          .bind(progressKey)
          .first<{ completed: number }>();
        if (!existingRow || existingRow.completed !== 1) {
          deltaLessonsCompleted += 1;
        }
      }

      await db
        .prepare(
          `INSERT INTO lesson_progress (
             progress_key, student_key, education_level, grade_or_programme, semester,
             subject_id, unit_id, lesson_id, max_milestone, completed, bookmarked,
             revisit_count, active_seconds, last_accessed_at, completed_at
           ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, 1, ?12, ?13, ?14)
           ON CONFLICT(progress_key) DO UPDATE SET
             max_milestone = MAX(lesson_progress.max_milestone, excluded.max_milestone),
             completed = CASE
               WHEN ?16 = 1 THEN 1
               WHEN ?17 = 1 THEN 0
               ELSE lesson_progress.completed
             END,
             bookmarked = CASE
               WHEN ?18 = 1 THEN 1
               WHEN ?19 = 1 THEN 0
               ELSE lesson_progress.bookmarked
             END,
             revisit_count = lesson_progress.revisit_count + ?15,
             active_seconds = lesson_progress.active_seconds + excluded.active_seconds,
             last_accessed_at = excluded.last_accessed_at,
             completed_at = CASE
               WHEN ?16 = 1 THEN COALESCE(lesson_progress.completed_at, excluded.completed_at)
               WHEN ?17 = 1 THEN NULL
               ELSE lesson_progress.completed_at
             END`
        )
        .bind(
          progressKey,
          studentKey,
          ev.context?.educationLevel || 'school',
          safeShortText(ev.context?.gradeOrProgramme, 32) || 'general',
          ev.context?.semester ?? null,
          subjectId,
          safeId(ev.context?.unitId),
          lessonId,
          milestone,
          isCompletion ? 1 : 0,
          isBookmark,
          durationSec,
          nowIso,
          isCompletion ? nowIso : null,
          isRevisit,
          isCompletion ? 1 : 0,
          isUncompletion ? 1 : 0,
          isBookmark,
          isUnbookmark
        )
        .run();
    }
  }

  // 2. Process server-validated MCQ attempts (authenticated students only — never persist anonymous MCQ records)
  if (studentKey) {
    for (const item of validatedMcqs) {
      const { raw, attemptId, questionId, selectedOption, subjectId, check } = item;
      const timeTakenMs = clampInt(raw.timeTakenMs, 0, MAX_MCQ_TIME_MS, 0);
      const attemptNumber = clampInt(raw.attemptNumber, 1, 50, 1);

      const insertRes = await db
        .prepare(
          `INSERT OR IGNORE INTO mcq_attempts (
             attempt_id, session_id, student_key, actor_type, platform,
             education_level, grade_or_programme, semester, subject_id, unit_id, lesson_id, topic_id,
             question_id, selected_option, correct_option, is_correct, verification_source,
             time_taken_ms, attempt_number, quiz_session_id, nepal_date, created_at
           ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17, ?18, ?19, ?20, ?21, ?22)`
        )
        .bind(
          attemptId,
          sessionId,
          studentKey,
          actorType,
          raw.platform === 'mobile' ? 'mobile' : platform,
          raw.context?.educationLevel || 'school',
          safeShortText(raw.context?.gradeOrProgramme, 32) || 'general',
          raw.context?.semester ?? null,
          subjectId,
          safeId(raw.context?.unitId),
          safeId(raw.context?.lessonId),
          safeId(raw.context?.topicId) || safeId(raw.context?.unitId),
          questionId,
          selectedOption,
          check.correctOption,
          check.isCorrect ? 1 : 0,
          check.verificationSource,
          timeTakenMs,
          attemptNumber,
          safeId(raw.quizSessionId),
          todayNepal,
          nowIso
        )
        .run();

      const inserted = (insertRes.meta?.changes as number | undefined) ?? 1;
      if (inserted <= 0) continue;

      storedMcqs += 1;
      deltaMcqAttempted += 1;
      if (check.verificationSource === 'server_registry' && check.isCorrect) {
        deltaMcqCorrect += 1;
      }
    }
  }

  // 3. Process quiz attempts (authenticated students only; marks calculated strictly from server assessment manifest & server-validated mcq_attempts)
  if (studentKey) {
    for (const q of quizzes) {
      const quizAttemptId = safeId(q.quizAttemptId);
      if (!quizAttemptId) continue;
      const quizSessionId = safeId(q.quizSessionId);
      const assessmentDef = serverDefinitions?.assessments.get(q.assessmentId || '') || resolveAssessmentDefinition(q.assessmentId);
      const quizTitle = safeShortText(q.quizTitle, 120) || assessmentDef?.title || 'Practice Quiz';
      const durationSec = clampInt(q.durationSeconds, 0, 7200, 0);
      const status = q.status === 'started' || q.status === 'abandoned' ? q.status : 'completed';

      // Authoritative totalQuestions comes from server manifest when available; client totals cannot inflate or shrink maxMarks
      let totalQ = assessmentDef ? assessmentDef.totalQuestions : clampInt(q.totalQuestions, 1, 500, 1);
      let attemptedQ = clampInt(q.attemptedQuestions, 0, totalQ, 0);
      let skippedQ = clampInt(q.skippedQuestions, 0, totalQ, Math.max(0, totalQ - attemptedQ));

      // Never trust client-submitted correctAnswers/incorrectAnswers for verified marks
      let verifiedQuestions = 0;
      let unverifiedQuestions = 0;
      let verifiedCorrect = 0;
      let verifiedIncorrect = 0;
      let marksObtained = 0;
      let maxMarks = 0;
      let accuracy = 0;
      let verificationStatus = 'unverified_self_reported';

      if (assessmentDef && quizSessionId && status === 'completed') {
        const qRows = await db
          .prepare(
            `SELECT question_id, verification_source, is_correct
             FROM mcq_attempts
             WHERE student_key = ?1 AND quiz_session_id = ?2
             ORDER BY created_at ASC`
          )
          .bind(studentKey, quizSessionId)
          .all<{ question_id: string; verification_source: string; is_correct: number }>();

        // Filter strictly to questions belonging to this authoritative assessment and deduplicate (first attempt per question_id)
        const seenQuestions = new Set<string>();
        const uniqueAttempts: Array<{ verification_source: string; is_correct: number }> = [];
        for (const a of qRows.results || []) {
          if (!assessmentDef.expectedQuestionSet.has(a.question_id)) continue;
          if (seenQuestions.has(a.question_id)) continue;
          seenQuestions.add(a.question_id);
          uniqueAttempts.push(a);
        }

        attemptedQ = uniqueAttempts.length;
        skippedQ = Math.max(0, totalQ - attemptedQ);
        maxMarks = assessmentDef.maxMarks;

        for (const a of uniqueAttempts) {
          if (a.verification_source === 'server_registry') {
            verifiedQuestions += 1;
            if (a.is_correct === 1) verifiedCorrect += 1;
            else verifiedIncorrect += 1;
          } else {
            unverifiedQuestions += 1;
          }
        }

        marksObtained = verifiedCorrect * assessmentDef.marksPerCorrect;
        accuracy = maxMarks > 0 ? Math.round((marksObtained / maxMarks) * 1000) / 10 : 0;

        if (unverifiedQuestions === 0 && verifiedQuestions === totalQ && verifiedQuestions > 0) {
          verificationStatus = 'server_verified';
        } else if (verifiedQuestions > 0) {
          verificationStatus = 'partial_verified';
        } else {
          verificationStatus = 'unverified_self_reported';
        }
      }

      const insertRes = await db
        .prepare(
          `INSERT OR IGNORE INTO quiz_attempts (
             quiz_attempt_id, session_id, student_key, education_level, grade_or_programme, semester,
             subject_id, unit_id, lesson_id, quiz_title, quiz_session_id,
             total_questions, attempted_questions, skipped_questions,
             correct_answers, incorrect_answers, accuracy_percent,
             marks_obtained, max_marks, verification_status, verified_questions, unverified_questions,
             duration_seconds, status, nepal_date, created_at
           ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17, ?18, ?19, ?20, ?21, ?22, ?23, ?24, ?25, ?26)`
        )
        .bind(
          quizAttemptId,
          sessionId,
          studentKey,
          q.context?.educationLevel || 'school',
          safeShortText(q.context?.gradeOrProgramme, 32) || 'general',
          q.context?.semester ?? null,
          safeId(q.context?.subjectId) || 'general',
          safeId(q.context?.unitId),
          safeId(q.context?.lessonId),
          quizTitle,
          quizSessionId,
          totalQ,
          attemptedQ,
          skippedQ,
          verifiedCorrect,
          verifiedIncorrect,
          accuracy,
          marksObtained,
          maxMarks,
          verificationStatus,
          verifiedQuestions,
          unverifiedQuestions,
          durationSec,
          status,
          todayNepal,
          nowIso
        )
        .run();

      const inserted = (insertRes.meta?.changes as number | undefined) ?? 1;
      if (inserted > 0 && status === 'completed') {
        storedQuizzes += 1;
        deltaQuizzesCompleted += 1;
      }
    }
  }

  // 4. Update session totals
  if (deltaActiveSeconds > 0 || deltaPageViews > 0) {
    await db
      .prepare(
        `UPDATE learning_sessions
         SET active_seconds = active_seconds + ?1,
             page_views = page_views + ?2,
             last_seen_at = ?3
         WHERE session_id = ?4`
      )
      .bind(deltaActiveSeconds, deltaPageViews, nowIso, sessionId)
      .run();
  }

  // 5. Update precomputed daily_platform_stats
  await db
    .prepare(
      `INSERT INTO daily_platform_stats (
         stat_date, total_visits, total_sessions, active_seconds_total,
         mcq_attempts_total, mcq_correct_total, lessons_completed_total, updated_at
       ) VALUES (?1, ?2, 1, ?3, ?4, ?5, ?6, ?7)
       ON CONFLICT(stat_date) DO UPDATE SET
         total_visits = total_visits + excluded.total_visits,
         active_seconds_total = active_seconds_total + excluded.active_seconds_total,
         mcq_attempts_total = mcq_attempts_total + excluded.mcq_attempts_total,
         mcq_correct_total = mcq_correct_total + excluded.mcq_correct_total,
         lessons_completed_total = lessons_completed_total + excluded.lessons_completed_total,
         updated_at = excluded.updated_at`
    )
    .bind(
      todayNepal,
      deltaPageViews,
      deltaActiveSeconds,
      deltaMcqAttempted,
      deltaMcqCorrect,
      deltaLessonsCompleted,
      nowIso
    )
    .run();

  // 6. Update authenticated student's daily_activity & streak
  if (
    studentKey &&
    (deltaActiveSeconds > 0 ||
      deltaMcqAttempted > 0 ||
      deltaLessonsCompleted > 0 ||
      deltaQuizzesCompleted > 0)
  ) {
    const dailyKey = `${studentKey}:${todayNepal}`;
    await db
      .prepare(
        `INSERT INTO daily_activity (
           daily_key, student_key, nepal_date, active_seconds, mcq_attempted, mcq_correct,
           lessons_completed, quizzes_completed, meaningful_day, updated_at
         ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, 0, ?9)
         ON CONFLICT(daily_key) DO UPDATE SET
           active_seconds = daily_activity.active_seconds + excluded.active_seconds,
           mcq_attempted = daily_activity.mcq_attempted + excluded.mcq_attempted,
           mcq_correct = daily_activity.mcq_correct + excluded.mcq_correct,
           lessons_completed = daily_activity.lessons_completed + excluded.lessons_completed,
           quizzes_completed = daily_activity.quizzes_completed + excluded.quizzes_completed,
           updated_at = excluded.updated_at`
      )
      .bind(
        dailyKey,
        studentKey,
        todayNepal,
        deltaActiveSeconds,
        deltaMcqAttempted,
        deltaMcqCorrect,
        deltaLessonsCompleted,
        deltaQuizzesCompleted,
        nowIso
      )
      .run();

    const dayRow = await db
      .prepare(
        `SELECT active_seconds, mcq_attempted, lessons_completed, quizzes_completed, meaningful_day
         FROM daily_activity WHERE daily_key = ?1`
      )
      .bind(dailyKey)
      .first<{
        active_seconds: number;
        mcq_attempted: number;
        lessons_completed: number;
        quizzes_completed: number;
        meaningful_day: number;
      }>();

    if (dayRow && dayRow.meaningful_day === 0) {
      const meaningful = isMeaningfulStudyDay({
        activeSeconds: dayRow.active_seconds,
        mcqAttempted: dayRow.mcq_attempted,
        lessonsCompleted: dayRow.lessons_completed,
        quizzesCompleted: dayRow.quizzes_completed,
      });

      if (meaningful) {
        await db
          .prepare(`UPDATE daily_activity SET meaningful_day = 1, updated_at = ?1 WHERE daily_key = ?2`)
          .bind(nowIso, dailyKey)
          .run();

        const meaningfulRows = await db
          .prepare(
            `SELECT nepal_date FROM daily_activity
             WHERE student_key = ?1 AND meaningful_day = 1
             ORDER BY nepal_date ASC`
          )
          .bind(studentKey)
          .all<{ nepal_date: string }>();

        const dates = (meaningfulRows.results || []).map((r) => r.nepal_date);
        const streakStats = computeStreakFromDates(dates, todayNepal);

        await db
          .prepare(
            `UPDATE analytics_users
             SET current_streak = ?1,
                 longest_streak = MAX(longest_streak, ?2),
                 total_active_days = ?3,
                 last_study_date = ?4,
                 updated_at = ?5
             WHERE student_key = ?6`
          )
          .bind(
            streakStats.currentStreak,
            streakStats.longestStreak,
            streakStats.totalActiveDays,
            streakStats.lastStudyDate,
            nowIso,
            studentKey
          )
          .run();
      }
    }
  }

  return {
    ok: true,
    storedEvents,
    storedMcqs,
    storedQuizzes,
    degradedMode: quota.degradedMode,
    results: validatedMcqs.map((v) => ({
      attemptId: v.attemptId,
      isCorrect: v.check.isCorrect,
      correctOption: v.check.correctOption,
      verificationSource: v.check.verificationSource,
    })),
  };
}

export async function getStudentDashboardData(
  studentKey: string,
  dbOverride?: D1DatabaseLike | null
): Promise<StudentDashboardData> {
  const db = dbOverride ?? getAnalyticsDb();
  if (!db) {
    return {
      studentKey,
      configured: false,
      degradedMode: false,
      overview: {
        todayStudySeconds: 0,
        weeklyStudySeconds: 0,
        monthlyStudySeconds: 0,
        totalStudySeconds: 0,
        avgSessionSeconds: 0,
        totalMcqAttempted: 0,
        totalMcqCorrect: 0,
        totalMcqIncorrect: 0,
        overallAccuracy: 0,
        lessonsCompleted: 0,
        subjectsStudied: 0,
        currentStreak: 0,
        longestStreak: 0,
        totalActiveDays: 0,
        weeklyGoalMinutes: 150,
        monthlyGoalMinutes: 600,
        consentAcceptedAt: null,
        leaderboardOptIn: false,
      },
      dailyActivity: [],
      badges: buildStreakBadges(0, 0),
      subjectPerformance: [],
      topicPerformance: { strongTopics: [], weakTopics: [] },
      recentLessons: [],
      recentMcqAttempts: [],
      recommendations: [],
    };
  }

  const todayNepal = getNepalDateString();
  const weekStartNepal = getNepalDateDaysAgo(6);
  const monthStartNepal = getNepalDateDaysAgo(29);

  const userRow = await db
    .prepare(
      `SELECT current_streak, longest_streak, total_active_days, weekly_goal_minutes, monthly_goal_minutes, consent_accepted_at, analytics_opt_out, leaderboard_opt_in
       FROM analytics_users WHERE student_key = ?1`
    )
    .bind(studentKey)
    .first<{
      current_streak: number;
      longest_streak: number;
      total_active_days: number;
      weekly_goal_minutes: number;
      monthly_goal_minutes: number;
      consent_accepted_at: string | null;
      analytics_opt_out: number;
      leaderboard_opt_in: number;
    }>();

  const dailyRows = await db
    .prepare(
      `SELECT nepal_date, active_seconds, mcq_attempted, mcq_correct, lessons_completed, quizzes_completed, meaningful_day
       FROM daily_activity
       WHERE student_key = ?1 AND nepal_date >= ?2
       ORDER BY nepal_date ASC`
    )
    .bind(studentKey, getNepalDateDaysAgo(89))
    .all<{
      nepal_date: string;
      active_seconds: number;
      mcq_attempted: number;
      mcq_correct: number;
      lessons_completed: number;
      quizzes_completed: number;
      meaningful_day: number;
    }>();

  const allTimeTotals = await db
    .prepare(
      `SELECT COALESCE(SUM(active_seconds), 0) AS total_seconds,
              COALESCE(SUM(mcq_attempted), 0) AS total_mcq,
              COALESCE(SUM(mcq_correct), 0) AS total_correct
       FROM daily_activity WHERE student_key = ?1`
    )
    .bind(studentKey)
    .first<{ total_seconds: number; total_mcq: number; total_correct: number }>();

  const sessionStats = await db
    .prepare(
      `SELECT COUNT(*) AS cnt, COALESCE(AVG(active_seconds), 0) AS avg_sec
       FROM learning_sessions WHERE student_key = ?1 AND active_seconds > 0`
    )
    .bind(studentKey)
    .first<{ cnt: number; avg_sec: number }>();

  const mcqTotalsRow = await db
    .prepare(
      `SELECT COUNT(*) AS total_attempted,
              COALESCE(SUM(CASE WHEN verification_source = 'server_registry' THEN 1 ELSE 0 END), 0) AS verified_attempted,
              COALESCE(SUM(CASE WHEN verification_source = 'server_registry' AND is_correct = 1 THEN 1 ELSE 0 END), 0) AS verified_correct,
              COALESCE(SUM(CASE WHEN verification_source != 'server_registry' THEN 1 ELSE 0 END), 0) AS unverified_attempted
       FROM mcq_attempts WHERE student_key = ?1`
    )
    .bind(studentKey)
    .first<{
      total_attempted: number;
      verified_attempted: number;
      verified_correct: number;
      unverified_attempted: number;
    }>();

  const subjectMcqRows = await db
    .prepare(
      `SELECT subject_id, education_level, grade_or_programme, semester,
              COUNT(*) AS attempted,
              COALESCE(SUM(CASE WHEN verification_source = 'server_registry' THEN 1 ELSE 0 END), 0) AS verified_attempted,
              COALESCE(SUM(CASE WHEN verification_source = 'server_registry' AND is_correct = 1 THEN 1 ELSE 0 END), 0) AS correct
       FROM mcq_attempts
       WHERE student_key = ?1
       GROUP BY subject_id, education_level, grade_or_programme, semester`
    )
    .bind(studentKey)
    .all<{
      subject_id: string;
      education_level: string;
      grade_or_programme: string;
      semester: number | null;
      attempted: number;
      verified_attempted: number;
      correct: number;
    }>();

  const subjectLessonRows = await db
    .prepare(
      `SELECT subject_id, education_level, grade_or_programme, semester,
              COUNT(*) AS started, SUM(completed) AS completed, COALESCE(SUM(active_seconds), 0) AS active_seconds
       FROM lesson_progress
       WHERE student_key = ?1
       GROUP BY subject_id, education_level, grade_or_programme, semester`
    )
    .bind(studentKey)
    .all<{
      subject_id: string;
      education_level: string;
      grade_or_programme: string;
      semester: number | null;
      started: number;
      completed: number;
      active_seconds: number;
    }>();

  const topicRows = await db
    .prepare(
      `SELECT topic_id, subject_id,
              COUNT(*) AS attempted,
              COALESCE(SUM(CASE WHEN verification_source = 'server_registry' AND is_correct = 1 THEN 1 ELSE 0 END), 0) AS correct
       FROM mcq_attempts
       WHERE student_key = ?1 AND topic_id IS NOT NULL AND verification_source = 'server_registry'
       GROUP BY topic_id, subject_id
       HAVING COUNT(*) >= 2`
    )
    .bind(studentKey)
    .all<{ topic_id: string; subject_id: string; attempted: number; correct: number }>();

  const recentLessonsRows = await db
    .prepare(
      `SELECT lesson_id, subject_id, unit_id, education_level, grade_or_programme, semester, max_milestone, completed, bookmarked, active_seconds, last_accessed_at
       FROM lesson_progress
       WHERE student_key = ?1
       ORDER BY last_accessed_at DESC
       LIMIT 500`
    )
    .bind(studentKey)
    .all<{
      lesson_id: string;
      subject_id: string;
      unit_id: string | null;
      education_level: string;
      grade_or_programme: string;
      semester: number | null;
      max_milestone: number;
      completed: number;
      bookmarked?: number;
      active_seconds: number;
      last_accessed_at: string;
    }>();

  const recentMcqRows = await db
    .prepare(
      `SELECT attempt_id, question_id, subject_id, unit_id, topic_id, selected_option, correct_option, is_correct, verification_source, time_taken_ms, attempt_number, created_at
       FROM mcq_attempts
       WHERE student_key = ?1
       ORDER BY created_at DESC
       LIMIT 50`
    )
    .bind(studentKey)
    .all<{
      attempt_id: string;
      question_id: string;
      subject_id: string;
      unit_id: string | null;
      topic_id: string | null;
      selected_option: string;
      correct_option: string | null;
      is_correct: number;
      verification_source: string;
      time_taken_ms: number;
      attempt_number: number;
      created_at: string;
    }>();

  const mistakeRows = await db
    .prepare(
      `SELECT attempt_id, question_id, education_level, grade_or_programme, semester, subject_id, unit_id, topic_id, selected_option, correct_option, time_taken_ms, attempt_number, created_at
       FROM mcq_attempts
       WHERE student_key = ?1 AND verification_source = 'server_registry' AND is_correct = 0
       ORDER BY created_at DESC
       LIMIT 250`
    )
    .bind(studentKey)
    .all<{
      attempt_id: string;
      question_id: string;
      education_level: string;
      grade_or_programme: string;
      semester: number | null;
      subject_id: string;
      unit_id: string | null;
      topic_id: string | null;
      selected_option: string;
      correct_option: string | null;
      time_taken_ms: number;
      attempt_number: number;
      created_at: string;
    }>();

  const unitMcqRows = await db
    .prepare(
      `SELECT subject_id, COALESCE(unit_id, 'general') AS unit_id, education_level, grade_or_programme, semester,
              COUNT(*) AS attempted,
              COALESCE(SUM(CASE WHEN verification_source = 'server_registry' THEN 1 ELSE 0 END), 0) AS verified_attempted,
              COALESCE(SUM(CASE WHEN verification_source = 'server_registry' AND is_correct = 1 THEN 1 ELSE 0 END), 0) AS correct,
              COALESCE(SUM(CASE WHEN verification_source != 'server_registry' THEN 1 ELSE 0 END), 0) AS unverified_attempted
       FROM mcq_attempts
       WHERE student_key = ?1
       GROUP BY subject_id, COALESCE(unit_id, 'general'), education_level, grade_or_programme, semester`
    )
    .bind(studentKey)
    .all<{
      subject_id: string;
      unit_id: string;
      education_level: string;
      grade_or_programme: string;
      semester: number | null;
      attempted: number;
      verified_attempted: number;
      correct: number;
      unverified_attempted: number;
    }>();

  const unitLessonRows = await db
    .prepare(
      `SELECT subject_id, COALESCE(unit_id, lesson_id) AS unit_id, education_level, grade_or_programme, semester,
              COUNT(*) AS started, SUM(completed) AS completed,
              COALESCE(SUM(active_seconds), 0) AS active_seconds,
              MAX(last_accessed_at) AS last_accessed_at
       FROM lesson_progress
       WHERE student_key = ?1
       GROUP BY subject_id, COALESCE(unit_id, lesson_id), education_level, grade_or_programme, semester`
    )
    .bind(studentKey)
    .all<{
      subject_id: string;
      unit_id: string;
      education_level: string;
      grade_or_programme: string;
      semester: number | null;
      started: number;
      completed: number;
      active_seconds: number;
      last_accessed_at: string | null;
    }>();

  const quizResultRows = await db
    .prepare(
      `SELECT quiz_attempt_id, quiz_title, quiz_session_id, education_level, grade_or_programme, semester,
              subject_id, unit_id, total_questions, attempted_questions, skipped_questions,
              correct_answers, incorrect_answers, accuracy_percent,
              marks_obtained, max_marks, verification_status, verified_questions, unverified_questions,
              duration_seconds, created_at
       FROM quiz_attempts
       WHERE student_key = ?1 AND status = 'completed'
       ORDER BY created_at DESC
       LIMIT 30`
    )
    .bind(studentKey)
    .all<{
      quiz_attempt_id: string;
      quiz_title: string | null;
      quiz_session_id: string | null;
      education_level: string;
      grade_or_programme: string;
      semester: number | null;
      subject_id: string;
      unit_id: string | null;
      total_questions: number;
      attempted_questions: number;
      skipped_questions: number;
      correct_answers: number;
      incorrect_answers: number;
      accuracy_percent: number;
      marks_obtained: number;
      max_marks: number;
      verification_status: string;
      verified_questions: number;
      unverified_questions: number;
      duration_seconds: number;
      created_at: string;
    }>();

  const quizSessionMcqRows = await db
    .prepare(
      `SELECT attempt_id, quiz_session_id, question_id, selected_option, correct_option, is_correct, verification_source, time_taken_ms
       FROM mcq_attempts
       WHERE student_key = ?1 AND quiz_session_id IS NOT NULL
       ORDER BY created_at ASC
       LIMIT 500`
    )
    .bind(studentKey)
    .all<{
      attempt_id: string;
      quiz_session_id: string;
      question_id: string;
      selected_option: string;
      correct_option: string | null;
      is_correct: number;
      verification_source: string;
      time_taken_ms: number;
    }>();

  const dailyList = (dailyRows.results || []).map((r) => ({
    nepalDate: r.nepal_date,
    activeSeconds: r.active_seconds,
    mcqAttempted: r.mcq_attempted,
    mcqCorrect: r.mcq_correct,
    lessonsCompleted: r.lessons_completed,
    quizzesCompleted: r.quizzes_completed,
    meaningfulDay: r.meaningful_day === 1,
  }));

  const todayStudySeconds = dailyList.find((d) => d.nepalDate === todayNepal)?.activeSeconds ?? 0;
  const weeklyStudySeconds = dailyList
    .filter((d) => d.nepalDate >= weekStartNepal)
    .reduce((sum, d) => sum + d.activeSeconds, 0);
  const monthlyStudySeconds = dailyList
    .filter((d) => d.nepalDate >= monthStartNepal)
    .reduce((sum, d) => sum + d.activeSeconds, 0);

  const meaningfulDates = dailyList.filter((d) => d.meaningfulDay).map((d) => d.nepalDate);
  const computedStreak = computeStreakFromDates(meaningfulDates, todayNepal);

  const subjectMap = new Map<
    string,
    StudentDashboardData['subjectPerformance'][number]
  >();

  for (const row of subjectMcqRows.results || []) {
    const key = row.subject_id;
    const attempted = row.attempted || 0;
    const verifiedAttempted = row.verified_attempted || 0;
    const correct = row.correct || 0;
    subjectMap.set(key, {
      subjectId: key,
      educationLevel: row.education_level,
      gradeOrProgramme: row.grade_or_programme,
      semester: row.semester,
      mcqAttempted: attempted,
      mcqCorrect: correct,
      mcqIncorrect: Math.max(0, verifiedAttempted - correct),
      accuracy: verifiedAttempted > 0 ? Math.round((correct / verifiedAttempted) * 100) : 0,
      activeSeconds: 0,
      lessonsStarted: 0,
      lessonsCompleted: 0,
      completionPercent: 0,
    });
  }

  for (const row of subjectLessonRows.results || []) {
    const existing = subjectMap.get(row.subject_id) || {
      subjectId: row.subject_id,
      educationLevel: row.education_level,
      gradeOrProgramme: row.grade_or_programme,
      semester: row.semester,
      mcqAttempted: 0,
      mcqCorrect: 0,
      mcqIncorrect: 0,
      accuracy: 0,
      activeSeconds: 0,
      lessonsStarted: 0,
      lessonsCompleted: 0,
      completionPercent: 0,
    };
    existing.activeSeconds = row.active_seconds || 0;
    existing.lessonsStarted = row.started || 0;
    existing.lessonsCompleted = row.completed || 0;
    existing.completionPercent =
      row.started > 0 ? Math.round(((row.completed || 0) / row.started) * 100) : 0;
    subjectMap.set(row.subject_id, existing);
  }

  const subjectPerformance = Array.from(subjectMap.values());
  const totalLessonsCompleted = subjectPerformance.reduce((s, r) => s + r.lessonsCompleted, 0);

  const topicsWithAccuracy = (topicRows.results || []).map((t) => ({
    topicId: t.topic_id,
    subjectId: t.subject_id,
    attempted: t.attempted,
    accuracy: t.attempted > 0 ? Math.round((t.correct / t.attempted) * 100) : 0,
  }));

  const strongTopics = topicsWithAccuracy
    .filter((t) => t.accuracy >= 75)
    .sort((a, b) => b.accuracy - a.accuracy)
    .slice(0, 5);
  const weakTopics = topicsWithAccuracy
    .filter((t) => t.accuracy < 60)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 5);

  const recommendations: StudentDashboardData['recommendations'] = [];
  if (weakTopics.length > 0) {
    const topWeak = weakTopics[0];
    recommendations.push({
      id: `revise-${topWeak.topicId}`,
      type: 'revise',
      title: `Revise ${topWeak.topicId}`,
      description: `Your recent MCQ accuracy in ${topWeak.topicId} (${topWeak.subjectId}) is ${topWeak.accuracy}% across ${topWeak.attempted} attempts.`,
      href: topWeak.subjectId.startsWith('csc') ? `/bachelors/csit` : `/subjects/${topWeak.subjectId}`,
    });
  }
  if (strongTopics.length > 0) {
    const topStrong = strongTopics[0];
    recommendations.push({
      id: `strength-${topStrong.topicId}`,
      type: 'strength',
      title: `Strong performance in ${topStrong.topicId}`,
      description: `You achieved ${topStrong.accuracy}% accuracy across ${topStrong.attempted} MCQs.`,
    });
  }
  const incompleteLesson = (recentLessonsRows.results || []).find((l) => l.completed === 0);
  if (incompleteLesson) {
    recommendations.push({
      id: `continue-${incompleteLesson.lesson_id}`,
      type: 'continue',
      title: `Continue ${incompleteLesson.lesson_id}`,
      description: `You reached ${incompleteLesson.max_milestone}% progress. Pick up where you left off.`,
      href: `/subjects/${incompleteLesson.subject_id}/chapters/${incompleteLesson.lesson_id}`,
    });
  }
  const totalMcq = mcqTotalsRow?.total_attempted ?? (allTimeTotals?.total_mcq ?? 0);
  const verifiedMcqAttempted = mcqTotalsRow?.verified_attempted ?? 0;
  const totalCorrect = mcqTotalsRow?.verified_correct ?? (allTimeTotals?.total_correct ?? 0);
  const totalIncorrect = Math.max(0, verifiedMcqAttempted - totalCorrect);
  const unverifiedMcqAttempted = mcqTotalsRow?.unverified_attempted ?? 0;
  const incorrectCount = totalIncorrect;
  if (incorrectCount >= 3) {
    recommendations.push({
      id: 'retry-incorrect',
      type: 'retry',
      title: 'Reattempt incorrect MCQs',
      description: `You have ${incorrectCount} incorrect MCQ attempts in your history. Reviewing them helps lock in concepts.`,
    });
  }

  // Group quiz session MCQs for question-by-question breakdown
  const quizQuestionsBySession = new Map<
    string,
    NonNullable<StudentDashboardData['quizResults']>[number]['questions']
  >();
  for (const row of quizSessionMcqRows.results || []) {
    if (!row.quiz_session_id) continue;
    const list = quizQuestionsBySession.get(row.quiz_session_id) || [];
    list.push({
      attemptId: row.attempt_id,
      questionId: row.question_id,
      selectedOption: row.selected_option,
      correctOption: row.correct_option,
      isCorrect: row.is_correct === 1,
      verificationSource: row.verification_source,
      timeTakenMs: row.time_taken_ms,
    });
    quizQuestionsBySession.set(row.quiz_session_id, list);
  }

  const quizResults: NonNullable<StudentDashboardData['quizResults']> = (
    quizResultRows.results || []
  ).map((q) => {
    const verifiedQ = q.verified_questions ?? 0;
    const marksObt = q.marks_obtained ?? 0;
    const maxM = q.max_marks ?? 0;
    const assessmentPercentage =
      maxM > 0 ? Math.round((marksObt / maxM) * 1000) / 10 : null;
    const verifiedAnswerAccuracy =
      verifiedQ > 0 ? Math.round(((q.correct_answers ?? 0) / verifiedQ) * 1000) / 10 : null;

    return {
      quizAttemptId: q.quiz_attempt_id,
      quizTitle: q.quiz_title || `${q.subject_id} Quiz`,
      quizSessionId: q.quiz_session_id,
      educationLevel: q.education_level,
      gradeOrProgramme: q.grade_or_programme,
      semester: q.semester,
      subjectId: q.subject_id,
      unitId: q.unit_id,
      totalQuestions: q.total_questions,
      attemptedQuestions: q.attempted_questions,
      skippedQuestions: q.skipped_questions,
      correctAnswers: q.correct_answers,
      incorrectAnswers: q.incorrect_answers,
      verifiedQuestions: verifiedQ,
      unverifiedQuestions: q.unverified_questions ?? 0,
      marksObtained: marksObt,
      maxMarks: maxM,
      accuracyPercent: q.accuracy_percent ?? 0,
      assessmentPercentage,
      verifiedAnswerAccuracy,
      verificationStatus: q.verification_status || 'unverified_self_reported',
      durationSeconds: q.duration_seconds,
      createdAt: q.created_at,
      questions: q.quiz_session_id ? quizQuestionsBySession.get(q.quiz_session_id) || [] : [],
    };
  });

  const verifiedQuizzes = quizResults.filter(
    (q) =>
      (q.verificationStatus === 'server_verified' || q.verificationStatus === 'partial_verified') &&
      q.verifiedQuestions > 0
  );
  const averageQuizPercentage =
    verifiedQuizzes.length > 0
      ? Math.round(
          (verifiedQuizzes.reduce((s, q) => s + q.accuracyPercent, 0) / verifiedQuizzes.length) * 10
        ) / 10
      : null;

  // Enrich subjectPerformance with quiz stats
  for (const subj of subjectPerformance) {
    const subjQuizzes = quizResults.filter((q) => q.subjectId === subj.subjectId);
    const subjVerifiedQuizzes = verifiedQuizzes.filter((q) => q.subjectId === subj.subjectId);
    subj.quizzesCompleted = subjQuizzes.length;
    subj.avgQuizPercent =
      subjVerifiedQuizzes.length > 0
        ? Math.round(
            (subjVerifiedQuizzes.reduce((s, q) => s + q.accuracyPercent, 0) /
              subjVerifiedQuizzes.length) *
              10
          ) / 10
        : null;
  }

  // Build chapter/unit performance map
  const unitMap = new Map<
    string,
    NonNullable<StudentDashboardData['unitPerformance']>[number]
  >();
  for (const row of unitMcqRows.results || []) {
    const key = `${row.subject_id}:${row.unit_id}`;
    const verified = row.verified_attempted || 0;
    const correct = row.correct || 0;
    unitMap.set(key, {
      subjectId: row.subject_id,
      unitId: row.unit_id,
      educationLevel: row.education_level,
      gradeOrProgramme: row.grade_or_programme,
      semester: row.semester,
      mcqAttempted: row.attempted || 0,
      mcqCorrect: correct,
      mcqIncorrect: Math.max(0, verified - correct),
      unverifiedMcqAttempted: row.unverified_attempted || 0,
      accuracy: verified > 0 ? Math.round((correct / verified) * 100) : 0,
      activeSeconds: 0,
      lessonsStarted: 0,
      lessonsCompleted: 0,
      completionPercent: 0,
      lastAccessedAt: null,
    });
  }
  for (const row of unitLessonRows.results || []) {
    const key = `${row.subject_id}:${row.unit_id}`;
    const existing = unitMap.get(key) || {
      subjectId: row.subject_id,
      unitId: row.unit_id,
      educationLevel: row.education_level,
      gradeOrProgramme: row.grade_or_programme,
      semester: row.semester,
      mcqAttempted: 0,
      mcqCorrect: 0,
      mcqIncorrect: 0,
      unverifiedMcqAttempted: 0,
      accuracy: 0,
      activeSeconds: 0,
      lessonsStarted: 0,
      lessonsCompleted: 0,
      completionPercent: 0,
      lastAccessedAt: null,
    };
    existing.activeSeconds = row.active_seconds || 0;
    existing.lessonsStarted = row.started || 0;
    existing.lessonsCompleted = row.completed || 0;
    existing.completionPercent =
      row.started > 0 ? Math.round(((row.completed || 0) / row.started) * 100) : 0;
    existing.lastAccessedAt = row.last_accessed_at;
    unitMap.set(key, existing);
  }
  const unitPerformance = Array.from(unitMap.values());
  const lessonsInProgress = subjectPerformance.reduce(
    (s, r) => s + Math.max(0, r.lessonsStarted - r.lessonsCompleted),
    0
  );

  const longestStreak = Math.max(userRow?.longest_streak ?? 0, computedStreak.longestStreak);
  const totalActiveDays = Math.max(userRow?.total_active_days ?? 0, computedStreak.totalActiveDays);

  return {
    studentKey,
    configured: true,
    degradedMode: false,
    overview: {
      todayStudySeconds,
      weeklyStudySeconds,
      monthlyStudySeconds,
      totalStudySeconds: allTimeTotals?.total_seconds ?? 0,
      avgSessionSeconds: Math.round(sessionStats?.avg_sec ?? 0),
      totalMcqAttempted: totalMcq,
      totalMcqCorrect: totalCorrect,
      totalMcqIncorrect: totalIncorrect,
      unverifiedMcqAttempted,
      overallAccuracy: verifiedMcqAttempted > 0 ? Math.round((totalCorrect / verifiedMcqAttempted) * 100) : 0,
      totalQuizAttempts: quizResults.length,
      verifiedQuizAttempts: verifiedQuizzes.length,
      averageQuizPercentage,
      lessonsCompleted: totalLessonsCompleted,
      lessonsInProgress,
      subjectsStudied: subjectPerformance.length,
      currentStreak: computedStreak.currentStreak,
      longestStreak,
      totalActiveDays,
      weeklyGoalMinutes: userRow?.weekly_goal_minutes ?? 150,
      monthlyGoalMinutes: userRow?.monthly_goal_minutes ?? 600,
      consentAcceptedAt: userRow?.consent_accepted_at ?? null,
      analyticsOptOut: userRow?.analytics_opt_out === 1,
      leaderboardOptIn: userRow?.leaderboard_opt_in === 1,
    },
    dailyActivity: dailyList,
    badges: buildStreakBadges(longestStreak, totalActiveDays),
    subjectPerformance,
    unitPerformance,
    quizResults,
    mistakeHistory: (mistakeRows.results || []).map((m) => ({
      attemptId: m.attempt_id,
      questionId: m.question_id,
      educationLevel: m.education_level,
      gradeOrProgramme: m.grade_or_programme,
      semester: m.semester,
      subjectId: m.subject_id,
      unitId: m.unit_id,
      topicId: m.topic_id,
      selectedOption: m.selected_option,
      correctOption: m.correct_option,
      timeTakenMs: m.time_taken_ms,
      attemptNumber: m.attempt_number,
      createdAt: m.created_at,
    })),
    topicPerformance: { strongTopics, weakTopics },
    recentLessons: (recentLessonsRows.results || []).slice(0, 10).map((l) => ({
      lessonId: l.lesson_id,
      subjectId: l.subject_id,
      unitId: l.unit_id,
      gradeOrProgramme: l.grade_or_programme,
      semester: l.semester,
      maxMilestone: l.max_milestone,
      completed: l.completed === 1,
      bookmarked: l.bookmarked === 1,
      activeSeconds: l.active_seconds,
      lastAccessedAt: l.last_accessed_at,
    })),
    lessonProgress: (recentLessonsRows.results || []).map((l) => ({
      lessonId: l.lesson_id,
      subjectId: l.subject_id,
      unitId: l.unit_id,
      educationLevel: l.education_level,
      gradeOrProgramme: l.grade_or_programme,
      semester: l.semester,
      maxMilestone: l.max_milestone,
      completed: l.completed === 1,
      bookmarked: l.bookmarked === 1,
      activeSeconds: l.active_seconds,
      lastAccessedAt: l.last_accessed_at,
    })),
    recentMcqAttempts: (recentMcqRows.results || []).map((m) => ({
      attemptId: m.attempt_id,
      questionId: m.question_id,
      subjectId: m.subject_id,
      topicId: m.topic_id,
      selectedOption: m.selected_option,
      correctOption: m.correct_option,
      isCorrect: m.is_correct === 1,
      verificationSource: m.verification_source,
      timeTakenMs: m.time_taken_ms,
      attemptNumber: m.attempt_number,
      createdAt: m.created_at,
    })),
    recommendations,
  };
}

export async function updateStudentPreferences(
  studentKey: string,
  updates: {
    weeklyGoalMinutes?: number;
    monthlyGoalMinutes?: number;
    acceptConsent?: boolean;
    analyticsOptOut?: boolean;
    leaderboardOptIn?: boolean;
  },
  dbOverride?: D1DatabaseLike | null
): Promise<boolean> {
  const db = dbOverride ?? getAnalyticsDb();
  if (!db) return false;
  const nowIso = new Date().toISOString();

  await db
    .prepare(
      `INSERT INTO analytics_users (student_key, created_at, updated_at)
       VALUES (?1, ?2, ?2)
       ON CONFLICT(student_key) DO NOTHING`
    )
    .bind(studentKey, nowIso)
    .run();

  if (updates.weeklyGoalMinutes !== undefined) {
    const val = clampInt(updates.weeklyGoalMinutes, 15, 3000, 150);
    await db
      .prepare(`UPDATE analytics_users SET weekly_goal_minutes = ?1, updated_at = ?2 WHERE student_key = ?3`)
      .bind(val, nowIso, studentKey)
      .run();
  }
  if (updates.monthlyGoalMinutes !== undefined) {
    const val = clampInt(updates.monthlyGoalMinutes, 60, 12000, 600);
    await db
      .prepare(`UPDATE analytics_users SET monthly_goal_minutes = ?1, updated_at = ?2 WHERE student_key = ?3`)
      .bind(val, nowIso, studentKey)
      .run();
  }
  if (updates.acceptConsent) {
    await db
      .prepare(`UPDATE analytics_users SET consent_accepted_at = COALESCE(consent_accepted_at, ?1), updated_at = ?1 WHERE student_key = ?2`)
      .bind(nowIso, studentKey)
      .run();
  }
  if (updates.analyticsOptOut !== undefined) {
    await db
      .prepare(`UPDATE analytics_users SET analytics_opt_out = ?1, updated_at = ?2 WHERE student_key = ?3`)
      .bind(updates.analyticsOptOut ? 1 : 0, nowIso, studentKey)
      .run();
  }
  if (updates.leaderboardOptIn !== undefined) {
    await db
      .prepare(`UPDATE analytics_users SET leaderboard_opt_in = ?1, updated_at = ?2 WHERE student_key = ?3`)
      .bind(updates.leaderboardOptIn ? 1 : 0, nowIso, studentKey)
      .run();
  }
  return true;
}

export async function deleteStudentAnalyticsData(
  studentKey: string,
  dbOverride?: D1DatabaseLike | null
): Promise<boolean> {
  const db = dbOverride ?? getAnalyticsDb();
  if (!db) return false;

  await db.batch([
    db.prepare(`DELETE FROM learning_events WHERE student_key = ?1`).bind(studentKey),
    db.prepare(`DELETE FROM mcq_attempts WHERE student_key = ?1`).bind(studentKey),
    db.prepare(`DELETE FROM quiz_attempts WHERE student_key = ?1`).bind(studentKey),
    db.prepare(`DELETE FROM lesson_progress WHERE student_key = ?1`).bind(studentKey),
    db.prepare(`DELETE FROM daily_activity WHERE student_key = ?1`).bind(studentKey),
    db.prepare(`UPDATE learning_sessions SET student_key = NULL, actor_type = 'anonymous' WHERE student_key = ?1`).bind(studentKey),
    // Keep the account-control row. Deleting it would make a suspended
    // student appear to be a new/active account to the centralized access gate.
    db.prepare(
      `UPDATE analytics_users
       SET current_streak = 0, longest_streak = 0, total_active_days = 0,
           last_study_date = NULL, leaderboard_opt_in = 0, updated_at = ?1
       WHERE student_key = ?2`
    ).bind(new Date().toISOString(), studentKey),
  ]);
  return true;
}

export interface AdminAnalyticsFilters {
  educationLevel?: string;
  gradeOrProgramme?: string;
  semester?: number;
  subjectId?: string;
  unitId?: string;
  lessonId?: string;
  eventType?: string;
  dateFrom?: string;
  dateTo?: string;
}

export async function getAdminAnalyticsData(
  filters: AdminAnalyticsFilters,
  dbOverride?: D1DatabaseLike | null
) {
  const db = dbOverride ?? getAnalyticsDb();
  if (!db) {
    return {
      configured: false,
      overview: null,
      mcqStats: [],
      subjectStats: [],
      dailyTrends: [],
      popularPages: [],
      quota: null,
    };
  }

  const todayNepal = getNepalDateString();
  const dateFrom = filters.dateFrom && /^\d{4}-\d{2}-\d{2}$/.test(filters.dateFrom)
    ? filters.dateFrom
    : getNepalDateDaysAgo(29);
  const dateTo = filters.dateTo && /^\d{4}-\d{2}-\d{2}$/.test(filters.dateTo)
    ? filters.dateTo
    : todayNepal;

  const weekAgo = getNepalDateDaysAgo(6);
  const monthAgo = getNepalDateDaysAgo(29);

  // Build dynamic WHERE clause for MCQ attempts (registered students only)
  const mcqWhere: string[] = ['student_key IS NOT NULL', 'nepal_date >= ?1', 'nepal_date <= ?2'];
  const mcqParams: unknown[] = [dateFrom, dateTo];
  let idx = 3;
  if (filters.educationLevel) {
    mcqWhere.push(`education_level = ?${idx++}`);
    mcqParams.push(filters.educationLevel);
  }
  if (filters.gradeOrProgramme) {
    mcqWhere.push(`grade_or_programme = ?${idx++}`);
    mcqParams.push(filters.gradeOrProgramme);
  }
  if (filters.semester) {
    mcqWhere.push(`semester = ?${idx++}`);
    mcqParams.push(filters.semester);
  }
  if (filters.subjectId) {
    mcqWhere.push(`subject_id = ?${idx++}`);
    mcqParams.push(filters.subjectId);
  }
  if (filters.unitId) {
    mcqWhere.push(`unit_id = ?${idx++}`);
    mcqParams.push(filters.unitId);
  }
  if (filters.lessonId) {
    mcqWhere.push(`lesson_id = ?${idx++}`);
    mcqParams.push(filters.lessonId);
  }
  const mcqWhereSql = mcqWhere.join(' AND ');

  const [
    usersCountRow,
    dauRow,
    wauRow,
    mauRow,
    sessionSummaryRow,
    mcqOverallRow,
    mcqPerQuestionRows,
    subjectStatsRows,
    dailyTrendRows,
    popularResourceRows,
    quotaRow,
  ] = await Promise.all([
    db.prepare(`SELECT COUNT(*) AS cnt FROM analytics_users WHERE deleted_at IS NULL`).first<{ cnt: number }>(),
    db.prepare(`SELECT COUNT(DISTINCT student_key) AS cnt FROM learning_events WHERE student_key IS NOT NULL AND nepal_date = ?1`).bind(todayNepal).first<{ cnt: number }>(),
    db.prepare(`SELECT COUNT(DISTINCT student_key) AS cnt FROM learning_events WHERE student_key IS NOT NULL AND nepal_date >= ?1`).bind(weekAgo).first<{ cnt: number }>(),
    db.prepare(`SELECT COUNT(DISTINCT student_key) AS cnt FROM learning_events WHERE student_key IS NOT NULL AND nepal_date >= ?1`).bind(monthAgo).first<{ cnt: number }>(),
    db.prepare(
      `SELECT COUNT(*) AS total_sessions,
              SUM(CASE WHEN actor_type = 'anonymous' THEN 1 ELSE 0 END) AS anon_sessions,
              SUM(CASE WHEN is_returning = 1 THEN 1 ELSE 0 END) AS returning_sessions,
              COALESCE(SUM(page_views), 0) AS total_visits,
              COALESCE(SUM(active_seconds), 0) AS total_active_seconds,
              COALESCE(AVG(active_seconds), 0) AS avg_session_seconds
       FROM learning_sessions`
    ).first<{
      total_sessions: number;
      anon_sessions: number;
      returning_sessions: number;
      total_visits: number;
      total_active_seconds: number;
      avg_session_seconds: number;
    }>(),
    db.prepare(
      `SELECT COUNT(*) AS total_attempts,
              COALESCE(SUM(CASE WHEN verification_source = 'server_registry' THEN 1 ELSE 0 END), 0) AS verified_attempts,
              COALESCE(SUM(CASE WHEN verification_source = 'server_registry' AND is_correct = 1 THEN 1 ELSE 0 END), 0) AS total_correct
       FROM mcq_attempts WHERE ${mcqWhereSql}`
    ).bind(...mcqParams).first<{ total_attempts: number; verified_attempts: number; total_correct: number }>(),
    db.prepare(
      `SELECT question_id, subject_id, topic_id,
              COUNT(DISTINCT COALESCE(student_key, session_id)) AS unique_students,
              COUNT(*) AS total_attempts,
              COALESCE(SUM(CASE WHEN verification_source = 'server_registry' THEN 1 ELSE 0 END), 0) AS verified_attempts,
              COALESCE(SUM(CASE WHEN verification_source = 'server_registry' AND is_correct = 1 THEN 1 ELSE 0 END), 0) AS correct_attempts,
              SUM(CASE WHEN attempt_number > 1 THEN 1 ELSE 0 END) AS repeated_attempts,
              AVG(time_taken_ms) AS avg_time_ms
       FROM mcq_attempts
       WHERE ${mcqWhereSql}
       GROUP BY question_id, subject_id, topic_id
       ORDER BY total_attempts DESC
       LIMIT 100`
    ).bind(...mcqParams).all<{
      question_id: string;
      subject_id: string;
      topic_id: string | null;
      unique_students: number;
      total_attempts: number;
      verified_attempts: number;
      correct_attempts: number;
      repeated_attempts: number;
      avg_time_ms: number;
    }>(),
    db.prepare(
      `SELECT subject_id, education_level, grade_or_programme, semester,
              COUNT(*) AS total_attempts,
              COALESCE(SUM(CASE WHEN verification_source = 'server_registry' THEN 1 ELSE 0 END), 0) AS verified_attempts,
              COALESCE(SUM(CASE WHEN verification_source = 'server_registry' AND is_correct = 1 THEN 1 ELSE 0 END), 0) AS correct_attempts,
              AVG(time_taken_ms) AS avg_time_ms
       FROM mcq_attempts
       WHERE ${mcqWhereSql}
       GROUP BY subject_id, education_level, grade_or_programme, semester
       ORDER BY total_attempts DESC
       LIMIT 50`
    ).bind(...mcqParams).all<{
      subject_id: string;
      education_level: string;
      grade_or_programme: string;
      semester: number | null;
      total_attempts: number;
      verified_attempts: number;
      correct_attempts: number;
      avg_time_ms: number;
    }>(),
    db.prepare(
      `SELECT stat_date, total_visits, total_sessions, active_seconds_total, mcq_attempts_total, mcq_correct_total, lessons_completed_total
       FROM daily_platform_stats
       WHERE stat_date >= ?1 AND stat_date <= ?2
       ORDER BY stat_date ASC`
    ).bind(dateFrom, dateTo).all<{
      stat_date: string;
      total_visits: number;
      total_sessions: number;
      active_seconds_total: number;
      mcq_attempts_total: number;
      mcq_correct_total: number;
      lessons_completed_total: number;
    }>(),
    db.prepare(
      `SELECT COALESCE(lesson_id, subject_id, 'home') AS resource_key,
              education_level, grade_or_programme, semester,
              COUNT(*) AS views
       FROM learning_events
       WHERE nepal_date >= ?1 AND nepal_date <= ?2
       GROUP BY resource_key, education_level, grade_or_programme, semester
       ORDER BY views DESC
       LIMIT 20`
    ).bind(dateFrom, dateTo).all<{
      resource_key: string;
      education_level: string | null;
      grade_or_programme: string | null;
      semester: number | null;
      views: number;
    }>(),
    db.prepare(
      `SELECT usage_date, estimated_reads, estimated_writes, worker_requests, failed_events, degraded_mode
       FROM d1_usage_counters
       ORDER BY usage_date DESC LIMIT 1`
    ).first<{
      usage_date: string;
      estimated_reads: number;
      estimated_writes: number;
      worker_requests: number;
      failed_events: number;
      degraded_mode: number;
    }>(),
  ]);

  const totalAttempts = mcqOverallRow?.total_attempts ?? 0;
  const verifiedAttempts = mcqOverallRow?.verified_attempts ?? 0;
  const totalCorrect = mcqOverallRow?.total_correct ?? 0;

  return {
    configured: true,
    overview: {
      totalRegisteredStudents: usersCountRow?.cnt ?? 0,
      dailyActiveStudents: dauRow?.cnt ?? 0,
      weeklyActiveStudents: wauRow?.cnt ?? 0,
      monthlyActiveStudents: mauRow?.cnt ?? 0,
      totalSessions: sessionSummaryRow?.total_sessions ?? 0,
      anonymousSessions: sessionSummaryRow?.anon_sessions ?? 0,
      returningSessions: sessionSummaryRow?.returning_sessions ?? 0,
      totalVisits: sessionSummaryRow?.total_visits ?? 0,
      totalActiveHours: Math.round(((sessionSummaryRow?.total_active_seconds ?? 0) / 3600) * 10) / 10,
      avgSessionSeconds: Math.round(sessionSummaryRow?.avg_session_seconds ?? 0),
      totalMcqAttempts: totalAttempts,
      overallAccuracy: verifiedAttempts > 0 ? Math.round((totalCorrect / verifiedAttempts) * 100) : 0,
    },
    mcqStats: (mcqPerQuestionRows.results || []).map((q) => {
      const verified = q.verified_attempts || 0;
      const acc = verified > 0 ? Math.round((q.correct_attempts / verified) * 100) : 0;
      return {
        questionId: q.question_id,
        subjectId: q.subject_id,
        topicId: q.topic_id,
        uniqueStudents: q.unique_students,
        totalAttempts: q.total_attempts,
        correctAttempts: q.correct_attempts,
        incorrectAttempts: Math.max(0, verified - q.correct_attempts),
        accuracyPercent: acc,
        repeatedAttempts: q.repeated_attempts,
        avgTimeMs: Math.round(q.avg_time_ms || 0),
        // Require minimum sample size of 3 verified attempts before labeling a question as hard
        difficultyFlag: verified >= 3 && acc < 50 ? 'hard' : verified < 3 ? 'insufficient_data' : 'normal',
      };
    }),
    subjectStats: (subjectStatsRows.results || []).map((s) => ({
      subjectId: s.subject_id,
      educationLevel: s.education_level,
      gradeOrProgramme: s.grade_or_programme,
      semester: s.semester,
      totalAttempts: s.total_attempts,
      correctAttempts: s.correct_attempts,
      accuracyPercent:
        (s.verified_attempts || 0) > 0
          ? Math.round((s.correct_attempts / s.verified_attempts) * 100)
          : 0,
      avgTimeMs: Math.round(s.avg_time_ms || 0),
    })),
    dailyTrends: dailyTrendRows.results || [],
    popularPages: popularResourceRows.results || [],
    quota: quotaRow ?? null,
  };
}

export async function logAdminAuditAction(
  adminKey: string,
  action: string,
  targetKey?: string | null,
  metadata?: Record<string, unknown>,
  dbOverride?: D1DatabaseLike | null
): Promise<void> {
  const db = dbOverride ?? getAnalyticsDb();
  if (!db) return;
  const logId = createSecureId('aud');
  await db
    .prepare(
      `INSERT INTO admin_audit_logs (log_id, admin_key, action, target_key, metadata_json, created_at)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6)`
    )
    .bind(
      logId,
      adminKey,
      action,
      targetKey ?? null,
      metadata ? JSON.stringify(metadata).slice(0, 500) : null,
      new Date().toISOString()
    )
    .run();
}

export async function runRetentionCleanup(
  adminKey: string,
  retentionDays = 90,
  dbOverride?: D1DatabaseLike | null
): Promise<{ deletedEvents: number }> {
  const db = dbOverride ?? getAnalyticsDb();
  if (!db) return { deletedEvents: 0 };

  const cutoffDate = getNepalDateDaysAgo(Math.max(30, retentionDays));
  const res = await db
    .prepare(`DELETE FROM learning_events WHERE nepal_date < ?1`)
    .bind(cutoffDate)
    .run();

  const deletedEvents = (res.meta?.changes as number | undefined) ?? 0;
  await logAdminAuditAction(adminKey, 'run_retention_cleanup', cutoffDate, { deletedEvents }, db);
  return { deletedEvents };
}

export function escapeCsvCell(val: unknown): string {
  const str = val === null || val === undefined ? '' : String(val);
  // Prevent CSV formula injection
  const safe = /^[=+\-@]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}
