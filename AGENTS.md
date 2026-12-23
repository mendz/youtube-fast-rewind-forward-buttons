# Agent instructions

This Manifest V3 Chrome extension adds seek buttons and keyboard shortcuts to YouTube. Use TypeScript, Parcel, and pnpm.

## Maintenance and review

- One person maintains this project. Solve demonstrated problems with the simplest approach that works. Prefer existing tools and built-in features before adding abstractions, scripts, or configuration.
- Before adding dependencies or third-party GitHub Actions, assess necessity, maintenance activity, security, and compatibility. Explain significant changes and avoid unrelated upgrades.
- For significant changes, investigate and agree on an approach before implementation. Keep unrelated work in separate PRs.
- Review the final diff against the base branch for concrete issues. Evaluate review comments independently and verify CI after pushing.

## Architecture

- Preserve YouTube's native controls, behavior, and seek feedback. Prefer narrowly scoped CSS for visual fixes when sufficient. Consider repeated clicks, keyboard use, theater mode, fullscreen, and different player UI variants.
- Start with `src/manifest.json` for entry points and permissions. Keep permission changes minimal and explain them in the PR.
- `src/content/content.ts` handles initialization, YouTube SPA navigation, and keyboard listeners. Before changing player setup or cleanup, read the [content overview](src/content/README.md) and [trigger flows](src/content/content-trigger-flows.md). Keep YouTube DOM selectors in `src/content/selectors.ts`.
- `src/options/options-page.ts` saves settings to `chrome.storage.sync`. The content script loads them and listens to `chrome.storage.onChanged`. Preserve stored keys and migration behavior. In `src/shared/types.ts`, `IStorageOptions` uses strings for seconds and `IOptions` uses numbers.
- `src/background/service-worker.ts` opens What's New on extension updates. The popup links to options and What's New.

## Development

- `pnpm run start` cleans `dist/webext-dev`, then watches the extension and continuously type-checks the app. Load that directory as the unpacked extension.
- `pnpm run build` packages `dist/webext-prod` into `dist/youtube-rewind-fastforward-buttons.zip`. Keep each target's cleanup independent. Share build logic such as the Pico path reporter in `scripts/fix-pico-paths.mjs`. Preserve useful logs and error reporting.

## Code conventions

- Use kebab-case filenames, PascalCase classes and components, and camelCase variables. Always use braces for `if` statements.
- Prefer explicit interfaces and enums. After imports, place interfaces, types, then module-level constants before functions.

## Testing

- After code changes, run `pnpm run check` and `pnpm run test`. The check type-checks the app, Vitest suites, and Playwright specs without running browser tests.
- Update affected Vitest specs in `src/**/__tests__` and Playwright specs in `e2e-tests/`. Keep test helpers in `__utils__`. Use the Chrome mocks in `vitest.setup.ts` and `src/__utils__/chrome-mock.ts` for unit tests.
- Preserve behavioral coverage. Investigate failures before changing assertions or increasing timeouts. Use traces and targeted reruns to distinguish regressions from ads, bot verification, buffering, or YouTube UI variants.
- **Only run Playwright when explicitly requested**, including for permission changes. Follow the [README](readme.md#running-playwright-tests-locally). Leave `pnpm start` running, wait for the development build, and use two workers. Flag outstanding browser checks for UI or DOM changes.

## GitHub Actions lockfile

- Every workflow in `.github/workflows/` must be registered in `actions.lock`, even if it has no `uses:` steps. GitHub blocks runs of unregistered workflows.
- From the repository root, run `gh actions-lock` after adding, renaming, or removing workflows or changing action references. Then run `gh actions-lock --verify` to check the pins against GitHub.
- Review changed commits and repository IDs. Commit the generated `.github/workflows/actions.lock` with the workflow edits. Never edit it by hand or automatically accept moved pins.

## Releases

Continue development through PRs into `master`. Keep the published version number until preparing the next release. Git tags identify the exact commits shipped to the Chrome Web Store.

1. Review changes since the last published tag. Check that the tag and Chrome Web Store version agree. Only bump the version when explicitly requested. Run `pnpm run updateVersion X.Y.Z` to update `package.json` and `src/manifest.json` together.
2. Update `CHANGELOG.md` with user-facing changes and relevant maintenance. In `src/background/whats-new-page/whats-new-data.ts`, add or update the unreleased entry using the existing date format and concise, user-facing `new`, `fixed`, or `improved` items. Skip internal-only changes in What's New.
3. Run `pnpm run check`, `pnpm run test`, and `pnpm run lint`. Follow the Playwright rule above. Verify CI and merge the release PR.
4. From a clean, up-to-date `master`, record the full commit SHA with `git rev-parse HEAD` and run `pnpm run build`. Verify the ZIP's integrity, root manifest version, permissions, and referenced files. Give the maintainer the SHA and `dist/youtube-rewind-fastforward-buttons.zip` for manual upload.
5. Wait for the maintainer to confirm Chrome Web Store publication. Approval alone is insufficient. Create and push the `X.Y.Z` tag (no `v` prefix) at the **recorded build SHA**, even if `master` has advanced. Publish the GitHub release from that tag and verify the remote tag and release. Leave the version unchanged.

### GitHub release notes

Follow the established format of recent GitHub releases. Use `vX.Y.Z - Short summary` for the release title and repeat it as an H2 in the body.

- Group bullets under relevant H3 headings, such as `✨ Features`, `🐛 Bug Fixes`, `🎨 UI`, `🧹 Chore`, and `📚 Documentation`. Put user-facing changes first and omit empty sections.
- Describe each change in the past tense and link the corresponding PRs using `[#N](https://github.com/mendz/youtube-fast-rewind-forward-buttons/pull/N)`, replacing both instances of `N` with the PR number.
- End with `**Full Changelog**: https://github.com/mendz/youtube-fast-rewind-forward-buttons/compare/PREVIOUS...X.Y.Z`, substituting the two tag names.
