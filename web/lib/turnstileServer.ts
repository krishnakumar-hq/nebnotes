export const ALLOWED_TURNSTILE_ACTIONS = ['login', 'register', 'forgot-password', 'contact'] as const;
export type TurnstileAction = (typeof ALLOWED_TURNSTILE_ACTIONS)[number];

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const SITEVERIFY_TIMEOUT_MS = 10000;
const PRODUCTION_HOST = 'nebnotes.pages.dev';

export interface VerifyTurnstileParams {
  token: unknown;
  action?: unknown;
  clientIp?: string | null;
  requestHost?: string | null;
  secretKey?: string;
  allowedHostnamesEnv?: string;
  appUrlEnv?: string;
  nodeEnv?: string;
  fetchImpl?: typeof fetch;
}

export interface VerifyTurnstileResult {
  success: boolean;
  status: number;
  error?: string;
  errorCodes?: string[];
}

interface SiteverifyOutcome {
  success: boolean;
  hostname?: string;
  action?: string;
  'error-codes'?: unknown[];
  metadata?: {
    result_with_testing_key?: boolean;
  };
}

export function normalizeHostname(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const first = raw.split(',')[0]?.trim().toLowerCase() || '';
  if (!first) return '';
  // Strip port if present (e.g., localhost:3000 -> localhost)
  const withoutPort = first.replace(/:\d+$/, '');
  return withoutPort;
}

function buildAllowedHostnames(
  allowedHostnamesEnv?: string,
  appUrlEnv?: string,
  nodeEnv?: string
): Set<string> {
  const allowed = new Set<string>([PRODUCTION_HOST]);

  if (appUrlEnv) {
    try {
      const parsed = new URL(appUrlEnv);
      const appHost = normalizeHostname(parsed.hostname);
      if (appHost) allowed.add(appHost);
    } catch {
      // Ignore malformed NEXT_PUBLIC_APP_URL
    }
  }

  if (allowedHostnamesEnv) {
    for (const entry of allowedHostnamesEnv.split(',')) {
      const h = normalizeHostname(entry);
      if (h) allowed.add(h);
    }
  }

  if (nodeEnv !== 'production') {
    allowed.add('localhost');
    allowed.add('127.0.0.1');
  }

  return allowed;
}

function isPreviewHostname(hostname: string): boolean {
  return /^[a-z0-9-]+\.nebnotes\.pages\.dev$/.test(hostname);
}

function isValidAction(action: unknown): action is TurnstileAction {
  return (
    typeof action === 'string' &&
    (ALLOWED_TURNSTILE_ACTIONS as readonly string[]).includes(action)
  );
}

/**
 * Verifies a Cloudflare Turnstile token against Cloudflare's Siteverify API.
 * Enforces secret configuration, token format, action matching, and hostname validation.
 */
export async function verifyTurnstileToken({
  token,
  action,
  clientIp,
  requestHost,
  secretKey,
  allowedHostnamesEnv,
  appUrlEnv,
  nodeEnv = process.env.NODE_ENV,
  fetchImpl = fetch,
}: VerifyTurnstileParams): Promise<VerifyTurnstileResult> {
  const trimmedSecret = typeof secretKey === 'string' ? secretKey.trim() : '';
  if (
    !trimmedSecret ||
    trimmedSecret === 'placeholder' ||
    trimmedSecret === 'your_turnstile_secret_key_here'
  ) {
    return {
      success: false,
      status: 503,
      error: 'Security bot verification is unavailable. Please try again later.',
    };
  }

  if (typeof token !== 'string' || token.trim().length === 0 || token.trim().length > 2048) {
    return {
      success: false,
      status: 400,
      error: 'Valid verification token is required.',
    };
  }

  if (!isValidAction(action)) {
    return {
      success: false,
      status: 400,
      error: 'Invalid security verification action.',
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SITEVERIFY_TIMEOUT_MS);

  const formData = new FormData();
  formData.append('secret', trimmedSecret);
  formData.append('response', token.trim());

  const cleanIp = typeof clientIp === 'string' ? clientIp.split(',')[0]?.trim() : '';
  if (cleanIp) {
    formData.append('remoteip', cleanIp);
  }

  let verifyRes: Response;
  try {
    verifyRes = await fetchImpl(SITEVERIFY_URL, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });
  } catch (err: unknown) {
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    return {
      success: false,
      status: isTimeout ? 504 : 502,
      error: isTimeout
        ? 'Security verification server timed out. Please retry.'
        : 'Unable to reach security verification servers. Please try again.',
    };
  } finally {
    clearTimeout(timeout);
  }

  if (!verifyRes.ok) {
    return {
      success: false,
      status: 502,
      error: 'Unable to reach security verification servers. Please try again.',
    };
  }

  let outcome: SiteverifyOutcome;
  try {
    const parsed: unknown = await verifyRes.json();
    if (!parsed || typeof parsed !== 'object' || typeof (parsed as SiteverifyOutcome).success !== 'boolean') {
      return {
        success: false,
        status: 502,
        error: 'Security verification returned an invalid response. Please try again.',
      };
    }
    outcome = parsed as SiteverifyOutcome;
  } catch {
    return {
      success: false,
      status: 502,
      error: 'Security verification returned an invalid response. Please try again.',
    };
  }

  if (!outcome.success) {
    const errorCodes = Array.isArray(outcome['error-codes'])
      ? outcome['error-codes'].filter((c): c is string => typeof c === 'string')
      : [];

    if (
      errorCodes.includes('invalid-input-secret') ||
      errorCodes.includes('missing-input-secret')
    ) {
      return {
        success: false,
        status: 503,
        error: 'Security bot verification is unavailable. Please try again later.',
      };
    }

    if (errorCodes.includes('timeout-or-duplicate')) {
      return {
        success: false,
        status: 403,
        error: 'Security check expired or was already used. Please complete the check again.',
        errorCodes,
      };
    }

    if (
      errorCodes.includes('invalid-input-response') ||
      errorCodes.includes('missing-input-response')
    ) {
      return {
        success: false,
        status: 403,
        error: 'Invalid security verification token. Please complete the check again.',
        errorCodes,
      };
    }

    return {
      success: false,
      status: 403,
      error: 'Bot verification failed. Please try the challenge again.',
      errorCodes,
    };
  }

  const normalizedReqHost = normalizeHostname(requestHost);
  const isTestingKeyResult = Boolean(
    outcome.metadata &&
      typeof outcome.metadata === 'object' &&
      outcome.metadata.result_with_testing_key === true
  );

  // Never permit Cloudflare's dummy testing key result on production/preview Pages domains
  if (isTestingKeyResult) {
    const isLocalTestHost =
      nodeEnv !== 'production' &&
      (!normalizedReqHost ||
        normalizedReqHost === 'localhost' ||
        normalizedReqHost === '127.0.0.1');
    if (!isLocalTestHost) {
      return {
        success: false,
        status: 403,
        error: 'Test security credentials are not permitted on this host.',
      };
    }
    return { success: true, status: 200 };
  }

  const allowedHosts = buildAllowedHostnames(allowedHostnamesEnv, appUrlEnv, nodeEnv);
  const outcomeHost = normalizeHostname(outcome.hostname);
  const hostAllowed =
    Boolean(outcomeHost) &&
    (allowedHosts.has(outcomeHost) ||
      (isPreviewHostname(outcomeHost) && outcomeHost === normalizedReqHost));

  if (!hostAllowed) {
    return {
      success: false,
      status: 403,
      error: 'Security verification hostname mismatch. Please retry from the official site.',
    };
  }

  if (normalizedReqHost && outcomeHost !== normalizedReqHost) {
    return {
      success: false,
      status: 403,
      error: 'Security verification host mismatch. Please refresh and try again.',
    };
  }

  const outcomeAction = typeof outcome.action === 'string' ? outcome.action.trim() : '';
  if (!outcomeAction || outcomeAction !== action) {
    return {
      success: false,
      status: 403,
      error: 'Security verification action mismatch. Please retry the check.',
    };
  }

  return { success: true, status: 200 };
}
