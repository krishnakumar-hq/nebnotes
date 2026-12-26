import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { sha256Hex } from '../../../../lib/adminReauth';
import { recordAdminActivity } from '../../../../lib/adminActivity';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { CHAPTERS, SUBJECTS } from '../../../../../shared/data/curriculum';
import { STATIC_EDITOR_CONTENT_RECORDS } from '../../../../../shared/data/editorContentCatalog.generated';
import { staticSchoolSource } from '../../../../lib/staticSchoolMcqs';

const limiter = new BoundedRateLimiter(60_000, 40);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

function jsonError(error: string, status: number, code?: string) {
  return NextResponse.json({ error, code }, { status, headers: HEADERS });
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many requests.', 429);

  const auth = await requirePermission(req.headers, 'content.read', {
    primaryOwnerOnly: true,
    auditAction: 'content_visibility_read',
    auditTarget: '/api/admin/content-visibility',
  });
  if (!auth.authorized) return jsonError(auth.error || 'Forbidden', auth.status, auth.code);

  const { searchParams } = new URL(req.url);
  const destinationType = searchParams.get('destinationType') || 'chapter';
  const destinationId = searchParams.get('destinationId') || '';

  const validDest =
    destinationType === 'chapter'
      ? CHAPTERS.some((c) => c.id === destinationId)
      : destinationType === 'subject'
        ? SUBJECTS.some((s) => s.id === destinationId)
        : false;
  if (!validDest) return jsonError('A valid chapter or subject destinationId is required.', 400);

  const db = getAnalyticsDb();
  if (!db) return jsonError('ANALYTICS_DB binding is unavailable.', 503, 'ANALYTICS_DB_UNAVAILABLE');

  try {
    const hiddenSet = new Set<string>();
    try {
      const visRes = await db
        .prepare('SELECT source_identifier FROM managed_static_content_visibility WHERE destination_type=?1 AND destination_id=?2 AND is_visible=0')
        .bind(destinationType, destinationId)
        .all<{ source_identifier: string }>();
      for (const row of visRes.results ?? []) hiddenSet.add(row.source_identifier);
    } catch {
      // Migration 0014 optional fallback
    }

    const staticItems = STATIC_EDITOR_CONTENT_RECORDS.filter((rec) => {
      const r = rec.record as Record<string, unknown>;
      return destinationType === 'chapter' ? r.chapterId === destinationId : r.subjectId === destinationId && !r.chapterId;
    }).map((rec) => {
      const r = rec.record as Record<string, unknown>;
      return {
        id: rec.sourceIdentifier,
        sourceContentId: String(r.id || rec.sourceIdentifier),
        source: 'static' as const,
        contentType: rec.type,
        title: String(r.title || rec.sourceIdentifier),
        status: hiddenSet.has(rec.sourceIdentifier) ? 'hidden' : 'published',
        visible: !hiddenSet.has(rec.sourceIdentifier),
        displayOrder: 1000,
        publishedAt: null as string | null,
        updatedAt: null as string | null,
      };
    });

    const managedRes = await db
      .prepare(
        `SELECT id, content_type, subtype, title, status, version, published_at, updated_at,
                COALESCE(display_order, 0) AS display_order
         FROM managed_site_content
         WHERE destination_type=?1 AND destination_id=?2
         ORDER BY COALESCE(display_order, 0) ASC, COALESCE(published_at, updated_at) DESC`
      )
      .bind(destinationType, destinationId)
      .all<{
        id: string;
        content_type: string;
        subtype: string | null;
        title: string;
        status: string;
        version: number;
        published_at: string | null;
        updated_at: string;
        display_order: number;
      }>()
      .catch(async () => {
        return db
          .prepare(
            `SELECT id, content_type, subtype, title, status, version, published_at, updated_at, 0 AS display_order
             FROM managed_site_content
             WHERE destination_type=?1 AND destination_id=?2
             ORDER BY COALESCE(published_at, updated_at) DESC`
          )
          .bind(destinationType, destinationId)
          .all<{
            id: string;
            content_type: string;
            subtype: string | null;
            title: string;
            status: string;
            version: number;
            published_at: string | null;
            updated_at: string;
            display_order: number;
          }>();
      });

    const managedItems = (managedRes.results ?? []).map((row) => ({
      id: row.id,
      sourceContentId: row.id,
      source: 'managed' as const,
      contentType: row.subtype === 'mcq' ? 'mcq' : row.content_type,
      title: row.title,
      status: row.status,
      visible: row.status === 'published',
      displayOrder: Number(row.display_order ?? 0),
      publishedAt: row.published_at,
      updatedAt: row.updated_at,
    }));

    return NextResponse.json(
      {
        destinationType,
        destinationId,
        items: [...managedItems, ...staticItems],
      },
      { headers: HEADERS }
    );
  } catch {
    return jsonError('Unable to load content visibility records.', 503);
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many requests.', 429);

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const destinationType = typeof body?.destinationType === 'string' ? body.destinationType : '';
  const destinationId = typeof body?.destinationId === 'string' ? body.destinationId : '';
  const updates = Array.isArray(body?.updates) ? body.updates : [];

  const validDest =
    destinationType === 'chapter'
      ? CHAPTERS.some((c) => c.id === destinationId)
      : destinationType === 'subject'
        ? SUBJECTS.some((s) => s.id === destinationId)
        : false;
  if (!validDest || updates.length === 0 || updates.length > 100) {
    return jsonError('Valid destination and between 1 and 100 visibility updates are required.', 400);
  }

  const payloadHash = await sha256Hex(JSON.stringify({ destinationType, destinationId, updates }));
  const auth = await requirePermission(req.headers, 'content.publish', {
    primaryOwnerOnly: true,
    requireReauth: true,
    requireReauthProof: true,
    reauthBinding: {
      action: 'content_visibility_update',
      resourceType: 'chapter_visibility',
      resourceId: destinationId,
      payloadHash,
    },
    auditAction: 'content_visibility_update',
    auditTarget: '/api/admin/content-visibility',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return jsonError(auth.error || 'Forbidden', auth.status, auth.code);
  }

  const db = getAnalyticsDb();
  if (!db) return jsonError('ANALYTICS_DB binding is unavailable.', 503, 'ANALYTICS_DB_UNAVAILABLE');

  const now = new Date().toISOString();
  try {
    for (const rawEntry of updates) {
      const entry = rawEntry as Record<string, unknown>;
      const id = typeof entry.id === 'string' ? entry.id.trim() : '';
      const source = entry.source === 'static' ? 'static' : entry.source === 'managed' ? 'managed' : null;
      const visible = typeof entry.visible === 'boolean' ? entry.visible : null;
      const displayOrder = typeof entry.displayOrder === 'number' && Number.isFinite(entry.displayOrder)
        ? Math.max(0, Math.min(10000, Math.floor(entry.displayOrder)))
        : 0;

      if (!id || !source || visible === null) {
        return jsonError('Each visibility update must include id, source, and visible boolean.', 400);
      }

      if (source === 'static') {
        const srcRec = STATIC_EDITOR_CONTENT_RECORDS.find((item) => item.sourceIdentifier === id) || staticSchoolSource(id);
        if (!srcRec) return jsonError(`Unknown static source: ${id}`, 404);
        const recId = String((srcRec.record as Record<string, unknown>).id || id);
        await db.batch([
          db.prepare(
            `INSERT INTO managed_static_content_visibility_history(source_identifier,source_content_id,previous_visible,next_visible,actor_uid,actor_email,created_at)
             VALUES(?1,?2,(SELECT is_visible FROM managed_static_content_visibility WHERE source_identifier=?1),?3,?4,?5,?6)`
          ).bind(id, recId, visible ? 1 : 0, auth.uid, auth.email || null, now),
          db.prepare(
            `INSERT INTO managed_static_content_visibility(source_identifier,source_content_id,destination_type,destination_id,is_visible,updated_by_uid,updated_by_email,updated_at)
             VALUES(?1,?2,?3,?4,?5,?6,?7,?8)
             ON CONFLICT(source_identifier) DO UPDATE SET
               source_content_id=excluded.source_content_id,
               destination_type=excluded.destination_type,
               destination_id=excluded.destination_id,
               is_visible=excluded.is_visible,
               updated_by_uid=excluded.updated_by_uid,
               updated_by_email=excluded.updated_by_email,
               updated_at=excluded.updated_at`
          ).bind(id, recId, destinationType, destinationId, visible ? 1 : 0, auth.uid, auth.email || null, now),
        ]);
      } else {
        const existing = await db
          .prepare('SELECT id, title, status, version, published_at FROM managed_site_content WHERE id=?1 AND destination_type=?2 AND destination_id=?3')
          .bind(id, destinationType, destinationId)
          .first<{ id: string; title: string; status: string; version: number; published_at: string | null }>();
        if (!existing) return jsonError(`Managed content record not found in this destination: ${id}`, 404);

        const nextStatus = visible ? 'published' : existing.status === 'archived' ? 'archived' : 'unpublished';
        const nextVersion = existing.version + 1;
        const nextPublishedAt = visible ? (existing.published_at || now) : existing.published_at;

        try {
          await db.prepare(
            `UPDATE managed_site_content
             SET status=?1, display_order=?2, published_at=?3, updated_at=?4, updated_by_uid=?5, updated_by_email=?6, version=?7
             WHERE id=?8`
          ).bind(nextStatus, displayOrder, nextPublishedAt, now, auth.uid, auth.email || null, nextVersion, id).run();
        } catch {
          await db.prepare(
            `UPDATE managed_site_content
             SET status=?1, published_at=?2, updated_at=?3, updated_by_uid=?4, updated_by_email=?5, version=?6
             WHERE id=?7`
          ).bind(nextStatus, nextPublishedAt, now, auth.uid, auth.email || null, nextVersion, id).run();
        }

        await db.prepare(
          `INSERT INTO managed_site_content_history(content_id, version, action, snapshot_json, actor_uid, actor_email, created_at)
           VALUES(?1, ?2, ?3, ?4, ?5, ?6, ?7)`
        ).bind(
          id,
          nextVersion,
          visible ? 'visibility_show' : 'visibility_hide',
          JSON.stringify({ id, title: existing.title, status: nextStatus, displayOrder, version: nextVersion, updatedAt: now }),
          auth.uid,
          auth.email || null,
          now
        ).run();
      }
    }

    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: 'content_visibility_update',
      targetResource: `${destinationType}:${destinationId}`,
      result: 'success',
      context: { updatedCount: updates.length },
      ip,
    });
    await recordAdminActivity({
      sourceTool: 'admin-portal',
      actorUid: auth.uid,
      actorLabel: auth.email || auth.uid,
      actionType: 'content_visibility_update',
      description: `Updated student visibility for ${updates.length} item(s) in ${destinationType}:${destinationId}`,
      recordId: destinationId,
      recordType: destinationType,
    });

    return NextResponse.json({ ok: true, updatedCount: updates.length, updatedAt: now }, { headers: HEADERS });
  } catch {
    return jsonError('Failed to update content visibility.', 503);
  }
}
