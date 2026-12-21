import { afterEach, expect, it, vi } from 'vitest';
import '../support-links';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  document.body.replaceChildren();
});

it('renders the review link and loads the bundled stylesheet into the shadow root', async () => {
  vi.stubEnv('NODE_ENV', 'development');
  const css = 'a { color: blue; }';
  const fetchStyle = vi.fn().mockResolvedValue(new Response(css));
  vi.stubGlobal('fetch', fetchStyle);
  const links = document.createElement('support-links');
  document.body.append(links);
  expect(
    links.shadowRoot?.querySelector('#rate-us')?.getAttribute('href')
  ).toContain('/reviews');
  expect(fetchStyle).toHaveBeenCalledWith(
    chrome.runtime.getURL('web-components/support-links.css')
  );
  await vi.waitFor(() => {
    expect(links.shadowRoot?.querySelector('style')?.textContent).toBe(css);
  });
});
