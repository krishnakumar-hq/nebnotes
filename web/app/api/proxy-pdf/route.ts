import { NextRequest, NextResponse } from 'next/server';


// Canonical HTTPS origins. User input may select a host from this fixed map, but
// it can never supply the authority used by fetch().
const ALLOWED_ORIGINS: Readonly<Record<string, string>> = Object.freeze({
  'lib.moecdc.gov.np': 'https://lib.moecdc.gov.np',
  'moecdc.gov.np': 'https://moecdc.gov.np',
  'www.moecdc.gov.np': 'https://www.moecdc.gov.np',
  'neb.gov.np': 'https://neb.gov.np',
  'www.neb.gov.np': 'https://www.neb.gov.np',
  'butwal.neb.gov.np': 'https://butwal.neb.gov.np',
  'see.gov.np': 'https://see.gov.np',
  'www.see.gov.np': 'https://www.see.gov.np',
  'collegenp.com': 'https://collegenp.com',
  'www.collegenp.com': 'https://www.collegenp.com',
  'hupen.com.np': 'https://hupen.com.np',
  'www.hupen.com.np': 'https://www.hupen.com.np',
  'prasiddhaacharya.com.np': 'https://prasiddhaacharya.com.np',
  'www.prasiddhaacharya.com.np': 'https://www.prasiddhaacharya.com.np',
});

/**
 * Rebuild the outgoing URL with a canonical, source-controlled HTTPS authority.
 * Only the path and query survive from the supplied URL; the hostname never does.
 */
export function resolveAllowedPdfProxyDestination(url: URL): URL | null {
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.port
  ) {
    return null;
  }

  const trustedOrigin = ALLOWED_ORIGINS[url.hostname.toLowerCase()];
  if (!trustedOrigin) return null;

  const destination = new URL(trustedOrigin);
  destination.pathname = url.pathname;
  destination.search = url.search;
  return destination;
}

/** Boolean guard retained for regression tests and callers that only need a decision. */
export function isAllowedPdfProxyDestination(url: URL): boolean {
  return resolveAllowedPdfProxyDestination(url) !== null;
}

/**
 * Server-side Proxy Route for Government and Academic Educational PDFs
 * Protected with domain whitelisting to eliminate SSRF risks.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const targetUrl = searchParams.get('url');

  if (!targetUrl) {
    return NextResponse.json({ error: 'Missing required "url" parameter.' }, { status: 400 });
  }

  // Parse and validate the requested URL before creating any outbound request.
  let parsed: URL;
  try {
    parsed = new URL(targetUrl);
  } catch {
    return NextResponse.json({ error: 'Malformed URL provided.' }, { status: 400 });
  }

  if (parsed.protocol !== 'https:') {
    return NextResponse.json({ error: 'Only HTTPS educational repositories are supported.' }, { status: 400 });
  }
  if (parsed.username || parsed.password) {
    return NextResponse.json({ error: 'Embedded URL credentials are not permitted.' }, { status: 400 });
  }
  if (parsed.port) {
    return NextResponse.json({ error: 'Non-standard ports are not permitted.' }, { status: 403 });
  }

  // Resolve to a source-controlled origin. No user-provided authority reaches fetch().
  const initialDestination = resolveAllowedPdfProxyDestination(parsed);
  if (!initialDestination) {
    return NextResponse.json(
      { error: 'Forbidden: Proxying is restricted to authorized Nepal educational authority domains.' },
      { status: 403 }
    );
  }

  const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25 MB

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000); // 15s timeout

    let fetchTarget = initialDestination.toString();
    let upstreamResponse = await fetch(fetchTarget, {
      signal: controller.signal,
      redirect: 'manual',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/pdf,application/octet-stream,*/*',
        'Referer': 'https://moecdc.gov.np/',
      },
    });

    // If redirected, ensure the redirection target is also strictly on the whitelist
    if ([301, 302, 307, 308].includes(upstreamResponse.status)) {
      const redirectLocation = upstreamResponse.headers.get('location');
      if (!redirectLocation) {
        clearTimeout(timeout);
        return NextResponse.json({ error: 'Redirection location missing.' }, { status: 502 });
      }

      let redirectUrl: URL;
      try {
        redirectUrl = new URL(redirectLocation, fetchTarget);
      } catch {
        clearTimeout(timeout);
        return NextResponse.json({ error: 'Invalid proxy redirect destination.' }, { status: 502 });
      }

      const safeRedirectDestination = resolveAllowedPdfProxyDestination(redirectUrl);
      if (!safeRedirectDestination) {
        clearTimeout(timeout);
        return NextResponse.json(
          { error: 'Forbidden: Proxy redirect destination is outside authorized educational domains.' },
          { status: 403 }
        );
      }

      fetchTarget = safeRedirectDestination.toString();
      upstreamResponse = await fetch(fetchTarget, {
        signal: controller.signal,
        redirect: 'error', // do not allow second hop redirect
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'application/pdf,application/octet-stream,*/*',
          'Referer': 'https://moecdc.gov.np/',
        },
      });
    }

    clearTimeout(timeout);

    if (!upstreamResponse.ok) {
      return NextResponse.json(
        { error: `Upstream government repository returned status ${upstreamResponse.status}.` },
        { status: upstreamResponse.status }
      );
    }

    const contentLength = upstreamResponse.headers.get('content-length');
    if (contentLength && parseInt(contentLength, 10) > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'Requested document exceeds maximum allowable size of 25MB.' },
        { status: 413 }
      );
    }

    const contentType = upstreamResponse.headers.get('content-type') || 'application/pdf';
    const rawDisposition = upstreamResponse.headers.get('content-disposition') || '';
    const contentDisposition = rawDisposition.replace(/^\s*attachment/i, 'inline') || 'inline; filename="document.pdf"';

    const pdfArrayBuffer = await upstreamResponse.arrayBuffer();
    if (pdfArrayBuffer.byteLength > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'Document payload exceeds maximum allowable size of 25MB.' },
        { status: 413 }
      );
    }

    return new NextResponse(pdfArrayBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': contentDisposition,
        'Cache-Control': 'public, max-age=86400, stale-while-revalidate=43200',
      },
    });
  } catch (err: unknown) {
    const errorObj = err as { name?: string };
    const isTimeout = errorObj?.name === 'AbortError';
    console.error('PDF proxy error:', err);
    return NextResponse.json(
      {
        error: isTimeout
          ? 'Upstream PDF server timed out after 15 seconds. Please try the direct download link.'
          : 'Unable to stream remote PDF document. Please try direct download.',
      },
      { status: 502 }
    );
  }
}
