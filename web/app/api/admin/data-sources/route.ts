import { BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/csitResources';
import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { readEnvVar } from '../../../../lib/edgeEnv';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
import { SUBJECTS, CHAPTERS } from '../../../../../shared/data/curriculum';
import { ALL_BACHELOR_COURSES } from '../../../../../shared/data/bachelors';
import { SERVER_PROTECTED_BACHELOR_RESOURCES } from '../../../../../shared/data/bachelors/serverProtectedResources';
import { getMediaBucket } from '../../../../lib/mediaBucket';


const limiter = new BoundedRateLimiter(60_000, 20);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
type SourceCheck = {
  id: string; source: string; status: 'available' | 'degraded' | 'unavailable';
  detail: string; checkedAt: string; recordCount?: number; latestUpdate?: string | null;
};

function response(error: string, status: number) {
  return NextResponse.json({ error }, { status, headers: HEADERS });
}

function describeD1Failure(error: unknown, operation: string): string {
  const message = error instanceof Error ? error.message : String(error || 'Unknown D1 error');
  const table = message.match(/no such table:\s*[`'"\[]?([\w.-]+)/i)?.[1];
  if (table) return `Missing D1 table "${table}" while checking ${operation}; verify the configured database and its migration status.`;

  const column = message.match(/no such column:\s*[`'"\[]?([\w.-]+)/i)?.[1];
  if (column) return `Missing D1 column "${column}" while checking ${operation}; verify the configured database and its migration status.`;

  if (/permission denied|not authorized|unauthorized/i.test(message)) return `D1 permission denied while checking ${operation}.`;
  if (/network|timeout|timed out|fetch failed|connection reset|connection refused/i.test(message)) return `D1 network or connection failure while checking ${operation}.`;
  return `D1 query failed while checking ${operation}.`;
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return response('Too many verification requests.', 429);
  const auth = await requirePermission(req.headers, 'dashboard.view', {
    primaryOwnerOnly: true,
    auditAction: 'admin_data_sources_check', auditTarget: '/api/admin/data-sources',
  });
  if (!auth.authorized || !auth.uid || !auth.idToken) return response(auth.error || 'Forbidden', auth.status);

  const checks: SourceCheck[] = [];
  const checked = (source: Omit<SourceCheck, 'checkedAt'>) => checks.push({ ...source, checkedAt: new Date().toISOString() });
  checked({ id: 'firebase-auth', source: 'Firebase Authentication', status: 'available', detail: 'Server verified the current Firebase ID token and administrator permission.' });

  const projectId = readEnvVar('NEXT_PUBLIC_FIREBASE_PROJECT_ID') || 'nebnotes-nepal';
  const firestoreBase = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents`;
  const headers = { Authorization: `Bearer ${auth.idToken}`, 'Content-Type': 'application/json' };
  const timeout = (ms = 5000) => AbortSignal.timeout(ms);

  try {
    const profileRes = await fetch(`${firestoreBase}/users/${encodeURIComponent(auth.uid)}`, { headers, signal: timeout() });
    checked({ id: 'firestore-profile', source: 'Firebase Firestore', status: profileRes.ok ? 'available' : profileRes.status === 404 ? 'degraded' : 'unavailable', detail: profileRes.ok ? 'Authenticated profile document read succeeded.' : profileRes.status === 404 ? 'Firestore responded; no profile document exists for this UID.' : `Profile read failed with HTTP ${profileRes.status}.` });
  } catch {
    checked({ id: 'firestore-profile', source: 'Firebase Firestore', status: 'unavailable', detail: 'Authenticated profile read timed out or failed.' });
  }

  try {
    const queryRes = await fetch(`${firestoreBase}:runQuery`, {
      method: 'POST', headers, signal: timeout(),
      body: JSON.stringify({ structuredQuery: {
        from: [{ collectionId: 'bachelor_content' }],
        where: { compositeFilter: { op: 'AND', filters: [
          { fieldFilter: { field: { fieldPath: 'status' }, op: 'EQUAL', value: { stringValue: 'published' } } },
          { fieldFilter: { field: { fieldPath: 'unitNumber' }, op: 'EQUAL', value: { integerValue: '1' } } },
        ] } }, limit: 1,
      } }),
    });
    checked({ id: 'firestore-csit', source: 'Firestore CSIT catalogue', status: queryRes.ok ? 'available' : 'unavailable', detail: queryRes.ok ? 'Public published Unit 1 query succeeded; protected course documents are not returned by this check.' : `CSIT resource query failed with HTTP ${queryRes.status}.` });
  } catch {
    checked({ id: 'firestore-csit', source: 'Firestore CSIT catalogue', status: 'unavailable', detail: 'CSIT resource query timed out or failed.' });
  }

  const bucket = readEnvVar('NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET');
  if (!bucket) {
    checked({ id:'firebase-storage', source:'Firebase Storage', status:'unavailable', detail:'No storage bucket is configured in the runtime environment; the project bucket must be confirmed from authorized Firebase project metadata.' });
  } else try {
    const storageUrl = new URL(`https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(bucket)}/o`);
    storageUrl.searchParams.set('prefix', 'bachelors/protected/');
    storageUrl.searchParams.set('maxResults', '1');
    const storageRes = await fetch(storageUrl, { headers: { Authorization: `Firebase ${auth.idToken}` }, signal: timeout() });
    checked({ id: 'firebase-storage', source: 'Firebase Storage', status: storageRes.ok ? 'degraded' : 'unavailable', detail: storageRes.ok ? `Configured bucket ${bucket}: authenticated list permission for the protected namespace succeeded. This does not confirm the project's canonical bucket or prove an object download permission; verify the bucket in Firebase project metadata and test a known protected object.` : `Configured bucket ${bucket} protected namespace list check failed with HTTP ${storageRes.status}. Verify the actual project bucket before changing configuration.` });
  } catch {
    checked({ id: 'firebase-storage', source: 'Firebase Storage', status: 'unavailable', detail: `Configured bucket ${bucket} protected namespace list check timed out or failed; project bucket identity remains unverified.` });
  }

  const mediaStorage = getMediaBucket();
  let mediaDetail = 'MEDIA_DB binding is unavailable. Create nebnotes-media-prod / nebnotes-media-preview and bind as MEDIA_DB.';
  let mediaStatus: 'available' | 'unavailable' = 'unavailable';
  if (mediaStorage) {
    try {
      const quota = await mediaStorage.getQuotaSummary();
      mediaStatus = 'available';
      mediaDetail = `D1 binary media storage (MEDIA_DB) is active: ${Math.round(quota.usedBytes / (1024 * 1024))} MiB used of ${Math.round(quota.quotaBytes / (1024 * 1024))} MiB free-tier cap.`;
    } catch (error) {
      mediaDetail = describeD1Failure(error, 'media storage quota/schema');
    }
  }
  checked({
    id: 'school-media-storage',
    source: 'Cloudflare D1 media storage',
    status: mediaStatus,
    detail: mediaDetail,
  });

  const db = getAnalyticsDb();
  let trackedStudents = 0;
  let submissions = 0;
  let managedContent = 0;
  let auditEvents = 0;
  let adminAuthEvents = 0;
  let latestContentUpdate: string | null = null;
  let schoolDrafts = 0;
  let schoolPublished = 0;
  let schoolUnpublished = 0;
  let schoolHistory = 0;
  if (!db) {
    checked({ id: 'cloudflare-d1', source: 'Cloudflare D1', status: 'unavailable', detail: 'ANALYTICS_DB binding is unavailable.' });
  } else {
    try {
      await db.prepare('SELECT 1 AS connected').first<{ connected: number }>();
      checked({ id: 'cloudflare-d1', source: 'Cloudflare D1', status: 'available', detail: 'D1 connection check succeeded.' });
    } catch (error) {
      checked({ id: 'cloudflare-d1', source: 'Cloudflare D1', status: 'unavailable', detail: describeD1Failure(error, 'connection') });
    }
    try {
      const row = await db.prepare('SELECT COUNT(*) AS count FROM analytics_users WHERE deleted_at IS NULL').first<{ count: number }>();
      trackedStudents = row?.count || 0;
      checked({ id: 'student-records', source: 'D1 tracked student analytics', status: 'available', detail: 'Tracked analytics records are readable; this is not a count of every Firebase Auth account.', recordCount: trackedStudents });
    } catch (error) {
      checked({ id: 'student-records', source: 'D1 tracked student analytics', status: 'unavailable', detail: describeD1Failure(error, 'tracked student analytics') });
    }
    try {
      const row = await db.prepare('SELECT COUNT(*) AS count FROM content_submissions').first<{ count: number }>();
      submissions = row?.count || 0;
      checked({ id: 'editorial-records', source: 'D1 editorial submissions', status: 'available', detail: 'Editorial queue is readable.', recordCount: submissions });
    } catch (error) {
      checked({ id: 'editorial-records', source: 'D1 editorial submissions', status: 'unavailable', detail: describeD1Failure(error, 'editorial submissions') });
    }
    try {
      const row = await db.prepare("SELECT COUNT(*) AS count, MAX(updated_at) AS latest, SUM(CASE WHEN status='draft' THEN 1 ELSE 0 END) AS drafts, SUM(CASE WHEN status='published' THEN 1 ELSE 0 END) AS published, SUM(CASE WHEN status='unpublished' THEN 1 ELSE 0 END) AS unpublished FROM managed_site_content").first<{ count: number; latest: string | null; drafts: number; published: number; unpublished: number }>();
      managedContent = row?.count || 0; schoolDrafts = row?.drafts || 0; schoolPublished = row?.published || 0; schoolUnpublished = row?.unpublished || 0;
      const history = await db.prepare('SELECT COUNT(*) AS count FROM managed_site_content_history').first<{ count: number }>();
      schoolHistory = history?.count || 0;
      latestContentUpdate = row?.latest || null;
      checked({ id: 'school-published-content', source: 'D1 managed school content', status: 'available', detail: 'Persistent content table is readable.', recordCount: managedContent, latestUpdate: latestContentUpdate });
    } catch (error) {
      checked({ id: 'school-published-content', source: 'D1 managed school content', status: 'unavailable', detail: describeD1Failure(error, 'managed school content and history') });
    }
    try {
      const row = await db.prepare('SELECT COUNT(*) AS count, MAX(updated_at) AS latest FROM managed_bachelor_content').first<{count:number;latest:string|null}>();
      checked({ id:'csit-managed-content', source:'D1 managed CSIT content', status:'available', detail:'Separate CSIT content and versioned records are readable.', recordCount:row?.count || 0, latestUpdate:row?.latest || null });
    } catch (error) {
      checked({ id:'csit-managed-content', source:'D1 managed CSIT content', status:'unavailable', detail:describeD1Failure(error, 'managed CSIT content') });
    }
    try {
      const row = await db.prepare('SELECT COUNT(*) AS count FROM security_audit_logs').first<{ count: number }>();
      auditEvents = row?.count || 0;
      checked({ id: 'admin-audit-logs', source: 'D1 administration logs', status: 'available', detail: 'Security audit log table is readable.', recordCount: auditEvents });
    } catch (error) {
      checked({ id: 'admin-audit-logs', source: 'D1 administration logs', status: 'unavailable', detail: describeD1Failure(error, 'security audit logs') });
    }
    try {
      const row = await db.prepare("SELECT COUNT(*) AS count FROM admin_auth_events WHERE created_at >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-90 days')").first<{ count: number }>();
      adminAuthEvents = row?.count || 0;
      checked({ id: 'admin-auth-events', source: 'D1 administrator authentication audit', status: 'available', detail: 'Hashed sign-in events are readable within the configured 90-day retention window.', recordCount: adminAuthEvents });
    } catch (error) {
      checked({ id: 'admin-auth-events', source: 'D1 administrator authentication audit', status: 'unavailable', detail: describeD1Failure(error, 'administrator authentication audit') });
    }
  }

  checked({
    id: 'school-curriculum',
    source: 'Build-time curriculum registries',
    status: 'available',
    detail: `Static curriculum registry is bundled in this deployment: ${SUBJECTS.length} subjects and ${CHAPTERS.length} chapters.`,
    recordCount: SUBJECTS.length + CHAPTERS.length,
  });
  checked({
    id: 'bachelors-static',
    source: "Bachelor's CSIT registry",
    status: 'available',
    detail: `Static catalogue is bundled: ${ALL_BACHELOR_COURSES.length} courses, ${BACHELOR_RESOURCES.length} public resources and ${SERVER_PROTECTED_BACHELOR_RESOURCES.length} server-protected resources.`,
    recordCount: ALL_BACHELOR_COURSES.length + BACHELOR_RESOURCES.length + SERVER_PROTECTED_BACHELOR_RESOURCES.length,
  });

  let lastSuccessfulVerificationAt: string | null = null;
  const checkedAt = new Date().toISOString();
  if (db) {
    try {
      const previous = await db.prepare(
        'SELECT last_successful_at FROM admin_data_source_verifications WHERE id=1'
      ).first<{ last_successful_at: string | null }>();
      const allSourcesAvailable = checks.every((item) => item.status === 'available');
      lastSuccessfulVerificationAt = allSourcesAvailable ? checkedAt : previous?.last_successful_at || null;
      await db.prepare(
        `INSERT INTO admin_data_source_verifications(id,last_successful_at,last_checked_at,last_status_json)
         VALUES(1,?1,?2,?3)
         ON CONFLICT(id) DO UPDATE SET
           last_successful_at=COALESCE(excluded.last_successful_at,admin_data_source_verifications.last_successful_at),
           last_checked_at=excluded.last_checked_at,last_status_json=excluded.last_status_json`
      ).bind(allSourcesAvailable ? checkedAt : null, checkedAt, JSON.stringify(checks)).run();
      checked({ id: 'verification-history', source: 'D1 verification history', status: 'available', detail: 'Server check outcomes and the last fully successful verification are persisted.' });
    } catch (error) {
      checked({ id: 'verification-history', source: 'D1 verification history', status: 'unavailable', detail: describeD1Failure(error, 'verification history') });
      lastSuccessfulVerificationAt = null;
    }
  } else {
    checked({ id: 'verification-history', source: 'D1 verification history', status: 'unavailable', detail: 'No D1 connection is available to retrieve or persist verification history.' });
  }
  const failures = checks.filter((item) => item.status !== 'available');
  await logSecurityAudit({ actorUid: auth.uid, actorRole: auth.role || 'UNKNOWN', action: 'admin_data_sources_checked', targetResource: '/api/admin/data-sources', result: failures.length ? 'error' : 'success', context: { sourcesChecked: checks.length, failures: failures.map((item) => item.id) }, ip });
  return NextResponse.json({
    verificationStatus: failures.length ? 'degraded' : 'available',
    lastSuccessfulVerificationAt,
    checkedAt,
    checks,
    pendingChanges: { managedContentDrafts: schoolDrafts, editorialSubmissions: submissions },
    latestManagedContentUpdate: latestContentUpdate,
    recordSummary: { trackedStudents, editorialSubmissions: submissions, managedContent, managedContentDrafts: schoolDrafts, managedContentPublished: schoolPublished, managedContentUnpublished: schoolUnpublished, managedContentHistory: schoolHistory, auditEvents, adminAuthEvents },
  }, { headers: HEADERS });
}
