import { getManagedSchoolMcqs } from '../../../lib/managedSchoolMcqs';
import { NextRequest, NextResponse } from 'next/server';
import publishedMcqs from '../../../../shared/data/publishedMcqs.json';
import { ALL_BACHELOR_COURSES } from '../../../../shared/data/bachelors';
import { verifyVerifiedStudentRequest } from '../../../lib/firebaseServerAuth';
import { filterPublishedMcqs, toStudentVisibleMcq, type PublishedMcqRecord } from '../../../lib/publishedMcqs';
import { getHiddenSchoolContentIds, unavailableSchoolVisibilityIds } from '../../../lib/staticContentVisibility';

const NO_STORE = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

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

  if (programme === 'csit') {
    if (!courseId || !unitId) {
      return NextResponse.json({ ok: false, error: 'CSIT Course and Unit are required.' }, { status: 400 });
    }

    // Resolve the requested unit from the official catalogue. Unknown or forged IDs fail closed.
    const course = ALL_BACHELOR_COURSES.find((item) => item.id === courseId);
    const unit = course?.units.find((item) => item.id === unitId);
    if (!course || !unit) {
      return NextResponse.json({ ok: false, error: 'Unknown or invalid CSIT course unit.' }, { status: 400, headers: NO_STORE });
    }

    // Keep the published MCQ API aligned with /api/bachelors/resources: Unit 1 is public;
    // Unit 2 onward requires a cryptographically verified Firebase token and verified email.
    if (unit.unitNumber >= 2) {
      const auth = await verifyVerifiedStudentRequest(req.headers, { requestUrl: req.url });
      if (!auth.authorized) {
        return NextResponse.json(
          { ok: false, error: auth.error || 'A verified student account is required for Unit 2 and onward.', code: auth.code || 'UNAUTHENTICATED' },
          { status: auth.status, headers: NO_STORE }
        );
      }
    }
  }

  let hiddenIds = new Set<string>();
  try { if (programme === 'school') hiddenIds = await getHiddenSchoolContentIds(); }
  catch { hiddenIds = unavailableSchoolVisibilityIds(); }
  let records = publishedMcqs as PublishedMcqRecord[];
  if (programme === 'school') {
    try { records = [...records, ...await getManagedSchoolMcqs(chapterId)]; }
    catch { return NextResponse.json({ ok: false, error: 'Question storage is unavailable.' }, { status: 503, headers: NO_STORE }); }
  }
  const items = filterPublishedMcqs(records, {
    programme,
    grade,
    stream,
    subjectId,
    chapterId,
    courseId,
    unitId,
  })
    .filter((record) => !hiddenIds.has(record.id || ''))
    .filter((record) =>
      Boolean(record.id && record.questionText?.trim() && Array.isArray(record.options) && record.options.length === 4)
    )
    .map(toStudentVisibleMcq);

  return NextResponse.json(
    { ok: true, count: items.length, items },
    { headers: NO_STORE }
  );
}
