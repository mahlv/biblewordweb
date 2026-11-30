// Generates favicons, app icons and the 1200x630 Open Graph placeholder into /public.
// Run with: pnpm assets   (only needed when you change the artwork below)
// TODO: replace with the real logo artwork when the owner provides it.
import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'node:fs';

mkdirSync('public', { recursive: true });

const book = (stroke = '#b90039') => `
  <g fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M24 16.5v17"/>
    <path d="M24 16.5c-3-2.2-6.6-2.8-10.5-2v17c3.9-.8 7.5-.2 10.5 2 3-2.2 6.6-2.8 10.5-2v-17c-3.9-.8-7.5-.2-10.5 2z"/>
  </g>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <circle cx="24" cy="24" r="23" fill="#fff" stroke="#f3e1dd" stroke-width="1.5"/>${book()}</svg>`;
writeFileSync('public/favicon.svg', logoSvg);

// Icons sit on a crimson square so they read well on any launcher / tab.
const square = (pad) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <rect width="48" height="48" fill="#b90039"/>
  <g transform="translate(${pad} ${pad}) scale(${(48 - pad * 2) / 48})">
    <circle cx="24" cy="24" r="23" fill="#fff"/>${book()}</g></svg>`;
const png = (svg, size, file) => sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png().toFile(file);
await png(square(0), 32, 'public/favicon-32.png');
await png(square(0), 180, 'public/apple-touch-icon.png');
await png(square(0), 192, 'public/icon-192.png');
await png(square(0), 512, 'public/icon-512.png');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ef2d56"/><stop offset=".5" stop-color="#f7f052"/><stop offset="1" stop-color="#0051d4"/></linearGradient></defs>
  <rect width="1200" height="630" fill="#fff8f6"/>
  <rect y="618" width="1200" height="12" fill="url(#g)"/>
  <g transform="translate(90 120) scale(3.4)"><circle cx="24" cy="24" r="23" fill="#fff" stroke="#f3e1dd" stroke-width="1.5"/>${book()}</g>
  <text x="90" y="400" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="104" fill="#3a0a00">Bible Word</text>
  <text x="90" y="470" font-family="Arial, Helvetica, sans-serif" font-size="40" fill="#5c3f41">AI Study &amp; Notes</text>
  <text x="90" y="545" font-family="Georgia, serif" font-style="italic" font-size="44" fill="#b90039">Read. Record. Pray.</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og.png');
console.log('assets written to public/');
