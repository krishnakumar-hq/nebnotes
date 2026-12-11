import { NextRequest, NextResponse } from 'next/server';
import searchIndexData from '../../../lib/searchIndex.generated.json';
import { preetiToUnicode } from '../../../../shared/utils/preetiToUnicode';

export const runtime = 'edge';

interface CompactSearchRecord {
  id: string;
  t: string;
  sn: string;
  c: string;
  l: 'school' | 'bachelors';
  u: string;
  g?: string;
  sub?: string;
  sid?: string;
  cid?: string;
  mcid?: string;
  b?: string;
  pid?: string;
  sem?: number;
  code?: string;
  k: string;
}

const SEARCH_INDEX = searchIndexData as CompactSearchRecord[];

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

  const trimmed = q.trim().toLowerCase();
  if (!trimmed) {
    return NextResponse.json({ query: q, total: 0, results: [] });
  }

  let targetSem: number | undefined;
  if (semester) {
    const parsedSem = Number(String(semester).replace(/^semester-/i, ''));
    if (!Number.isInteger(parsedSem) || parsedSem < 1 || parsedSem > 12) {
      return NextResponse.json({ error: 'Invalid semester parameter.' }, { status: 400 });
    }
    targetSem = parsedSem;
  }

  const unicodeCandidate = preetiToUnicode(q.trim()).toLowerCase();
  const hasUnicodeAlt = unicodeCandidate !== trimmed;
  const includeSchool = scope !== 'bachelors' && !programmeId && !semester;
  const includeBachelors = scope !== 'school' && !grade && !stream && !chapterId;

  const results = [];
  for (const item of SEARCH_INDEX) {
    if (item.l === 'school') {
      if (!includeSchool) continue;
      if (grade && item.g !== grade) continue;
      if (subjectId && item.sid !== subjectId) continue;
      if (chapterId && item.cid !== chapterId && item.mcid !== chapterId) continue;
      if (category && item.c !== category) continue;
    } else {
      if (!includeBachelors) continue;
      if (category && category !== 'bachelors_course') continue;
      if (programmeId && item.pid !== programmeId) continue;
      if (targetSem && item.sem !== targetSem) continue;
      if (
        subjectId &&
        item.sid !== subjectId &&
        item.code?.toLowerCase() !== subjectId.toLowerCase()
      ) {
        continue;
      }
    }

    const hayTitle = item.t.toLowerCase();
    const haySnippet = item.sn.toLowerCase();
    const hayKey = item.k;
    const matched =
      hayTitle.includes(trimmed) ||
      haySnippet.includes(trimmed) ||
      hayKey.includes(trimmed) ||
      (hasUnicodeAlt &&
        (hayTitle.includes(unicodeCandidate) ||
          haySnippet.includes(unicodeCandidate) ||
          hayKey.includes(unicodeCandidate)));

    if (matched) {
      results.push({
        id: item.id,
        title: item.t,
        snippet: item.sn,
        category: item.c,
        learningSection: item.l,
        url: item.u,
        ...(item.g ? { grade: item.g } : {}),
        ...(item.sub ? { subjectName: item.sub } : {}),
        ...(item.b ? { badgeText: item.b } : {}),
        ...(item.pid ? { programmeId: item.pid } : {}),
        ...(item.sem ? { semesterNumber: item.sem } : {}),
        ...(item.code ? { courseCode: item.code } : {}),
      });
    }
  }

  return NextResponse.json({ query: q, total: results.length, results });
}
