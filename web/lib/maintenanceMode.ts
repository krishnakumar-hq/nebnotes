export interface MaintenanceD1Binding {
  prepare(query: string): {
    bind(...values: unknown[]): {
      first<T = Record<string, unknown>>(): Promise<T | null>;
    };
  };
}

/**
 * Reads the canonical general settings row. Errors intentionally fail open:
 * an unavailable or not-yet-migrated settings table must not accidentally
 * take the production website offline.
 */
export async function readMaintenanceMode(
  db: MaintenanceD1Binding | null | undefined
): Promise<boolean> {
  if (!db || typeof db.prepare !== 'function') return false;

  try {
    const row = await db
      .prepare('SELECT value_json FROM platform_settings WHERE setting_key = ?1 LIMIT 1')
      .bind('general')
      .first<{ value_json?: unknown }>();

    if (!row || typeof row.value_json !== 'string') return false;
    const parsed: unknown = JSON.parse(row.value_json);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
    return (parsed as Record<string, unknown>).maintenanceMode === true;
  } catch {
    return false;
  }
}

/** Keep the protected Admin Portal, its protected APIs, and its Turnstile login prerequisite available. */
export function isMaintenanceExemptPath(pathname: string): boolean {
  return pathname === '/admin'
    || pathname.startsWith('/admin/')
    || pathname === '/api/admin'
    || pathname.startsWith('/api/admin/')
    // Admin Portal Learning Analytics uses separate endpoints, each guarded by server RBAC.
    || pathname === '/api/analytics/admin'
    || pathname.startsWith('/api/analytics/admin/')
    // Admin Login requires this single bot-verification endpoint before Firebase sign-in.
    || pathname === '/api/auth/verify-turnstile';
}

/**
 * Static resources needed to render the Admin Portal and maintenance page
 * remain available. Public application routes and public APIs do not.
 */
export function isMaintenanceStaticPath(pathname: string): boolean {
  return pathname.startsWith('/_next/static/')
    || pathname === '/neb-notes-logo.png'
    || pathname === '/favicon.ico'
    || pathname === '/favicon-16x16.png'
    || pathname === '/favicon-32x32.png'
    || pathname === '/apple-touch-icon.png';
}

const MAINTENANCE_HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"robots\" content=\"noindex,nofollow,noarchive\">\n  <meta name=\"theme-color\" content=\"#f2f8f4\">\n  <title>Maintenance | NEB Notes Nepal</title>\n  <style>\n    :root{color-scheme:light;font-family:Inter,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif}\n    *{box-sizing:border-box}\n    body{margin:0;min-height:100vh;padding:28px 18px;display:grid;place-items:center;background:#f2f8f4;color:#173d32}\n    .shell{width:min(100%,680px);text-align:center}\n    .card{padding:clamp(28px,6vw,54px);border:1px solid #dce9df;border-radius:28px;background:#fff;box-shadow:0 18px 60px rgba(23,107,75,.08)}\n    .logo{display:block;width:84px;height:84px;object-fit:contain;margin:0 auto 26px}\n    .eyebrow{margin:0 0 12px;color:#176b4b;font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}\n    h1{margin:0;color:#176b4b;font-size:clamp(32px,6vw,48px);line-height:1.08;letter-spacing:-.04em}\n    h2{margin:17px 0 0;color:#173d32;font-size:clamp(17px,3vw,21px);font-weight:650}\n    .message{max-width:490px;margin:14px auto 0;color:#5b7064;font-size:15px;line-height:1.75}\n    .contact{margin:32px auto 0;padding-top:25px;border-top:1px solid #e7eee8}\n    .contact h3{margin:0 0 7px;color:#176b4b;font-size:14px;font-weight:750}\n    .contact p{margin:0;color:#64766b;font-size:13px;line-height:1.6}\n    .email{display:inline-flex;align-items:center;gap:8px;margin-top:15px;padding:10px 15px;border:1px solid #d6e8dc;border-radius:999px;background:#f7fbf8;color:#176b4b;font-size:13px;font-weight:700;text-decoration:none}\n    .socials{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:20px}\n    .social{width:38px;height:38px;display:grid;place-items:center;border:1px solid #e0ebe3;border-radius:50%;background:#fff;color:#176b4b;text-decoration:none;transition:background .15s,border-color .15s,transform .15s}\n    .social:hover{background:#eff7f1;border-color:#b8d6c2;transform:translateY(-1px)}\n    .social svg{width:17px;height:17px;display:block}\n    .footer{margin:20px 0 0;color:#789083;font-size:11px;letter-spacing:.02em}\n    @media(max-width:420px){body{padding:14px}.card{border-radius:22px;padding:28px 20px}.message{font-size:14px}}\n    @media(prefers-reduced-motion:reduce){.social{transition:none}}\n  </style>\n</head>\n<body>\n  <main class=\"shell\">\n    <section class=\"card\" aria-labelledby=\"maintenance-title\">\n      <img class=\"logo\" src=\"/neb-notes-logo.png\" alt=\"NEB Notes Nepal logo\" width=\"84\" height=\"84\">\n      <p class=\"eyebrow\">NEB Notes Nepal</p>\n      <h1 id=\"maintenance-title\">We’ll Be Back Shortly</h1>\n      <h2>Our website is currently under maintenance.</h2>\n      <p class=\"message\">We’re making a few improvements to provide you with a better learning experience. Please check back shortly. Thank you for your patience.</p>\n      <div class=\"contact\">\n        <h3>Need assistance?</h3>\n        <p>Contact us or follow our official social media pages for updates. Follow @nebnotesnepal on Instagram and TikTok.</p>\n        <a class=\"email\" href=\"mailto:nebnotes1@gmail.com\" aria-label=\"Email NEB Notes Nepal\">\n          <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect><path d=\"m4 7 8 6 8-6\"></path></svg>\n          nebnotes1@gmail.com\n        </a>\n        <nav class=\"socials\" aria-label=\"Official NEB Notes Nepal social media\">\n          <a class=\"social\" href=\"https://www.facebook.com/share/14oKZmyumpr/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Facebook\" title=\"Facebook\">\n            <svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.2v3.2H10V21z\"></path></svg>\n          </a>\n          <a class=\"social\" href=\"https://www.instagram.com/nebnotesnepal/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Instagram @nebnotesnepal\" title=\"Instagram @nebnotesnepal\">\n            <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"></rect><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><circle cx=\"17.5\" cy=\"6.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"></circle></svg>\n          </a>\n          <a class=\"social\" href=\"https://www.tiktok.com/@nebnotesnepal?_r=1&_t=ZS-9AqOcCDX5gA\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"TikTok @nebnotesnepal\" title=\"TikTok @nebnotesnepal\">\n            <svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M15.4 3h-3.3v11.6a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .9.1V8.6a6.1 6.1 0 1 0 5.1 6V8.7a8.2 8.2 0 0 0 4.6 1.4V6.8A4.8 4.8 0 0 1 15.4 3z\"></path></svg>\n          </a>\n        </nav>\n      </div>\n    </section>\n    <p class=\"footer\">© NEB Notes Nepal · Learn Clearly. Practice Smartly. Achieve More.</p>\n  </main>\n</body>\n</html>";

export function createMaintenanceResponse(request: Request): Response {
  const pathname = new URL(request.url).pathname;
  const headers = new Headers({
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
    'Retry-After': '3600',
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy': "default-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; img-src 'self' data:; style-src 'unsafe-inline'",
  });

  if (pathname.startsWith('/api/')) {
    headers.set('Content-Type', 'application/json; charset=utf-8');
    const body = JSON.stringify({
      error: 'NEB Notes Nepal is currently under maintenance. Please check back shortly.',
      code: 'MAINTENANCE_MODE',
    });
    return new Response(request.method === 'HEAD' ? null : body, {
      status: 503,
      statusText: 'Service Unavailable',
      headers,
    });
  }

  headers.set('Content-Type', 'text/html; charset=utf-8');
  return new Response(request.method === 'HEAD' ? null : MAINTENANCE_HTML, {
    status: 503,
    statusText: 'Service Unavailable',
    headers,
  });
}
