const fs = require('node:fs');
const AdmZip = require('adm-zip');

const productionDir = 'dist/webext-prod';
const destZipPath = 'dist/youtube-rewind-fastforward-buttons.zip';

function banner(title) {
  const line = '~'.repeat(39);
  const padding = ' '.repeat(Math.floor((line.length - title.length) / 2));
  return `\n  ${line}\n  ${padding}${title}\n  ${line}\n`;
}

try {
  if (!fs.existsSync(`${productionDir}/manifest.json`)) {
    throw new Error('Missing production manifest. Run pnpm run build first.');
  }

  if (fs.existsSync(destZipPath)) {
    console.info(banner('BUILD CLEANING'));
    console.info(`Replacing '${destZipPath}'`);
  }

  console.info(banner('ZIPPING...'));
  console.info(`  INPUT: '${productionDir}'`);
  const zip = new AdmZip();
  zip.addLocalFolder(
    productionDir,
    '',
    (filename) => !filename.endsWith('.ts')
  );
  fs.writeFileSync(destZipPath, zip.toBuffer());
  console.info(banner('DONE!'));
  console.info(`  OUTPUT: '${destZipPath}'`);
} catch (error) {
  console.error('\x1b[33m%s\x1b[0m', banner('ERROR!') + error.stack);
  process.exitCode = 1;
}
