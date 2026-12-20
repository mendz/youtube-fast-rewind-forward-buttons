/** @jest-environment node */

import { JSDOM } from 'jsdom';
import { setupCustomButtonsStylesSync } from '../ui/button-styles-sync';

it('should retry style sync with a timer when window is undefined', () => {
  const dom = new JSDOM(
    '<div class="ytp-delhi-modern"><button></button></div>'
  );
  global.document = dom.window.document;
  jest.useFakeTimers();

  try {
    const timeout = jest.spyOn(global, 'setTimeout');
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);

    setupCustomButtonsStylesSync(document.querySelector('button')!);

    expect(timeout).toHaveBeenCalledWith(expect.any(Function), 100);
  } finally {
    jest.restoreAllMocks();
    jest.useRealTimers();
    Reflect.deleteProperty(global, 'document');
    dom.window.close();
  }
});
