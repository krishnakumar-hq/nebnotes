import { NextRequest, NextResponse } from 'next/server';
import { BoundedRateLimiter, getClientIp } from '../../../lib/securityUtils';
import { getHiddenSchoolContentIds } from '../../../lib/staticContentVisibility';
import { getStaticSchoolMcqs, isSchoolMcqChapter } from '../../../lib/staticSchoolMcqs';
import { getManagedSchoolMcqs } from '../../../lib/managedSchoolMcqs';
import { toStudentVisibleMcq } from '../../../lib/publishedMcqs';
import { findStaticChemistryMcq, publicChemistryPresentation } from '../../../lib/staticChemistryMcqs';

const limiter = new BoundedRateLimiter(60_000, 120);
const headers = { 'Cache-Control': 'private, no-store' };

async function visibleRecords(chapterId: string) {
  let hidden: Set<string>;
  try { hidden = await getHiddenSchoolContentIds(); }
  catch { throw new Error('Visibility is unavailable.'); }
  const managed = await getManagedSchoolMcqs(chapterId);
  return [...getStaticSchoolMcqs(chapterId), ...managed].filter((item) => item.id && !hidden.has(item.id));
}

export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers });
  const chapterId = req.nextUrl.searchParams.get('chapterId') || '';
  if (!isSchoolMcqChapter(chapterId)) return NextResponse.json({ error: 'Unsupported lesson.' }, { status: 400, headers });
  try {
    return NextResponse.json({ items: (await visibleRecords(chapterId)).map((item) => ({
      ...toStudentVisibleMcq(item), ...(item.chemistryPresentation ? {
        chemistryPresentation: publicChemistryPresentation(item.id, item.chemistryPresentation),
      } : {}),
    })) }, { headers });
  } catch {
    return NextResponse.json({ error: 'Lesson questions are temporarily unavailable.' }, { status: 503, headers });
  }
}

export async function POST(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers });
  const body = await req.json().catch(() => null) as { id?: unknown; option?: unknown; chapterId?: unknown } | null;
  if (!body || typeof body.id !== 'string' || body.id.length > 120 || typeof body.chapterId !== 'string' || !isSchoolMcqChapter(body.chapterId) || !['A', 'B', 'C', 'D', 'E'].includes(String(body.option))) {
    return NextResponse.json({ error: 'A question and answer are required.' }, { status: 400, headers });
  }
  try {
    const record = (await visibleRecords(body.chapterId)).find((item) => item.id === body.id);
    if (!record || !record.options?.some((option) => option.key === body.option)) return NextResponse.json({ error: 'Question is unavailable.' }, { status: 404, headers });
    const chemistry = findStaticChemistryMcq(body.id);
    return NextResponse.json({ correctOption: record.correctOptionKey, explanation: record.mcqExplanation || '',
      ruleCitation: record.ruleCitation, ...(chemistry ? { chemistryFeedback: chemistry.chemistryFeedback,
        acceptedOptionKeys: chemistry.acceptedOptionKeys } : {}) }, { headers });
  } catch {
    return NextResponse.json({ error: 'Question checking is unavailable.' }, { status: 503, headers });
  }
}
