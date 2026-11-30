// Generates the logo, favicons, app icons and the 1200x630 Open Graph image into /public
// from the source artwork public/assets/bw-logo.png.  Run with: pnpm assets
import sharp from 'sharp';
import { readFileSync, rmSync } from 'node:fs';

const SRC = 'public/assets/bw-logo.png';
const src = readFileSync(SRC);

/** Circular crop of the logo (transparent corners), resized to `size`. */
const circle = async (size) => {
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}"/></svg>`);
  return sharp(src).resize(size, size).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
};
const square = (size) => sharp(src).resize(size, size).png().toBuffer();

// Header / footer logo (displayed at up to 40px; 2x for retina)
await sharp(await circle(96)).toFile('public/logo.png');
// Favicons (circle, transparent corners) and app icons (full-bleed square)
await sharp(await circle(32)).toFile('public/favicon-32.png');
await sharp(await circle(48)).toFile('public/favicon-48.png');
await sharp(await square(180)).toFile('public/apple-touch-icon.png');
await sharp(await square(192)).toFile('public/icon-192.png');
await sharp(await square(512)).toFile('public/icon-512.png');
rmSync('public/favicon.svg', { force: true });

// Open Graph image
const logoB64 = (await circle(260)).toString('base64');
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ef2d56"/><stop offset=".5" stop-color="#f7f052"/><stop offset="1" stop-color="#0051d4"/></linearGradient></defs>
  <rect width="1200" height="630" fill="#fff8f6"/>
  <rect y="618" width="1200" height="12" fill="url(#g)"/>
  <image x="90" y="110" width="260" height="260" href="data:image/png;base64,${logoB64}"/>
  <text x="90" y="460" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="104" fill="#3a0a00">Bible Word</text>
  <text x="90" y="520" font-family="Arial, Helvetica, sans-serif" font-size="38" fill="#5c3f41">AI Study &amp; Notes</text>
  <text x="90" y="585" font-family="Georgia, serif" font-style="italic" font-size="40" fill="#b90039">Read. Record. Pray.</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og.png');
console.log('assets written to public/');
