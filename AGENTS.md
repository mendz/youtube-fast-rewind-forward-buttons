<!-- AI agent instructions tailored for the YouTube Rewind & Fast Forward Buttons repo -->
# AI agent instructions

This repository is a TypeScript Chrome extension that injects content scripts into YouTube pages, provides an options UI, and ships Playwright E2E and Vitest unit tests. Use these instructions to be productive quickly.

Keep guidance concise and actionable. If you change behavior that affects tests, update `e2e-tests/` and the Vitest suites under `src/**/__tests__`.

Key locations and why they matter
- `src/` — extension implementation. Important subfolders:
  - `shared/` — shared types (`types.ts`). Used by content and options.
  - `content/` — injected scripts that interact with the YouTube player. Entry: `content.ts`. Subfolders: `buttons/` (buttons, helper), `player/` (handle-video-player, wait-for-player), `events/` (event-keys), `ui/` (tooltip, button-styles-sync). `selectors.ts` remains at root. Changes here affect runtime behavior and E2E tests.
    - `selectors.ts` — Centralized location for all YouTube DOM selectors. Use this to maintain consistency and avoid magic strings.
  - `background/` — service worker logic and feature flags (see `service-worker.ts`). Use this for cross-tab state and messaging.
    - `whats-new-page/` — changelog page shown automatically on extension updates. Includes HTML, CSS, TypeScript, tests, and test helpers.
  - `options/` — the options page implementation (`options-page.ts`, `options.html`) and CSS. This is the canonical source of user-settings handling.
  - `popup/` — popup implementation (`popup.html`, `popup.ts`, `popup.css`) that provides a button to open the options page.
  - `web-components/` — reusable UI pieces used by popup/options.
  - `icons/` — icon assets directory (PNG files and SVG) for extension icons.
- `manifest.json` — permission and entry points for content/background/pages. Keep schema changes minimal and document them in PRs.
- `scripts/` — developer utilities (e.g. `updateVersion.js`, `fix-pico-paths.mjs`, `zip-ext.js`). Use these for packaging and version bumps.
- `e2e-tests/` — Playwright integration specs. Update when changing UI flows or DOM selectors.

Important developer workflows (commands)
- Development watch: `pnpm run start` — cleans `dist/`, starts Parcel watch on `src/manifest.json`, and reapplies minor path fixes for development.
- Build for release: `pnpm run build` — creates production bundle and `dist/youtube-rewind-fastforward-buttons.zip`.
- Quick zip: `pnpm run zip:ext` — regenerate distributable archive.
- Typecheck & lint: `pnpm run check`, `pnpm run lint`, `pnpm run prettier`.
- Unit tests:
  - Run once with `pnpm test`, watch with `pnpm test:watch`, or collect coverage with `pnpm test:coverage`.
  - Target a file with `pnpm test src/content/__tests__/buttons.spec.ts` and optionally filter with `-t "<name pattern>"`.
- GitHub Actions lockfile:
  - Every workflow in `.github/workflows/` must be registered in `actions.lock`, even if it has no `uses:` steps. GitHub blocks runs of unregistered workflows.
  - From the repository root, run `gh actions-lock` after adding, renaming, or removing workflows or changing action references. Then run `gh actions-lock --verify` to check the pins against GitHub.
  - Review changed commits and repository IDs. Commit the generated `.github/workflows/actions.lock` with the workflow edits. Never edit it by hand or automatically accept moved pins.
- Playwright:
  - `pnpm run playwright:test` — run E2E tests (see `playwright.config.ts`), tests live in `e2e-tests/`.
  - `pnpm run playwright:test:debug` — debug Playwright tests interactively.
  - `pnpm run playwright:report` — show Playwright test report.
  - `pnpm run playwright:codegen` — generate Playwright test code.
- Release workflow:
  - `pnpm run updateVersion` — update version script utility.

Project-specific patterns and conventions
- TypeScript-first: prefer explicit interfaces and enums. Shared types are in `types.d.ts` and `src/shared/types.ts`.
- Place shared interfaces first, then types, followed by module-level `const` declarations directly after imports and before any function bodies.
- File naming: kebab-case for files (e.g. `buttons.ts`), PascalCase for classes/components, camelCase for variables.
- Tests: colocate test helpers under `__utils__` and name specs `<feature>.spec.ts` or `<feature>.test.ts`.
- Chrome API stubbing: unit tests rely on `vitest.setup.ts` and `src/__utils__/chrome-mock.ts`. Do not import real chrome APIs in unit tests.
- Styling: shared CSS lives under `src/css/pico/` — `scripts/fix-pico-paths.mjs` is used during builds to repatch asset paths. If you update Pico or assets, update that script.
- **if statements:** always use curly brackets (no single-line bodies without braces).

  ```ts
  // BAD
  if (!video?.src) return null;

  // GOOD
  if (!video?.src) {
    return null;
  }
  ```

Integration and messaging
- Content scripts communicate with the background service worker via standard chrome.runtime messaging. Look for usages of `chrome.runtime.sendMessage` and `chrome.runtime.onMessage` across `content/` and `background/`.
- Options page persists settings that content scripts read; the `options-page.ts` and `content/buttons/helper.ts` are good starting points to trace the settings flow.

Examples of repository-specific intents
- When changing a selector used by the Playwright tests, update the tests under `e2e-tests/` and update any screenshots in `screenshots/`.
- When adding a manifest permission, document why in the PR and run the E2E tests — missing permissions will fail runtime scenarios.

Small rules for AI edits
- Keep changes minimal and scoped. Prefer updating or adding a single file unless a multi-file change is required.
- Run `pnpm run check` and `pnpm run test` after code changes. If adding UI or DOM changes, remind the user to run Playwright tests or update `e2e-tests/` accordingly — do **not** run Playwright/E2E tests unless the user explicitly asks you to.
- Preserve public APIs (message formats, settings keys in `types.d.ts`) unless you update all callsites and tests.

Where to look when debugging
- Runtime issues on YouTube pages: `src/content/*` and `src/content/player/handle-video-player.ts`.
- Background messaging/state: `src/background/service-worker.ts`.
- Options/serialization bugs: `src/options/options-page.ts`.
- Packaging / build quirks: `scripts/fix-pico-paths.mjs` and `package.json` scripts.

If unsure or blocked
- Run the unit tests locally; if the user asks, they can run Playwright and inspect `playwright-report/` and `test-results/` for failing test artifacts.
- Ask for clarification and include failing test names or stack traces. Prefer concrete, small PRs for behavior changes.
