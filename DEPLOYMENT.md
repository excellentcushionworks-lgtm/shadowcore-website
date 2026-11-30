# ShadowCore Control Center — deployment preparation

`worker.js` is the original source supplied by the owner, saved without changes. Do not merge into the production branch until the current Cloudflare configuration has been verified.

## Existing Cloudflare Worker

Keep the existing Worker, database, domain, Discord OAuth redirect URI, and secrets. Do not create a new database or run migrations for this backup.

Before enabling a deployment, obtain the existing Wrangler configuration (for example, from an authenticated local terminal in a separate empty directory using `npx wrangler init --from-dash discord-workspace-api`, after confirming the Worker name). Review any generated files for credentials before committing. Confirm the exact Worker name, compatibility date/flags, D1 binding `DB` and its database name and ID, routes, and existing variables. Do not guess values or deploy a placeholder config.

The source expects `DB`, `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`, `SESSION_SECRET`, and `PLATFORM_SECRET`. Keep secret values in Cloudflare; never commit them. Preserve dashboard variables using `keep_vars: true` where appropriate; that setting is not a substitute for configuring the D1 binding.

In Cloudflare Builds verify the production branch, root directory and commands. Keep preview deployments disabled unless separately configured with isolated resources. Use a dry run before deployment; a successful build does not establish successful login or bot synchronization. Back up existing data and record the active version before changing production. Verify Discord login, access restrictions, rank cards, and bot sync afterwards.

References: https://developers.cloudflare.com/workers/ci-cd/builds/ and https://developers.cloudflare.com/workers/wrangler/configuration/.
