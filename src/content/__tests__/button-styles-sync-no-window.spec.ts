/** @vitest-environment node */

import { expect, it, vi } from 'vitest';
import { JSDOM } from 'jsdom';
import { setupCustomButtonsStylesSync } from '../ui/button-styles-sync';

it('should retry style sync with a timer when window is undefined', () => {
  const dom = new JSDOM(
    '<div class="ytp-delhi-modern"><button></button></div>'
  );
  global.document = dom.window.document;
  vi.useFakeTimers();

  try {
    const timeout = vi.spyOn(global, 'setTimeout');
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);

    setupCustomButtonsStylesSync(document.querySelector('button')!);

    expect(timeout).toHaveBeenCalledWith(expect.any(Function), 100);
  } finally {
    vi.restoreAllMocks();
    vi.useRealTimers();
    Reflect.deleteProperty(global, 'document');
    dom.window.close();
  }
});
