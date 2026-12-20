import { NextRequest, NextResponse } from 'next/server';
import publishedMcqs from '../../../../shared/data/publishedMcqs.json';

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
  questionText?: string;
  options?: Array<{ key?: string; text?: string }>;
  marks?: number;
  difficulty?: string;
  curriculumRef?: string;
  status?: string;
};

function publicQuestion(record: PublishedMcqRecord) {
  // Never return correctOptionKey, finalAnswer, mcqExplanation or source answer keys.
  return {
    id: record.id,
    programme: record.programme || 'school',
    grade: record.grade || null,
    stream: record.stream || null,
    subjectId: record.subjectId || null,
    chapterId: record.chapterId || null,
    topicTitle: record.topicTitle || null,
    subtopicTitle: record.subtopicTitle || null,
    courseId: record.courseId || null,
    unitId: record.unitId || null,
    semesterNumber: record.semesterNumber || null,
    questionText: record.questionText || '',
    options: (record.options || []).map((option) => ({
      key: String(option.key || '').toUpperCase(),
      text: String(option.text || ''),
    })),
    marks: Math.max(1, Number(record.marks) || 1),
    difficulty: record.difficulty || 'medium',
    curriculumRef: record.curriculumRef || '',
  };
}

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

  const records = (publishedMcqs as PublishedMcqRecord[]).filter((record) => {
    if (record.status !== 'published') return false;
    const recordProgramme = record.programme || 'school';
    if (recordProgramme !== programme) return false;
    if (programme === 'school') {
      return record.grade === grade &&
        record.subjectId === subjectId &&
        record.chapterId === chapterId &&
        (!stream || !record.stream || record.stream === stream);
    }
    return record.courseId === courseId && record.unitId === unitId;
  });

  const items = records
    .filter((record) =>
      Boolean(record.id && record.questionText?.trim() && Array.isArray(record.options) && record.options.length === 4)
    )
    .map(publicQuestion);

  return NextResponse.json(
    { ok: true, count: items.length, items },
    { headers: { 'Cache-Control': 'public, max-age=30, s-maxage=30, stale-while-revalidate=60' } }
  );
}
