import { NextRequest, NextResponse } from 'next/server';
import publishedMcqs from '../../../../shared/data/publishedMcqs.json';
import { filterPublishedMcqs, toStudentVisibleMcq, type PublishedMcqRecord } from '../../../lib/publishedMcqs';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const programme = params.get('programme') || 'school';
  const subjectId = (params.get('subjectId') || '').trim();
  const chapterId = (params.get('chapterId') || '').trim();
  const grade = (params.get('grade') || '').trim();
  const stream = (params.get('stream') || '').trim();
  const courseId = (params.get('courseId') || '').trim();
  const unitId = (params.get('unitId') || '').trim();

  if (programme !== 'school' && programme !== 'csit') {
    return NextResponse.json({ ok: false, error: 'Unsupported curriculum programme.' }, { status: 400 });
  }

  if (programme === 'school' && (!subjectId || !chapterId || !/^(6|7|8|9|10|11|12)$/.test(grade))) {
    return NextResponse.json({ ok: false, error: 'Grade, Subject and Chapter are required.' }, { status: 400 });
  }

  if (programme === 'csit' && (!courseId || !unitId)) {
    return NextResponse.json({ ok: false, error: 'CSIT Course and Unit are required.' }, { status: 400 });
  }

  const items = filterPublishedMcqs(publishedMcqs as PublishedMcqRecord[], {
    programme,
    grade,
    stream,
    subjectId,
    chapterId,
    courseId,
    unitId,
  })
    .filter((record) =>
      Boolean(record.id && record.questionText?.trim() && Array.isArray(record.options) && record.options.length === 4)
    )
    .map(toStudentVisibleMcq);

  return NextResponse.json(
    { ok: true, count: items.length, items },
    { headers: { 'Cache-Control': 'public, max-age=30, s-maxage=30, stale-while-revalidate=60' } }
  );
}
