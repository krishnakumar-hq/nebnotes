/**
 * Cloudflare Pages Advanced Mode Module Worker gateway for NEB Notes Nepal.
 *
 * Forwards requests to the application Worker through the private service binding.
 * The Pages-only analytics secret is forwarded only for the small set of server
 * routes that need it. The incoming header is always removed first so a browser
 * cannot supply or override the secret.
 */
const ANALYTICS_PEPPER_HEADER = "x-nebnotes-internal-analytics-pepper";

// These route families derive or reconcile pseudonymous student identities.
// The Pages gateway must replace any browser-supplied value with its own runtime
// secret before forwarding them to the private application Worker.
const ANALYTICS_PEPPER_PATH_PREFIXES = [
  "/api/analytics",
  "/api/admin/auth-events",
  "/api/admin/students",
  "/api/student/support-tickets",
  "/api/auth/profile-bootstrap",
  "/api/bachelors",
  "/api/contact",
  "/api/profile-picture",
  "/api/published-mcqs",
];

function needsAnalyticsPepper(pathname) {
  return ANALYTICS_PEPPER_PATH_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

const gateway = {
  /**
   * @param {Request} request
   * @param {{
   *   NEB_NOTES_WORKER?: { fetch: (req: Request) => Promise<Response> },
   *   ANALYTICS_PSEUDONYM_PEPPER?: string
   * }} env
   * @returns {Promise<Response>}
   */
  async fetch(request, env) {
    const worker = env?.NEB_NOTES_WORKER;
    if (!worker || typeof worker.fetch !== "function") {
      return new Response(
        "Service Unavailable: NEB_NOTES_WORKER service binding is not configured.",
        {
          status: 503,
          statusText: "Service Unavailable",
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "no-store",
          },
        }
      );
    }

    const url = new URL(request.url);
    if (!needsAnalyticsPepper(url.pathname)) {
      return worker.fetch(request);
    }

    // Never trust a value supplied by the client. Replace it with the Pages
    // runtime secret, if configured, before forwarding over the service binding.
    const headers = new Headers(request.headers);
    headers.delete(ANALYTICS_PEPPER_HEADER);

    const pepper = env?.ANALYTICS_PSEUDONYM_PEPPER;
    if (typeof pepper === "string" && pepper.trim().length >= 16) {
      headers.set(ANALYTICS_PEPPER_HEADER, pepper.trim());
    }

    return worker.fetch(new Request(request, { headers }));
  },
};

export default gateway;
