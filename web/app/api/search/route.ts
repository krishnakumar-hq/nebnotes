import { NextRequest, NextResponse } from 'next/server';
import { dataStore } from '../../../lib/dataStore';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q') || '';
  const grade = searchParams.get('grade') || undefined;
  const stream = searchParams.get('stream') || undefined;
  const category = searchParams.get('category') || undefined;
  const subjectId = searchParams.get('subjectId') || undefined;
  const chapterId = searchParams.get('chapterId') || undefined;
  const rawScope = searchParams.get('scope');
  const scope = rawScope === 'school' || rawScope === 'bachelors' || rawScope === 'all' ? rawScope : undefined;
  const programmeId = searchParams.get('programmeId') || undefined;
  const semester = searchParams.get('semester') || undefined;

  const results = dataStore.search(q, {
    grade,
    stream,
    category,
    subjectId,
    chapterId,
    scope,
    programmeId,
    semester,
  });
  return NextResponse.json({ query: q, total: results.length, results });
}
