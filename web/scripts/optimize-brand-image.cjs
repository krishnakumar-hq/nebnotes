const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const publicDirectory = path.resolve(__dirname, '../public');
const sourcePath = path.join(publicDirectory, 'neb-notes-logo.png');
const outputPath = path.join(publicDirectory, 'neb-notes-logo-optimized.webp');

async function main() {
  if (!fs.existsSync(sourcePath)) {
    throw new Error('The canonical NEB Notes Nepal logo source is missing.');
  }

  const sourceMetadata = await sharp(sourcePath).metadata();
  if (!sourceMetadata.width || !sourceMetadata.height || sourceMetadata.width !== sourceMetadata.height) {
    throw new Error('The canonical logo source must remain a square image.');
  }

  await sharp(sourcePath)
    .resize({ width: 128, height: 128, fit: 'contain', withoutEnlargement: true })
    .webp({ quality: 88, alphaQuality: 90, effort: 5 })
    .toFile(outputPath);

  const sourceBytes = fs.statSync(sourcePath).size;
  const outputBytes = fs.statSync(outputPath).size;
  if (outputBytes >= sourceBytes) {
    fs.rmSync(outputPath, { force: true });
    throw new Error(`Optimized logo was not smaller than the source (${outputBytes} >= ${sourceBytes} bytes).`);
  }

  console.log(`Optimized official logo: ${sourceBytes} -> ${outputBytes} bytes (${Math.round((1 - outputBytes / sourceBytes) * 100)}% smaller).`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
