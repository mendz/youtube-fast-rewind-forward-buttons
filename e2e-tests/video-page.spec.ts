import { expect, Locator, Page } from '@playwright/test';
import {
  test,
  getVideoLocatorElements,
  getVideoTime,
  setVideoTime,
  PLAYER_TEST_TIMEOUT_MS,
  TWO_VIDEO_TEST_TIMEOUT_MS,
  getTooltip,
  navigateToVideo,
  navigateFromHomepage,
  navigateToAnotherVideo,
} from './helpers';

test.setTimeout(PLAYER_TEST_TIMEOUT_MS);

test('should change the video time by clicking the arrows', async ({
  page,
}) => {
  await navigateToVideo(page);
  const { forwardButton, video, rewindButton } = getVideoLocatorElements(page);

  await testClickingButtons(video, forwardButton, rewindButton, page);

  await test.step('Seek repeatedly without waiting for the controls to reappear', async () => {
    await setVideoTime(video, 0);
    await forwardButton.click({ clickCount: 3 });
    let currentTime: number = await getVideoTime(video);
    expect(currentTime).toBe(15);
    await rewindButton.click({ clickCount: 3 });
    expect(await getVideoTime(video)).toBe(0);
    await rewindButton.click();
    currentTime = await getVideoTime(video);
    expect(currentTime).toBe(0);
  });
});

test('should change the video time by pressing the arrows keys', async ({
  page,
}) => {
  await navigateToVideo(page);
  const { video } = getVideoLocatorElements(page);

  await testPressingArrowKeys(video, page);

  await test.step('Pressing the Arrow Right/Left keys multiply times', async () => {
    await setVideoTime(video, 0);
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    let currentTime: number = await getVideoTime(video);
    expect(currentTime).toBe(15);
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    currentTime = await getVideoTime(video);
    expect(currentTime).toBe(0);
  });
});

test('should have the arrows and work when navigate to another video', async ({
  page,
}) => {
  test.setTimeout(TWO_VIDEO_TEST_TIMEOUT_MS);
  await navigateToVideo(page);
  await navigateToAnotherVideo(page);

  const { forwardButton, video, rewindButton } = getVideoLocatorElements(page);

  await testClickingButtons(video, forwardButton, rewindButton, page);
  await testPressingArrowKeys(video, page);
});

test('should show the tooltip with correct text', async ({ page }) => {
  await navigateToVideo(page);
  const { forwardButton, video, rewindButton } = getVideoLocatorElements(page);
  await test.step('Click the forward button, show tooltip', async () => {
    await setVideoTime(video, 0);
    await forwardButton.click();
    const tooltip = getTooltip(page);
    await expect(tooltip).toHaveText('Go forward 5 seconds (right arrow)');
  });

  await test.step('Click the forward button, show tooltip', async () => {
    await setVideoTime(video, 20);
    await rewindButton.click();
    const tooltip = getTooltip(page);
    await expect(tooltip).toHaveText('Go back 5 seconds (left arrow)');
  });
});

test('should add arrows when entering a video from the main page', async ({
  page,
}) => {
  await navigateFromHomepage(page);
  const { forwardButton, rewindButton, video } = getVideoLocatorElements(page);
  await testClickingButtons(video, forwardButton, rewindButton, page);
  await testPressingArrowKeys(video, page);
});

test('should not change video time when input or contenteditable element is focused', async ({
  page,
}) => {
  await navigateToVideo(page);
  // Helper function to test time remains unchanged
  const testTimeUnchanged = async (element: Locator) => {
    const { video } = getVideoLocatorElements(page);
    await setVideoTime(video, 10);
    const initialTime = await getVideoTime(video);

    await element.focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowLeft');

    const finalTime = await getVideoTime(video);
    expect(finalTime).toBe(initialTime);
  };

  // Test with input element
  await test.step('Focus on input element and press arrow keys', async () => {
    await page.evaluate(() => {
      const input = document.createElement('input');
      input.id = 'test-input';
      document.body.appendChild(input);
    });
    const inputLocator = page.locator('#test-input');
    await testTimeUnchanged(inputLocator);

    await page.evaluate(() => {
      const input = document.getElementById('test-input');
      if (input) {
        input.remove();
      }
    });
  });

  // Test with contenteditable element
  await test.step('Focus on contenteditable element and press arrow keys', async () => {
    await page.evaluate(() => {
      const div = document.createElement('div');
      div.id = 'test-contenteditable';
      div.contentEditable = 'true';
      document.body.appendChild(div);
    });
    const contentEditableLocator = page.locator('#test-contenteditable');
    await testTimeUnchanged(contentEditableLocator);

    await page.evaluate(() => {
      const div = document.getElementById('test-contenteditable');
      if (div) {
        div.remove();
      }
    });
  });
});

async function testClickingButtons(
  video: Locator,
  forwardButton: Locator,
  rewindButton: Locator,
  page: Page
) {
  await test.step('Click the forward button', async () => {
    await setVideoTime(video, 0);
    await forwardButton.click();
    await page.waitForTimeout(1000);
    const currentTime: number = await getVideoTime(video);
    expect(currentTime).toBe(5);
  });

  await test.step('Click the rewind button', async () => {
    await setVideoTime(video, 20);
    await rewindButton.click();
    await page.waitForTimeout(1000);
    const currentTime = await getVideoTime(video);
    expect(currentTime).toBe(15);
  });
}

async function testPressingArrowKeys(video: Locator, page: Page) {
  await test.step('Pressing the ArrowRight key', async () => {
    await setVideoTime(video, 0);
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(1000);
    const currentTime: number = await getVideoTime(video);
    expect(currentTime).toBe(5);
  });

  await test.step('Pressing the ArrowLeft key', async () => {
    await setVideoTime(video, 20);
    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(1000);
    const currentTime = await getVideoTime(video);
    expect(currentTime).toBe(15);
  });
}
