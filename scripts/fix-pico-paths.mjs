import { Reporter } from '@parcel/plugin';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { pathToFileURL } from 'node:url';

function banner(title) {
  const line = '~'.repeat(45);
  return `\n${line}\n   ${title}\n${line}\n`;
}

function fixPicoPaths(manifest) {
  const original = readFileSync(manifest, 'utf8');
  // Parcel can emit literal or JSON-escaped Windows separators.
  const fixed = original
    .replaceAll('"css\\pico\\', '"css/pico/')
    .replaceAll('"css\\\\pico\\\\', '"css/pico/');
  if (fixed !== original) {
    writeFileSync(manifest, fixed);
  }

  // HTML uses hashed bundles, but web_accessible_resources promises stable URLs.
  const directory = new URL('css/pico/', manifest);
  mkdirSync(directory, { recursive: true });
  for (const file of ['pico.min.css', 'pico.colors.min.css']) {
    copyFileSync(
      new URL(`../src/css/pico/${file}`, import.meta.url),
      new URL(file, directory)
    );
  }
  console.info(
    banner(
      fixed !== original
        ? 'Pico CSS paths fixed in manifest.json'
        : 'No pico CSS paths needed fixing.'
    )
  );
}

export default new Reporter({
  report({ event }) {
    if (event.type !== 'buildSuccess') {
      return;
    }

    for (const { filePath } of event.bundleGraph.getEntryBundles()) {
      if (basename(filePath) !== 'manifest.json') {
        continue;
      }

      console.info(banner('FIXING PICO CSS PATHS IN MANIFEST'), filePath);
      try {
        fixPicoPaths(pathToFileURL(filePath));
      } catch (error) {
        console.error(
          '\x1b[33m%s\x1b[0m',
          banner('ERROR FIXING PICO CSS PATHS') + filePath
        );
        throw error;
      }
    }
  },
});
