import {
  BrowserContext,
  chromium,
  errors,
  expect,
  Locator,
  Page,
  test as base,
} from '@playwright/test';
import fs from 'fs';
import path from 'path';

const EXTENSION_PATH = `../dist/webext-dev`;
const VIDEO_ID = 'HGl75kurxok';
const OTHER_VIDEO_LINK = `yt-lockup-view-model a[href^="/watch?v="]:not([href^="/watch?v=${VIDEO_ID}"]):visible`;
const AD_TIMEOUT_MS = 120_000;
const PLAYBACK_STALL_MS = 15_000;
export const PLAYER_TEST_TIMEOUT_MS = AD_TIMEOUT_MS + 60_000;

export const TWO_VIDEO_TEST_TIMEOUT_MS = PLAYER_TEST_TIMEOUT_MS + AD_TIMEOUT_MS;
const HOMEPAGE_INIT_MS = 2_000;
const HOMEPAGE_LOAD_MS = 15_000;
const PLAYER_READY_MS = 8_000;
const NAVIGATION_MS = 10_000;
const SEEK_TIMEOUT_MS = 10_000;
const PLAYBACK_SAMPLE_MS = 5_000;
const SKIP_CLICK_MS = 750;

export const OPTIONS_DEFAULT_VALUES = {
  rewindSecondsInput: '5',
  forwardSecondsInput: '5',
  shouldOverrideKeysCheckbox: false,
  secondarySeconds: {
    checkboxIsEnabled: false,
    rewindSeconds: '5',
    forwardSeconds: '5',
  },
};

export const OPTIONS_CHANGED_VALUES = {
  rewindSecondsInput: '40',
  complexRewindSecondsInput: '70',
  forwardSecondsInput: '50',
  complexForwardSecondsInput: '4121',
  shouldOverrideKeysCheckbox: true,
  secondarySeconds: {
    checkboxIsEnabled: false,
    rewindSeconds: '15',
    forwardSeconds: '20',
    complexForwardSecondaryInput: '4121',
    complexRewindSecondaryInput: '4121',
  },
};

export const BUTTON_SUBMIT_SELECTOR = 'button:has-text("Save and close")';

export const test = base.extend<{
  extension: { context: BrowserContext; id: string };
  context: BrowserContext;
  extensionId: string;
}>({
  // eslint-disable-next-line no-empty-pattern
  extension: async ({}, use) => {
    const pathToExtension = path.resolve(__dirname, EXTENSION_PATH);
    const context = await chromium.launchPersistentContext('', {
      headless: false,
      args: [
        // the new headless arg for chrome v109+. Use '--headless=chrome'
        // as arg for browsers v94-108.
        `--headless=new`,
        `--disable-extensions-except=${pathToExtension}`,
        `--load-extension=${pathToExtension}`,
        // Prevent Chrome from disabling unpacked extensions when Developer mode is off.
        // Chrome 134+ does this after reload. See: https://github.com/microsoft/playwright/issues/34711
        `--disable-features=ExtensionDisableUnsupportedDeveloper`,
      ],
    });

    try {
      // Enable Developer mode so unpacked extensions stay enabled after page reload.
      // Chrome 134+ disables them otherwise. See: https://github.com/microsoft/playwright/issues/34711
      const devModePage = await context.newPage();
      await devModePage.goto('chrome://extensions/');
      await devModePage.getByLabel('Developer mode').click();
      await devModePage
        .getByRole('button', { name: 'Load unpacked' })
        .waitFor();
      // The extension is listed even when its Manifest V3 worker is idle.
      const { name } = JSON.parse(
        await fs.promises.readFile(
          path.join(pathToExtension, 'manifest.json'),
          'utf8'
        )
      );
      const id = await devModePage
        .locator('extensions-item')
        .filter({ has: devModePage.getByText(name, { exact: true }) })
        .getAttribute('id', { timeout: 5000 });
      if (!id) {
        throw new Error(`Missing Chrome extension ID for ${name}`);
      }
      await devModePage.close();

      await use({ context, id });
    } finally {
      await context.close();
    }
  },
  context: async ({ extension }, use) => use(extension.context),
  extensionId: async ({ extension }, use) => use(extension.id),
});

export function getVideoLocatorElements(page: Page) {
  const video = page.locator('#movie_player video');
  const rewindButton = page.locator('#ml-custom-rewind-button');
  const forwardButton = page.locator('#ml-custom-forward-button');
  const secondaryRewindButton = page.locator('#ml-custom-double-rewind-button');
  const secondaryForwardButton = page.locator(
    '#ml-custom-double-forward-button'
  );
  return {
    forwardButton,
    video,
    rewindButton,
    secondaryRewindButton,
    secondaryForwardButton,
  };
}

export function getTooltip(page: Page): Locator {
  return page.locator('div.ytp-tooltip-text-wrapper span.ytp-tooltip-text');
}

export function getVideoTime(video: Locator): Promise<number> {
  return video.evaluate((video: HTMLVideoElement) => video.currentTime);
}

export async function setVideoTime(
  video: Locator,
  newTimeInSeconds: number
): Promise<void> {
  await expect(video).toBeVisible();
  await video.evaluate((media: HTMLVideoElement, seconds) => {
    media.pause();
    media.currentTime = seconds;
  }, newTimeInSeconds);
  // currentTime can reflect the target before the browser finishes seeking.
  await expect
    .poll(
      () =>
        video.evaluate((media: HTMLVideoElement) =>
          media.paused && !media.seeking ? media.currentTime : null
        ),
      {
        timeout: SEEK_TIMEOUT_MS,
        message: `Wait for the video to settle at ${newTimeInSeconds}s`,
      }
    )
    .toBe(newTimeInSeconds);
}

export async function navigateToVideo(page: Page) {
  await openHomepage(page);
  await openSearchResult(page);
  await prepareVideo(page);
}

async function openHomepage(page: Page) {
  await page.goto('https://www.youtube.com/', { timeout: HOMEPAGE_LOAD_MS });
}

async function openSearchResult(page: Page) {
  const search = page.locator('input[name="search_query"]').first();
  await expect(search).toBeEditable();
  await page.waitForFunction(() => !!customElements.get('ytd-app'), undefined, {
    timeout: NAVIGATION_MS,
  });
  // YouTube can accept a search before the homepage finishes initializing.
  await page.waitForTimeout(HOMEPAGE_INIT_MS);
  await search.fill(VIDEO_ID);
  await search.press('Enter');
  await page.waitForURL('**/results?**', { timeout: NAVIGATION_MS });
  const link = page.locator(`a[href*="/watch?v=${VIDEO_ID}"]:visible`).first();
  await clickVideoLink(page, link);
}

async function clickVideoLink(page: Page, link: Locator) {
  const href = await link.getAttribute('href', { timeout: NAVIGATION_MS });
  const target = new URL(href ?? '', page.url());
  const id = target.searchParams.get('v');
  if (!id || id === new URL(page.url()).searchParams.get('v')) {
    throw new Error(`Expected a different video, got ${target.href}`);
  }
  await link.click({ timeout: NAVIGATION_MS });
  await page.waitForURL(
    (url) =>
      url.origin === target.origin &&
      url.pathname === '/watch' &&
      url.searchParams.get('v') === id,
    { timeout: NAVIGATION_MS }
  );
}

export async function navigateToAnotherVideo(page: Page) {
  const { video } = getVideoLocatorElements(page);
  const previousSource = await video.evaluate(
    (media: HTMLVideoElement) => media.currentSrc
  );
  const link = page.locator(OTHER_VIDEO_LINK).first();
  await clickVideoLink(page, link);
  // YouTube can update the URL before replacing the previous media source.
  await expect
    .poll(
      () =>
        video.evaluate(
          (media: HTMLVideoElement, oldSource) =>
            !!media.currentSrc && media.currentSrc !== oldSource,
          previousSource
        ),
      {
        timeout: PLAYER_READY_MS,
        message: 'Wait for the next video source',
      }
    )
    .toBe(true);
  await prepareVideo(page);
}

async function prepareVideo(page: Page) {
  const { video } = getVideoLocatorElements(page);
  await video.waitFor({ state: 'visible', timeout: PLAYER_READY_MS });
  await handleAds(page);
  await setVideoTime(video, 0);
}

async function getPlaybackState(video: Locator) {
  return video.evaluate(
    async (media: HTMLVideoElement) => {
      media.muted = true;
      if (
        media.paused &&
        !media.ended &&
        media.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA
      ) {
        try {
          await media.play();
        } catch (error) {
          // YouTube can replace the source while switching to or from an ad.
          if (!(error instanceof DOMException && error.name === 'AbortError')) {
            throw error;
          }
        }
      }
      return {
        ad: !!media.closest('.ad-showing, .ad-interrupting'),
        time: media.currentTime,
        playing:
          !media.paused &&
          !media.ended &&
          media.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA,
      };
    },
    undefined,
    { timeout: PLAYBACK_SAMPLE_MS }
  );
}

async function trySkipAd(skip: Locator) {
  if (await skip.isVisible()) {
    try {
      await skip.click({ timeout: SKIP_CLICK_MS });
    } catch (error) {
      // A countdown or an ad transition can make Skip temporarily unavailable.
      if (!(error instanceof errors.TimeoutError)) {
        throw error;
      }
    }
  }
}

async function handleAds(page: Page) {
  const { video } = getVideoLocatorElements(page);
  const skip = page
    .locator('ytd-player .ad-showing .ytp-skip-ad-button:visible')
    .first();
  let lastProgress = Date.now();
  let previousTime = -1;
  let wasAd = false;

  await expect
    .poll(
      async () => {
        const { ad, time, playing } = await getPlaybackState(video);

        // A gap between consecutive ads can briefly remove the ad class.
        const contentStarted =
          !ad && !wasAd && playing && previousTime >= 0 && time > previousTime;
        if (time !== previousTime || ad !== wasAd) {
          lastProgress = Date.now();
        } else if (Date.now() - lastProgress >= PLAYBACK_STALL_MS) {
          throw new Error(
            `${ad ? 'Ad' : 'Video'} playback stalled at ${time}s`
          );
        }
        previousTime = time;
        wasAd = ad;

        if (ad) {
          await trySkipAd(skip);
        }
        return contentStarted;
      },
      {
        message: 'Waiting for YouTube content to play after ads',
        timeout: AD_TIMEOUT_MS,
        intervals: [250, 500],
      }
    )
    .toBe(true);
}

export async function getOptionFilePath(extensionId: string): Promise<string> {
  return geFilePath(extensionId, 'options');
}

export async function getWhatsNewFilePath(
  extensionId: string
): Promise<string> {
  return geFilePath(extensionId, 'whats-new-page', 'background/whats-new-page');
}

async function geFilePath(
  extensionId: string,
  fileName: 'options' | 'whats-new-page',
  folderPath = ''
): Promise<string> {
  const extFolderPath = path.join(__dirname, EXTENSION_PATH, `/${folderPath}/`);
  const files = await fs.promises.readdir(extFolderPath);
  const foundedFileName = files.find((file: string) =>
    new RegExp(`${fileName}.*html$`).test(file)
  );
  if (fileName) {
    const path = folderPath?.length ? `${folderPath}/` : '';
    return `chrome-extension://${extensionId}/${path}${foundedFileName}`;
  }
  throw new Error(`Couldn't find the option page!`);
}

/**
 * Fill the inputs with the new values to test the options page.
 *
 * This function will fill the inputs of the options page with the values
 * that are not the default values. The values are stored in the
 * `OPTIONS_CHANGED_VALUES` object.
 *
 * @param rewindSecondsInput The input element for the rewind seconds.
 * @param forwardSecondsInput The input element for the forward seconds.
 * @param shouldOverrideKeysCheckbox The checkbox element for overriding the
 *   arrow keys.
 * @param shouldOverrideMediaKeysCheckbox The checkbox element for overriding
 *   the media keys.
 * @param isComplex If true, the function will fill the inputs with the
 *   `complexRewindSecondsInput` and `complexForwardSecondsInput` values.
 */
export async function fillInputsWithChangedValues(
  rewindSecondsInput: Locator,
  forwardSecondsInput: Locator,
  shouldOverrideKeysCheckbox: Locator,
  shouldOverrideMediaKeysCheckbox: Locator,
  isComplex = false,
  secondarySeconds?: {
    checkboxIsEnabledInput: Locator;
    rewindSecondsInput?: Locator;
    forwardSecondsInput?: Locator;
  }
) {
  const rewindValue = isComplex
    ? OPTIONS_CHANGED_VALUES.complexRewindSecondsInput
    : OPTIONS_CHANGED_VALUES.rewindSecondsInput;
  const forwardValue = isComplex
    ? OPTIONS_CHANGED_VALUES.complexForwardSecondsInput
    : OPTIONS_CHANGED_VALUES.forwardSecondsInput;

  await rewindSecondsInput.fill(rewindValue);
  await forwardSecondsInput.fill(forwardValue);

  await shouldOverrideKeysCheckbox.check();
  await shouldOverrideMediaKeysCheckbox.check();

  if (secondarySeconds?.checkboxIsEnabledInput) {
    await secondarySeconds.checkboxIsEnabledInput.check();
    const secondaryRewindValue = isComplex
      ? OPTIONS_CHANGED_VALUES.secondarySeconds.complexRewindSecondaryInput
      : OPTIONS_CHANGED_VALUES.secondarySeconds.rewindSeconds;
    const secondaryForwardValue = isComplex
      ? OPTIONS_CHANGED_VALUES.secondarySeconds.complexForwardSecondaryInput
      : OPTIONS_CHANGED_VALUES.secondarySeconds.forwardSeconds;

    await secondarySeconds.rewindSecondsInput?.fill(secondaryRewindValue);
    await secondarySeconds.forwardSecondsInput?.fill(secondaryForwardValue);
  }
}

export function getOptionsInputs(page: Page) {
  const rewindSecondsInput = page.locator('input#rewind');
  const forwardSecondsInput = page.locator('input#forward');
  const shouldOverrideArrowKeysCheckbox = page.locator(
    'input#override-arrow-keys'
  );
  const shouldOverrideMediaKeysCheckbox = page.locator(
    'input#override-media-keys'
  );
  const rewindOutput = page.locator('small output#rewindValue');
  const forwardOutput = page.locator('small output#forwardValue');

  const rewindSecondaryInput = page.locator('input#rewind-secondary');
  const forwardSecondaryInput = page.locator('input#forward-secondary');

  const rewindSecondaryOutput = page.locator(
    'small output#rewind-secondaryValue'
  );
  const forwardSecondaryOutput = page.locator(
    'small output#forward-secondaryValue'
  );
  const enableMoreButtonsCheckbox = page.locator('input#enable-more-buttons');

  return {
    rewindSecondsInput,
    forwardSecondsInput,
    shouldOverrideArrowKeysCheckbox,
    shouldOverrideMediaKeysCheckbox,
    rewindOutput,
    forwardOutput,
    rewindSecondaryInput,
    forwardSecondaryInput,
    rewindSecondaryOutput,
    forwardSecondaryOutput,
    enableMoreButtonsCheckbox,
  };
}

export async function navigateFromHomepage(page: Page) {
  await openHomepage(page);
  const link = page
    .locator('ytd-rich-item-renderer')
    .filter({ hasNot: page.locator('ytd-ad-slot-renderer') })
    .locator(OTHER_VIDEO_LINK)
    .first();
  // On a fresh profile, Home may stay empty until content plays after the ads.
  const emptyFeed = page.locator('ytd-feed-nudge-renderer:visible');
  await link.or(emptyFeed).first().waitFor({ timeout: NAVIGATION_MS });
  if (!(await link.isVisible())) {
    test.setTimeout(TWO_VIDEO_TEST_TIMEOUT_MS);
    await openSearchResult(page);
    const { video } = getVideoLocatorElements(page);
    await video.waitFor({ state: 'visible', timeout: PLAYER_READY_MS });
    await handleAds(page);
    await openHomepage(page);
  }
  await clickVideoLink(page, link);
  await prepareVideo(page);
}

export async function getShadowHostSupportLinks(page: Page) {
  const shadowHost = page.locator('support-links');
  await shadowHost.waitFor(); // Ensure the custom element itself is in the DOM
  return shadowHost;
}
