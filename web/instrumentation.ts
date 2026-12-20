import type { Instrumentation } from 'next';

function redact(value: string): string {
  return value
    .replace(/AIza[0-9A-Za-z_-]{30,}/g, '[redacted-api-key]')
    .replace(/Bearer\s+[A-Za-z0-9._-]+/gi, 'Bearer [redacted]')
    .replace(/([?&](?:key|token|code|api_key)=)[^&\s]+/gi, '$1[redacted]');
}

const onRequestError: NonNullable<Instrumentation['onRequestError']> = async (
  error,
  request,
  context,
) => {
  if (process.env.NEB_RUNTIME_DIAGNOSTICS !== '1') return;

  try {
    const value = error instanceof Error ? error : new Error(String(error));
    const record = {
      tag: 'NEB_NOTES_NEXT_REQUEST_ERROR',
      method: request.method,
      pathname: new URL(request.url).pathname,
      routePath: context.routePath,
      routeType: context.routeType,
      renderSource: context.renderSource,
      errorName: redact(value.name),
      errorMessage: redact(value.message),
      errorDigest: 'digest' in value ? redact(String(value.digest ?? '')) : '',
      errorStack: value.stack ? redact(value.stack.slice(0, 12_000)) : '',
    };
    console.error(JSON.stringify(record));
  } catch {
    console.error('[NEB_NOTES_NEXT_REQUEST_ERROR] unable to serialize request error');
  }
};

export { onRequestError };
