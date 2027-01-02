import { adminStorageDiagnostic } from '../../../../lib/adminStorageDiagnostics';
import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { logSecurityAudit, requirePermission, requireAdminMutation } from '../../../../lib/rbacServer';
import { recordAdminActivity } from '../../../../lib/adminActivity';
import { BoundedRateLimiter, getClientIp, sanitizeSafeUrl } from '../../../../lib/securityUtils';


type EventStatus = 'draft' | 'published' | 'archived';
type EventCategory = 'Board Examinations' | 'Public Holidays' | 'Academic Deadlines' | 'Results' | 'School Events';
type Verification = 'official' | 'cross_checked' | 'provisional' | 'unverified';
type CalendarRow = {
  id: string; title: string; nepali_title: string; description: string; category: EventCategory;
  date_iso: string; end_date_iso: string | null; date_bs: string; applicable_grade: string; scope: string;
  official_source: string; source_url: string | null; last_verified_date: string; verification_status: Verification; status: EventStatus;
  version: number; created_by_uid: string; created_by_email: string | null;
  updated_by_uid: string; updated_by_email: string | null; created_at: string; updated_at: string; published_at: string | null;
};
const limiter = new BoundedRateLimiter(60_000, 40);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const CATEGORIES: EventCategory[] = ['Board Examinations', 'Public Holidays', 'Academic Deadlines', 'Results', 'School Events'];
const GRADES = ['All', 'Grade 10 / SEE', 'Grade 11', 'Grade 12', 'Grades 6–10'];
const SCOPES = ['Nationwide', 'Kathmandu Valley', 'Community Specific', 'Regional', 'Women Only', 'Government Offices Only'];
const VERIFICATION: Verification[] = ['official', 'cross_checked', 'provisional', 'unverified'];

function fail(message: string, status: number, code?: string) {
  return NextResponse.json({ error: message, code }, { status, headers: HEADERS });
}
function validIsoDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00.000Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
function clientEvent(row: CalendarRow) {
  return {
    id: row.id, title: row.title, nepaliTitle: row.nepali_title, description: row.description,
    category: row.category, dateIso: row.date_iso, endDateIso: row.end_date_iso, dateBS: row.date_bs,
    applicableGrade: row.applicable_grade, scope: row.scope, officialSource: row.official_source,
    sourceUrl: row.source_url, lastVerifiedDate: row.last_verified_date, verificationStatus: row.verification_status, status: row.status,
    version: row.version, createdAt: row.created_at, updatedAt: row.updated_at,
    createdBy: row.created_by_email || row.created_by_uid, updatedBy: row.updated_by_email || row.updated_by_uid,
    publishedAt: row.published_at,
  };
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return fail('Too many requests.', 429);
  const auth = await requirePermission(req.headers, 'content.read', {
    primaryOwnerOnly: true, auditAction: 'managed_calendar_read', auditTarget: '/api/admin/calendar-events',
  });
  if (!auth.authorized) return fail(auth.error || 'Forbidden', auth.status, auth.code);
  const db = getAnalyticsDb();
  if (!db) return fail('Calendar storage is unavailable.', 503);
  try {
    const historyFor = new URL(req.url).searchParams.get('historyFor');
    if (historyFor) {
      const history = await db.prepare(
        'SELECT version, action, snapshot_json, actor_email, created_at FROM managed_calendar_event_history WHERE event_id=?1 ORDER BY version DESC LIMIT 100'
      ).bind(historyFor).all();
      return NextResponse.json({ history: history.results || [] }, { headers: HEADERS });
    }
    const result = await db.prepare('SELECT * FROM managed_calendar_events ORDER BY date_iso ASC, updated_at DESC').all<CalendarRow>();
    return NextResponse.json({ events: (result.results || []).map(clientEvent) }, { headers: HEADERS });
  } catch (error) {
    const diagnostic = adminStorageDiagnostic(error, 'Calendar');
    return fail(diagnostic.error, 503, diagnostic.code);
  }
}

export async function POST(req: NextRequest) {
  // Preserve the original request bytes for server-side operation binding;
  // the handler may parse req.json()/req.text() before the authorization step.
  const reauthRequest = req.clone();
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return fail('Too many requests.', 429);
  const raw = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!raw) return fail('Invalid calendar event payload.', 400);
  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  const nepaliTitle = typeof raw.nepaliTitle === 'string' ? raw.nepaliTitle.trim() : '';
  const description = typeof raw.description === 'string' ? raw.description.trim() : '';
  const category = raw.category as EventCategory;
  const dateIso = raw.dateIso;
  const endDateIso = raw.endDateIso === null || raw.endDateIso === '' ? null : raw.endDateIso;
  const dateBS = typeof raw.dateBS === 'string' ? raw.dateBS.trim() : '';
  const applicableGrade = typeof raw.applicableGrade === 'string' ? raw.applicableGrade : 'All';
  const scope = typeof raw.scope === 'string' ? raw.scope : 'Nationwide';
  const officialSource = typeof raw.officialSource === 'string' ? raw.officialSource.trim() : 'NEB Notes Nepal';
  const verificationStatus = raw.verificationStatus as Verification;
  const sourceUrl = raw.sourceUrl ? sanitizeSafeUrl(raw.sourceUrl, { allowRelative: false }) : '';
  const lastVerifiedDate = typeof raw.lastVerifiedDate === 'string' ? raw.lastVerifiedDate : '';
  const status = raw.status as EventStatus;
  const id = typeof raw.id === 'string' ? raw.id.trim() : '';
  const version = raw.version;

  if (!title || title.length > 160 || nepaliTitle.length > 160 || description.length > 2500 ||
      !CATEGORIES.includes(category) || !validIsoDate(dateIso) ||
      (endDateIso !== null && (!validIsoDate(endDateIso) || endDateIso < dateIso)) ||
      dateBS.length > 80 || (lastVerifiedDate !== '' && !validIsoDate(lastVerifiedDate)) || !GRADES.includes(applicableGrade) || !SCOPES.includes(scope) ||
      !officialSource || officialSource.length > 200 || !VERIFICATION.includes(verificationStatus) ||
      !['draft', 'published', 'archived'].includes(status) ||
      (sourceUrl && (!sourceUrl.startsWith('https://') || sourceUrl.length > 1000))) {
    return fail('Check the title, category, dates, audience, source and publication fields.', 400);
  }
  if (id && (!/^[A-Za-z0-9_-]{6,96}$/.test(id) || !Number.isInteger(version) || Number(version) < 1)) {
    return fail('The event id or current version is invalid.', 400);
  }

  const permission = status === 'draft' ? (id ? 'content.edit' : 'content.create') : 'content.publish';
  const auth = await requireAdminMutation(reauthRequest, permission, {
    primaryOwnerOnly: true,
    auditAction: status === 'published' ? 'managed_calendar_publish' : status === 'archived' ? 'managed_calendar_archive' : 'managed_calendar_save',
    auditTarget: '/api/admin/calendar-events',
  });
  if (!auth.authorized || !auth.uid || !auth.role) return fail(auth.error || 'Forbidden', auth.status, auth.code);
  const db = getAnalyticsDb();
  if (!db) return fail('Calendar storage is unavailable.', 503);

  const now = new Date().toISOString();
  const eventId = id || 'cal_' + crypto.randomUUID().replace(/-/g, '');
  try {
    const previous = id ? await db.prepare('SELECT * FROM managed_calendar_events WHERE id=?1').bind(id).first<CalendarRow>() : null;
    if (id && !previous) return fail('Calendar event not found.', 404);
    if (previous && previous.version !== Number(version)) return fail('This calendar event changed in another session. Reload before saving.', 409, 'VERSION_CONFLICT');
    if (previous && (previous.status === 'published' || previous.status === 'archived') && status === 'draft') {
      const transitionAuth = await requirePermission(req.headers, 'content.publish', {
        primaryOwnerOnly: true,
        auditAction: previous.status === 'published' ? 'managed_calendar_unpublish' : 'managed_calendar_restore',
        auditTarget: '/api/admin/calendar-events',
      });
      if (!transitionAuth.authorized) return fail(transitionAuth.error || 'Publishing permission and recent reauthentication are required to restore this event as a draft.', transitionAuth.status, transitionAuth.code);
    }
    const nextVersion = (previous?.version || 0) + 1;
    const action = !previous ? 'created' : status === 'published' ? 'published' : status === 'archived' ? 'archived' : 'saved';
    const event = {
      id: eventId, title, nepaliTitle, description, category, dateIso, endDateIso, dateBS, applicableGrade,
      scope, officialSource, sourceUrl: sourceUrl || null, lastVerifiedDate, verificationStatus, status,
      version: nextVersion, createdAt: previous?.created_at || now,
      createdBy: previous?.created_by_email || auth.email || auth.uid,
      updatedAt: now, updatedBy: auth.email || auth.uid,
      publishedAt: status === 'published' ? (previous?.published_at || now) : null,
    };
    const snapshot = JSON.stringify(event);
    let results;
    if (previous) {
      results = await db.batch([
        db.prepare(
          'UPDATE managed_calendar_events SET title=?1,nepali_title=?2,description=?3,category=?4,date_iso=?5,end_date_iso=?6,date_bs=?7,applicable_grade=?8,scope=?9,official_source=?10,source_url=?11,verification_status=?12,last_verified_date=?13,status=?14,version=version+1,updated_by_uid=?15,updated_by_email=?16,updated_at=?17,published_at=?18 WHERE id=?19 AND version=?20'
        ).bind(title, nepaliTitle, description, category, dateIso, endDateIso, dateBS, applicableGrade, scope, officialSource, sourceUrl || null, verificationStatus, lastVerifiedDate, status, auth.uid, auth.email || null, now, event.publishedAt, eventId, Number(version)),
        db.prepare(
          'INSERT INTO managed_calendar_event_history(event_id,version,action,snapshot_json,actor_uid,actor_email,created_at) SELECT ?1,?2,?3,?4,?5,?6,?7 WHERE EXISTS(SELECT 1 FROM managed_calendar_events WHERE id=?1 AND version=?2)'
        ).bind(eventId, nextVersion, action, snapshot, auth.uid, auth.email || null, now),
      ]);
      if ((results[0]?.meta as { changes?: number } | undefined)?.changes !== 1) return fail('Calendar event changed during save. Reload and retry.', 409, 'VERSION_CONFLICT');
    } else {
      results = await db.batch([
        db.prepare(
          'INSERT INTO managed_calendar_events(id,title,nepali_title,description,category,date_iso,end_date_iso,date_bs,applicable_grade,scope,official_source,source_url,verification_status,last_verified_date,status,version,created_by_uid,created_by_email,updated_by_uid,updated_by_email,created_at,updated_at,published_at) VALUES(?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15,1,?16,?17,?16,?17,?18,?18,?19)'
        ).bind(eventId, title, nepaliTitle, description, category, dateIso, endDateIso, dateBS, applicableGrade, scope, officialSource, sourceUrl || null, verificationStatus, lastVerifiedDate, status, auth.uid, auth.email || null, now, event.publishedAt),
        db.prepare(
          'INSERT INTO managed_calendar_event_history(event_id,version,action,snapshot_json,actor_uid,actor_email,created_at) VALUES(?1,1,?2,?3,?4,?5,?6)'
        ).bind(eventId, action, snapshot, auth.uid, auth.email || null, now),
      ]);
    }
    if (results.some((result) => !result.success)) throw new Error('Calendar event transaction failed.');
    await logSecurityAudit({
      actorUid: auth.uid, actorRole: auth.role, action: 'managed_calendar_' + action,
      targetResource: 'managed_calendar_events/' + eventId, result: 'success', ip,
      context: { category, dateIso, status, version: nextVersion },
    });
    await recordAdminActivity({
      sourceTool: 'admin-portal',
      actorUid: auth.uid,
      actorLabel: auth.email || auth.uid,
      actionType: `calendar_${action}`,
      description: `Calendar event "${title}" (${dateIso}, ${status})`,
      changedPaths: [`d1://managed_calendar_events/${eventId}`],
      recordId: eventId,
      recordType: 'calendar_event',
      publicationStatus: status,
    });
    return NextResponse.json({ event }, { headers: HEADERS });
  } catch (error) {
    const diagnostic = adminStorageDiagnostic(error, 'Calendar');
    return fail(diagnostic.error, 503, diagnostic.code);
  }
}
