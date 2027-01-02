import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { logSecurityAudit, requireAdminMutation, requirePermission } from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import {
  MANAGED_WEBSITE_PAGE_STATUSES,
  normalizeWebsitePageSlug,
  validateManagedWebsitePage,
  validateManagedWebsitePageBlocks,
  type ManagedWebsitePage,
  type ManagedWebsitePageStatus,
} from '../../../../../shared/data/managedWebsitePages';

const limiter = new BoundedRateLimiter(60_000, 40);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const MAX_MUTATION_BODY_BYTES = 256 * 1024;

async function readJsonBody(req: Request): Promise<
  | { ok: true; value: unknown }
  | { ok: false; status: 400 | 413; error: string; code: string }
> {
  const contentLength = Number(req.headers.get('content-length') || '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_MUTATION_BODY_BYTES) {
    return { ok: false, status: 413, error: 'The website page payload is too large.', code: 'WEBSITE_PAGE_PAYLOAD_TOO_LARGE' };
  }

  const reader = req.body?.getReader();
  if (!reader) return { ok: false, status: 400, error: 'A JSON request body is required.', code: 'INVALID_WEBSITE_PAGE_JSON' };

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_MUTATION_BODY_BYTES) {
        await reader.cancel();
        return { ok: false, status: 413, error: 'The website page payload is too large.', code: 'WEBSITE_PAGE_PAYLOAD_TOO_LARGE' };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, status: 400, error: 'The website page request body could not be read.', code: 'INVALID_WEBSITE_PAGE_JSON' };
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return { ok: true, value: JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)) as unknown };
  } catch {
    return { ok: false, status: 400, error: 'The website page request must contain valid UTF-8 JSON.', code: 'INVALID_WEBSITE_PAGE_JSON' };
  }
}

interface WebsitePageRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: ManagedWebsitePage['category'];
  blocks_json: string;
  status: ManagedWebsitePageStatus;
  version: number;
  created_at: string;
  updated_at: string;
  created_by_uid: string;
  created_by_email: string | null;
  updated_by_uid: string;
  updated_by_email: string | null;
  published_at: string | null;
}

function jsonError(error: string, status: number, code?: string) {
  return NextResponse.json({ error, code }, { status, headers: HEADERS });
}

function pageFromRow(row: WebsitePageRow): ManagedWebsitePage | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(row.blocks_json);
  } catch {
    return null;
  }
  const blocks = validateManagedWebsitePageBlocks(parsed);
  if (!blocks.ok) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    category: row.category,
    blocks: blocks.value,
    status: row.status,
    version: row.version,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    createdBy: row.created_by_email || row.created_by_uid,
    updatedBy: row.updated_by_email || row.updated_by_uid,
    publishedAt: row.published_at,
  };
}

function requiredDatabase() {
  const db = getAnalyticsDb();
  return db;
}

function isVersion(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 1;
}

async function recordAudit(input: {
  uid: string;
  role: string;
  action: string;
  target: string;
  ip: string;
  slug?: string;
  version?: number;
}) {
  await logSecurityAudit({
    actorUid: input.uid,
    actorRole: input.role,
    action: input.action,
    targetResource: input.target,
    result: 'success',
    context: { slug: input.slug || '', version: input.version || 0 },
    ip: input.ip,
  });
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many requests.', 429);

  const auth = await requirePermission(req.headers, 'content.read', {
    auditAction: 'managed_website_pages_read',
    auditTarget: '/api/admin/website-pages',
  });
  if (!auth.authorized) return jsonError(auth.error || 'Forbidden.', auth.status, auth.code);

  const db = requiredDatabase();
  if (!db) return jsonError('Website page storage is unavailable.', 503, 'WEBSITE_PAGES_STORAGE_UNAVAILABLE');

  const params = new URL(req.url).searchParams;
  const requestedId = params.get('id');
  const historyFor = params.get('historyFor');

  try {
    if (requestedId) {
      if (!/^[A-Za-z0-9_-]{6,96}$/.test(requestedId)) return jsonError('Invalid page ID.', 400);
      const row = await db.prepare('SELECT * FROM managed_website_pages WHERE id = ?1 LIMIT 1')
        .bind(requestedId).first<WebsitePageRow>();
      if (!row) return jsonError('Page was not found.', 404);
      const page = pageFromRow(row);
      if (!page) return jsonError('Saved page content is invalid and must be repaired before editing.', 503, 'WEBSITE_PAGE_DATA_INVALID');
      return NextResponse.json({ page }, { headers: HEADERS });
    }

    if (historyFor) {
      if (!/^[A-Za-z0-9_-]{6,96}$/.test(historyFor)) return jsonError('Invalid page ID.', 400);
      const history = await db.prepare(
        `SELECT version,action,snapshot_json,actor_email,created_at
         FROM managed_website_page_history WHERE page_id = ?1 ORDER BY version DESC LIMIT 100`
      ).bind(historyFor).all<{ version: number; action: string; snapshot_json: string; actor_email: string | null; created_at: string }>();
      return NextResponse.json({ history: history.results || [] }, { headers: HEADERS });
    }

    const limitValue = Number(params.get('limit') || '50');
    const offsetValue = Number(params.get('offset') || '0');
    const limit = Number.isInteger(limitValue) ? Math.max(1, Math.min(100, limitValue)) : 50;
    const offset = Number.isInteger(offsetValue) ? Math.max(0, Math.min(10_000, offsetValue)) : 0;
    const sort = params.get('sort') === 'oldest' ? 'ASC' : 'DESC';
    const status = params.get('status');
    const category = params.get('category');
    const search = (params.get('q') || '').trim().slice(0, 100);

    const clauses: string[] = [];
    const values: Array<string | number> = [];
    if (status && MANAGED_WEBSITE_PAGE_STATUSES.includes(status as ManagedWebsitePageStatus)) {
      clauses.push('status = ?');
      values.push(status);
    }
    if (category && /^[a-z]+$/.test(category)) {
      clauses.push('category = ?');
      values.push(category);
    }
    if (search) {
      clauses.push('(lower(title) LIKE ? OR lower(slug) LIKE ?)');
      values.push(`%${search.toLowerCase()}%`, `%${search.toLowerCase()}%`);
    }
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const rows = await db.prepare(
      `SELECT id,slug,title,description,category,blocks_json,status,version,
        created_at,updated_at,created_by_uid,created_by_email,updated_by_uid,updated_by_email,published_at
       FROM managed_website_pages ${where} ORDER BY updated_at ${sort} LIMIT ? OFFSET ?`
    ).bind(...values, limit, offset).all<WebsitePageRow>();
    const pages = (rows.results || []).map(pageFromRow);
    if (pages.some((page) => page === null)) {
      return jsonError('One or more saved pages contain invalid structured content.', 503, 'WEBSITE_PAGE_DATA_INVALID');
    }
    return NextResponse.json({ pages, limit, offset }, { headers: HEADERS });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/no such table:\s*managed_website_pages/i.test(message)) {
      return jsonError('Apply migration 0021 to the ANALYTICS_DB binding before using the Website Pages CMS.', 503, 'WEBSITE_PAGES_MIGRATION_REQUIRED');
    }
    return jsonError('Website page storage could not be read.', 503, 'WEBSITE_PAGES_READ_FAILED');
  }
}

export async function POST(req: NextRequest) {
  const reauthRequest = req.clone();
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many requests.', 429);

  const parsedBody = await readJsonBody(req);
  if (!parsedBody.ok) return jsonError(parsedBody.error, parsedBody.status, parsedBody.code);
  const raw = parsedBody.value as Record<string, unknown> | null;
  const validated = validateManagedWebsitePage(raw);
  if (!validated.ok) return jsonError(validated.error, 400, 'INVALID_WEBSITE_PAGE');

  // Creation always begins as a private draft. Review and publication use the
  // explicit status endpoint so an editor cannot self-approve on create.
  const auth = await requireAdminMutation(reauthRequest, 'content.create', {
    auditAction: 'managed_website_page_create',
    auditTarget: '/api/admin/website-pages',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return jsonError(auth.error || 'Forbidden.', auth.status, auth.code);
  }

  const db = requiredDatabase();
  if (!db) return jsonError('Website page storage is unavailable.', 503, 'WEBSITE_PAGES_STORAGE_UNAVAILABLE');
  const now = new Date().toISOString();
  const id = `page_${crypto.randomUUID().replace(/-/g, '')}`;
  const payload = validated.value;
  const snapshot = {
    id, ...payload, status: 'draft' as const, version: 1,
    createdAt: now, updatedAt: now, createdBy: auth.email || auth.uid,
    updatedBy: auth.email || auth.uid, publishedAt: null,
  };
  const snapshotJson = JSON.stringify(snapshot);

  try {
    const existing = await db.prepare('SELECT id FROM managed_website_pages WHERE slug = ?1 LIMIT 1')
      .bind(payload.slug).first<{ id: string }>();
    if (existing) return jsonError('That page slug is already in use.', 409, 'WEBSITE_PAGE_SLUG_TAKEN');

    const results = await db.batch([
      db.prepare(
        `INSERT INTO managed_website_pages(
          id,slug,title,description,category,blocks_json,status,version,
          created_by_uid,created_by_email,updated_by_uid,updated_by_email,created_at,updated_at,published_at
        ) VALUES(?1,?2,?3,?4,?5,?6,'draft',1,?7,?8,?7,?8,?9,?9,NULL)`
      ).bind(id, payload.slug, payload.title, payload.description, payload.category,
        JSON.stringify(payload.blocks), auth.uid, auth.email || null, now),
      db.prepare(
        `INSERT INTO managed_website_page_history(page_id,version,action,snapshot_json,actor_uid,actor_email,created_at)
         VALUES(?1,1,'created',?2,?3,?4,?5)`
      ).bind(id, snapshotJson, auth.uid, auth.email || null, now),
    ]);
    if (results.some((result) => !result.success)) throw new Error('Website page create batch failed.');
    await recordAudit({ uid: auth.uid, role: auth.role, action: 'managed_website_page_created', target: `managed_website_pages/${id}`, ip, slug: payload.slug, version: 1 });
    return NextResponse.json({ page: snapshot }, { status: 201, headers: HEADERS });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/UNIQUE constraint failed: managed_website_pages\.slug/i.test(message)) {
      return jsonError('That page slug is already in use.', 409, 'WEBSITE_PAGE_SLUG_TAKEN');
    }
    if (/no such table:\s*managed_website_pages/i.test(message)) {
      return jsonError('Apply migration 0021 to the ANALYTICS_DB binding before using the Website Pages CMS.', 503, 'WEBSITE_PAGES_MIGRATION_REQUIRED');
    }
    return jsonError('The page was not created. Check the ANALYTICS_DB migration state and retry.', 503, 'WEBSITE_PAGE_CREATE_FAILED');
  }
}

export async function PUT(req: NextRequest) {
  const reauthRequest = req.clone();
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many requests.', 429);

  const parsedBody = await readJsonBody(req);
  if (!parsedBody.ok) return jsonError(parsedBody.error, parsedBody.status, parsedBody.code);
  const raw = parsedBody.value as (Record<string, unknown> & { id?: unknown; version?: unknown }) | null;
  const validated = validateManagedWebsitePage(raw);
  if (!validated.ok) return jsonError(validated.error, 400, 'INVALID_WEBSITE_PAGE');
  if (typeof raw?.id !== 'string' || !/^[A-Za-z0-9_-]{6,96}$/.test(raw.id) || !isVersion(raw.version)) {
    return jsonError('A stable page ID and current version are required.', 400, 'INVALID_WEBSITE_PAGE_VERSION');
  }

  const auth = await requireAdminMutation(reauthRequest, 'content.edit', {
    auditAction: 'managed_website_page_save',
    auditTarget: '/api/admin/website-pages',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return jsonError(auth.error || 'Forbidden.', auth.status, auth.code);
  }
  const db = requiredDatabase();
  if (!db) return jsonError('Website page storage is unavailable.', 503, 'WEBSITE_PAGES_STORAGE_UNAVAILABLE');

  try {
    const previous = await db.prepare('SELECT * FROM managed_website_pages WHERE id = ?1 LIMIT 1')
      .bind(raw.id).first<WebsitePageRow>();
    if (!previous) return jsonError('Page was not found.', 404);
    if (previous.version !== raw.version) return jsonError('This page was changed in another session. Reload the latest version before saving.', 409, 'WEBSITE_PAGE_VERSION_CONFLICT');
    if (previous.status === 'published' || previous.status === 'archived') {
      return jsonError('Unpublish or restore this page before editing it.', 409, 'WEBSITE_PAGE_STATUS_CONFLICT');
    }
    const collision = await db.prepare('SELECT id FROM managed_website_pages WHERE slug = ?1 AND id <> ?2 LIMIT 1')
      .bind(validated.value.slug, raw.id).first<{ id: string }>();
    if (collision) return jsonError('That page slug is already in use.', 409, 'WEBSITE_PAGE_SLUG_TAKEN');

    const now = new Date().toISOString();
    const nextVersion = previous.version + 1;
    // Any content edit invalidates an earlier review decision.
    const snapshot = {
      id: previous.id, ...validated.value, status: 'draft' as const, version: nextVersion,
      createdAt: previous.created_at, updatedAt: now,
      createdBy: previous.created_by_email || previous.created_by_uid,
      updatedBy: auth.email || auth.uid, publishedAt: null,
    };
    const results = await db.batch([
      db.prepare(
        `UPDATE managed_website_pages SET slug=?1,title=?2,description=?3,category=?4,blocks_json=?5,
           status='draft',version=version+1,updated_by_uid=?6,updated_by_email=?7,updated_at=?8,published_at=NULL
         WHERE id=?9 AND version=?10 AND status IN ('draft','needs_review','unpublished')`
      ).bind(validated.value.slug, validated.value.title, validated.value.description, validated.value.category,
        JSON.stringify(validated.value.blocks), auth.uid, auth.email || null, now, raw.id, raw.version),
      db.prepare(
        `INSERT INTO managed_website_page_history(page_id,version,action,snapshot_json,actor_uid,actor_email,created_at)
         SELECT ?1,?2,'saved',?3,?4,?5,?6 WHERE EXISTS(
           SELECT 1 FROM managed_website_pages WHERE id=?1 AND version=?2
         )`
      ).bind(raw.id, nextVersion, JSON.stringify(snapshot), auth.uid, auth.email || null, now),
    ]);
    if ((results[0]?.meta as { changes?: number } | undefined)?.changes !== 1) {
      return jsonError('This page changed during save. Reload the latest version and retry.', 409, 'WEBSITE_PAGE_VERSION_CONFLICT');
    }
    await recordAudit({ uid: auth.uid, role: auth.role, action: 'managed_website_page_saved', target: `managed_website_pages/${raw.id}`, ip, slug: validated.value.slug, version: nextVersion });
    return NextResponse.json({ page: snapshot }, { headers: HEADERS });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/UNIQUE constraint failed: managed_website_pages\.slug/i.test(message)) {
      return jsonError('That page slug is already in use.', 409, 'WEBSITE_PAGE_SLUG_TAKEN');
    }
    if (/no such table:\s*managed_website_pages/i.test(message)) {
      return jsonError('Apply migration 0021 to the ANALYTICS_DB binding before using the Website Pages CMS.', 503, 'WEBSITE_PAGES_MIGRATION_REQUIRED');
    }
    return jsonError('The page was not saved.', 503, 'WEBSITE_PAGE_SAVE_FAILED');
  }
}

export async function PATCH(req: NextRequest) {
  const reauthRequest = req.clone();
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return jsonError('Too many requests.', 429);
  const parsedBody = await readJsonBody(req);
  if (!parsedBody.ok) return jsonError(parsedBody.error, parsedBody.status, parsedBody.code);
  const raw = parsedBody.value as Record<string, unknown> | null;
  const id = typeof raw?.id === 'string' ? raw.id.trim() : '';
  const version = raw?.version;
  const status = raw?.status;
  if (!/^[A-Za-z0-9_-]{6,96}$/.test(id) || !isVersion(version) ||
      typeof status !== 'string' || !MANAGED_WEBSITE_PAGE_STATUSES.includes(status as ManagedWebsitePageStatus) ||
      status === 'archived' && raw?.confirmArchive !== true) {
    return jsonError('A page ID, current version and supported status are required. Archiving needs explicit confirmation.', 400, 'INVALID_WEBSITE_PAGE_STATUS');
  }

  const permission = status === 'needs_review' ? 'content.create' as const : status === 'approved' ? 'content.review' as const : 'content.publish' as const;
  const auth = await requireAdminMutation(reauthRequest, permission, {
    auditAction: `managed_website_page_${status}`,
    auditTarget: '/api/admin/website-pages',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return jsonError(auth.error || 'Forbidden.', auth.status, auth.code);
  }
  const db = requiredDatabase();
  if (!db) return jsonError('Website page storage is unavailable.', 503, 'WEBSITE_PAGES_STORAGE_UNAVAILABLE');

  try {
    const previous = await db.prepare('SELECT * FROM managed_website_pages WHERE id = ?1 LIMIT 1')
      .bind(id).first<WebsitePageRow>();
    if (!previous) return jsonError('Page was not found.', 404);
    if (previous.version !== version) return jsonError('This page changed in another session. Reload it before changing its status.', 409, 'WEBSITE_PAGE_VERSION_CONFLICT');

    const allowedTransition =
      (status === 'needs_review' && previous.status === 'draft') ||
      (status === 'approved' && previous.status === 'needs_review') ||
      (status === 'published' && previous.status === 'approved') ||
      (status === 'unpublished' && previous.status === 'published') ||
      (status === 'archived' && previous.status !== 'archived') ||
      (status === 'draft' && previous.status === 'archived');
    if (!allowedTransition) return jsonError('This page status transition is not permitted.', 409, 'WEBSITE_PAGE_STATUS_CONFLICT');

    let previousBlocks: unknown;
    try {
      previousBlocks = JSON.parse(previous.blocks_json);
    } catch {
      return jsonError('Saved page content is invalid. Repair the page before changing its status.', 503, 'WEBSITE_PAGE_DATA_INVALID');
    }
    const validatedPreviousBlocks = validateManagedWebsitePageBlocks(previousBlocks);
    if (!validatedPreviousBlocks.ok) {
      return jsonError('Saved page content is invalid. Repair the page before changing its status.', 503, 'WEBSITE_PAGE_DATA_INVALID');
    }

    const now = new Date().toISOString();
    const nextVersion = previous.version + 1;
    const publishedAt = status === 'published' ? now : null;
    const snapshot = {
      id: previous.id, slug: previous.slug, title: previous.title, description: previous.description,
      category: previous.category, blocks: validatedPreviousBlocks.value,
      status, version: nextVersion, createdAt: previous.created_at, updatedAt: now,
      createdBy: previous.created_by_email || previous.created_by_uid,
      updatedBy: auth.email || auth.uid, publishedAt,
    };
    const results = await db.batch([
      db.prepare(
        `UPDATE managed_website_pages SET status=?1,version=version+1,updated_by_uid=?2,
           updated_by_email=?3,updated_at=?4,published_at=?5
         WHERE id=?6 AND version=?7`
      ).bind(status, auth.uid, auth.email || null, now, publishedAt, id, version),
      db.prepare(
        `INSERT INTO managed_website_page_history(page_id,version,action,snapshot_json,actor_uid,actor_email,created_at)
         SELECT ?1,?2,?3,?4,?5,?6,?7 WHERE EXISTS(
           SELECT 1 FROM managed_website_pages WHERE id=?1 AND version=?2
         )`
      ).bind(id, nextVersion, status === 'draft' ? 'restored' : status === 'needs_review' ? 'submitted_for_review' : status, JSON.stringify(snapshot), auth.uid, auth.email || null, now),
    ]);
    if ((results[0]?.meta as { changes?: number } | undefined)?.changes !== 1) {
      return jsonError('This page changed during the status update. Reload and retry.', 409, 'WEBSITE_PAGE_VERSION_CONFLICT');
    }
    await recordAudit({ uid: auth.uid, role: auth.role, action: `managed_website_page_${status}`, target: `managed_website_pages/${id}`, ip, slug: previous.slug, version: nextVersion });
    return NextResponse.json({ page: snapshot }, { headers: HEADERS });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/no such table:\s*managed_website_pages/i.test(message)) {
      return jsonError('Apply migration 0021 to the ANALYTICS_DB binding before using the Website Pages CMS.', 503, 'WEBSITE_PAGES_MIGRATION_REQUIRED');
    }
    return jsonError('The page status was not changed.', 503, 'WEBSITE_PAGE_STATUS_FAILED');
  }
}
