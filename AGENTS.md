<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Dev server quirks

The dev server runs in Docker (`sysamco-dev-landing-1`, edge `http://landing.sysamco.localhost:4300`). Turbopack degrades badly when files or cache directories are deleted underneath it (including `.next/types`): response times spiral from ~100ms to tens of seconds in `application-code`. The fix is always `docker restart sysamco-dev-landing-1` — not code changes. If the service feels slow, check `docker logs sysamco-dev-landing-1 --tail 30` for multi-second request times before assuming a code regression.
