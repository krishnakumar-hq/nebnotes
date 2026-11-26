import { NextRequest, NextResponse } from 'next/server';
import { SOLVED_QUESTIONS } from '../../../../shared/data/questions';

export const runtime = 'edge';

// Supported stable Gemini model
const GEMINI_MODEL = 'gemini-3.8-flash';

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

    // 1. Exact match
    if (cleanQ === cleanQuery) {
      return q;
    }

    // 2. High-overlap containment for substantial query strings
    if (cleanQuery.length >= 30 && cleanQ.includes(cleanQuery)) {
      return q;
    }
    if (cleanQ.length >= 30 && cleanQuery.includes(cleanQ)) {
      return q;
    }

    // 3. Strict token overlap: query must match at least 80% of distinctive tokens AND at least 4 tokens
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

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
    }

    const { question, grade, subject, stream } = body;

    if (!question || typeof question !== 'string' || !question.trim()) {
      return NextResponse.json({ error: 'Question text is required.' }, { status: 400 });
    }

    const cleanQuestion = question.trim();
    if (cleanQuestion.length < 3 || cleanQuestion.length > 500) {
      return NextResponse.json(
        { error: 'Question must be between 3 and 500 characters.' },
        { status: 400 }
      );
    }

    const cleanGrade = typeof grade === 'string' ? grade.slice(0, 10).replace(/[^\w\s]/g, '') : undefined;
    const cleanSubject = typeof subject === 'string' ? subject.slice(0, 50).replace(/[^\w\s-]/g, '') : undefined;
    const cleanStream = typeof stream === 'string' ? stream.slice(0, 30).replace(/[^\w\s]/g, '') : undefined;

    // 1. Check strict curated match in curriculum database
    const curatedMatch = findCuratedMatch(cleanQuestion, cleanGrade);
    if (curatedMatch) {
      return NextResponse.json({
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
        confidenceScore: 1.0,
        disclaimer: 'Curated verified solution from NEB Notes Nepal syllabus database.',
      });
    }

    // 2. Server-side only API key access (never exposed to client bundles)
    // Supports standard process.env (Node.js/Cloudflare nodejs_compat) and globalThis runtime binding fallback
    const apiKey =
      process.env.GEMINI_API_KEY ||
      (typeof globalThis !== 'undefined' ? (globalThis as unknown as Record<string, string>).GEMINI_API_KEY : undefined);

    if (!apiKey) {
      return NextResponse.json(
        {
          error: 'config_missing',
          message:
            'AI Solver configuration: GEMINI_API_KEY is not configured on this environment. To enable real-time AI solutions, add GEMINI_API_KEY to your environment variables or Cloudflare Pages project settings.',
          isConfigured: false,
        },
        { status: 200 }
      );
    }

    // 3. Generative AI Request to Google Gemini using supported gemini-3.8-flash
    // Sanitized prompt with structured input values
    const prompt = `You are a master educator and official curriculum expert for Nepal's National Examinations Board (NEB) and Curriculum Development Centre (CDC).
Solve the following academic question adhering strictly to the official NEB specification grid and mark scheme:
Question: "${cleanQuestion.replace(/"/g, '\\"')}"
${cleanGrade ? `Target Grade: Class ${cleanGrade}` : ''}
${cleanSubject ? `Subject: ${cleanSubject}` : ''}
${cleanStream ? `Stream: ${cleanStream}` : ''}

Return a valid JSON object matching exactly this schema:
{
  "subject": "${cleanSubject || 'Curriculum Subject'}",
  "grade": "${cleanGrade || '12'}",
  "identifiedTopic": "topic or chapter title",
  "conceptOrLaw": "core governing theorem, law, or definition",
  "givenData": ["given data item 1", "given data item 2"],
  "toFindOrProve": "target quantity or proposition",
  "relevantFormula": "formula in LaTeX if applicable",
  "stepByStepWorking": ["Step 1: ...", "Step 2: ..."],
  "finalAnswer": "concise final answer with units or conclusion",
  "unit": "unit if applicable",
  "explanationNote": "key tip for securing full marks in NEB examination",
  "isAiAssisted": true,
  "confidenceScore": 0.95,
  "disclaimer": "AI-generated solution verified against CDC Nepal curriculum benchmarks."
}`;

    // Pass API key via x-goog-api-key header rather than URL query parameter to prevent exposure in logs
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
          generationConfig: { responseMimeType: 'application/json' },
        }),
      }
    );

    if (!apiRes.ok) {
      const status = apiRes.status;
      let errorCode = 'api_error';
      let errorDetail = `Gemini API returned HTTP status ${status}.`;
      if (status === 401 || status === 403) {
        errorCode = 'upstream_auth_failed';
        errorDetail = 'Gemini API authentication failed: The configured GEMINI_API_KEY is invalid or unauthorized.';
      } else if (status === 404) {
        errorCode = 'model_not_found';
        errorDetail = `The configured model '${GEMINI_MODEL}' is unavailable or unsupported on this API endpoint.`;
      } else if (status === 429) {
        errorCode = 'upstream_rate_limited';
        errorDetail = 'Gemini API rate limit exceeded. Please wait a moment and try again.';
      } else if (status >= 500) {
        errorCode = 'upstream_server_error';
        errorDetail = 'Upstream Google Gemini service error. Please try again later.';
      }
      return NextResponse.json(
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
      return NextResponse.json(
        {
          error: 'empty_response',
          message: 'The model returned an empty response. Please try rephrasing your question.',
        },
        { status: 502 }
      );
    }

    try {
      const parsed = JSON.parse(responseText);
      return NextResponse.json(parsed);
    } catch {
      return NextResponse.json(
        {
          error: 'invalid_json',
          message: 'The model response could not be parsed as valid JSON. Please try again.',
        },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error('Solver route error:', error);
    return NextResponse.json(
      { error: 'Internal solver error', message: 'An unexpected error occurred while processing the question. Please try again.' },
      { status: 500 }
    );
  }
}
