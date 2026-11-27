# Agent Instructions

**Read [`CLAUDE.md`](./CLAUDE.md) for general agent/contributor conventions and follow the additional project-specific conventions below.**

@CLAUDE.md

## Test organization

- Preserve existing test locations until those tests are next maintained. Migrate incrementally; do not perform a repository-wide move solely to normalize the layout.
- For future additions, place new tests in the owning directory's `__tests__/`, for example `src/pages/llmodels/forms/__tests__/` or `scripts/__tests__/`.
- When maintaining an existing test, move only the affected file into the corresponding `__tests__/`. Update relative imports, mock paths, path calculations, and documented commands in the same change.
- Move files instead of leaving duplicate copies. Recursive discovery supports both layouts throughout the transition.
- Keep the existing `*.test.ts`, `*.test.tsx`, `*.test.mts`, or `*.test.mjs` naming. Use `*.test.mts` for tests that need `node:test` module mocks.

## Verifying UI changes in a browser

Unit tests run in JSDOM against mocked APIs — they never exercise real rendering, routing, or backend data. Before reporting a UI change as done, walk the affected screens in a real browser:

- Start the dev server: `npm run dev` → `http://localhost:9000`. It proxies API prefixes to `PROXY_HOST` from `.env.local` (default `http://localhost:8080`, a locally running gpustack server — keep one up, or pages render empty). Repoint `PROXY_HOST` at a deployed cluster only for release visual checks, and restore it afterwards.
- Drive the screens with the Playwright MCP tools (`browser_navigate`, `browser_snapshot`, `browser_click`, …). Routing is hash-based: `/#/usage/overview`, never `/usage/overview`.
- Reading code is not verification: every touched screen gets an actual pass, plus a screenshot when the change is visual.
- Screenshots and session artifacts land in `.playwright-mcp/` in the repo root — never commit them.

## Release

The build and release pipeline lives in the private ops workspace outside this
repository (see the workspace-level `AGENTS.md` one directory up). Nothing
release-related — manifests, registry names, environment hosts — is stored in
this repo.
