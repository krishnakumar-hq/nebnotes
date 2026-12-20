# Cloudflare Workers production cutover

## Deployment model

NEB Notes is a Next.js 16 application deployed with `@opennextjs/cloudflare`. Its production runtime is the Next.js **Node.js runtime** inside a Cloudflare Worker. The canonical Worker configuration is `web/wrangler.toml` (`name = "nebnotes"`, `.open-next/worker.js`, static assets, and the production D1 bindings).

Do not use `@cloudflare/next-on-pages` for this application. That legacy Pages adapter only accepts Next.js Edge Runtime routes. OpenNext Cloudflare requires the Node.js runtime. Adding `export const runtime = 'edge'` to all routes would undo the Worker compatibility fix and is not an acceptable workaround.

The December 20, 2026 Pages failure log is produced by a separate Cloudflare Pages project setting: its configured build command still invokes `npx --yes --legacy-peer-deps @cloudflare/next-on-pages@1.13.16`. That command is not read from this repository's package scripts. It compiles Next.js and then rejects the dynamic routes because they are not Edge Runtime routes. This is an external Pages build configuration mismatch, not a source-code compile error.

## Cloudflare Workers Builds settings

Create a Worker or connect the existing Worker named `nebnotes` to the GitHub repository. The Worker name must match `name = "nebnotes"` in `web/wrangler.toml`.

| Setting | Value |
| --- | --- |
| Git repository | `krishnakumar-hq/nebnotes` |
| Production branch | `master` |
| Root directory | `web` |
| Build command | `npx @opennextjs/cloudflare build` |
| Deploy command | `npx @opennextjs/cloudflare deploy` |
| Worker name | `nebnotes` |

The root directory is `web` because that directory contains the Next.js application, `package.json`, `open-next.config.ts`, and the canonical `wrangler.toml`. These are the OpenNext-recommended Workers Builds commands; do not set the Pages build command to either command.

Cloudflare Workers Builds can create and manage its deployment token from the dashboard. No Cloudflare API token needs to be committed to this repository.

## GitHub Actions deployment path

The repository also includes `.github/workflows/cloudflare-workers-production.yml`. After that workflow is merged to `master`, it builds and deploys the OpenNext Worker whenever a site-code change is pushed to `master`. It can also be run manually, but the deployment job is deliberately restricted to `master`.

The workflow requires the repository Actions secret `CLOUDFLARE_API_TOKEN`. **This secret is currently missing**: the first preview deployment attempt received an empty value and stopped at its credential check.

Create a Cloudflare account API token in the Cloudflare dashboard under **Account settings → Access management → Account API tokens → Create token**. For the simplest scoped setup, use the **Edit Cloudflare Workers** template for the NEB Notes account. Cloudflare's current Workers authorization model requires product-level Admin permission when the deployment needs to create a new Worker (the first production Worker or the isolated preview Worker); an existing Worker can be updated with Workers Editor. The workflow also runs `wrangler whoami`, so the token template should retain the account/user read permissions it supplies. Review the token's account scope carefully.

Then add the token to **GitHub repository → Settings → Secrets and variables → Actions → New repository secret**, with the exact name `CLOUDFLARE_API_TOKEN`. Paste the token only into GitHub's secret-value field; do not send it in ChatGPT, commit it, or place it in workflow YAML. The Cloudflare account ID is configured in the workflow from the account identifier used by the Pages project. After saving the secret, re-run the failed **Build and deploy isolated OpenNext preview Worker** job in the Actions run for PR #80.

The workflow checks the token, runs `wrangler whoami`, installs the lockfile-pinned dependencies, builds the Worker, and deploys it using the existing `npm run cloudflare:deploy` command. A missing or invalid token makes the deployment job fail clearly; it does not fall back to the legacy Pages adapter.

The separate Cloudflare Workers Builds dashboard connection remains an alternative. Do not configure both pathways to deploy the same Worker simultaneously.

## Runtime configuration to verify

`web/wrangler.toml` already declares the production `ANALYTICS_DB` and `MEDIA_DB` D1 bindings, the public Firebase client configuration, and the Worker static-assets binding. Confirm the Worker dashboard shows those bindings after the first deployment.

Copy the current Pages runtime variables/secrets into the Worker runtime settings before production cutover. The source currently reads these names:

- Role/access configuration: `ADMIN_UIDS`, `ADMIN_EMAILS`, `DEVELOPER_UIDS`, `DEVELOPER_EMAILS`.
- Turnstile and public origin: `TURNSTILE_SECRET_KEY`, `ALLOWED_TURNSTILE_HOSTNAMES`, `NEXT_PUBLIC_APP_URL`.
- Analytics pseudonymization: `ANALYTICS_PSEUDONYM_PEPPER`.
- Contact delivery: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`.
- GitHub activity/webhook integration (optional): `GITHUB_TOKEN` or `GH_TOKEN`, and `GITHUB_WEBHOOK_SECRET`.

Keep credentials such as `TURNSTILE_SECRET_KEY`, `ANALYTICS_PSEUDONYM_PEPPER`, `RESEND_API_KEY`, and `GITHUB_WEBHOOK_SECRET` as Worker secrets, not committed variables. Do not copy secret values into this repository or into build-time variables. The `NEXT_PUBLIC_*` Firebase values in `wrangler.toml` are intentionally public client configuration.

The preview environment in `web/wrangler.toml` uses a separate `MEDIA_DB` (`nebnotes-media-preview`). Keep preview testing isolated from the production media database.

## Safe production cutover

1. Connect and deploy the Worker while leaving the Pages project and its last successful deployment intact.
2. Verify the Worker on its `nebnotes.<account-subdomain>.workers.dev` URL. Run the full browser smoke suite, verify public routes, admin unauthenticated responses, authenticated admin operations, CSIT access controls, notices, calendar, media delivery, and D1 read/write behavior.
3. Configure a production hostname for the Worker. Workers Custom Domains require a domain managed by Cloudflare. The Pages-provided `nebnotes.pages.dev` hostname is the Pages address; a Worker uses a `workers.dev` hostname or a domain that you control and attach to the Worker.
4. Only after the Worker is verified and the chosen production hostname is serving it, disable automatic deployments on the old Pages project. Keep the Pages project available as a rollback until the Worker cutover is stable.
5. Update the README website link and canonical/SEO origin together when the final production hostname is selected. Do not point the sitemap, canonical URLs, Turnstile hostname allow-list, or `NEXT_PUBLIC_APP_URL` at an unverified hostname.

Do not delete the Pages project as part of the first Worker deployment. Cloudflare's migration guidance recommends validating the Worker first and keeping Pages available for rollback.

## Current status

- The merged source and CI validate the OpenNext Worker build, runtime contract, D1 migrations, and Worker browser tests.
- The existing Cloudflare Pages Git integration still runs the legacy `next-on-pages` command and will continue to show a failed Pages check until its automatic deployment is paused or the project is migrated.
- No production Worker deployment or domain cutover is claimed by this document. The currently listed `nebnotes.pages.dev` address remains the previous Pages deployment until the Worker has been deployed and verified.
