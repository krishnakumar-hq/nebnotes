import { getCloudflareEnv } from './cloudflareContext';

/**
 * Reads an environment variable or Cloudflare Worker secret/binding
 * consistently across Edge Runtime and Node.js local/test environments.
 */
export function readEnvVar(name: string): string | undefined {
  try {
    const val = getCloudflareEnv()?.[name];
    if (typeof val === 'string' && val.trim().length > 0) {
      return val;
    }
  } catch {
    // Ignore when Cloudflare request context is unavailable
  }

  if (typeof process !== 'undefined' && process.env?.[name]) {
    return process.env[name];
  }

  if (typeof globalThis !== 'undefined') {
    const gVal = (globalThis as unknown as Record<string, unknown>)[name];
    if (typeof gVal === 'string' && gVal.trim().length > 0) {
      return gVal;
    }
  }

  return undefined;
}
