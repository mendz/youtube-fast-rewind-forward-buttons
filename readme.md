# YouTube Rewind & Fast Forward Buttons

Enhance your YouTube experience with the _Rewind & Fast Forward Chrome_ extension. This tool adds dedicated buttons for rewinding and fast-forwarding videos.

### Features:

1. **Customizable Time Skips** — Choose the skip duration for each button individually, with up to four customizable buttons.

2. **Arrow Key Override** — Choose whether to synchronize the Left and Right arrow keys with your configured skip durations. (Default: No override)

3. **Media Key Integration** — Map your keyboard's media keys (Previous/Next track) to use the same skip durations as the extension buttons.

### How to Access the Options Page

1. If you've pinned the extension, click the extension icon and then click "Open the options page".
2. If you haven't pinned it, click the Chrome extensions icon; you'll have two options:
   - Click the three dots next to "YouTube Rewind & Fast Forward Buttons" and select **Options**.
   - Click the extension name, then click "Open the options page".

See the screenshots below for guidance.

![Options Page & Rewind Fast Forward buttons](./screenshots/screenshot-1400x560.png 'Options Page & Rewind Fast Forward buttons')
![Ways to open the Options page](screenshots/screenshot-1280x800.png)
![Ways to open the Options page 2](screenshots/screenshot-1280x800-3.png)

### Development

Use pnpm 12.30.1 and run `pnpm install --frozen-lockfile` from the project root. Run `pnpm check` for TypeScript checks, `pnpm test` for one Vitest run and `pnpm build` for the production ZIP.

Use `pnpm test:watch` for watch mode, `pnpm test:ui` for the interactive runner, or `pnpm test:coverage` for the HTML report in `coverage/index.html`.

### Running Playwright tests locally

Playwright loads the existing extension from `dist/webext-dev`.

1. Run `pnpm start` in one terminal. Wait for Parcel to finish the first build and leave it running.
2. Run `pnpm run playwright:test --workers=2 --trace=on` in a second terminal. After edits, wait for Parcel to finish rebuilding before rerunning the tests.

The extension runs in headless Chromium. Player tests use live YouTube, so ads and recommendations can affect timing. Two workers limit simultaneous browser sessions. Each player test allows up to two minutes for ads per video and fails early if playback stalls for 15 seconds.

Run `pnpm run playwright:report` to open the HTML report and inspect a test's trace. You can also open a saved trace directly with `pnpm exec playwright show-trace test-results/<test-folder>/trace.zip`. Replace `<test-folder>` with the test's output directory.
