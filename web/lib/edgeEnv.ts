const CLOUDFLARE_REQUEST_CONTEXT_SYMBOL = Symbol.for('__cloudflare-request-context__');

/**
 * Reads an environment variable or Cloudflare Pages encrypted secret/binding
 * consistently across Edge Runtime and Node.js local/test environments.
 */
export function readEnvVar(name: string): string | undefined {
  try {
    const ctx = (globalThis as unknown as Record<symbol, { env?: Record<string, unknown> } | undefined>)[
      CLOUDFLARE_REQUEST_CONTEXT_SYMBOL
    ];
    const val = ctx?.env?.[name];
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
