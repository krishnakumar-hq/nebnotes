import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

/**
 * Server-side Proxy Route for Government and Academic Educational PDFs
 * Resolves CORS restrictions when streaming official textbooks and curriculum specification
 * PDFs (e.g. lib.moecdc.gov.np, moecdc.gov.np, collegenp.com, hupen.com.np).
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const targetUrl = searchParams.get('url');

  if (!targetUrl) {
    return NextResponse.json({ error: 'Missing required "url" parameter.' }, { status: 400 });
  }

  // Validate URL protocol
  try {
    const parsed = new URL(targetUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return NextResponse.json({ error: 'Invalid URL protocol. Only HTTP and HTTPS supported.' }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ error: 'Malformed URL provided.' }, { status: 400 });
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
