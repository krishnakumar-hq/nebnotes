/**
 * Cloudflare Pages Advanced Mode Module Worker gateway for NEB Notes Nepal.
 *
 * Forwards all incoming HTTP requests to the `NEB_NOTES_WORKER` Service Binding
 * without modifying `web/wrangler.toml` or duplicating application secrets/D1 bindings.
 */
const gateway = {
  /**
   * @param {Request} request
   * @param {{ NEB_NOTES_WORKER?: { fetch: (req: Request) => Promise<Response> } }} env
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

    return worker.fetch(request);
  },
};

export default gateway;
