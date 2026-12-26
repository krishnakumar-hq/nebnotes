import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsDb } from '../../../../lib/analytics/d1Client';
import { logSecurityAudit, requirePermission } from '../../../../lib/rbacServer';
import { sha256Hex } from '../../../../lib/adminReauth';
import { BoundedRateLimiter, getClientIp } from '../../../../lib/securityUtils';

const limiter = new BoundedRateLimiter(60_000, 30);
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' };

const DEFAULT_SETTINGS: Record<string, { category: string; value: Record<string, unknown> }> = {
  general: {
    category: 'general',
    value: {
      platformName: 'NEB Notes Nepal',
      supportEmail: 'support@nebnotes.np',
      maintenanceMode: false,
    },
  },
  regional: {
    category: 'regional',
    value: {
      timezone: 'Asia/Kathmandu',
      calendarSystem: 'dual-bs-ad',
      locale: 'en-NP',
    },
  },
  workflow: {
    category: 'workflow',
    value: {
      requireEditorialReview: true,
      defaultSortOrder: 'newest-first',
      preserveArchivedVersions: true,
    },
  },
  security: {
    category: 'security',
    value: {
      requireCurrentPasswordPerMutation: true,
      allowGoogleOnlyMutations: false,
      reauthProofTtlSeconds: 120,
    },
  },
};

export async function GET(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });

  const auth = await requirePermission(req.headers, 'settings.manage', {
    primaryOwnerOnly: true,
    auditAction: 'platform_settings_read',
    auditTarget: '/api/admin/settings',
  });
  if (!auth.authorized) return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: HEADERS });

  const db = getAnalyticsDb();
  const merged = structuredClone(DEFAULT_SETTINGS);

  let platformSettingsAvailable = false;
  if (db) {
    try {
      const rows = await db
        .prepare('SELECT setting_key, category, value_json, updated_at, updated_by_email FROM platform_settings')
        .all<{ setting_key: string; category: string; value_json: string; updated_at: string; updated_by_email: string | null }>();
      if (!rows.success) throw new Error('Platform settings query did not complete successfully.');
      platformSettingsAvailable = true;
      for (const row of rows.results ?? []) {
        try {
          const parsed = JSON.parse(row.value_json) as Record<string, unknown>;
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            merged[row.setting_key] = { category: row.category, value: parsed };
          }
        } catch {
          // Ignore malformed JSON
        }
      }
    } catch {
      // Migration 0017 optional fallback to defaults
    }
  }

  return NextResponse.json(
    {
      settings: merged,
      integrations: {
        firebaseProjectId: 'nebnotes-nepal',
        d1AnalyticsBinding: Boolean(db),
        platformSettingsAvailable,
        mediaStorageEngine: 'Cloudflare D1 (MEDIA_DB)',
      },
    },
    { headers: HEADERS }
  );
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  if (!limiter.check(ip)) return NextResponse.json({ error: 'Too many requests.' }, { status: 429, headers: HEADERS });

  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const key = typeof raw?.key === 'string' ? raw.key.trim() : '';
  const value = raw?.value;
  if (!raw || Array.isArray(raw) || !key || !Object.prototype.hasOwnProperty.call(DEFAULT_SETTINGS, key) ||
      !value || typeof value !== 'object' || Array.isArray(value)) {
    return NextResponse.json({ error: 'A valid settings key and object payload are required.' }, { status: 400, headers: HEADERS });
  }

  const settingsValue = value as Record<string, unknown>;
  if (key === 'general' && Object.prototype.hasOwnProperty.call(settingsValue, 'maintenanceMode') &&
      typeof settingsValue.maintenanceMode !== 'boolean') {
    return NextResponse.json({ error: 'maintenanceMode must be a boolean value.' }, { status: 400, headers: HEADERS });
  }

  // Never persist secret-like keys in platform_settings.
  for (const fieldKey of Object.keys(settingsValue)) {
    if (/(secret|token|password|api_?key|credential)/i.test(fieldKey)) {
      return NextResponse.json({ error: 'Secret credentials cannot be stored in platform settings.' }, { status: 400, headers: HEADERS });
    }
  }

  // The proof is tied to the exact key and value being committed, not just a generic settings action.
  const payloadHash = await sha256Hex(JSON.stringify({ key, value: settingsValue }));
  const auth = await requirePermission(req.headers, 'settings.manage', {
    primaryOwnerOnly: true,
    requireReauth: true,
    requireReauthProof: true,
    reauthBinding: {
      action: 'platform_settings_update',
      resourceType: 'platform_settings',
      resourceId: key,
      payloadHash,
    },
    auditAction: 'platform_settings_update',
    auditTarget: '/api/admin/settings',
  });
  if (!auth.authorized || !auth.uid || !auth.role) {
    return NextResponse.json({ error: auth.error || 'Forbidden', code: auth.code }, { status: auth.status, headers: HEADERS });
  }

  const db = getAnalyticsDb();
  if (!db) return NextResponse.json({ error: 'Database unavailable.' }, { status: 503, headers: HEADERS });

  const now = new Date().toISOString();
  try {
    await db
      .prepare(
        'INSERT INTO platform_settings(setting_key, category, value_json, updated_by_uid, updated_by_email, updated_at) ' +
        'VALUES(?1, ?2, ?3, ?4, ?5, ?6) ' +
        'ON CONFLICT(setting_key) DO UPDATE SET value_json=excluded.value_json, updated_by_uid=excluded.updated_by_uid, updated_by_email=excluded.updated_by_email, updated_at=excluded.updated_at'
      )
      .bind(key, DEFAULT_SETTINGS[key].category, JSON.stringify(settingsValue), auth.uid, auth.email || null, now)
      .run();

    await logSecurityAudit({
      actorUid: auth.uid,
      actorRole: auth.role,
      action: 'platform_settings_update',
      targetResource: key,
      result: 'success',
      context: key === 'general' ? { maintenanceMode: settingsValue.maintenanceMode === true } : undefined,
      ip,
    });
    return NextResponse.json({ ok: true, key, updatedAt: now }, { headers: HEADERS });
  } catch {
    return NextResponse.json({ error: 'Failed to save platform settings.' }, { status: 503, headers: HEADERS });
  }
}
