# Cloudflare Workers production cutover

## Deployment model

NEB Notes is an existing Next.js 16 application using `@opennextjs/cloudflare`. Keep that adapter for this deployment. Do not migrate to vinext as part of this cutover, and do not use the legacy `@cloudflare/next-on-pages` adapter. The application uses the Node.js runtime and the canonical Worker configuration is `web/wrangler.toml` (`name = "nebnotes"`, `.open-next/worker.js`, static assets, and D1 bindings).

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

The Worker name must match `name = "nebnotes"` in `web/wrangler.toml`. If a Worker named `nebnotes` already exists, connect that Worker under **Settings → Builds** rather than creating a second Worker. The Pages project named `nebnotes` is a separate product and must not be deleted or overwritten during this step.

### Preview builds: do not enable until isolation is configured

The existing `[env.preview]` section in `web/wrangler.toml` is a named Wrangler environment; it is **not** the new Workers Previews configuration. It currently points `ANALYTICS_DB` at the production analytics database, even though `MEDIA_DB` points at the separate `nebnotes-media-preview` database.

Therefore, initially leave **Enable Preview Builds** turned off. Before enabling Worker Previews for pull requests, add a proper `[previews]` block in `web/wrangler.toml` with a dedicated preview analytics D1 database and the existing preview media database. Do not let branch previews write to the production analytics database. The preview command, once the Wrangler preview settings have been prepared, is:

```sh
cd web && npx wrangler preview
```

Worker Previews use `wrangler preview`, not OpenNext's local `opennextjs-cloudflare preview` command. The latter starts a local preview server and does not publish a Cloudflare Worker Preview.

## Runtime variables, secrets, and bindings

Workers Builds configuration and Worker runtime configuration are separate. Build variables are available only while Cloudflare is building/deploying; runtime variables and secrets are what the deployed Worker reads when handling requests. A value required by both stages must be configured in both places.

The production D1 bindings and public Firebase client settings are already declared in `web/wrangler.toml`:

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
- `GITHUB_WEBHOOK_SECRET` (only if the GitHub webhook integration is used)

Do not send secret values in chat, put them in Git, or place them in build logs. Public Firebase values and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` are intentionally public and are already in Wrangler configuration.

If `NEXT_PUBLIC_APP_URL` is needed during the Next.js build, also add it under Workers Builds **Settings → Build → Build variables and secrets**. Keep it as `https://nebnotes.pages.dev` during validation: do not change canonical origin, sitemap URLs, or `NEXT_PUBLIC_APP_URL` to a `workers.dev` hostname during the first deployment.

Once the Worker hostname is known, add that exact hostname to the Turnstile widget's allowed hostnames and `ALLOWED_TURNSTILE_HOSTNAMES` if login testing is needed there. Add it to Firebase Authentication's Authorized domains only if you need to test Google/email sign-in on that hostname. Do not remove `nebnotes.pages.dev`.

## Safe first deployment and validation

1. Connect the Worker to `krishnakumar-hq/nebnotes` with the settings above, using `master` as the production branch.
2. Keep Preview Builds disabled for now. Save and allow the first build from `master` to deploy to the Worker's `workers.dev` hostname.
3. In the Worker dashboard, verify the `ANALYTICS_DB` and `MEDIA_DB` bindings and copy the required Pages production variables/secrets into Worker runtime settings.
4. Verify the Worker hostname without changing the existing website hostname. Check the home page, grade pages, subject/chapter pages, notices, calendar, results, glossary (once its PR is merged), and CSIT pages. Check public and protected routes separately: unauthenticated admin/CSIT-protected requests must remain protected.
5. Check Worker build history, runtime logs, and errors. Confirm no 500s, missing D1 bindings, or authentication/configuration failures.
6. Keep `https://nebnotes.pages.dev` as the canonical live website and rollback. Do not attach a production custom domain, change DNS, disconnect Pages, or delete the Pages project during the first Worker deployment.
7. Only after the Worker is fully validated should the production hostname/canonical-origin cutover be planned separately. Keep Pages available for rollback until that cutover is stable.

## Current status

- Repository CI has already verified the OpenNext build, Worker contract, D1 migration files, and browser tests on the glossary branch.
- The GitHub Actions deployment workflow that required a manually supplied `CLOUDFLARE_API_TOKEN` is intentionally not used; native Workers Builds is the deployment path.
- The current Pages site remains unchanged. No Worker deployment or production hostname cutover is claimed until the Cloudflare dashboard connection has completed successfully.
