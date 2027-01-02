/**
 * Canonical operation binding shared by the browser reauthentication prompt
 * and server-side Admin API authorization.
 *
 * The hash covers the HTTP method, exact API path, sorted query parameters,
 * and exact request-body bytes. The body is read from a clone so the original
 * request remains available for the one retry after successful reauthentication.
 */
export interface AdminMutationBinding {
  action: string;
  resourceType: string;
  resourceId: string;
  payloadHash: string;
}

async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const digest = await crypto.subtle.digest('SHA-256', copy.buffer);
  return Array.from(new Uint8Array(digest), (value) => value.toString(16).padStart(2, '0')).join('');
}

function scalar(value: unknown): string | null {
  if (typeof value === 'string') {
    const normalized = value.trim();
    return normalized ? normalized.slice(0, 140) : null;
  }
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return null;
}

function findResourceId(body: unknown, url: URL): string | null {
  const keys = [
    'id', 'uid', 'studentKey', 'resourceId', 'sourceId', 'ticketId',
    'contestId', 'eventId', 'key', 'registryId', 'sessionId',
    'storageKey', 'destinationId', 'chapterId',
  ];
  if (body && typeof body === 'object' && !Array.isArray(body)) {
    const record = body as Record<string, unknown>;
    for (const key of keys) {
      const found = scalar(record[key]);
      if (found) return found;
    }
  }
  for (const key of keys) {
    const found = scalar(url.searchParams.get(key));
    if (found) return found;
  }
  return null;
}

export async function createAdminMutationBinding(request: Request): Promise<AdminMutationBinding> {
  const url = new URL(request.url);
  const method = request.method.toUpperCase();
  const sortedQuery = Array.from(url.searchParams.entries())
    .sort(([leftKey, leftValue], [rightKey, rightValue]) =>
      leftKey.localeCompare(rightKey) || leftValue.localeCompare(rightValue))
    .map(([key, value]) => encodeURIComponent(key) + '=' + encodeURIComponent(value))
    .join('&');
  const bodyBytes = new Uint8Array(await request.clone().arrayBuffer());
  // These headers select distinct mutation semantics for the D1 media API.
  // Authorization and the proof header are deliberately excluded because the
  // browser replaces/adds them only after the password confirmation.
  const semanticHeaders = [
    'content-type',
    'x-media-action',
    'x-file-name',
    'x-file-size',
    'x-upload-session-id',
    'x-chunk-index',
    'x-chunk-sha256',
  ].map((name) => name + ':' + (request.headers.get(name) || '').trim()).join('\n');
  const prefix = new TextEncoder().encode(method + '\n' + url.pathname + '\n' + sortedQuery + '\n' + semanticHeaders + '\n');
  const intentBytes = new Uint8Array(prefix.length + bodyBytes.length);
  intentBytes.set(prefix, 0);
  intentBytes.set(bodyBytes, prefix.length);
  const payloadHash = await sha256Hex(intentBytes);

  let body: unknown = null;
  const contentType = request.headers.get('content-type') || '';
  if (contentType.toLowerCase().includes('application/json') && bodyBytes.length > 0) {
    try {
      body = JSON.parse(new TextDecoder().decode(bodyBytes));
    } catch {
      // The exact raw bytes remain part of the hash; malformed JSON will be
      // rejected by the route handler before any persisted mutation.
    }
  }

  const operationName = (body && typeof body === 'object' && !Array.isArray(body)
    ? scalar((body as Record<string, unknown>).action) || scalar((body as Record<string, unknown>).operation)
    : null) || scalar(request.headers.get('x-media-action'));

  return {
    action: [method, url.pathname, operationName].filter(Boolean).join(':').slice(0, 80),
    resourceType: url.pathname.slice(0, 60),
    // For creates without an existing database ID, a deterministic ID derived
    // from the unique request intent still prevents proof reuse for another body.
    resourceId: findResourceId(body, url) || ('operation_' + payloadHash.slice(0, 32)),
    payloadHash,
  };
}
