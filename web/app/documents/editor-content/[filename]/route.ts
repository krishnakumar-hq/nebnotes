import { NextResponse } from 'next/server';
import { EDITOR_CONTENT_PDF } from '../../../../lib/editorContentPdf.server';
import { getHiddenSchoolContentIds } from '../../../../lib/staticContentVisibility';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, context: { params: Promise<{ filename: string }> }) {
  const { filename } = await context.params;
  const headers = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' };
  if (filename !== EDITOR_CONTENT_PDF.filename) return new NextResponse(null, { status: 404, headers });
  try {
    const hidden = await getHiddenSchoolContentIds();
    if (hidden.has(EDITOR_CONTENT_PDF.sourceContentId)) {
      const db = getAnalyticsDb();
      if (!db) return new NextResponse(null, { status: 503, headers });
      const source = 'editor-content/universal-studio/school/notes/grade-11/g11-sci-math/draft-d11683256dfb.note.json';
      const copy = await db.prepare(`SELECT body,blocks_json,attachments_json FROM managed_site_content
        WHERE status='published' AND content_type='note' AND destination_type='chapter'
        AND destination_id='g11-mat-text-c10'
        AND json_extract(CASE WHEN json_valid(metadata_json) THEN metadata_json ELSE '{}' END, '$.sourceIdentifier')=?1 LIMIT 1`)
        .bind(source).first<{ body: string; blocks_json: string; attachments_json: string }>();
      const path = '/documents/editor-content/' + filename;
      if (!copy || ![copy.body, copy.blocks_json, copy.attachments_json].some((value) => value?.includes(path))) {
        return new NextResponse(null, { status: 404, headers });
      }
    }
    const bytes = new Uint8Array(Buffer.from(EDITOR_CONTENT_PDF.base64, 'base64'));
    return new NextResponse(bytes, { headers: { ...headers, 'Content-Type': 'application/pdf', 'Content-Disposition': 'inline' } });
  } catch {
    return new NextResponse(null, { status: 503, headers });
  }
}
