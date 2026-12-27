import controlledIndex from '../../../../shared/data/controlledSearchIndex.generated.json';
import { SUBJECTS } from '../../../../shared/data/curriculum';
import { findSubjectForAcademicScope, subjectBelongsToStream } from '../../../../shared/subjectAcademicMetadata';
import type { StreamId } from '../../../../shared/types';
import { BACHELOR_RESOURCES } from '../../../../shared/data/bachelors/csitResources';
import { getHiddenCsitSourceIds } from '../../../lib/csitContentVisibility';
import { NextRequest, NextResponse } from 'next/server';
import { fetchStaticAsset } from '../../../lib/cloudflareStaticAssets';
import { preetiToUnicode } from '../../../../shared/utils/preetiToUnicode';
import { getHiddenSchoolContentIds, unavailableSchoolVisibilityIds } from '../../../lib/staticContentVisibility';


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

const DEFAULT_SEARCH_PAGE_SIZE = 20;
const MAX_SEARCH_PAGE_SIZE = 50;
const MAX_SEARCH_OFFSET = 100_000;
const PUBLIC_SEARCH_CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=30, s-maxage=60, stale-while-revalidate=300',
};

let cachedSearchIndex: Promise<CompactSearchRecord[]> | undefined;

async function getSearchIndex(requestUrl: string): Promise<CompactSearchRecord[]> {
  if (!cachedSearchIndex) {
    cachedSearchIndex = (async () => {
      const response = await fetchStaticAsset(requestUrl, '/search-index.json');
      if (!response.ok) throw new Error(`Search index asset returned HTTP ${response.status}.`);
      const data: unknown = await response.json();
      if (!Array.isArray(data)) throw new Error('Search index asset is not a JSON array.');
      return data as CompactSearchRecord[];
    })();
  }

  try {
    return await cachedSearchIndex;
  } catch (error) {
    cachedSearchIndex = undefined;
    throw error;
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q') || '';
  const rawLimit = searchParams.get('limit');
  const rawOffset = searchParams.get('offset');
  const limit = rawLimit === null ? DEFAULT_SEARCH_PAGE_SIZE : Number(rawLimit);
  const offset = rawOffset === null ? 0 : Number(rawOffset);
  if (
    !Number.isSafeInteger(limit) || limit < 1 || limit > MAX_SEARCH_PAGE_SIZE ||
    !Number.isSafeInteger(offset) || offset < 0 || offset > MAX_SEARCH_OFFSET
  ) {
    return NextResponse.json({ error: 'Invalid search pagination parameters.' }, { status: 400 });
  }
  const grade = searchParams.get('grade') || undefined;
  const rawStream = searchParams.get('stream');
  const validStreams = new Set<StreamId>(['science', 'management', 'humanities', 'education', 'law', 'general']);
  if (rawStream && !validStreams.has(rawStream as StreamId)) {
    return NextResponse.json({ error: 'Invalid academic stream parameter.' }, { status: 400 });
  }
  const stream = rawStream ? rawStream as StreamId : undefined;
  if (stream && grade !== '11' && grade !== '12') {
    return NextResponse.json({ error: 'Stream filtering requires Grade 11 or Grade 12.' }, { status: 400 });
  }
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

  // Reject pathological input before loading the full static index into the isolate.
  // Keep the established 200/empty-results API contract for overlong search terms.
  if (trimmed.length > 512) {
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

  let searchIndex: CompactSearchRecord[];
  try {
    searchIndex = await getSearchIndex(req.url);
  } catch {
    return NextResponse.json(
      { error: 'Search index is temporarily unavailable.' },
      { status: 503 }
    );
  }

  let hiddenIds: Set<string>;
  try { hiddenIds = await getHiddenSchoolContentIds(); }
  catch { hiddenIds = unavailableSchoolVisibilityIds(); }
  let hiddenCsit: Set<string> | null = null;
  try { hiddenCsit = await getHiddenCsitSourceIds(); } catch { /* Withhold controlled CSIT records. */ }
  const publicCsitIds = new Set(BACHELOR_RESOURCES.filter((item) => item.unitNumber === 1).map((item) => item.id));
  const controlled = (controlledIndex as CompactSearchRecord[]).filter((item) =>
    item.l === 'school' ? !hiddenIds.has(item.id) : Boolean(hiddenCsit && publicCsitIds.has(item.id) && !hiddenCsit.has(item.id))
  );
  // Keep only the requested page in memory; count all matches without building
  // a potentially large response array for phones or shared Worker isolates.
  const results = [];
  const emittedIds = new Set<string>();
  let totalMatches = 0;
  for (const item of [...searchIndex, ...controlled]) {
    if (item.l === 'school') {
      if ((item.c === 'notes' || item.c === 'solutions') && hiddenIds.has(item.id)) continue;
      if (!includeSchool) continue;
      if (grade && item.g !== grade) continue;
      if (stream) {
        const scopedSubject = item.sid ? findSubjectForAcademicScope(SUBJECTS, item.sid) : undefined;
        if (!scopedSubject || scopedSubject.grade !== grade || !subjectBelongsToStream(scopedSubject, stream)) continue;
      }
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

    if (matched && !emittedIds.has(item.id)) {
      emittedIds.add(item.id);
      totalMatches += 1;
      if (totalMatches > offset && results.length < limit) {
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
  }

  return NextResponse.json(
    { query: q, total: totalMatches, offset, limit, results },
    { headers: PUBLIC_SEARCH_CACHE_HEADERS }
  );
}
