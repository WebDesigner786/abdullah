/**
 * Static prerendering: turns the SPA into real HTML pages so search engines
 * and link previews see full content without running JavaScript.
 * Runs after `vite build` (client) and `vite build --ssr` (server bundle).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE_URL = 'https://www.m-abdullah.me';

const serverEntry = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, STATIC_PATHS } = serverEntry;
const { buildLlmsTxt } = await import('./llms-txt.mjs');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

// Preload the fonts used above the fold (latin subsets): body, serif, serif italic, mono.
const assets = fs.readdirSync(path.join(dist, 'assets'));
const preloadFonts = assets
  .filter((file) => /^(geist-latin-wght-normal|geist-mono-latin-wght-normal|instrument-serif-latin-400-normal|instrument-serif-latin-400-italic)-.*\.woff2$/.test(file))
  .map((file) => `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`);

const write = (route, file) => {
  const { html, head } = render(route);
  const page = template
    .replace('<!--app-head-->', [head, ...preloadFonts].join('\n    '))
    .replace('<div id="root"><!--app-html-->', `<div id="root" data-route="${route}">${html}`);
  const target = path.join(dist, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, page);
  return target;
};

for (const route of STATIC_PATHS) {
  write(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`);
}
// Vercel serves /404.html for unknown paths.
write('/404', '404.html');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${STATIC_PATHS.map(
  (route) =>
    `  <url><loc>${route === '/' ? `${SITE_URL}/` : SITE_URL + route}</loc><lastmod>${today}</lastmod></url>`,
).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'llms.txt'), buildLlmsTxt(serverEntry));
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${STATIC_PATHS.length} pages + 404, sitemap with ${STATIC_PATHS.length} URLs.`);
