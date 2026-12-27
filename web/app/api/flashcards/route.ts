import { NextRequest, NextResponse } from 'next/server';
import { FLASHCARDS } from '../../../../shared/data/flashcards';
import { CHAPTERS, SUBJECTS } from '../../../../shared/data/curriculum';
import type { Flashcard } from '../../../../shared/types';
import { getAnalyticsDb } from '../../../lib/analytics/d1Client';
import { BoundedRateLimiter, getClientIp } from '../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 120);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, public' };
const CATEGORIES = new Set<Flashcard['category']>(['definition', 'formula', 'rule', 'concept', 'date']);

type ManagedCardRow = { id: string; body: string; destination_id: string; metadata_json: string };

function parseManagedCard(row: ManagedCardRow): Flashcard | null {
  try {
    const value = JSON.parse(row.body) as Record<string, unknown>;
    const id = typeof value.id === 'string' ? value.id.trim() : '';
    const subjectId = typeof value.subjectId === 'string' ? value.subjectId : '';
    const chapterId = typeof value.chapterId === 'string' ? value.chapterId : '';
    const grade = typeof value.grade === 'string' ? value.grade : '';
    const front = typeof value.front === 'string' ? value.front.trim() : '';
    const back = typeof value.back === 'string' ? value.back.trim() : '';
    const category = value.category;
    const subject = SUBJECTS.find((item) => item.id === subjectId);
    const chapter = CHAPTERS.find((item) => item.id === chapterId && item.subjectId === subjectId);
    const metadata = JSON.parse(row.metadata_json) as Record<string, unknown>;
    if (
      !/^fc-[A-Za-z0-9_-]{4,96}$/.test(id) ||
      !subject || !chapter || row.destination_id !== chapterId ||
      String(subject.grade) !== grade ||
      !front || front.length > 1_000 ||
      !back || back.length > 4_000 ||
      !CATEGORIES.has(category as Flashcard['category']) ||
      metadata.contentKind !== 'flashcard' ||
      metadata.flashcardId !== id
    ) return null;
    const hint = typeof value.hint === 'string' ? value.hint.trim() : '';
    if (hint.length > 500) return null;
    return {
      id,
      subjectId,
      chapterId,
      grade: grade as Flashcard['grade'],
      front,
      back,
      category: category as Flashcard['category'],
      ...(hint ? { hint } : {}),
    };
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  if (!limiter.check(getClientIp(req.headers))) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });
  }

  const subjectId = new URL(req.url).searchParams.get('subjectId');
  if (subjectId && !SUBJECTS.some((subject) => subject.id === subjectId)) {
    return NextResponse.json({ error: 'The requested subject is not registered.' }, { status: 400, headers: HEADERS });
  }

  const staticItems = FLASHCARDS.filter((card) => !subjectId || card.subjectId === subjectId);
  const db = getAnalyticsDb();
  if (!db) {
    return NextResponse.json({ items: staticItems, source: 'static-only', managedUnavailable: true }, { headers: HEADERS });
  }

  try {
    const result = await db.prepare(
      `SELECT id, body, destination_id, metadata_json
       FROM managed_site_content
       WHERE content_type = 'resource'
         AND destination_type = 'chapter'
         AND status = 'published'
         AND subtype = 'flashcard'
         AND json_extract(CASE WHEN json_valid(metadata_json) THEN metadata_json ELSE '{}' END, '$.contentKind') = 'flashcard'
         AND (?1 IS NULL OR destination_id IN (
           SELECT id FROM managed_curriculum_registry WHERE id = ?1 AND status = 'published'
         ) OR destination_id IN (
           SELECT id FROM managed_site_content WHERE 0
         ) OR json_extract(CASE WHEN json_valid(body) THEN body ELSE '{}' END, '$.subjectId') = ?1)
       ORDER BY updated_at DESC
       LIMIT 500`
    ).bind(subjectId).all<ManagedCardRow>();

    const knownIds = new Set(staticItems.map((card) => card.id));
    const managed: Flashcard[] = [];
    for (const row of result.results ?? []) {
      const card = parseManagedCard(row);
      if (card && (!subjectId || card.subjectId === subjectId) && !knownIds.has(card.id)) {
        knownIds.add(card.id);
        managed.push(card);
      }
    }
    return NextResponse.json({
      items: [...staticItems, ...managed],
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
