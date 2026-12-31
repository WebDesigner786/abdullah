/**
 * Generates branded 1200×630 social preview cards (Open Graph / Twitter) for
 * every page into public/images/og/. Run locally after changing page titles
 * or adding a project, then commit the JPGs:
 *
 *   npm run og
 *
 * Needs Google Chrome installed (set CHROME_PATH if it's not in the default place).
 * Vercel does not run this; it only serves the committed images.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public', 'images', 'og');
const chrome =
  process.env.CHROME_PATH ||
  [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
  ].find((candidate) => fs.existsSync(candidate));

const font = (pkg, file) => pathToFileURL(path.join(root, 'node_modules', pkg, 'files', file)).href;
const asset = (p) => pathToFileURL(path.join(root, 'public', p)).href;

// Card copy. Keep titles short: they are set large.
// Node 22.18+/24 strips TypeScript types natively, so the site's own data is reused.
const { PROJECTS } = await import(pathToFileURL(path.join(root, 'src', 'content', 'projects.ts')).href);
const cards = [
  { key: 'about', eyebrow: 'About', title: 'Developer, student, <em>builder.</em>', line: 'From 7th-grade web pages to shipping AI products at NUST SEECS.' },
  { key: 'services', eyebrow: 'Services', title: 'Web &amp; AI development, <em>idea to live.</em>', line: 'Full-stack apps, MVPs, AI features and automation. Pakistan and remote.' },
  { key: 'projects', eyebrow: 'Projects', title: 'Things I’ve <em>actually</em> built.', line: 'SaaS, AI and full-stack case studies, and where each one stands.' },
  { key: 'contact', eyebrow: 'Contact', title: 'Got an idea? <em>Let’s talk.</em>', line: 'Freelance projects, internships and hackathon teams.' },
  { key: 'cv', eyebrow: 'Curriculum vitae', title: 'Muhammad Abdullah <em>CV</em>', line: 'BS Computer Science, NUST SEECS · Full-stack &amp; AI products.' },
  { key: 'recovery-sheet', eyebrow: 'Free tool', title: 'Distributor <em>recovery sheet.</em>', line: 'Kis dukan ka kitna udhaar, aur kab se. Print karein ya Excel mein chalayein.' },
  // Projects with their own ogImage ship a hand-made card.
  ...PROJECTS.filter((p) => !p.ogImage).map((p) => ({
    key: `project-${p.slug}`,
    eyebrow:
      p.status === 'In active development'
        ? 'Case study · In development'
        : `Case study · ${p.status === 'Demo' ? 'Demo' : p.category.split(' · ')[0]}`,
    title: `${p.name}<em>.</em>`,
    line: p.tagline,
    // A long name wraps to three lines and would push the text into the footer.
    long: p.name.length > 28,
    shot: asset(p.image.replace(/\.webp$/, '-800w.webp')),
  })),
];

const html = (card) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Instrument Serif Card';src:url(${font('@fontsource/instrument-serif', 'instrument-serif-latin-400-normal.woff2')})}
@font-face{font-family:'Instrument Serif Card';font-style:italic;src:url(${font('@fontsource/instrument-serif', 'instrument-serif-latin-400-italic.woff2')})}
@font-face{font-family:'Geist Card';src:url(${font('@fontsource-variable/geist', 'geist-latin-wght-normal.woff2')});font-weight:100 900}
@font-face{font-family:'Geist Mono Card';src:url(${font('@fontsource-variable/geist-mono', 'geist-mono-latin-wght-normal.woff2')});font-weight:100 900}
*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#0D1210;color:#E6EDE8;font-family:'Geist Card';position:relative;overflow:hidden}
.glow{position:absolute;inset:0;background:radial-gradient(620px 420px at 88% 18%,rgba(79,214,154,.15),transparent 70%)}
.text{position:absolute;left:80px;top:88px;width:${card.shot ? 560 : 900}px}
.eyebrow{font-family:'Geist Mono Card';font-size:21px;letter-spacing:3px;text-transform:uppercase;color:#4FD69A}
h1{font-family:'Instrument Serif Card';font-weight:400;font-size:${card.long ? 76 : card.shot ? 96 : 92}px;line-height:1.02;margin:26px 0 0;letter-spacing:-.5px}
h1 em{color:#4FD69A}
p{font-size:27px;line-height:1.4;color:#9FADA6;margin:26px 0 0}
.foot{position:absolute;left:80px;right:80px;bottom:58px;display:flex;justify-content:space-between;align-items:center;font-family:'Geist Mono Card';font-size:22px}
.foot b{font-family:'Instrument Serif Card';font-weight:400;font-size:34px}.foot b i{color:#4FD69A;font-style:normal}
.url{color:#9FADA6}.url span{color:#4FD69A}
.shot{position:absolute;right:70px;top:110px;width:470px;background:#E6EDE8;padding:10px 10px 34px;transform:rotate(2.5deg);box-shadow:0 30px 60px rgba(0,0,0,.55);border-radius:4px}
.shot img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top}
</style></head><body><div class="glow"></div>
<div class="text"><div class="eyebrow">${card.eyebrow}</div><h1>${card.title}</h1><p>${card.line}</p></div>
${card.shot ? `<div class="shot"><img src="${card.shot}"></div>` : ''}
<div class="foot"><b>Abdullah<i>.</i></b><span class="url"><span>●</span> m-abdullah.me</span></div>
</body></html>`;

if (!chrome) throw new Error('Google Chrome not found. Set CHROME_PATH.');
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: chrome });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const card of cards) {
  const file = path.join(out, `${card.key}.html`);
  fs.writeFileSync(file, html(card));
  await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(out, `${card.key}.jpg`), type: 'jpeg', quality: 86 });
  fs.rmSync(file);
}
await browser.close();
console.log(`Wrote ${cards.length} cards to public/images/og/`);
