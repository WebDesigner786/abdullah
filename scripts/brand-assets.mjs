/**
 * Generates the logo files from the site's own fonts (run after changing the mark):
 *
 *   npm run brand
 *
 * Writes favicon.ico (16/32/48), apple-touch-icon.png, icons/icon-{192,512}.png,
 * icons/icon-maskable-512.png, images/brand/logo-512.png and the email header.
 * Needs Google Chrome (CHROME_PATH to override), like scripts/og-images.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
const chrome = process.env.CHROME_PATH || ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find((c) => fs.existsSync(c));
if (!chrome) throw new Error('Google Chrome not found. Set CHROME_PATH.');
const font = (pkg, file) => pathToFileURL(path.join(root, 'node_modules', pkg, 'files', file)).href;

const BG = '#0D1210', INK = '#E6EDE8', JADE = '#4FD69A';
const fonts = `@font-face{font-family:'IS Brand';src:url(${font('@fontsource/instrument-serif', 'instrument-serif-latin-400-normal.woff2')})}
@font-face{font-family:'Mono Brand';src:url(${font('@fontsource-variable/geist-mono', 'geist-mono-latin-wght-normal.woff2')});font-weight:100 900}`;

/** The mark: a serif "A" with the jade full stop from the "Abdullah." wordmark. */
const mark = ({ size, radius, scale = 1 }) => `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
*{margin:0}html,body{width:${size}px;height:${size}px;background:transparent}
.m{width:${size}px;height:${size}px;border-radius:${radius * size}px;background:${BG};position:relative;overflow:hidden}
.a{position:absolute;left:${50 - 9 * scale}%;top:${53}%;transform:translate(-50%,-50%);font-family:'IS Brand';font-size:${size * 0.78 * scale}px;line-height:1;color:${INK}}
.d{position:absolute;width:${size * 0.15 * scale}px;height:${size * 0.15 * scale}px;border-radius:50%;background:${JADE};left:${50 + 22 * scale}%;top:${50 + 21 * scale}%;transform:translate(-50%,-50%)}
</style></head><body><div class="m"><span class="a">A</span><span class="d"></span></div></body></html>`;

/** Email header band: wordmark left, domain right. Rendered at 2x for sharp screens. */
const emailHeader = `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
*{margin:0}body{width:600px;height:96px;background:${BG};display:flex;align-items:center;justify-content:space-between;padding:0 32px;box-sizing:border-box}
b{font-family:'IS Brand';font-weight:400;font-size:44px;color:${INK};letter-spacing:-.5px}b i{font-style:normal;color:${JADE}}
span{font-family:'Mono Brand';font-size:15px;color:#9FADA6}span em{font-style:normal;color:${JADE}}
</style></head><body><b>Abdullah<i>.</i></b><span><em>●</em> m-abdullah.me</span></body></html>`;

/** ICO container holding PNG images (supported by every current browser and by Google). */
const ico = (pngs) => {
  const header = Buffer.alloc(6 + 16 * pngs.length);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = header.length;
  pngs.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, e); header.writeUInt8(size >= 256 ? 0 : size, e + 1);
    header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(data.length, e + 8); header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...pngs.map((p) => p.data)]);
};

const browser = await chromium.launch({ executablePath: chrome });
const shot = async (html, width, height, scale = 1, transparent = true) => {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  const tmp = path.join(pub, `.brand-${width}-${height}-${scale}.html`);
  fs.writeFileSync(tmp, html);
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const data = await page.screenshot({ type: 'png', omitBackground: transparent });
  fs.rmSync(tmp); await page.close();
  return data;
};
const write = (rel, data) => { const f = path.join(pub, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };

const icons = [];
for (const size of [16, 32, 48]) icons.push({ size, data: await shot(mark({ size, radius: 0.22 }), size, size) });
write('favicon.ico', ico(icons));
write('icons/icon-192.png', await shot(mark({ size: 192, radius: 0.22 }), 192, 192));
write('icons/icon-512.png', await shot(mark({ size: 512, radius: 0.22 }), 512, 512));
// Square, full-bleed: iOS and Android round the corners themselves.
write('apple-touch-icon.png', await shot(mark({ size: 180, radius: 0 }), 180, 180, 1, false));
write('icons/icon-maskable-512.png', await shot(mark({ size: 512, radius: 0, scale: 0.8 }), 512, 512, 1, false));
write('images/brand/logo-512.png', await shot(mark({ size: 512, radius: 0.22 }), 512, 512));
write('images/brand/email-header.png', await shot(emailHeader, 600, 96, 2, false));
await browser.close();
console.log('Wrote favicon.ico, apple-touch-icon.png, icons/*, images/brand/*');
