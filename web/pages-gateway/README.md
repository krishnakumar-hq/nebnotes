# Cloudflare Pages Gateway (`web/pages-gateway`)

This directory isolates the Cloudflare Pages Advanced Mode gateway (`_worker.js`) from the Next.js application Worker configuration in `web/wrangler.toml`.

Do **not** add a `wrangler.toml` or `wrangler.jsonc` file to this directory. The Pages project must remain independent of `web/wrangler.toml` and use dashboard-managed Service Bindings.

## Pages Build Configuration

Configure the Cloudflare Pages project (`nebnotes`) with:

- **Root directory**: `web`
- **Framework preset**: `None`
- **Build command**: `mkdir -p .vercel/output/static && cp pages-gateway/_worker.js .vercel/output/static/_worker.js`
- **Build output directory**: `.vercel/output/static`
- **Production branch**: `master`
- **Preview branch**: Custom branches
  - **Include**: `fix/pages-worker-gateway-isolation`
  - **Exclude**: _(empty)_

## Dashboard Service Bindings

### Production

- **Variable name**: `NEB_NOTES_WORKER`
- **Service**: `nebnotes`

### Preview

- **Variable name**: `NEB_NOTES_WORKER`
- **Service**: `nebnotes-preview` — configure **only** after confirming that the `nebnotes-preview` Worker has current preview code and isolated preview database bindings.

## Runtime Configuration & Secrets Policy

- Do **not** duplicate Firebase secrets, Turnstile secrets, or D1 database bindings in the Pages project.
- The existing `nebnotes` Worker continues to own its runtime configuration via `web/wrangler.toml` and Worker dashboard settings.
- Review any legacy Pages bindings/variables for cleanup later, without deleting them before the gateway cutover is verified.
