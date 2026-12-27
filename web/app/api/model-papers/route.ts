import { NextRequest, NextResponse } from 'next/server';
import { MODEL_PAPERS } from '../../../../shared/data/modelPapers';
import { SUBJECTS } from '../../../../shared/data/curriculum';
import type { ModelPaper } from '../../../../shared/types';
import { getAnalyticsDb } from '../../../lib/analytics/d1Client';
import { BoundedRateLimiter, getClientIp } from '../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 120);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, public' };
const EXAM_TYPES = new Set<ModelPaper['examinationType']>([
  'neb_official_sample',
  'neb_past_paper',
  'practice_model_set',
]);

type ManagedPaperRow = {
  body: string;
  destination_id: string;
  updated_at?: string;
};

function record(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

function safeHttpsUrl(value: unknown): string | undefined {
  if (typeof value !== 'string' || !value.trim() || value.length > 2_000) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

function normalizeManagedPaper(value: unknown, expectedSubjectId: string): ModelPaper | null {
  const input = record(value);
  if (!input) return null;
  const id = typeof input.id === 'string' ? input.id.trim() : '';
  const subjectId = typeof input.subjectId === 'string' ? input.subjectId : '';
  const grade = typeof input.grade === 'string' ? input.grade : '';
  const subject = SUBJECTS.find((item) => item.id === subjectId);
  const examinationType = input.examinationType;
  const academicYear = typeof input.academicYear === 'string' ? input.academicYear.trim() : '';
  const title = typeof input.title === 'string' ? input.title.trim() : '';
  const fullMarks = Number(input.fullMarks);
  const passMarks = Number(input.passMarks);
  const timeAllowedHours = Number(input.timeAllowedHours);
  const specificationGridNotes = typeof input.specificationGridNotes === 'string'
    ? input.specificationGridNotes.slice(0, 4_000)
    : '';
  if (
    !/^mp-[a-zA-Z0-9_-]{3,100}$/.test(id) ||
    !subject ||
    subjectId !== expectedSubjectId ||
    String(subject.grade) !== grade ||
    !EXAM_TYPES.has(examinationType as ModelPaper['examinationType']) ||
    !academicYear ||
    academicYear.length > 80 ||
    !title ||
    title.length > 200 ||
    !Number.isFinite(fullMarks) ||
    fullMarks <= 0 ||
    !Number.isFinite(passMarks) ||
    passMarks < 0 ||
    passMarks > fullMarks ||
    !Number.isFinite(timeAllowedHours) ||
    timeAllowedHours <= 0 ||
    timeAllowedHours > 12
  ) return null;

  const rawSections = Array.isArray(input.sections) ? input.sections : [];
  if (rawSections.length > 30) return null;
  const sections: ModelPaper['sections'] = [];
  for (const rawSection of rawSections) {
    const section = record(rawSection);
    if (!section) return null;
    const sectionName = typeof section.sectionName === 'string' ? section.sectionName.trim() : '';
    const instructions = typeof section.instructions === 'string' ? section.instructions.trim() : '';
    const totalMarks = Number(section.totalMarks);
    if (!sectionName || sectionName.length > 180 || instructions.length > 1_000 ||
        !Number.isFinite(totalMarks) || totalMarks < 0) return null;
    if (!Array.isArray(section.questions) || section.questions.length > 250) return null;
    const questions: ModelPaper['sections'][number]['questions'] = [];
    for (const rawQuestion of section.questions) {
      const question = record(rawQuestion);
      if (!question) return null;
      const qNumber = Number(question.qNumber);
      const marks = Number(question.marks);
      const questionText = typeof question.question === 'string' ? question.question.trim() : '';
      if (!Number.isInteger(qNumber) || qNumber < 1 || !Number.isFinite(marks) || marks <= 0 ||
          !questionText || questionText.length > 12_000) return null;
      const answerHint = typeof question.answerHint === 'string' ? question.answerHint.slice(0, 8_000) : undefined;
      const fullSolution = typeof question.fullSolution === 'string' ? question.fullSolution.slice(0, 16_000) : undefined;
      const alternative = record(question.orAlternative);
      const orAlternative = alternative && typeof alternative.question === 'string'
        ? {
            question: alternative.question.slice(0, 12_000),
            ...(typeof alternative.fullSolution === 'string'
              ? { fullSolution: alternative.fullSolution.slice(0, 16_000) }
              : {}),
          }
        : undefined;
      questions.push({
        qNumber,
        marks,
        question: questionText,
        ...(answerHint ? { answerHint } : {}),
        ...(fullSolution ? { fullSolution } : {}),
        ...(orAlternative ? { orAlternative } : {}),
      });
    }
    sections.push({ sectionName, instructions, totalMarks, questions });
  }

  const paperFileUrl = safeHttpsUrl(input.paperFileUrl);
  const officialSourceUrl = safeHttpsUrl(input.officialSourceUrl);
  const coverageStatus = input.coverageStatus === 'partial' || input.coverageStatus === 'source_only'
    ? input.coverageStatus
    : sections.length === 0 ? 'source_only' : 'complete';
  if (coverageStatus === 'source_only' && sections.some((section) => section.questions.length > 0)) return null;
  if (coverageStatus === 'partial' && sections.every((section) => section.questions.length === 0)) return null;
  if (sections.length === 0 && !paperFileUrl && !officialSourceUrl) return null;
  if (coverageStatus === 'partial' && !paperFileUrl && !officialSourceUrl) return null;
  const stream = subject.stream;
  return {
    id,
    subjectId,
    grade: grade as ModelPaper['grade'],
    ...(stream ? { stream } : {}),
    title,
    examinationType: examinationType as ModelPaper['examinationType'],
    academicYear,
    fullMarks,
    passMarks,
    timeAllowedHours,
    specificationGridNotes,
    coverageStatus,
    ...(officialSourceUrl ? { officialSourceUrl } : {}),
    ...(paperFileUrl ? { paperFileUrl } : {}),
    ...(typeof input.sourceLabel === 'string' && input.sourceLabel.length <= 120
      ? { sourceLabel: input.sourceLabel }
      : {}),
    sections,
  };
}

export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });
  }

  const staticItems = MODEL_PAPERS;
  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json({ items: staticItems, source: 'static-only', managedUnavailable: true }, { headers: HEADERS });
  }

  try {
    const result = await db.prepare(
      `SELECT body, destination_id, updated_at
       FROM managed_site_content
       WHERE content_type='resource'
         AND destination_type='subject'
         AND status='published'
         AND json_extract(
           CASE WHEN json_valid(metadata_json) THEN metadata_json ELSE '{}'
           END, '$.contentKind'
         )='model-paper'
       ORDER BY updated_at DESC
       LIMIT 300`
    ).all<ManagedPaperRow>();

    const knownIds = new Set(staticItems.map((item) => item.id));
    const managedItems: ModelPaper[] = [];
    for (const row of result.results ?? []) {
      try {
        const paper = normalizeManagedPaper(JSON.parse(row.body), row.destination_id);
        if (paper && !knownIds.has(paper.id)) {
          knownIds.add(paper.id);
          managedItems.push(paper);
        }
      } catch {
        // Ignore malformed managed paper rows; keep the validated static registry available.
      }
    }

    return NextResponse.json({
      items: [...staticItems, ...managedItems],
      source: 'static-and-published-managed-content',
    }, { headers: HEADERS });
  } catch {
    return NextResponse.json({
      items: staticItems,
      source: 'static-only',
      managedUnavailable: true,
    }, { headers: HEADERS });
  }
}
