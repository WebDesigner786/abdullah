/**
 * Checks the built site in dist/ before it goes live. Run after `npm run build`:
 *
 *   npm run check
 *
 * For every prerendered page: one <h1>, a title (≤ 65 chars) and description (≤ 165),
 * a canonical URL, valid JSON-LD, an og:image that exists, and internal links that
 * resolve to a built page or file. Also: sitemap ↔ pages, llms.txt, robots.txt,
 * and that no phone number is published anywhere. Exits 1 on any failure.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE = 'https://www.m-abdullah.me';
const errors = [];
const fail = (where, message) => errors.push(`${where}: ${message}`);

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const files = walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html') && !f.endsWith('404.html'));
const routeOf = (file) => {
  const rel = path.relative(dist, file).split(path.sep).join('/').replace(/\.html$/, '');
  return rel === 'index' ? '/' : `/${rel}`;
};
const routes = new Set(htmlFiles.map(routeOf));
const exists = (urlPath) => {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]).replace(/\/$/, '') || '/';
  return routes.has(clean) || fs.existsSync(path.join(dist, clean)) || clean.startsWith('/api/');
};
const attr = (html, re) => (html.match(re) || [])[1];
const decode = (s = '') => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const file of htmlFiles) {
  const route = routeOf(file);
  const html = fs.readFileSync(file, 'utf8');

  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(route, `${h1s} <h1> elements (want exactly 1)`);

  const title = decode(attr(html, /<title>([^<]*)<\/title>/));
  if (!title) fail(route, 'missing <title>');
  else if (title.length > 65) fail(route, `title is ${title.length} chars (max 65): "${title}"`);

  const description = decode(attr(html, /<meta name="description" content="([^"]*)"/));
  if (!description) fail(route, 'missing meta description');
  else if (description.length > 165) fail(route, `description is ${description.length} chars (max 165)`);

  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const expected = route === '/' ? `${SITE}/` : `${SITE}${route}`;
  if (canonical !== expected) fail(route, `canonical is ${canonical ?? 'missing'} (want ${expected})`);

  const ogImage = attr(html, /<meta property="og:image" content="([^"]*)"/);
  if (!ogImage) fail(route, 'missing og:image');
  // Pages built from the media feed use the card image hosted on the media site.
  else if (ogImage.startsWith('https://media.m-abdullah.me/')) {
    if (!route.startsWith('/projects/')) fail(route, `og:image on the media host outside a project page: ${ogImage}`);
  } else if (!ogImage.startsWith(SITE) || !fs.existsSync(path.join(dist, ogImage.slice(SITE.length)))) fail(route, `og:image not found in build: ${ogImage}`);

  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!jsonLd.length) fail(route, 'no JSON-LD');
  for (const [, block] of jsonLd) {
    try {
      const data = JSON.parse(block);
      if (!data['@context'] || !(data['@graph'] || data['@type'])) fail(route, 'JSON-LD missing @context or @graph/@type');
    } catch (error) {
      fail(route, `JSON-LD does not parse: ${error.message}`);
    }
  }

  for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = decode(href);
    if (/^(mailto:|tel:|data:|#|javascript:)/.test(url)) continue;
    let internal = null;
    if (url.startsWith('/') && !url.startsWith('//')) internal = url;
    else if (url.startsWith(SITE)) internal = url.slice(SITE.length) || '/';
    if (internal && !exists(internal)) fail(route, `broken internal link ${url}`);
  }
  for (const [, srcset] of html.matchAll(/\ssrcset="([^"]+)"/gi)) {
    for (const candidate of srcset.split(',')) {
      const src = candidate.trim().split(/\s+/)[0];
      if (src.startsWith('/') && !exists(src)) fail(route, `missing srcset image ${src}`);
    }
  }
}

// Sitemap lists exactly the prerendered pages.
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const locs = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc.replace(SITE, '').replace(/\/$/, '') || '/'));
for (const route of routes) if (!locs.has(route)) fail('sitemap.xml', `missing ${route}`);
for (const loc of locs) if (!routes.has(loc)) fail('sitemap.xml', `lists ${loc}, which was not built`);

for (const name of ['robots.txt', 'llms.txt']) {
  const file = path.join(dist, name);
  if (!fs.existsSync(file) || fs.statSync(file).size < 50) fail(name, 'missing or empty');
}
if (!/Sitemap: https:\/\/www\.m-abdullah\.me\/sitemap\.xml/i.test(fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8'))) fail('robots.txt', 'no Sitemap line');

// Privacy: only the email is public. Pakistani mobile numbers in any text output fail the build.
const PHONE = /(?:\+92|0092|\b0)[\s-]?3\d{2}[\s-]?\d{7}\b/;
for (const file of files.filter((f) => /\.(html|js|txt|xml|json)$/.test(f))) {
  if (PHONE.test(fs.readFileSync(file, 'utf8'))) fail(path.relative(dist, file), 'contains what looks like a phone number');
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s) in the build:\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ Build checks passed: ${htmlFiles.length} pages, sitemap, llms.txt, robots.txt, links, JSON-LD, OG images, no phone numbers.`);
