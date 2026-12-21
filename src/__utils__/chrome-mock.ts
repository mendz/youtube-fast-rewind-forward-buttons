import { vi } from 'vitest';
import type { IOptions, IStorageOptions } from '../shared/types';

type StorageListener = Parameters<
  typeof chrome.storage.onChanged.addListener
>[0];
type InstallListener = Parameters<
  typeof chrome.runtime.onInstalled.addListener
>[0];
// Existing installations can contain both numeric and string settings.
type StoredOptions = {
  [K in keyof IOptions]?: IOptions[K] | IStorageOptions[K];
};

// Keep listeners registered at module load for the lifetime of the isolated test file.
const chromeMock = {
  storage: {
    sync: {
      get: vi.fn<(keys: string[]) => Promise<StoredOptions>>(async () => ({})),
      set: vi.fn<(items: Partial<IStorageOptions>) => Promise<void>>(
        async () => {}
      ),
    },
    onChanged: createEvent<Parameters<StorageListener>>(),
  },
  runtime: {
    openOptionsPage: vi.fn(async (): Promise<void> => {}),
    OnInstalledReason: {
      UPDATE: 'update',
      CHROME_UPDATE: 'chrome_update',
    } as const,
    onInstalled: createEvent<Parameters<InstallListener>>(),
    getManifest: vi.fn<typeof chrome.runtime.getManifest>(() => ({
      name: 'Test extension',
      version: '1.0.0',
      manifest_version: 3,
    })),
    getURL: vi.fn(
      (path: string) =>
        new URL(path, 'chrome-extension://aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa/')
          .href
    ),
  },
  tabs: {
    create: vi.fn(
      async ({
        url,
      }: chrome.tabs.CreateProperties): Promise<chrome.tabs.Tab> => ({
        url,
        id: 1,
        index: 0,
        windowId: 1,
        groupId: -1,
        pinned: false,
        highlighted: true,
        active: true,
        frozen: false,
        incognito: false,
        selected: true,
        discarded: false,
        autoDiscardable: true,
      })
    ),
  },
};

function createEvent<Args extends unknown[]>() {
  const listeners = new Set<(...args: Args) => void>();
  return {
    addListener(listener: (...args: Args) => void) {
      listeners.add(listener);
    },
    removeListener(listener: (...args: Args) => void) {
      listeners.delete(listener);
    },
    callListeners(...args: Args) {
      for (const listener of [...listeners]) {
        listener(...args);
      }
    },
    clearListeners() {
      listeners.clear();
    },
  };
}

export { chromeMock as chrome };
