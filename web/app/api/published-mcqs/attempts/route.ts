import { buildPublishedMcqAssessmentDefinitions } from '../../../../lib/publishedMcqs';
import { getManagedSchoolMcqs } from '../../../../lib/managedSchoolMcqs';
import { NextRequest, NextResponse } from 'next/server';
import publishedMcqs from '../../../../../shared/data/publishedMcqs.json';
import { verifyVerifiedStudentRequest } from '../../../../lib/firebaseServerAuth';
import { deriveStudentKey } from '../../../../lib/analytics/pseudonym';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { ingestAnalyticsBatch } from '../../../../lib/analytics/service';
import type { CurriculumContext, AnalyticsBatchPayload } from '../../../../lib/analytics/types';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { getHiddenSchoolContentIds, unavailableSchoolVisibilityIds } from '../../../../lib/staticContentVisibility';

export const dynamic = 'force-dynamic';

type PublishedMcqRecord = {
  id?: string;
  programme?: string;
  grade?: string;
  stream?: string;
  subjectId?: string;
  chapterId?: string;
  topicTitle?: string;
  subtopicTitle?: string;
  courseId?: string;
  unitId?: string;
  semesterNumber?: number;
  options?: Array<{ key?: string; text?: string }>;
  correctOptionKey?: string;
  mcqExplanation?: string;
  marks?: number;
  status?: string;
};

const limiter = new BoundedRateLimiter(60_000, 60);
const MAX_BODY_BYTES = 12_000;
const NO_STORE = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

function asInt(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, Math.round(value)));
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) {
    return NextResponse.json({ ok: false, error: 'Too many quiz submissions. Please slow down.' }, { status: 429, headers: NO_STORE });
  }

  const length = Number(req.headers.get('content-length') || '0');
  if (length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: 'Submission is too large.' }, { status: 413, headers: NO_STORE });
  }

  const auth = await verifyVerifiedStudentRequest(req.headers, { requestUrl: req.url });
  if (!auth.authorized || !auth.uid) {
    return NextResponse.json(
      { ok: false, error: auth.error || 'Sign in with a verified student account to submit answers.' },
      { status: auth.status, headers: NO_STORE }
    );
  }

  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: 'Submission is too large.' }, { status: 413, headers: NO_STORE });
    }
    body = JSON.parse(raw) as Record<string, unknown>;
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('Invalid body');
  } catch {
    return NextResponse.json({ ok: false, error: 'Malformed JSON submission.' }, { status: 400, headers: NO_STORE });
  }

  const questionId = typeof body.questionId === 'string' ? body.questionId.trim() : '';
  const selectedOption = typeof body.selectedOption === 'string' ? body.selectedOption.trim().toUpperCase() : '';
  const quizSessionId = typeof body.quizSessionId === 'string' ? body.quizSessionId.trim() : '';
  const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : '';
  const programme = typeof body.programme === 'string' ? body.programme : 'school';
  const complete = body.complete === true;

  if (!questionId || questionId.length > 120 || !/^[A-Za-z0-9:_./-]+$/.test(questionId)) {
    return NextResponse.json({ ok: false, error: 'Invalid question ID.' }, { status: 400, headers: NO_STORE });
  }
  if (!['A', 'B', 'C', 'D'].includes(selectedOption)) {
    return NextResponse.json({ ok: false, error: 'Choose one of the available A-D options.' }, { status: 400, headers: NO_STORE });
  }
  if (!/^[A-Za-z0-9_-]{8,100}$/.test(quizSessionId) || !/^[A-Za-z0-9_-]{8,100}$/.test(sessionId)) {
    return NextResponse.json({ ok: false, error: 'Quiz session is invalid. Restart the quiz and try again.' }, { status: 400, headers: NO_STORE });
  }

  let records = publishedMcqs as PublishedMcqRecord[];
  if (programme === 'school') {
    try { records = [...records, ...await getManagedSchoolMcqs(undefined, questionId)]; }
    catch { return NextResponse.json({ ok: false, error: 'Question storage is unavailable.' }, { status: 503, headers: NO_STORE }); }
  }
  const record = records.find((item) =>
    item.id === questionId && item.status === 'published' && (item.programme || 'school') === programme
  );
  let hiddenIds = new Set<string>();
  try { if (programme === 'school') hiddenIds = await getHiddenSchoolContentIds(); }
  catch { hiddenIds = unavailableSchoolVisibilityIds(); }
  if (hiddenIds.has(questionId)) {
    return NextResponse.json({ ok: false, error: 'This question is no longer published.' }, { status: 404, headers: NO_STORE });
  }
  if (!record || !record.correctOptionKey || !Array.isArray(record.options) || record.options.length !== 4) {
    return NextResponse.json({ ok: false, error: 'This question is not currently published or cannot be graded.' }, { status: 404, headers: NO_STORE });
  }

  const selected = record.options.find((option) => String(option.key || '').toUpperCase() === selectedOption);
  if (!selected) {
    return NextResponse.json({ ok: false, error: 'The selected option does not belong to this question.' }, { status: 400, headers: NO_STORE });
  }

  const isCsit = programme === 'csit';
  const subjectId = String(record.subjectId || record.courseId || '');
  const lessonId = String(record.chapterId || record.unitId || '');
  if (!subjectId || !lessonId || (!isCsit && !record.grade) || (isCsit && !record.courseId)) {
    return NextResponse.json({ ok: false, error: 'The question is missing its curriculum destination.' }, { status: 500, headers: NO_STORE });
  }

  let serverDefinitions: Parameters<typeof ingestAnalyticsBatch>[3];
  if (!isCsit) {
    try {
      const managed = await getManagedSchoolMcqs(lessonId);
      records = [...publishedMcqs as PublishedMcqRecord[], ...managed];
      const definitions = buildPublishedMcqAssessmentDefinitions(records.filter((item) => item.chapterId === lessonId));
      serverDefinitions = {
        mcqKeys: new Map(managed.filter((item) => item.id && item.correctOptionKey).map((item) => [item.id!, item.correctOptionKey!])),
        assessments: new Map(definitions.map((item) => [item.assessmentId, item])),
      };
    } catch {
      return NextResponse.json({ ok: false, error: 'Question storage is unavailable.' }, { status: 503, headers: NO_STORE });
    }
  }

  const context: CurriculumContext = {
    educationLevel: isCsit ? 'bachelors' : 'school',
    gradeOrProgramme: isCsit ? 'csit' : String(record.grade),
    semester: isCsit ? record.semesterNumber || null : null,
    subjectId,
    unitId: lessonId,
    lessonId,
    topicId: String(record.subtopicTitle || record.topicTitle || lessonId).slice(0, 120),
    resourceId: questionId,
  };

  const studentKey = await deriveStudentKey(auth.uid, req.headers, req.url);
  const attemptId = 'mcq_' + crypto.randomUUID().replace(/-/g, '');
  const assessmentId = isCsit
    ? 'published-mcq:csit:' + subjectId + ':' + lessonId
    : 'published-mcq:school:' + String(record.grade || '') + ':' + String(record.stream || '') + ':' + subjectId + ':' + lessonId;
  const totalPublishedQuestions = records.filter((item) =>
    item.status === 'published' &&
    (item.programme || 'school') === programme &&
    String(item.subjectId || item.courseId || '') === subjectId &&
    String(item.chapterId || item.unitId || '') === lessonId &&
    (isCsit || (
      String(item.grade || '') === String(record.grade || '') &&
      String(item.stream || '') === String(record.stream || '')
    ))
  ).length;

  const payload: AnalyticsBatchPayload = {
    sessionId,
    platform: 'web',
    mcqAttempts: [{
      attemptId,
      sessionId,
      platform: 'web',
      context,
      questionId,
      selectedOption,
      timeTakenMs: asInt(body.timeTakenMs, 0, 600_000, 0),
      attemptNumber: asInt(body.attemptNumber, 1, 50, 1),
      quizSessionId,
    }],
    quizAttempts: complete ? [{
      quizAttemptId: 'quiz_' + quizSessionId,
      sessionId,
      platform: 'web',
      context,
      assessmentId,
      quizTitle: String(body.quizTitle || 'Published MCQ Practice').slice(0, 120),
      quizSessionId,
      totalQuestions: totalPublishedQuestions,
      attemptedQuestions: asInt(body.attemptedQuestions, 1, totalPublishedQuestions, totalPublishedQuestions),
      skippedQuestions: 0,
      correctAnswers: 0,
      incorrectAnswers: 0,
      durationSeconds: asInt(body.durationSeconds, 0, 7200, 0),
      status: 'completed',
    }] : [],
  };

  try {
    const result = await ingestAnalyticsBatch(payload, {
      studentKey,
      educationLevel: context.educationLevel,
      gradeOrProgramme: context.gradeOrProgramme,
      semester: context.semester ?? null,
    }, undefined, serverDefinitions);
    const checked = result.results?.find((item) => item.attemptId === attemptId) as
      | { attemptId: string; isCorrect: boolean; correctOption: string | null; verificationSource: string }
      | undefined;
    if (!checked || result.storedMcqs !== 1 || checked.verificationSource !== 'server_registry') {
      return NextResponse.json(
        {
          ok: false,
          stored: false,
          code: 'ATTEMPT_NOT_RECORDED',
          error: 'This attempt was not saved. Check that learning-progress recording is enabled in your student dashboard, then try again.',
        },
        { status: 409, headers: NO_STORE }
      );
    }

    const correctKey = String(checked.correctOption || '').toUpperCase();
    const correctOption = record.options.find((option) => String(option.key || '').toUpperCase() === correctKey);
    let quizSummary: Record<string, unknown> | null = null;
    if (complete && result.storedQuizzes > 0) {
      const db = getAnalyticsDb();
      const row = await db?.prepare(
        'SELECT total_questions, attempted_questions, skipped_questions, correct_answers, incorrect_answers, accuracy_percent, marks_obtained, max_marks, verification_status FROM quiz_attempts WHERE quiz_attempt_id = ?1 AND student_key = ?2'
      ).bind('quiz_' + quizSessionId, studentKey).first<Record<string, unknown>>();
      if (row) quizSummary = row;
    }

    return NextResponse.json({
      ok: true,
      stored: true,
      isCorrect: checked.isCorrect,
      correctOption: correctKey,
      correctOptionText: correctOption?.text || '',
      explanation: String(record.mcqExplanation || ''),
      marks: Math.max(1, Number(record.marks) || 1),
      quizSummary,
    }, { headers: NO_STORE });
  } catch (err: unknown) {
    const dbMissing = err instanceof Error && err.name === 'AnalyticsDatabaseUnavailableError';
    return NextResponse.json({
      ok: false,
      stored: false,
      error: dbMissing
        ? 'Learning progress storage is temporarily unavailable.'
        : 'Could not grade or save this answer. Please try again.',
    }, { status: dbMissing ? 503 : 500, headers: NO_STORE });
  }
}
