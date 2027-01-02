const PRODUCTION_HOST = 'nebnotes.pages.dev';
const PREVIEW_HOST = 'nebnotes-preview.thisiskrishnashah.workers.dev';

/**
 * Escapes HTML special characters to prevent XSS in HTML rendering contexts.
 */
export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Validates and normalizes internal returnUrl parameters to prevent Open Redirects.
 * Only permits same-origin relative paths starting with a single '/'.
 */
export function sanitizeReturnUrl(raw: unknown, fallback = '/profile'): string {
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 512) return fallback;
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.startsWith('/\\')) {
    return fallback;
  }
  if (/[\x00-\x1f\x7f\\]/.test(trimmed)) {
    return fallback;
  }
  // Check URL-decoded representation against scheme/host injection (e.g. /%2f/evil.com)
  try {
    const decoded = decodeURIComponent(trimmed);
    if (decoded.startsWith('//') || decoded.startsWith('/\\') || decoded.includes('\\')) {
      return fallback;
    }
    const parsed = new URL(trimmed, 'https://nebnotes.local');
    if (parsed.origin !== 'https://nebnotes.local') {
      return fallback;
    }
    if (!parsed.pathname.startsWith('/') || parsed.pathname.startsWith('//')) {
      return fallback;
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return fallback;
  }
}

/**
 * Validates user-supplied or stored URLs for safe navigation/href usage.
 * Rejects javascript:, data:, vbscript:, file:, and protocol-relative // URLs.
 */
export function sanitizeSafeUrl(
  raw: unknown,
  options: { allowRelative?: boolean } = {}
): string | null {
  if (typeof raw !== 'string') return null;
  // Check the original value before trimming; trim() would otherwise erase
  // leading/trailing newlines and tabs before the control-character guard.
  if (/[\x00-\x1f\x7f]/.test(raw)) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 2048) return null;

  if (options.allowRelative && trimmed.startsWith('/')) {
    if (trimmed.startsWith('//') || trimmed.startsWith('/\\') || trimmed.includes('\\')) {
      return null;
    }
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}


/**
 * Restricts published calendar source links to same-site paths or HTTPS pages.
 * This is repeated at render time because legacy D1 rows may predate the
 * stricter Admin write validator. Protocol-relative and credential URLs are
 * deliberately rejected to prevent external-host navigation and phishing.
 */
export function sanitizeCalendarSourceUrl(
  raw: unknown
): { href: string; external: boolean } | null {
  const safe = sanitizeSafeUrl(raw, { allowRelative: true });
  if (!safe) return null;
  if (safe.startsWith('/')) return { href: safe, external: false };

  try {
    const parsed = new URL(safe);
    if (parsed.protocol !== 'https:' || !parsed.hostname || parsed.username || parsed.password) {
      return null;
    }
    return { href: parsed.toString(), external: true };
  } catch {
    return null;
  }
}

/**
 * Validates a profile image URL before it is placed in an HTML image src.
 * Stored/remote images must use HTTPS. Blob URLs are accepted only for the
 * short-lived preview URLs created locally from a validated File object.
 */
export function sanitizeProfileImageSrc(
  raw: unknown,
  allowBlobPreview = false
): string | null {
  if (typeof raw !== 'string') return null;
  const candidate = raw.trim();
  if (!candidate || candidate.length > 4096 || /[\x00-\x1f\x7f]/.test(candidate)) {
    return null;
  }

  try {
    // Absolute URLs are parsed without a base so relative input cannot be
    // mistaken for an external HTTPS URL.
    let parsed: URL;
    try {
      parsed = new URL(candidate);
    } catch {
      const relative = new URL(candidate, 'https://nebnotes.invalid');
      const pathSegments = relative.pathname.split('/');
      if (
        relative.origin === 'https://nebnotes.invalid' &&
        pathSegments[1] === 'api' &&
        pathSegments[2] === 'profile-picture'
      ) {
        return `${relative.pathname}${relative.search}`;
      }
      return null;
    }

    if (parsed.username || parsed.password || parsed.port) return null;
    if (parsed.protocol === 'blob:' && allowBlobPreview && parsed.origin !== 'null') {
      return candidate;
    }
    if (parsed.protocol === 'https:') return parsed.toString();
    return null;
  } catch {
    return null;
  }
}

/**
 * Read the client address injected by Cloudflare at the trusted edge.
 * Never fall back to X-Forwarded-For or X-Real-IP: those values may be
 * supplied by the HTTP client and are not a trustworthy rate-limit identity.
 */
export function getClientIp(headers: Headers): string {
  const cfIp = headers.get('cf-connecting-ip')?.trim();
  if (cfIp && cfIp.length <= 64 && /^[0-9a-fA-F:.]+$/.test(cfIp)) return cfIp;
  return 'unknown-client';
}

/**
 * Checks if a browser Origin header belongs to an authorized NEB Notes Nepal origin.
 */
export function isAllowedCorsOrigin(
  origin: string | null,
  nodeEnv: string | undefined = process.env.NODE_ENV
): string | null {
  if (!origin) return null;
  try {
    const parsed = new URL(origin);
    const host = parsed.hostname.toLowerCase();
    if (
      parsed.protocol === 'https:' &&
      (
        host === PRODUCTION_HOST ||
        host === PREVIEW_HOST ||
        /^[a-z0-9-]+\.nebnotes\.pages\.dev$/.test(host)
      )
    ) {
      return parsed.origin;
    }
    if (
      nodeEnv !== 'production' &&
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      (host === 'localhost' || host === '127.0.0.1')
    ) {
      return parsed.origin;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Bounded in-memory sliding-window rate limiter safe for Edge isolates.
 */
export class BoundedRateLimiter {
  private readonly store = new Map<string, number[]>();
  private readonly windowMs: number;
  private readonly maxRequests: number;
  private readonly maxKeys: number;

  constructor(windowMs: number, maxRequests: number, maxKeys = 5000) {
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;
    this.maxKeys = maxKeys;
  }

  public check(key: string, now = Date.now()): boolean {
    const existing = this.store.get(key) || [];
    const valid = existing.filter((ts) => now - ts < this.windowMs);

    if (valid.length >= this.maxRequests) {
      this.store.set(key, valid);
      return false;
    }

    valid.push(now);
    // Evict oldest / expired entries when reaching capacity to avoid unbounded memory growth
    if (!this.store.has(key) && this.store.size >= this.maxKeys) {
      this.store.forEach((timestamps, k) => {
        if (this.store.size < this.maxKeys) return;
        const fresh = timestamps.filter((ts) => now - ts < this.windowMs);
        if (fresh.length === 0) {
          this.store.delete(k);
        }
      });
      if (this.store.size >= this.maxKeys) {
        const oldestKey = this.store.keys().next().value;
        if (oldestKey !== undefined) this.store.delete(oldestKey);
      }
    }

    this.store.set(key, valid);
    return true;
  }
}
