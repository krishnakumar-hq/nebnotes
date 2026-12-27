import type { D1DatabaseLike } from './analytics/types';

/** Read one D1-backed settings group while retaining safe application defaults. */
export async function readPlatformSettingsGroup<T extends Record<string, unknown>>(db: D1DatabaseLike | null, key: string, defaults: T): Promise<T> {
  const fallback = { ...defaults };
  if (!db) return fallback;
  try {
    const row = await db.prepare('SELECT value_json FROM platform_settings WHERE setting_key = ?1 LIMIT 1').bind(key).first<{ value_json?: string | null }>();
    if (!row?.value_json) return fallback;
    const parsed: unknown = JSON.parse(row.value_json);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return fallback;
    return { ...fallback, ...(parsed as Record<string, unknown>) } as T;
  } catch {
    // Migration 0017 is optional in isolated local/preview environments.
    return fallback;
  }
}
