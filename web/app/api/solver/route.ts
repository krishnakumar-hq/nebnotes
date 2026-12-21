import { NextRequest, NextResponse } from 'next/server';
import { CORE_SOLVED_QUESTIONS } from '../../../../shared/data/coreSolvedQuestions';
import { GRADE12_SCIENCE_QUESTIONS } from '../../../../shared/data/grade12ScienceQuestions';
import { GRADE12_MANAGEMENT_QUESTIONS } from '../../../../shared/data/grade12ManagementQuestions';
import { SEE_GRADE10_QUESTIONS } from '../../../../shared/data/seeGrade10Questions';
import { GRADE11_SCIENCE_QUESTIONS } from '../../../../shared/data/grade11ScienceQuestions';
import { GRADE11_MANAGEMENT_QUESTIONS } from '../../../../shared/data/grade11ManagementQuestions';
import { BASIC_SECONDARY_QUESTIONS } from '../../../../shared/data/basicSecondaryQuestions';
import { checkSharedRateLimit } from '../../../lib/sharedRateLimit';
import { getClientIp, isAllowedCorsOrigin } from '../../../lib/securityUtils';

const SOLVED_QUESTIONS = [
  ...GRADE12_SCIENCE_QUESTIONS,
  ...GRADE12_MANAGEMENT_QUESTIONS,
  ...SEE_GRADE10_QUESTIONS,
  ...GRADE11_SCIENCE_QUESTIONS,
  ...GRADE11_MANAGEMENT_QUESTIONS,
  ...BASIC_SECONDARY_QUESTIONS,
  ...CORE_SOLVED_QUESTIONS,
];


// Supported Gemini model configured for NEB Notes Nepal
const GEMINI_MODEL = 'gemini-3.8-flash';

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 20;

/**
 * Strict high-precision match against verified curriculum database.
 * Only returns a curated answer when the question is an exact match or shares
 * the vast majority of distinctive domain keywords, preventing general questions
 * from being intercepted by loose token overlap.
 */
function findCuratedMatch(query: string, targetGrade?: string) {
  const normalizedQuery = query.toLowerCase().trim();
  if (normalizedQuery.length < 15) return null;

  const cleanQuery = normalizedQuery.replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
  const queryTokens = cleanQuery
    .split(' ')
    .filter(
      (w) =>
        w.length > 3 &&
        ![
          'what',
          'when',
          'where',
          'which',
          'calculate',
          'find',
          'show',
          'prove',
          'with',
          'from',
          'that',
          'this',
          'explain',
          'state',
          'describe',
          'write',
          'define',
        ].includes(w)
    );

  if (queryTokens.length < 2) return null;

  for (const q of SOLVED_QUESTIONS) {
    if (targetGrade && targetGrade !== 'all' && q.grade !== targetGrade) {
      continue;
    }
    const cleanQ = q.questionText.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();

    if (cleanQ === cleanQuery) return q;
    if (cleanQuery.length >= 30 && cleanQ.includes(cleanQuery)) return q;
    if (cleanQ.length >= 30 && cleanQuery.includes(cleanQ)) return q;

    if (queryTokens.length >= 4) {
      const matchCount = queryTokens.filter((token) => cleanQ.includes(token)).length;
      const ratio = matchCount / queryTokens.length;
      if (ratio >= 0.8 && matchCount >= 4) {
        return q;
      }
    }
  }

  return null;
}

function jsonResponse(data: unknown, init?: { status?: number; headers?: Record<string, string> }) {
  return NextResponse.json(data, {
    status: init?.status ?? 200,
    headers: init?.headers,
  });
}

type GeneratedSolution = {
  subject: string;
  grade: string;
  identifiedTopic: string;
  conceptOrLaw: string;
  givenData?: string[];
  toFindOrProve?: string;
  relevantFormula?: string;
  stepByStepWorking: string[];
  finalAnswer: string;
  unit?: string;
  explanationNote: string;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isGeneratedSolution(value: unknown): value is GeneratedSolution {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const solution = value as Record<string, unknown>;
  const requiredTextFields = [
    'subject',
    'grade',
    'identifiedTopic',
    'conceptOrLaw',
    'finalAnswer',
    'explanationNote',
  ];
  if (!requiredTextFields.every((field) => isNonEmptyString(solution[field]))) return false;
  if (
    !Array.isArray(solution.stepByStepWorking) ||
    solution.stepByStepWorking.length === 0 ||
    !solution.stepByStepWorking.every(isNonEmptyString)
  ) return false;
  if (
    solution.givenData !== undefined &&
    (!Array.isArray(solution.givenData) || !solution.givenData.every(isNonEmptyString))
  ) return false;
  return ['toFindOrProve', 'relevantFormula', 'unit'].every(
    (field) => solution[field] === undefined || typeof solution[field] === 'string'
  );
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}

export async function POST(req: NextRequest) {
  try {
    const origin = req.headers.get('origin');
    if (origin && !isAllowedCorsOrigin(origin)) {
      return jsonResponse(
        { error: 'forbidden_origin', message: 'Cross-origin requests are not permitted.' },
        { status: 403 }
      );
    }

    const clientIp = getClientIp(req.headers);

    let rateLimit;
    try {
      rateLimit = await checkSharedRateLimit({
        scope: 'solver',
        identity: clientIp,
        limit: RATE_MAX_REQUESTS,
        windowMs: RATE_WINDOW_MS,
      });
    } catch (error) {
      console.error('Solver shared rate limiter unavailable:', error);
      return jsonResponse(
        { error: 'rate_limit_unavailable', message: 'The solver is temporarily unavailable.' },
        { status: 503 }
      );
    }

    if (!rateLimit.allowed) {
      return jsonResponse(
        {
          error: 'rate_limited',
          message: 'Too many requests in a short window. Please wait a minute before asking again.',
        },
        {
          status: 429,
          headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) },
        }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return jsonResponse({ error: 'Invalid request body.' }, { status: 400 });
    }

    const {
      question,
      grade,
      subject,
      stream,
      mode,
      language,
      chapterTitle,
      additionalContext,
      studentAnswer,
    } = body as Record<string, unknown>;

    if (!question || typeof question !== 'string' || !question.trim()) {
      return jsonResponse({ error: 'Question text is required.' }, { status: 400 });
    }

    const cleanQuestion = question.trim();
    if (cleanQuestion.length < 3 || cleanQuestion.length > 600) {
      return jsonResponse(
        { error: 'Question must be between 3 and 600 characters.' },
        { status: 400 }
      );
    }

    const cleanGrade = typeof grade === 'string' ? grade.slice(0, 10).replace(/[^\w\s]/g, '') : undefined;
    const cleanSubject = typeof subject === 'string' ? subject.slice(0, 60).replace(/[^\w\s&-]/g, '') : undefined;
    const cleanStream = typeof stream === 'string' ? stream.slice(0, 30).replace(/[^\w\s]/g, '') : undefined;
    const cleanMode = typeof mode === 'string' ? mode.slice(0, 24) : 'solve';
    const cleanLanguage = language === 'ne' ? 'Nepali (Devanagari)' : 'English';
    const cleanChapter = typeof chapterTitle === 'string' ? chapterTitle.slice(0, 120) : undefined;
    const cleanContext = typeof additionalContext === 'string' ? additionalContext.slice(0, 1200) : undefined;
    const cleanStudentAnswer = typeof studentAnswer === 'string' ? studentAnswer.slice(0, 500) : undefined;

    // 1. Check strict curated match in curriculum database (only for direct solve/explain)
    if (cleanMode === 'solve' || cleanMode === 'explain') {
      const curatedMatch = findCuratedMatch(cleanQuestion, cleanGrade);
      if (curatedMatch) {
        return jsonResponse({
          subject: curatedMatch.subjectId.toUpperCase(),
          grade: curatedMatch.grade,
          identifiedTopic: curatedMatch.topicTitle || 'NEB Curriculum Question',
          conceptOrLaw: 'Curated Official NEB Verified Solution',
          givenData: curatedMatch.givenData || [],
          toFindOrProve: curatedMatch.toCalculateOrProve,
          relevantFormula: curatedMatch.relevantFormula,
          stepByStepWorking: curatedMatch.intermediateSteps || [curatedMatch.finalAnswer],
          finalAnswer: curatedMatch.finalAnswer,
          unit: curatedMatch.unit,
          explanationNote: curatedMatch.conclusionOrNote || 'Aligned directly with official NEB examination marking criteria.',
          isAiAssisted: false,
          disclaimer: 'Curated verified solution from NEB Notes Nepal syllabus database.',
        });
      }
    }

    // 2. Server-side only API key access (never exposed to client bundles)
    const apiKey =
      process.env.GEMINI_API_KEY ||
      (typeof globalThis !== 'undefined'
        ? (globalThis as unknown as Record<string, string>).GEMINI_API_KEY
        : undefined);

    if (!apiKey) {
      return jsonResponse(
        {
          error: 'config_missing',
          message:
            'AI-generated answers are unavailable in this environment. Published learning materials remain available.',
          isConfigured: false,
        },
        { status: 200 }
      );
    }

    // 3. Generative AI Request to Google Gemini with strict output token cap & timeout
    const prompt = `You are a master educator and curriculum tutor for Nepal's National Examinations Board (NEB) and Curriculum Development Centre (CDC).
Tutoring Mode: ${cleanMode}
Preferred Output Language: ${cleanLanguage}
${cleanGrade ? `Target Grade: Class ${cleanGrade}` : ''}
${cleanSubject ? `Subject: ${cleanSubject}` : ''}
${cleanStream ? `Stream: ${cleanStream}` : ''}
${cleanChapter ? `Current Chapter: ${cleanChapter}` : ''}
${cleanContext ? `Verified Chapter Context:\n${cleanContext}` : ''}
${cleanStudentAnswer ? `Student's Submitted Answer to Evaluate:\n"${cleanStudentAnswer.replace(/"/g, '\\"')}"` : ''}

Student Request: "${cleanQuestion.replace(/"/g, '\\"')}"

Instructions:
- Ground your answer in the provided Verified Chapter Context when relevant; never invent source citations.
- If the question is outside the provided chapter context, clearly answer using accurate CDC/NEB academic principles.
- Do not describe an answer as official, verified, or approved unless the provided source material explicitly supports that claim.
- State when information is incomplete or an assumption is required; do not invent missing values or conditions.
- Return a valid JSON object matching this schema:
{
  "subject": "${cleanSubject || 'Curriculum Subject'}",
  "grade": "${cleanGrade || '12'}",
  "identifiedTopic": "topic or chapter title",
  "conceptOrLaw": "core governing theorem, law, or definition",
  "givenData": ["given item 1"],
  "toFindOrProve": "target quantity or learning goal",
  "relevantFormula": "formula in LaTeX if applicable",
  "stepByStepWorking": ["Step 1: ...", "Step 2: ..."],
  "finalAnswer": "clear summary, explanation, or final numerical answer with units",
  "unit": "SI unit if applicable",
  "explanationNote": "exam tip or conceptual takeaway",
  "practiceQuestions": ["optional 2-3 practice questions when mode is practice"],
  "quizItems": [{"question": "...", "options": ["A", "B", "C", "D"], "correctIndex": 0, "explanation": "..."}],
  "answerFeedback": "feedback when checking a student answer",
  "isAiAssisted": true,
  "disclaimer": "AI-generated explanation; verify facts, calculations, and curriculum alignment against course materials or a teacher."
}`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 16_000);

    const apiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            maxOutputTokens: 1600,
            temperature: 0.35,
          },
        }),
        signal: controller.signal,
      }
    );
    clearTimeout(timer);

    if (!apiRes.ok) {
      const status = apiRes.status;
      let errorCode = 'api_error';
      let errorDetail = `Gemini API returned HTTP status ${status}.`;
      if (status === 401 || status === 403) {
        errorCode = 'upstream_auth_failed';
        errorDetail = 'The AI solver service is currently unavailable. Published learning materials remain available.';
      } else if (status === 404) {
        errorCode = 'model_not_found';
        errorDetail = 'The AI solver service is currently unavailable. Please try again later.';
      } else if (status === 429) {
        errorCode = 'upstream_rate_limited';
        errorDetail = 'Gemini API rate limit exceeded. Please wait a moment and try again.';
      } else if (status >= 500) {
        errorCode = 'upstream_server_error';
        errorDetail = 'Upstream Google Gemini service error. Please try again later.';
      }
      return jsonResponse(
        {
          error: errorCode,
          message: errorDetail,
          statusCode: status,
        },
        { status: 502 }
      );
    }

    const apiData = await apiRes.json();
    const responseText = apiData.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!responseText) {
      return jsonResponse(
        {
          error: 'empty_response',
          message: 'The model returned an empty response. Please try rephrasing your question.',
        },
        { status: 502 }
      );
    }

    try {
      const parsed: unknown = JSON.parse(responseText);
      if (!isGeneratedSolution(parsed)) throw new Error('The model response was incomplete.');
      return jsonResponse({
        subject: cleanSubject || parsed.subject.trim(),
        grade: cleanGrade || parsed.grade.trim(),
        identifiedTopic: parsed.identifiedTopic.trim(),
        conceptOrLaw: parsed.conceptOrLaw.trim(),
        ...(parsed.givenData ? { givenData: parsed.givenData.map((item) => item.trim()) } : {}),
        ...(parsed.toFindOrProve ? { toFindOrProve: parsed.toFindOrProve.trim() } : {}),
        ...(parsed.relevantFormula ? { relevantFormula: parsed.relevantFormula.trim() } : {}),
        stepByStepWorking: parsed.stepByStepWorking.map((step) => step.trim()),
        finalAnswer: parsed.finalAnswer.trim(),
        ...(parsed.unit ? { unit: parsed.unit.trim() } : {}),
        explanationNote: parsed.explanationNote.trim(),
        isAiAssisted: true,
        disclaimer: 'AI-generated explanation; verify facts, calculations, and curriculum alignment against course materials or a teacher.',
      });
    } catch {
      return jsonResponse(
        {
          error: 'invalid_json',
          message: 'The AI response could not be used as a complete structured solution. Please try again.',
        },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error('Solver route error:', error);
    return jsonResponse(
      { error: 'Internal solver error', message: 'An unexpected error occurred while processing the question. Please try again.' },
      { status: 500 }
    );
  }
}
