# Changelog

### [1.4.5](https://github.com/mendz/youtube-fast-rewind-forward-buttons/compare/1.4.4...1.4.5) (2026-12-22)

### Bug Fixes

* **player:** Keep the rewind and fast-forward buttons visible and clickable during repeated five-second skips while preserving YouTube's seek indicator ([#107](https://github.com/mendz/youtube-fast-rewind-forward-buttons/pull/107))

### Maintenance

* **build:** Separate development and production builds and switch to pnpm ([#108](https://github.com/mendz/youtube-fast-rewind-forward-buttons/pull/108), [#110](https://github.com/mendz/youtube-fast-rewind-forward-buttons/pull/110))
* **tests:** Restore Playwright tracing on Node 26, stabilize YouTube tests and migrate unit tests to Vitest ([#109](https://github.com/mendz/youtube-fast-rewind-forward-buttons/pull/109), [#111](https://github.com/mendz/youtube-fast-rewind-forward-buttons/pull/111))
* **ci:** Isolate coverage reporting and lock GitHub Actions dependencies ([#111](https://github.com/mendz/youtube-fast-rewind-forward-buttons/pull/111), [#112](https://github.com/mendz/youtube-fast-rewind-forward-buttons/pull/112))

### [1.4.4](https://github.com/mendz/youtube-fast-rewind-forward-buttons/compare/1.4.3...1.4.4) (2026-02-19)

### Features

* **options:** Clearer options page labels & button transition improvements ([#94](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/94))

### Bug Fixes

* **player:** Buttons sometimes don't show — SPA navigation, race conditions, and reliability improvements ([#93](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/93))
* **player:** Buttons are still misaligned in cinema mode and Fullscreen since the YouTube UI update ([#89](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/89))

### Chore

* **content:** Content folder restructure: Logical subfolders and shared types ([#95](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/95))
* **dependencies:** Update dependencies ([#96](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/96))
* **assets:** Update screenshot assets with new versions for various resolutions

### [1.4.3](https://github.com/mendz/youtube-fast-rewind-forward-buttons/compare/1.4.2...1.4.3) (2025-10-19)

### Features

* **player:** YouTube new UI support ([#81](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/81))

### Bug Fixes

* **test:** Fix `doubleRewindButtonId` expectation in a test ([#75](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/75))

### Documentation

* **docs:** Fix wording for deprecated option comments ([#78](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/78))
* **docs:** Add AGENTS guide for Codex ([#74](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/74))

### Chore

* **dependencies:** Update dependencies ([#73](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/73))

### [1.4.2](https://github.com/mendz/youtube-fast-rewind-forward-buttons/compare/1.4.1...1.4.2) (2025-06-25)

### Features

* **options:** New UI using Picocss ([#68](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/68))
* **options:** Add secondary seconds options with configuration for rewind and forward durations ([#67](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/67))
* **icons:** Update SVG rendering for rewind and fast forward icons with new dimensions and styles ([#66](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/66))
* **options:** Add number formatting for seconds and update options UI with few options ([#65](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/65))

### Documentation

* **readme:** Update readme + screenshots + icons ([#71](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/71))

### Chore

* **dependencies:** Update dependencies ([#62](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/62))

### [1.4.1](https://github.com/mendz/youtube-fast-rewind-forward-buttons/compare/1.4.0...1.4.1) (2025-01-24)

### Bug Fixes

* **manifest:** Remove tab permission ([#59](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/59))

### Chore

* **manifest:** Remove unnecessary 'tabs' permission from manifest.json ([#58](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/58))

### [1.4.0](https://github.com/mendz/youtube-fast-rewind-forward-buttons/compare/1.3.0...1.4.0) (2025-01-21)

### Features

* **options:** Update styles + add buy me coffee button ([#49](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/49))

### Bug Fixes

* **focus:** Fix focus issue ([#53](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/53), [#54](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/54))

### Documentation

* **readme:** Update README text and screenshots & improve what's new page layout ([#55](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/55))

### Chore

* **dependencies:** Update dependencies ([#51](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/51))

### [1.3.0](https://github.com/mendz/youtube-fast-rewind-forward-buttons/compare/1.2.1...1.3.0) (2023-11-19)

### Chore

* **release:** Bump to version 1.3.0 ([#44](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/44))

### [1.2.1](https://github.com/mendz/youtube-fast-rewind-forward-buttons/compare/1.2.0...1.2.1) (2022-11-01)

### Bug Fixes

* **run-trigger:** :bug: Re-added webNavigation to trigger the run function when navigating ([#22](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/22)) ([454f71c](https://github.com/mendz/youtube-fast-rewind-forward-buttons/commits/454f71cb87e6ef1f27d84c79ab6e5fdac709ebf7))

### Testing

* **test(e2e tests):** 🧪 Add E2E tests (Playwright) ([#20](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/20)) ([0bf7fb9](https://github.com/mendz/youtube-fast-rewind-forward-buttons/commits/0bf7fb956c1822a8e3774294a76db43aa045dd5f))
* **test(unit-tests):** 🧪 Add Unit Tests (Jest)  ([#15](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/15)) ([065789d](https://github.com/mendz/youtube-fast-rewind-forward-buttons/commits/065789d18008e88e8f9512521d527506073420b7))

### Chore

* **dependencies:** 📦 Update dependencies ([#18](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/18)) ([a4c1387](https://github.com/mendz/youtube-fast-rewind-forward-buttons/commits/a4c1387d1e9fa5426d66192c3627425b5a913601))
* **build(typescript):** 🏗️ Add Parcel 2.5.0 to build the extension with TypeScript ([#16](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/16)) ([6241540](https://github.com/mendz/youtube-fast-rewind-forward-buttons/commits/6241540555767fc2b0a5e566868fc617f9f8ce63))

## [1.2.0](https://github.com/mendz/youtube-fast-rewind-forward-buttons/compare/1.1.0...1.2.0) (2022-04-05)


### Features

* **typeScript:** Move to TypeScript ([#8](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/8)) ([7699768](https://github.com/mendz/youtube-fast-rewind-forward-buttons/commits/76997683c122be8f6f0b9c6cd973cc077d4a5d29))
* **update-options:** Listen to changed options and updated the rewind and forward buttons ([#9](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/9)) ([f962f53](https://github.com/mendz/youtube-fast-rewind-forward-buttons/commits/f962f531b3b58e902dddaf39c7cd990e993a72cb))
* **update-version:** Add script to update the version ([#10](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/10)) ([e8268bb](https://github.com/mendz/youtube-fast-rewind-forward-buttons/commits/e8268bb2220072c1d28f82aaa058f35705204f93))
* **changelog:** Add standard-version to generate changelogs ([#14](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/14)) ([f7ae045](https://github.com/mendz/youtube-fast-rewind-forward-buttons/commits/f7ae045d3cb2a43457ed9e2ba23c6e2e6de858d0))


### Bug Fixes

* **tooltip:** Tooltip position ([#11](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/11)) ([c7ece6f](https://github.com/mendz/youtube-fast-rewind-forward-buttons/commits/c7ece6f17a3f224402bc56f7fa486066f41d538a))


### Chore

* **dependencies:** Add SonarJS eslint rules and @types/chrome ([#6](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/6)) ([3e70962](https://github.com/mendz/youtube-fast-rewind-forward-buttons/commits/3e70962a8fbd1a87e69faad444ffda4be7da2df7))
* **dependencies:** Update dependencies ([#5](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/5)) ([40648b9](https://github.com/mendz/youtube-fast-rewind-forward-buttons/commits/40648b9c31d4a007e85a62c168f52552fdf57b95))
* **update-manifest:** Upgrade to manifest version 3 ([#7](https://github.com/mendz/youtube-fast-rewind-forward-buttons/issues/7)) ([dfdb992](https://github.com/mendz/youtube-fast-rewind-forward-buttons/commits/dfdb9924d7d61b51eca832d176540df4f88dd818))

## [1.1.0](https://github.com/mendz/youtube-fast-rewind-forward-buttons/compare/bf6814c...1.1.0) (2022-04-03)

First Release