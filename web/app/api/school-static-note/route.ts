import { NextRequest, NextResponse } from 'next/server';
import { EDITOR_SCHOOL_NOTES } from '../../../../shared/data/editorGeneratedSchoolNotes';
import { EDITOR_STUDIO_SCHOOL_NOTES } from '../../../../shared/data/editorGeneratedStudioSchoolNotes';
import { getHiddenSchoolContentIds } from '../../../lib/staticContentVisibility';
import { BoundedRateLimiter, getClientIp } from '../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 120);
const headers = { 'Cache-Control': 'no-store' };

export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers });
  const { searchParams } = new URL(req.url);
  const chapterId = searchParams.get('chapterId');
  const subjectId = searchParams.get('subjectId');
  if (!chapterId && subjectId) {
    try {
      const hidden = await getHiddenSchoolContentIds();
      const notes = [...EDITOR_SCHOOL_NOTES, ...EDITOR_STUDIO_SCHOOL_NOTES]
        .filter((note) => note.subjectId === subjectId && !hidden.has(note.id));
      return NextResponse.json({ notes }, { headers });
    } catch {
      return NextResponse.json({ error: 'Content visibility is unavailable.' }, { status: 503, headers });
    }
  }
  const source = [...EDITOR_SCHOOL_NOTES, ...EDITOR_STUDIO_SCHOOL_NOTES].find(
    (note) => note.chapterId === chapterId && note.subjectId === subjectId
  );
  if (!source) return NextResponse.json({ controlled: false, note: null }, { headers });
  try {
    const hidden = await getHiddenSchoolContentIds();
    return NextResponse.json({ controlled: true, note: hidden.has(source.id) ? null : source }, { headers });
  } catch {
    return NextResponse.json({ error: 'Content visibility is unavailable.' }, { status: 503, headers });
  }
}
