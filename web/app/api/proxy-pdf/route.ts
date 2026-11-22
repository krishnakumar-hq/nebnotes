import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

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

function isHostAllowed(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (ALLOWED_HOSTS.includes(host)) return true;
  // Allow official Nepal government educational portals
  if (host.endsWith('.gov.np') && !host.includes('..')) return true;
  return false;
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

  // Validate URL protocol and hostname
  let parsed: URL;
  try {
    parsed = new URL(targetUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return NextResponse.json({ error: 'Invalid URL protocol. Only HTTP and HTTPS supported.' }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ error: 'Malformed URL provided.' }, { status: 400 });
  }

  // SSRF Protection: Enforce strict whitelist
  if (!isHostAllowed(parsed.hostname)) {
    return NextResponse.json(
      { error: 'Forbidden: Proxying is restricted to authorized Nepal educational authority domains.' },
      { status: 403 }
    );
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000); // 15s timeout

    const upstreamResponse = await fetch(targetUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/pdf,application/octet-stream,*/*',
        'Referer': 'https://moecdc.gov.np/',
      },
    });

    clearTimeout(timeout);

    if (!upstreamResponse.ok) {
      return NextResponse.json(
        { error: `Upstream government repository returned status ${upstreamResponse.status}: ${upstreamResponse.statusText}` },
        { status: upstreamResponse.status }
      );
    }

    const contentType = upstreamResponse.headers.get('content-type') || 'application/pdf';
    const contentDisposition = upstreamResponse.headers.get('content-disposition') || 'inline; filename="document.pdf"';

    const pdfArrayBuffer = await upstreamResponse.arrayBuffer();

    return new NextResponse(pdfArrayBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': contentDisposition,
        'Cache-Control': 'public, max-age=86400, stale-while-revalidate=43200',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
      },
    });
  } catch (err: any) {
    const isTimeout = err?.name === 'AbortError';
    return NextResponse.json(
      {
        error: isTimeout
          ? 'Upstream PDF server timed out after 15 seconds. Please try direct download link.'
          : 'Unable to stream remote PDF document.',
        details: err?.message || String(err),
      },
      { status: 502 }
    );
  }
}
