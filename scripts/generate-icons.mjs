/**
 * Run this script ONCE to generate PWA icon PNGs:
 *   node scripts/generate-icons.mjs
 *
 * Requires: npm install -D sharp (or: npm install -g sharp)
 */

import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const iconsDir = path.join(__dirname, '..', 'public', 'icons');

if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

const svgSource = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512" fill="#0f0f0f"/>
  <text
    x="256"
    y="320"
    font-family="Georgia, serif"
    font-size="280"
    font-weight="bold"
    text-anchor="middle"
    fill="#c9a84c"
  >V</text>
</svg>
`;

const svgBuffer = Buffer.from(svgSource);

async function generate(size, filename) {
  await sharp(svgBuffer).resize(size, size).png().toFile(path.join(iconsDir, filename));
  console.log(`✓ Generated ${filename} (${size}x${size})`);
}

await generate(192, 'icon-192x192.png');
await generate(512, 'icon-512x512.png');
await generate(180, 'apple-touch-icon.png');
await generate(32, 'favicon-32x32.png');
await generate(16, 'favicon-16x16.png');

console.log('\nAll icons generated in public/icons/');
