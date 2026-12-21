import { expect, it, vi } from 'vitest';
import { chrome } from '../__utils__/chrome-mock';

it('returns promises for storage reads and writes', async () => {
  await expect(chrome.storage.sync.get(['forwardSeconds'])).resolves.toEqual(
    {}
  );
  await expect(
    chrome.storage.sync.set({ forwardSeconds: '5' })
  ).resolves.toBeUndefined();
});

it('dispatches changes once per registered listener and supports removal and cleanup', () => {
  const event = chrome.storage.onChanged;
  const first = vi.fn();
  const second = vi.fn();
  const changes = { forwardSeconds: { oldValue: '5', newValue: '10' } };
  event.addListener(first);
  event.addListener(first);
  event.addListener(second);
  event.callListeners(changes, 'sync');
  expect(first).toHaveBeenCalledWith(changes, 'sync');
  event.removeListener(first);
  event.callListeners(changes, 'local');
  event.clearListeners();
  event.callListeners(changes, 'sync');
  expect(first).toHaveBeenCalledOnce();
  expect(second).toHaveBeenCalledTimes(2);
  expect(second).toHaveBeenLastCalledWith(changes, 'local');
});
