import { beforeEach, describe, expect, it, vi } from 'vitest';
import { chrome } from '../../__utils__/chrome-mock';
import '../service-worker';

describe('chrome.runtime.onInstalled listener', () => {
  beforeEach(() => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
  });

  it('should log versions and call openWhatsNewPage when there is an update from version 1.4.0', () => {
    chrome.runtime.getManifest.mockReturnValue({
      version: '1.4.1',
      manifest_version: 3,
      name: '',
    });

    // Trigger the onInstalled event with UPDATE reason and previous version 1.4.0
    chrome.runtime.onInstalled.callListeners({
      reason: chrome.runtime.OnInstalledReason.UPDATE,
      previousVersion: '1.4.0',
    });

    // Ensure the version logging occurs
    expect(console.info).toHaveBeenCalledWith('Previous Version: 1.4.0');
    expect(console.info).toHaveBeenCalledWith('Current Version: 1.4.1');

    // Check that openWhatsNewPage is called for the update
    expect(chrome.tabs.create).toHaveBeenCalled();
  });

  it('should NOT log versions and call openWhatsNewPage when there is no update', () => {
    chrome.runtime.getManifest.mockReturnValue({
      version: '1.4.0',
      manifest_version: 3,
      name: '',
    });

    chrome.runtime.onInstalled.callListeners({
      reason: chrome.runtime.OnInstalledReason.CHROME_UPDATE,
      previousVersion: '1.3.0',
    });

    // Ensure the version logging occurs
    expect(console.info).toHaveBeenCalledWith('Previous Version: 1.3.0');
    expect(console.info).toHaveBeenCalledWith('Current Version: 1.4.0');

    // Check that openWhatsNewPage is called for the update
    expect(chrome.tabs.create).not.toHaveBeenCalled();
  });

  it('should NOT log versions and call openWhatsNewPage when the previous version is not 1.3.0', () => {
    chrome.runtime.getManifest.mockReturnValue({
      version: '1.4.0',
      manifest_version: 3,
      name: '',
    });

    chrome.runtime.onInstalled.callListeners({
      reason: chrome.runtime.OnInstalledReason.CHROME_UPDATE,
      previousVersion: '1.2.0',
    });

    // Ensure the version logging occurs
    expect(console.info).toHaveBeenCalledWith('Previous Version: 1.2.0');
    expect(console.info).toHaveBeenCalledWith('Current Version: 1.4.0');

    // Check that openWhatsNewPage is called for the update
    expect(chrome.tabs.create).not.toHaveBeenCalled();
  });

  it('should NOT log versions and call openWhatsNewPage when the previous version the same as the current version', () => {
    chrome.runtime.getManifest.mockReturnValue({
      version: '1.4.0',
      manifest_version: 3,
      name: '',
    });

    chrome.runtime.onInstalled.callListeners({
      reason: chrome.runtime.OnInstalledReason.CHROME_UPDATE,
      previousVersion: '1.4.0',
    });

    // Ensure the version logging occurs
    expect(console.info).toHaveBeenCalledWith('Previous Version: 1.4.0');
    expect(console.info).toHaveBeenCalledWith('Current Version: 1.4.0');

    // Check that openWhatsNewPage is called for the update
    expect(chrome.tabs.create).not.toHaveBeenCalled();
  });
});
