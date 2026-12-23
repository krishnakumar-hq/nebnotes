# Cloudflare Pages Gateway (`web/pages-gateway`)

This directory contains the Cloudflare Pages Advanced Mode gateway (`_worker.js`).

- **Pages Wrangler configuration**: `web/wrangler.toml` (defines `name = "nebnotes"`, `pages_build_output_dir = "./.vercel/output/static"`, and the `NEB_NOTES_WORKER` Service Bindings for Production and Preview).
- **Application Worker Wrangler configuration**: `web/wrangler.worker.toml` (used by `opennextjs-cloudflare` via `--config wrangler.worker.toml` in `web/package.json`).

Do **not** add a `wrangler.toml` or `wrangler.jsonc` file inside `web/pages-gateway/`.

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

## Wrangler-Managed Service Bindings (`web/wrangler.toml`)

Because `web/wrangler.toml` is in the Pages root directory (`web`), Cloudflare Pages manages Service Bindings from `web/wrangler.toml`:

### Production (`[[services]]`)

- **Variable name**: `NEB_NOTES_WORKER`
- **Service**: `nebnotes`

### Preview (`[[env.preview.services]]`)

- **Variable name**: `NEB_NOTES_WORKER`
- **Service**: `nebnotes-preview`

## Workers Builds Commands (`nebnotes` / `nebnotes-preview`)

Workers Builds must use the root workspace scripts (which pass `--config wrangler.worker.toml`):

- **Root directory**: `.`
- **Build command**: `npm run cloudflare:build`
- **Deploy command**: `npm run cloudflare:deploy`

## Runtime Configuration & Secrets Policy

- Do **not** duplicate Firebase secrets, Turnstile secrets, or D1 database bindings in `web/wrangler.toml` or the Pages project.
- The existing `nebnotes` and `nebnotes-preview` Workers continue to own their runtime configuration via `web/wrangler.worker.toml` and Worker dashboard settings.
