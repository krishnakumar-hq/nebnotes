import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { readPlatformSettingsGroup } from '../../../../lib/platformSettings';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { sha256Hex } from '../../../../lib/adminReauth';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';
const limiter = new BoundedRateLimiter(60_000, 30);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };
const DEFAULT_SETTINGS: Record<string, { category: string; value: Record<string, unknown> }> = {
  general: { category: 'general', value: { platformName: 'NEB Notes Nepal', supportEmail: 'nebnotes1@gmail.com', maintenanceMode: false } },
  regional: { category: 'regional', value: { timezone: 'Asia/Kathmandu', calendarSystem: 'dual-bs-ad', locale: 'en-NP' } },
  workflow: { category: 'workflow', value: { requireEditorialReview: true, defaultSortOrder: 'newest-first', preserveArchivedVersions: true } },
  security: { category: 'security', value: { requireCurrentPasswordPerMutation: true, allowGoogleOnlyMutations: false, reauthProofTtlSeconds: 120 } },
};
const ALLOWED_FIELDS: Record<string, readonly string[]> = { general: ['platformName', 'supportEmail', 'maintenanceMode'], workflow: ['defaultSortOrder'] };
export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers); if (!limiter.check(ip)) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });
  const auth = await requirePermission(req.headers, 'settings.manage', { primaryOwnerOnly: true, auditAction: 'platform_settings_read', auditTarget: '/api/admin/settings' });
  if (!auth.authorized) return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: HEADERS });
  const db = getAnalyticsDb(); const merged = structuredClone(DEFAULT_SETTINGS); let platformSettingsAvailable = false;
  if (db) { try {
    const rows = await db.prepare('SELECT setting_key,category,value_json FROM platform_settings').all<{ setting_key: string; category: string; value_json: string }>();
    if (!rows.success) throw new Error('Settings query failed.'); platformSettingsAvailable = true;
    for (const row of rows.results || []) { const defaults = DEFAULT_SETTINGS[row.setting_key]; if (!defaults) continue; try { const parsed: unknown = JSON.parse(row.value_json); if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) merged[row.setting_key] = { category: defaults.category, value: { ...defaults.value, ...(parsed as Record<string, unknown>) } }; } catch { /* Ignore malformed settings JSON. */ } }
  } catch { platformSettingsAvailable = false; } }
  return NextResponse.json({ settings: merged, integrations: { firebaseProjectId: 'nebnotes-nepal', d1AnalyticsBinding: Boolean(db), platformSettingsAvailable, mediaStorageEngine: 'Cloudflare D1 (MEDIA_DB)' } }, { headers: HEADERS });
}
export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers); if (!limiter.check(ip)) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });
  const raw = await req.json().catch(() => null) as Record<string, unknown> | null;
  const key = typeof raw?.key === 'string' ? raw.key.trim() : ''; const incoming = raw?.value;
  if (!raw || Array.isArray(raw) || !key || !Object.prototype.hasOwnProperty.call(ALLOWED_FIELDS, key) || !incoming || typeof incoming !== 'object' || Array.isArray(incoming)) return NextResponse.json({ error: 'A supported settings group and object payload are required.' }, { status: 400, headers: HEADERS });
  const patch = { ...(incoming as Record<string, unknown>) }; const allowed = ALLOWED_FIELDS[key]; const fields = Object.keys(patch);
  if (!fields.length || fields.some((field) => !allowed.includes(field))) return NextResponse.json({ error: 'This settings update contains unsupported or empty fields.' }, { status: 400, headers: HEADERS });
  if (key === 'general') {
    if (Object.prototype.hasOwnProperty.call(patch, 'platformName')) { if (typeof patch.platformName !== 'string' || patch.platformName.trim().length < 3 || patch.platformName.trim().length > 80) return NextResponse.json({ error: 'Platform name must be between 3 and 80 characters.' }, { status: 400, headers: HEADERS }); patch.platformName = patch.platformName.trim(); }
    if (Object.prototype.hasOwnProperty.call(patch, 'supportEmail')) { if (typeof patch.supportEmail !== 'string' || patch.supportEmail.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patch.supportEmail.trim())) return NextResponse.json({ error: 'A valid support recipient email address is required.' }, { status: 400, headers: HEADERS }); patch.supportEmail = patch.supportEmail.trim().toLowerCase(); }
    if (Object.prototype.hasOwnProperty.call(patch, 'maintenanceMode') && typeof patch.maintenanceMode !== 'boolean') return NextResponse.json({ error: 'maintenanceMode must be a boolean value.' }, { status: 400, headers: HEADERS });
  } else if (key === 'workflow' && patch.defaultSortOrder !== 'newest-first' && patch.defaultSortOrder !== 'oldest-first') return NextResponse.json({ error: 'defaultSortOrder must be newest-first or oldest-first.' }, { status: 400, headers: HEADERS });
  const payloadHash = await sha256Hex(JSON.stringify({ key, value: patch }));
  const auth = await requirePermission(req.headers, 'settings.manage', { primaryOwnerOnly: true, requireReauth: true, requireReauthProof: true, reauthBinding: { action: 'platform_settings_update', resourceType: 'platform_settings', resourceId: key, payloadHash }, auditAction: 'platform_settings_update', auditTarget: '/api/admin/settings' });
  if (!auth.authorized || !auth.uid || !auth.role) return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: HEADERS });
  const db = getAnalyticsDb(); if (!db) return NextResponse.json({ error: 'Database unavailable.' }, { status: 503, headers: HEADERS });
  const now = new Date().toISOString();
  try {
    const current = await readPlatformSettingsGroup(db, key, DEFAULT_SETTINGS[key].value); const merged = { ...current, ...patch };
    await db.prepare('INSERT INTO platform_settings(setting_key,category,value_json,updated_by_uid,updated_by_email,updated_at) VALUES(?1,?2,?3,?4,?5,?6) ON CONFLICT(setting_key) DO UPDATE SET value_json=excluded.value_json,updated_by_uid=excluded.updated_by_uid,updated_by_email=excluded.updated_by_email,updated_at=excluded.updated_at').bind(key, DEFAULT_SETTINGS[key].category, JSON.stringify(merged), auth.uid, auth.email || null, now).run();
    await logSecurityAudit({ actorUid: auth.uid, actorRole: auth.role, action: 'platform_settings_update', targetResource: key, result: 'success', context: { updatedFields: fields }, ip });
    return NextResponse.json({ ok: true, key, updatedAt: now }, { headers: HEADERS });
  } catch { return NextResponse.json({ error: 'Failed to save platform settings.' }, { status: 503, headers: HEADERS }); }
}
