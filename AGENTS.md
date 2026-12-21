# Agent instructions

This Manifest V3 Chrome extension adds seek buttons and keyboard shortcuts to YouTube. Use TypeScript, Parcel, and pnpm. Keep changes focused on the requested behavior.

## Architecture

- Start with `src/manifest.json` for entry points and permissions. Keep permission changes minimal and explain them in the PR.
- `src/content/content.ts` handles initialization, YouTube SPA navigation, and keyboard listeners. Before changing player setup or cleanup, read the [content overview](src/content/README.md) and [trigger flows](src/content/content-trigger-flows.md). Keep YouTube DOM selectors in `src/content/selectors.ts`.
- `src/options/options-page.ts` saves settings to `chrome.storage.sync`. The content script loads them and listens to `chrome.storage.onChanged`. Preserve stored keys and migration behavior. In `src/shared/types.ts`, `IStorageOptions` uses strings for seconds and `IOptions` uses numbers.
- `src/background/service-worker.ts` opens What's New on extension updates. The popup links to options and What's New.

## Development

- `pnpm run start` cleans `dist/webext-dev`, then watches the extension and type-checks the app. Load that directory as the unpacked extension.
- `pnpm run build` produces `dist/webext-prod` and `dist/youtube-rewind-fastforward-buttons.zip`. Check the Parcel reporter in `scripts/fix-pico-paths.mjs` when changing Pico assets or paths.

## Code conventions

- Use kebab-case filenames, PascalCase classes and components, and camelCase variables. Always use braces for `if` statements.
- Prefer explicit interfaces and enums. After imports, place interfaces, types, then module-level constants before functions.

## Testing

- After code changes, run `pnpm run check` and `pnpm run test`. The check type-checks the app, Vitest suites, and Playwright specs without running browser tests.
- Update affected Vitest specs in `src/**/__tests__` and Playwright specs in `e2e-tests/`. Keep test helpers in `__utils__`. Use the Chrome mocks in `vitest.setup.ts` and `src/__utils__/chrome-mock.ts` for unit tests.
- **Only run Playwright when explicitly requested**, including for permission changes. For UI or DOM changes, flag any outstanding browser checks. Playwright loads `dist/webext-dev`.

## GitHub Actions lockfile

- Every workflow in `.github/workflows/` must be registered in `actions.lock`, even if it has no `uses:` steps. GitHub blocks runs of unregistered workflows.
- From the repository root, run `gh actions-lock` after adding, renaming, or removing workflows or changing action references. Then run `gh actions-lock --verify` to check the pins against GitHub.
- Review changed commits and repository IDs. Commit the generated `.github/workflows/actions.lock` with the workflow edits. Never edit it by hand or automatically accept moved pins.

## Releases

- Use `pnpm run updateVersion X.Y.Z` to update `package.json` and `src/manifest.json` together.
- For What's New, review the branch diff against the base branch. Skip internal-only changes. In `src/background/whats-new-page/whats-new-data.ts`, add or update the unreleased version entry using the existing date format and concise, user-facing `new`, `fixed`, or `improved` items.
