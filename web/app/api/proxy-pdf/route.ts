import { NextRequest, NextResponse } from 'next/server';


// Allowed educational authority and verified educational partner domains
const ALLOWED_HOSTS = [
  'lib.moecdc.gov.np',
  'moecdc.gov.np',
  'www.moecdc.gov.np',
  'neb.gov.np',
  'www.neb.gov.np',
  'butwal.neb.gov.np',
  'see.gov.np',
  'www.see.gov.np',
  'collegenp.com',
  'www.collegenp.com',
  'hupen.com.np',
  'www.hupen.com.np',
  'prasiddhaacharya.com.np',
  'www.prasiddhaacharya.com.np',
];

const ALLOWED_HOST_SET = new Set(ALLOWED_HOSTS);

/** Validate every requested destination, including redirects, against the exact allowlist. */
export function isAllowedPdfProxyDestination(url: URL): boolean {
  return (
    (url.protocol === 'http:' || url.protocol === 'https:') &&
    !url.username &&
    !url.password &&
    !url.port &&
    ALLOWED_HOST_SET.has(url.hostname.toLowerCase())
  );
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

  // Validate URL protocol, credentials, port, and hostname
  let parsed: URL;
  try {
    parsed = new URL(targetUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return NextResponse.json({ error: 'Invalid URL protocol. Only HTTP and HTTPS supported.' }, { status: 400 });
    }
    if (parsed.username || parsed.password) {
      return NextResponse.json({ error: 'Embedded URL credentials are not permitted.' }, { status: 400 });
    }
    if (parsed.port && parsed.port !== '80' && parsed.port !== '443') {
      return NextResponse.json({ error: 'Non-standard ports are not permitted.' }, { status: 403 });
    }
  } catch {
    return NextResponse.json({ error: 'Malformed URL provided.' }, { status: 400 });
  }

  // SSRF Protection: Enforce strict whitelist
  if (!isAllowedPdfProxyDestination(parsed)) {
    return NextResponse.json(
      { error: 'Forbidden: Proxying is restricted to authorized Nepal educational authority domains.' },
      { status: 403 }
    );
  }

  const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25 MB

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000); // 15s timeout

    let fetchTarget = targetUrl;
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

      if (!isAllowedPdfProxyDestination(redirectUrl)) {
        clearTimeout(timeout);
        return NextResponse.json(
          { error: 'Forbidden: Proxy redirect destination is outside authorized educational domains.' },
          { status: 403 }
        );
      }

      fetchTarget = redirectUrl.toString();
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
