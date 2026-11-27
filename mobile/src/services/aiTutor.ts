import Constants from 'expo-constants';
import {
  CHAPTER_NOTES,
  SOLVED_QUESTIONS,
  IMPORTANT_QUESTIONS,
  CHAPTERS,
  SUBJECTS,
} from '../../../shared';
import { getUnifiedChapterBundle } from '../contentAdapter';

export type AiTutorMode =
  | 'explain'
  | 'solve'
  | 'lesson'
  | 'practice'
  | 'quiz'
  | 'check_answer'
  | 'simplify';

export type AiTutorLanguage = 'en' | 'ne';

export interface AiTutorContext {
  grade?: string;
  stream?: string;
  subjectId?: string;
  subjectName?: string;
  chapterId?: string;
  chapterTitle?: string;
  lessonExcerpt?: string;
}

export interface AiTutorRequest {
  prompt: string;
  mode: AiTutorMode;
  language: AiTutorLanguage;
  context: AiTutorContext;
  studentAnswer?: string;
}

export interface AiQuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AiTutorMessage {
  id: string;
  role: 'student' | 'assistant';
  mode: AiTutorMode;
  language: AiTutorLanguage;
  text: string;
  createdAt: string;
  sourceKind?: 'live_ai' | 'curated_repo' | 'config_missing' | 'network_error';
  sourceCitation?: string;
  structured?: {
    identifiedTopic?: string;
    conceptOrLaw?: string;
    givenData?: string[];
    relevantFormula?: string;
    steps?: string[];
    finalAnswer?: string;
    unit?: string;
    explanationNote?: string;
    practiceQuestions?: string[];
    quizItems?: AiQuizItem[];
    answerFeedback?: string;
  };
  errorDetail?: string;
}

const DEFAULT_API_BASE = 'https://nebnotes.pages.dev';

export function getApiBaseUrl(): string {
  const fromEnv =
    (typeof process !== 'undefined' && process.env?.EXPO_PUBLIC_API_BASE_URL) ||
    (Constants.expoConfig?.extra?.API_BASE_URL as string | undefined);
  return (fromEnv || DEFAULT_API_BASE).replace(/\/+$/, '');
}

function cleanSubName(name: string | undefined, grade: string | undefined): string {
  if (!name) return '';
  if (!grade) return name;
  return name.replace(new RegExp(`\\s*\\(Grade\\s*${grade}\\)`, 'i'), '').trim();
}

/**
 * Searches the offline curriculum repository for genuine, source-grounded matches.
 * Never fabricates answers or citations; only returns real repository records.
 */
export function findRepositoryGroundedReference(
  query: string,
  context: AiTutorContext
): {
  title: string;
  citation: string;
  summary: string;
  steps?: string[];
  formula?: string;
  finalAnswer?: string;
} | null {
  const q = query.trim().toLowerCase();
  if (!q && !context.chapterId) return null;

  // 1. If user is asking about an opened chapter and uses lesson-centric action
  if (context.chapterId) {
    const bundle = getUnifiedChapterBundle(context.chapterId, context.subjectId);
    const subject = SUBJECTS.find((s) => s.id === (context.subjectId || bundle?.subjectId));
    const chapter = CHAPTERS.find((c) => c.id === context.chapterId);

    if (bundle) {
      const citation = [
        subject ? `Grade ${subject.grade} ${cleanSubName(subject.name, subject.grade)}` : undefined,
        chapter ? `Chapter ${chapter.number}: ${chapter.title}` : bundle.title,
      ]
        .filter(Boolean)
        .join(' • ');

      // Match specific section, formula, or worked example inside the opened chapter
      // Require strong overlap (>= 2 tokens or >= 50% of meaningful tokens) to avoid unrelated hits
      const stopWords = new Set(['what', 'when', 'where', 'which', 'explain', 'solve', 'step', 'about', 'this', 'with', 'from', 'that', 'meaning', 'define']);
      const tokens = q
        .replace(/[^\w\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length > 3 && !stopWords.has(w));
      const minRequired = Math.max(2, Math.ceil(tokens.length * 0.5));

      for (const ex of bundle.numericals) {
        const hay = `${ex.title} ${ex.problem}`.toLowerCase();
        const hitCount = tokens.filter((t) => hay.includes(t)).length;
        if (tokens.length > 0 && hitCount >= minRequired) {
          return {
            title: ex.title,
            citation: `${citation} (Worked Example)`,
            summary: ex.problem,
            formula: ex.formula,
            steps: ex.steps,
            finalAnswer: ex.answer,
          };
        }
      }

      for (const sec of bundle.noteSections) {
        const hay = `${sec.title} ${sec.body}`.toLowerCase();
        const hitCount = tokens.filter((t) => hay.includes(t)).length;
        if (tokens.length > 0 && hitCount >= minRequired) {
          return {
            title: sec.title,
            citation: `${citation} (Notes Section)`,
            summary: sec.body.slice(0, 700),
          };
        }
      }

      if (q.includes('lesson') || q.includes('chapter') || q.includes('summary') || q.includes('overview')) {
        return {
          title: bundle.title,
          citation,
          summary: bundle.summary,
          formula: bundle.formulas[0]?.latex,
        };
      }
    }
  }

  // 2. Search across SOLVED_QUESTIONS, IMPORTANT_QUESTIONS & CHAPTER_NOTES
  // Scope strictly to active grade & subject (when selected) and require >= 50% token overlap
  const stopWords = new Set(['what', 'when', 'where', 'which', 'explain', 'solve', 'step', 'about', 'this', 'with', 'from', 'that', 'meaning', 'define', 'into']);
  const tokens = q
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 3 && !stopWords.has(w));
  if (tokens.length < 2) return null;

  const minHits = Math.max(2, Math.ceil(tokens.length * 0.55));
  let bestScore = 0;
  let bestHit: ReturnType<typeof findRepositoryGroundedReference> = null;

  for (const sq of SOLVED_QUESTIONS) {
    if (context.grade && sq.grade !== context.grade) continue;
    if (context.subjectId && sq.subjectId !== context.subjectId) continue;
    const hay = `${sq.topicTitle || ''} ${sq.questionText}`.toLowerCase();
    const hits = tokens.filter((t) => hay.includes(t)).length;
    const score = hits / tokens.length;
    if (hits >= minHits && score > bestScore && score >= 0.55) {
      bestScore = score;
      const sub = SUBJECTS.find((s) => s.id === sq.subjectId);
      const ch = CHAPTERS.find((c) => c.id === sq.chapterId);
      bestHit = {
        title: sq.topicTitle || 'Solved Curriculum Question',
        citation: `Grade ${sq.grade} ${cleanSubName(sub?.name, sq.grade)} • ${ch?.title || sq.chapterId}`.trim(),
        summary: sq.questionText,
        formula: sq.relevantFormula,
        steps: sq.intermediateSteps,
        finalAnswer: sq.finalAnswer,
      };
    }
  }

  for (const iq of IMPORTANT_QUESTIONS) {
    if (context.grade && iq.grade !== context.grade) continue;
    if (context.subjectId && iq.subjectId !== context.subjectId) continue;
    const hay = `${iq.topicTitle || ''} ${iq.questionText}`.toLowerCase();
    const hits = tokens.filter((t) => hay.includes(t)).length;
    const score = hits / tokens.length;
    if (hits >= minHits && score > bestScore && score >= 0.55) {
      bestScore = score;
      const sub = SUBJECTS.find((s) => s.id === iq.subjectId);
      bestHit = {
        title: iq.topicTitle || 'Important Curriculum Question',
        citation: `Grade ${iq.grade} ${cleanSubName(sub?.name, iq.grade)} • Important Questions`,
        summary: iq.questionText,
        finalAnswer: iq.fullVerifiedAnswer || iq.solutionSummary,
      };
    }
  }

  for (const note of CHAPTER_NOTES) {
    if (context.grade && note.grade !== context.grade) continue;
    if (context.subjectId && note.subjectId !== context.subjectId) continue;
    const hay = `${note.title} ${note.summary}`.toLowerCase();
    const hits = tokens.filter((t) => hay.includes(t)).length;
    const score = hits / tokens.length;
    if (hits >= minHits && score > bestScore && score >= 0.55) {
      bestScore = score;
      const sub = SUBJECTS.find((s) => s.id === note.subjectId);
      bestHit = {
        title: note.title,
        citation: `Grade ${note.grade} ${cleanSubName(sub?.name, note.grade)} • Chapter Notes`,
        summary: note.summary,
        formula: note.formulas[0]?.latex,
      };
    }
  }

  return bestHit;
}

function buildCompactQuery(req: AiTutorRequest): string {
  const modePrefix: Record<AiTutorMode, string> = {
    explain: 'Explain clearly:',
    solve: 'Solve step by step:',
    lesson: 'Help understand this lesson:',
    practice: 'Generate 3 NEB practice questions on:',
    quiz: 'Create a 2-question MCQ quiz with answers on:',
    check_answer: 'Check student answer:',
    simplify: 'Simplify in plain language:',
  };

  let combined = `${modePrefix[req.mode]} ${req.prompt.trim()}`;
  if (req.mode === 'check_answer' && req.studentAnswer?.trim()) {
    combined += ` | Student answer: ${req.studentAnswer.trim()}`;
  }
  if (req.language === 'ne') {
    combined += ' (Respond in Nepali Devanagari where helpful)';
  }
  // Keep <= 480 chars so both updated and legacy /api/solver endpoints accept it
  return combined.slice(0, 480);
}

/**
 * Calls the secure server-side AI endpoint (/api/solver).
 * Never stores or calls an LLM API key inside the mobile app.
 */
export async function askAiStudyCompanion(req: AiTutorRequest): Promise<AiTutorMessage> {
  const apiUrl = `${getApiBaseUrl()}/api/solver`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 18000);

  const compactQuestion = buildCompactQuery(req);
  const localRef = findRepositoryGroundedReference(req.prompt, req.context);

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        question: compactQuestion,
        grade: req.context.grade || '12',
        subject: req.context.subjectName || 'General',
        stream: req.context.stream || undefined,
        mode: req.mode,
        language: req.language,
        chapterTitle: req.context.chapterTitle,
        additionalContext: req.context.lessonExcerpt?.slice(0, 1200),
        studentAnswer: req.studentAnswer?.slice(0, 500),
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    const data = await response.json().catch(() => null);

    if (!data || typeof data !== 'object') {
      throw new Error(`Server returned invalid response (HTTP ${response.status}).`);
    }

    // Case 1: Backend reports GEMINI_API_KEY is not configured
    if (data.error === 'config_missing' || data.isConfigured === false) {
      return {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        mode: req.mode,
        language: req.language,
        createdAt: new Date().toISOString(),
        sourceKind: 'config_missing',
        text:
          data.message ||
          'Live AI generation requires GEMINI_API_KEY to be configured on the NEB Notes Nepal server (Cloudflare Pages environment).',
        sourceCitation: localRef ? localRef.citation : undefined,
        structured: localRef
          ? {
              identifiedTopic: localRef.title,
              conceptOrLaw: 'Verified Local Curriculum Reference (Offline Repository)',
              relevantFormula: localRef.formula,
              steps: localRef.steps,
              finalAnswer: localRef.finalAnswer || localRef.summary,
            }
          : undefined,
        errorDetail:
          'Server credential missing: GEMINI_API_KEY is not set on https://nebnotes.pages.dev.',
      };
    }

    if (!response.ok || data.error) {
      throw new Error(data.message || data.error || `Request failed (${response.status})`);
    }

    // Case 2: Valid structured response (either curated DB hit or live Gemini output)
    const isLiveAi = data.isAiAssisted !== false;
    return {
      id: `ai-${Date.now()}`,
      role: 'assistant',
      mode: req.mode,
      language: req.language,
      createdAt: new Date().toISOString(),
      sourceKind: isLiveAi ? 'live_ai' : 'curated_repo',
      text: data.finalAnswer || data.explanationNote || 'Structured response ready.',
      sourceCitation:
        data.sourceCitation ||
        (!isLiveAi && req.context.subjectName
          ? `NEB Notes Nepal Database • Grade ${req.context.grade || ''} ${req.context.subjectName}`.trim()
          : isLiveAi && localRef
            ? `Grounded with: ${localRef.citation}`
            : undefined),
      structured: {
        identifiedTopic: data.identifiedTopic,
        conceptOrLaw: data.conceptOrLaw,
        givenData: Array.isArray(data.givenData) ? data.givenData : undefined,
        relevantFormula: data.relevantFormula,
        steps: Array.isArray(data.stepByStepWorking) ? data.stepByStepWorking : undefined,
        finalAnswer: data.finalAnswer,
        unit: data.unit,
        explanationNote: data.explanationNote,
        practiceQuestions: Array.isArray(data.practiceQuestions) ? data.practiceQuestions : undefined,
        quizItems: Array.isArray(data.quizItems) ? data.quizItems : undefined,
        answerFeedback: data.answerFeedback,
      },
    };
  } catch (err: any) {
    clearTimeout(timeoutId);
    const isAbort = err?.name === 'AbortError';
    const message = isAbort
      ? 'The AI service timed out. Please check your internet connection and try again.'
      : err?.message || 'Unable to reach the AI Study Companion service.';

    return {
      id: `ai-${Date.now()}`,
      role: 'assistant',
      mode: req.mode,
      language: req.language,
      createdAt: new Date().toISOString(),
      sourceKind: 'network_error',
      text: message,
      sourceCitation: localRef ? localRef.citation : undefined,
      structured: localRef
        ? {
            identifiedTopic: localRef.title,
            conceptOrLaw: 'Verified Local Curriculum Reference (Offline Fallback)',
            relevantFormula: localRef.formula,
            steps: localRef.steps,
            finalAnswer: localRef.finalAnswer || localRef.summary,
          }
        : undefined,
      errorDetail: message,
    };
  }
}
