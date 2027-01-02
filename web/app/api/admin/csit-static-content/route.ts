import { BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/csitResources';
import { NextRequest, NextResponse } from 'next/server';
import { ALL_BACHELOR_COURSES } from '../../../../../shared/data/bachelors';
import { SERVER_PROTECTED_BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/serverProtectedResources';
import { legacyManagedContentBlocks } from '../../../../../shared/data/managedContentBlocks';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { requirePermission, requireAdminMutation, logSecurityAudit } from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { safeManagedAttachments } from '../../../../lib/managedContentAttachments';
import { adminStorageDiagnostic } from '../../../../lib/adminStorageDiagnostics';

const limiter = new BoundedRateLimiter(60_000, 30);
const headers = { 'Cache-Control': 'no-store, private' };
const reply = (data: unknown, status = 200) => NextResponse.json(data, { status, headers });

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return reply({ error: 'Too many requests.' }, 429);
  const auth = await requirePermission(req.headers, 'content.read', {
    primaryOwnerOnly: true, auditAction: 'csit_static_history', auditTarget: '/api/admin/csit-static-content',
  });
  if (!auth.authorized) return reply({ error: auth.error || 'Forbidden' }, auth.status);
  const sourceId = new URL(req.url).searchParams.get('sourceId') || '';
  const db = getAnalyticsDb();
  if (!db) return reply({ error: 'ANALYTICS_DB binding is unavailable.' }, 503);
  try {
    const history = await db.prepare('SELECT previous_visible,next_visible,created_at FROM managed_csit_visibility_history WHERE source_id=?1 ORDER BY id DESC LIMIT 100')
      .bind(sourceId).all();
    return reply({ history: history.results || [] });
  } catch (error) { return reply(adminStorageDiagnostic(error, 'CSIT visibility history'), 503); }
}

export async function POST(req: NextRequest) {
  // Preserve the original request bytes for server-side operation binding;
  // the handler may parse req.json()/req.text() before the authorization step.
  const reauthRequest = req.clone();
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return reply({ error: 'Too many requests.' }, 429);
  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!body || !['adopt', 'visibility'].includes(String(body.action))) return reply({ error: 'Invalid action.' }, 400);
  const auth = await requireAdminMutation(reauthRequest, body.action === 'adopt' ? 'content.create' : 'content.publish', {
    primaryOwnerOnly: true,
    auditAction: 'csit_static_' + body.action, auditTarget: '/api/admin/csit-static-content',
  });
  if (!auth.authorized || !auth.uid || !auth.role) return reply({ error: auth.error || 'Forbidden', code: auth.code }, auth.status);
  const sourceId = typeof body.sourceId === 'string' ? body.sourceId : '';
  const source = [...BACHELOR_RESOURCES, ...SERVER_PROTECTED_BACHELOR_RESOURCES].find((item) => item.id === sourceId);
  const course = source && ALL_BACHELOR_COURSES.find((item) => item.id === source.courseId);
  if (!source || !course) return reply({ error: 'Registered CSIT source not found.' }, 404);
  const db = getAnalyticsDb();
  if (!db) return reply({ error: 'ANALYTICS_DB binding is unavailable.', code: 'BINDING_UNAVAILABLE' }, 503);
  try {
    const link = await db.prepare('SELECT managed_id,is_visible FROM managed_csit_source_links WHERE source_id=?1')
      .bind(sourceId).first<{ managed_id: string; is_visible: number }>();
    if (body.action === 'visibility') {
      if (!link || typeof body.visible !== 'boolean') return reply({ error: 'Adopt this source before changing visibility.' }, 400);
      const visible = body.visible ? 1 : 0;
      const now = new Date().toISOString();
      await db.batch([
        db.prepare('INSERT INTO managed_csit_visibility_history(source_id,previous_visible,next_visible,actor_uid,created_at) SELECT source_id,is_visible,?1,?2,?3 FROM managed_csit_source_links WHERE source_id=?4')
          .bind(visible, auth.uid, now, sourceId),
        db.prepare('UPDATE managed_csit_source_links SET is_visible=?1,updated_by_uid=?2,updated_at=?3 WHERE source_id=?4')
          .bind(visible, auth.uid, now, sourceId),
      ]);
      await logSecurityAudit({ actorUid: auth.uid, actorRole: auth.role, action: 'csit_static_visibility', targetResource: sourceId, result: 'success', ip });
      return reply({ ok: true, visible: Boolean(visible) });
    }
    if (link) return reply({ error: 'This source already has a managed copy.', existingId: link.managed_id }, 409);
    const existing = await db.prepare('SELECT id FROM managed_bachelor_content WHERE id=?1').bind(sourceId).first<{ id: string }>();
    if (existing) return reply({ error: 'A managed record already uses this source ID. Review it first.', existingId: existing.id }, 409);
    const attachments = safeManagedAttachments(source.attachments || []);
    if (!source.content?.trim() || source.content.length > 80000 || attachments.length !== (source.attachments || []).length ||
        source.title.length > 250 || (source.questions?.length || 0) > 200) {
      return reply({ error: 'This source exceeds the managed editor limits or contains unsupported attachments.' }, 400);
    }
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(sourceId));
    const id = 'csit-adopt-' + Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
    const now = new Date().toISOString();
    const blocks = source.blocks?.length ? source.blocks : legacyManagedContentBlocks(source.content, attachments);
    const snapshot = { ...source, id, source: 'cloudflare-d1', status: 'draft', version: 1, blocks, updatedAt: now };
    await db.batch([
      db.prepare(`INSERT INTO managed_bachelor_content(id,programme_id,curriculum_profile_id,semester_number,course_id,course_code,unit_id,unit_number,resource_type,title,summary,content,questions_json,attachments_json,blocks_json,status,created_by_uid,created_by_email,updated_by_uid,updated_by_email,created_at,updated_at,version)
        VALUES(?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15,'draft',?16,?17,?16,?17,?18,?18,1)`)
        .bind(id, course.programmeId, course.curriculumProfileId, course.semesterNumber, course.id, course.courseCode,
          source.unitId || course.units.find((unit) => unit.unitNumber === source.unitNumber)?.id || null,
          source.unitNumber ?? null, source.resourceType, source.title, source.summary || '', source.content,
          JSON.stringify(source.questions || []), JSON.stringify(attachments), JSON.stringify(blocks), auth.uid, auth.email || null, now),
      db.prepare('INSERT INTO managed_csit_source_links(source_id,managed_id,is_visible,updated_by_uid,updated_at) VALUES(?1,?2,1,?3,?4)')
        .bind(sourceId, id, auth.uid, now),
      db.prepare("INSERT INTO managed_bachelor_content_history(content_id,version,action,snapshot_json,actor_uid,actor_email,created_at) VALUES(?1,1,'created',?2,?3,?4,?5)")
        .bind(id, JSON.stringify(snapshot), auth.uid, auth.email || null, now),
    ]);
    await logSecurityAudit({ actorUid: auth.uid, actorRole: auth.role, action: 'csit_static_adopt', targetResource: sourceId, result: 'success', ip });
    return reply({ ok: true, id });
  } catch (error) {
    const diagnostic = adminStorageDiagnostic(error, 'CSIT source');
    if (error instanceof Error && /unpublish the managed CSIT copy/i.test(error.message)) return reply({ error: 'Unpublish the managed copy before restoring its source.' }, 409);
    return reply(diagnostic, 503);
  }
}
