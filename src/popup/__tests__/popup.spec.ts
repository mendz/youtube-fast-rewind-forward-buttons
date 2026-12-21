import { readFileSync } from 'node:fs';
import { beforeAll, expect, it } from 'vitest';
import { chrome } from '../../__utils__/chrome-mock';

beforeAll(async () => {
  const html = readFileSync('src/popup/popup.html', 'utf8');
  document.body.innerHTML = new DOMParser().parseFromString(
    html,
    'text/html'
  ).body.innerHTML;
  await import('../popup');
});

it('opens the extension options from the popup button', () => {
  document.querySelector('button')!.click();
  expect(chrome.runtime.openOptionsPage).toHaveBeenCalledOnce();
});

it('opens the bundled release notes in a new tab and cancels navigation', () => {
  const click = new MouseEvent('click', { cancelable: true });
  document.getElementById('whats-new-link')!.dispatchEvent(click);
  expect(click.defaultPrevented).toBe(true);
  expect(chrome.tabs.create).toHaveBeenCalledWith({
    url: expect.stringMatching(
      /^chrome-extension:\/\/[a-p]{32}\/background\/whats-new-page\/whats-new-page\.html$/
    ),
  });
});
