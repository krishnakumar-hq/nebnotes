# Cloudflare Workers production cutover

## Deployment model

NEB Notes is an existing Next.js 16 application using `@opennextjs/cloudflare`. Keep that adapter for this deployment. Do not migrate to vinext as part of this cutover, and do not use the legacy `@cloudflare/next-on-pages` adapter. The application Worker uses the Node.js runtime and its canonical Wrangler configuration is `web/wrangler.worker.toml` (`name = "nebnotes"`, `main = "maintenance-worker.ts"`, the generated `.open-next/worker.js` import, static assets, and D1 bindings). The separate `web/wrangler.toml` is the Cloudflare Pages gateway configuration; it is not the application Worker configuration.

The current Cloudflare Pages project still runs `@cloudflare/next-on-pages@1.13.16`, which is incompatible with the application's current Worker/Node.js route setup. This is a Pages project build-setting problem, not a reason to add `runtime = "edge"` across the application.

## Use native Cloudflare Workers Builds (no GitHub Actions API-token secret)

Connect the GitHub repository through Cloudflare's **Workers Builds** integration. Cloudflare automatically creates and manages a Workers Builds API token by default. Do not add `CLOUDFLARE_API_TOKEN` to GitHub Actions for this deployment path, and do not run a second GitHub Actions deployment workflow for the same Worker.

### Exact Workers Builds settings

| Setting | Value |
| --- | --- |
| Git account | `krishnakumar-hq` |
| Git repository | `nebnotes` |
| Production branch | `master` |
| Root directory | `.` (repository root) |
| Build command | `npm run cloudflare:build` |
| Deploy command | `npm run cloudflare:deploy` |
| Worker name | `nebnotes` |

**Important: use the repository root, not `web`.** The repository uses npm workspaces: the root `package.json` declares the `web` workspace and the root `package-lock.json` locks the full dependency tree. The `web` folder has no independent lockfile. The root scripts already delegate the OpenNext build and deployment to the `web` workspace.

The Worker name must match `name = "nebnotes"` in `web/wrangler.worker.toml`. If a Worker named `nebnotes` already exists, connect that Worker under **Settings → Builds** rather than creating a second Worker. The Pages project named `nebnotes` is a separate product and must not be deleted or overwritten during this step.

The repository keeps the two Wrangler files separate:

- `web/wrangler.worker.toml` is the application Worker configuration used by the root `cloudflare:build`, `cloudflare:preview`, and `cloudflare:deploy` scripts. It selects `maintenance-worker.ts`, which imports the OpenNext-generated Worker, and declares the application assets and D1 bindings.
- `web/wrangler.toml` is the Pages gateway configuration. It declares `pages_build_output_dir` and the `NEB_NOTES_WORKER` service binding, forwarding production Pages traffic to `nebnotes` and Pages preview traffic to `nebnotes-preview`. Do not use it as the application Worker's build configuration.

The root `package.json` scripts delegate to the `web` workspace, and the `web/package.json` Cloudflare scripts explicitly pass `--config wrangler.worker.toml`. Keep the Workers Builds root directory at the repository root (`.`) so npm uses the single root `package-lock.json` and those root scripts.

### Preview builds: isolated resources are configured

The application Worker configuration, `web/wrangler.worker.toml`, contains a dedicated top-level `[previews]` configuration. Worker previews receive their own `ANALYTICS_DB` binding to `nebnotes-analytics-preview` and `MEDIA_DB` binding to `nebnotes-media-preview`; they do not write to either production D1 database. Public Firebase client values and the Turnstile site key are present in `[previews.vars]`.

The separate `[env.preview]` block in `web/wrangler.worker.toml` is a named Wrangler environment used by local contract/E2E testing. It is not a replacement for the top-level `[previews]` configuration. Both preview database IDs are deliberately distinct from the production database IDs.

Cloudflare Workers Builds has already reported a successful preview deployment for PR #84's commit `84437be7907e42ac18fe9fa271f8c95ded1c28de` at:

`https://c07f22ec-nebnotes.thisiskrishnashah.workers.dev`

That is a branch preview, not the production Worker and not the canonical `nebnotes.pages.dev` site. Cloudflare's deployment status is confirmed; an authenticated browser-level runtime and email-verification smoke test is still outstanding.

Worker Previews use the Cloudflare Workers Builds preview flow (or `wrangler preview` for a manual preview), not OpenNext's local `opennextjs-cloudflare preview` command. The latter starts a local preview server and does not publish a Cloudflare Worker Preview.

## Runtime variables, secrets, and bindings

Workers Builds configuration and Worker runtime configuration are separate. Build variables are available only while Cloudflare is building/deploying; runtime variables and secrets are what the deployed Worker reads when handling requests. A value required by both stages must be configured in both places.

The production D1 bindings and public Firebase client settings are already declared in the application Worker configuration, `web/wrangler.worker.toml`:

- `ANALYTICS_DB` → existing `nebnotes-analytics` production database.
- `MEDIA_DB` → existing `nebnotes-media-prod` production database.
- Public Firebase client values and Turnstile site key → already in Wrangler `[vars]`.

Do not create replacement production databases or manually re-run migrations against these existing production D1 databases as part of connecting the Worker. The Worker must use the same existing production database IDs as the current Pages app.

Copy the corresponding **Production** values from the existing Pages project's Settings into the Worker under **Settings → Variables and Secrets → Production**:

- Role/access variables: `ADMIN_UIDS`, `ADMIN_EMAILS`, `DEVELOPER_UIDS`, `DEVELOPER_EMAILS`.
- Turnstile/public-origin variables: `ALLOWED_TURNSTILE_HOSTNAMES`, `NEXT_PUBLIC_APP_URL`.
- Contact sender: `CONTACT_FROM_EMAIL`.
- Optional GitHub integration: `GITHUB_TOKEN` or `GH_TOKEN`.

Add these as Worker secrets, not plaintext variables:

- `TURNSTILE_SECRET_KEY`
- `ANALYTICS_PSEUDONYM_PEPPER`
- `RESEND_API_KEY`

Resend's email idempotency cache is limited to 24 hours. The outbox automatically retries ambiguous network/5xx outcomes for a conservative 23-hour window. Older ambiguous sends are left failed for manual provider reconciliation; do not blindly retry them, as the provider may already have accepted the message. Pending events that have never been attempted may still be sent.
- `GITHUB_WEBHOOK_SECRET` (only if the GitHub webhook integration is used)

Do not send secret values in chat, put them in Git, or place them in build logs. Public Firebase values and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` are intentionally public and are already in Wrangler configuration.

If `NEXT_PUBLIC_APP_URL` is needed during the Next.js build, also add it under Workers Builds **Settings → Build → Build variables and secrets**. Keep it as `https://nebnotes.pages.dev` during validation: do not change canonical origin, sitemap URLs, or `NEXT_PUBLIC_APP_URL` to a `workers.dev` hostname during the first deployment.

Once the Worker hostname is known, add that exact hostname to the Turnstile widget's allowed hostnames and `ALLOWED_TURNSTILE_HOSTNAMES` if login testing is needed there. Add it to Firebase Authentication's Authorized domains only if you need to test Google/email sign-in on that hostname. Do not remove `nebnotes.pages.dev`.

## Production release and validation

The Worker preview connection is active, but the production release is not complete. Before merging the candidate branch to `master` (the Workers Builds production branch):

1. In the existing `nebnotes` Worker, confirm production `ANALYTICS_DB` and `MEDIA_DB` bindings point to the existing production databases.
2. Copy the required production role/access and public-origin variables from the existing Pages environment into Worker **Production** runtime settings. Configure `TURNSTILE_SECRET_KEY`, `ANALYTICS_PSEUDONYM_PEPPER`, and `RESEND_API_KEY` as Worker secrets; configure `GITHUB_WEBHOOK_SECRET` only when that webhook is enabled. Never put secret values in Git, chat, or build logs.
3. Add the exact Worker `workers.dev` hostname to Firebase Authentication's Authorized domains and Turnstile allowed hostnames for the validation environment. Do not remove `nebnotes.pages.dev`.
4. Complete a real test-inbox flow on the Worker hostname: register, receive the Firebase verification email, open the link, refresh the session/token, confirm the verified claim, and verify that CSIT Unit 2+ and protected MCQ reads are rejected for anonymous/unverified users and accepted for a verified test user.
5. Smoke-test student MCQ submission and the D1 attempt write, email/password and Google sign-in, Turnstile, role-gated admin/developer routes, media upload/read, and representative home/grade/glossary/chapter/CSIT pages. Inspect Worker runtime logs for 500s and binding/auth errors.
6. Only after all checks pass should the candidate be merged and Workers Builds allowed to deploy the `master` production revision to the Worker's `workers.dev` hostname. Verify that deployment's commit SHA and smoke-test it again.
7. Keep `https://nebnotes.pages.dev` as the canonical live website and rollback. Do not disconnect Pages, delete it, change DNS, or claim that `pages.dev` has moved to the Worker. Plan a separate hostname cutover only when a suitable Worker custom domain is available and the Worker is stable.

Do not merge solely because GitHub CI passes or a branch preview says **Deployed**. Those results do not prove production secrets are configured or Firebase email verification works.

## Verified status for PR #84 (2026-12-21)

- Latest candidate commit: `84437be7907e42ac18fe9fa271f8c95ded1c28de`.
- GitHub Actions run `50786152857` completed successfully with all 39 CI steps passing, including Python Studio tests, glossary/SEO checks, TypeScript, Next.js/OpenNext builds, Worker contract, local D1 migration checks, responsive/keyboard browser tests, and Python Studio preview browser tests.
- Cloudflare Workers Builds reports the exact candidate commit deployed as a **branch Preview** at `https://c07f22ec-nebnotes.thisiskrishnashah.workers.dev`. This is not a production deployment and does not replace the existing Pages site.
- Cloudflare Pages still serves `https://nebnotes.pages.dev` from the earlier production commit `29afc4cd6377189d52454ad23d27377207e8a6a8`. The Pages project continues to use the legacy `@cloudflare/next-on-pages` build configuration, which is incompatible with the current Next.js 16 / OpenNext Worker setup. Keep it intact as rollback.
- The exact Worker production runtime secrets/bindings have not been independently verified from this chat. The Firebase Authorized Domains entry for the Worker hostname and a real test-inbox email-verification smoke test have not been confirmed.
- No production Worker release, canonical hostname cutover, or production Firebase verification is claimed. Keep PR #84 open until those external checks are completed.
