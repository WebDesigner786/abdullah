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
const { render, STATIC_PATHS, getProject } = serverEntry;
const { getFeedProjects, FEED_BASE_URL } = await import('../api/_lib/project-feed.js');
const { buildLlmsTxt } = await import('./llms-txt.mjs');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

// Preload the fonts used above the fold (latin subsets): body, serif, serif italic, mono.
const assets = fs.readdirSync(path.join(dist, 'assets'));
const preloadFonts = assets
  .filter((file) => /^(geist-latin-wght-normal|geist-mono-latin-wght-normal|instrument-serif-latin-400-normal|instrument-serif-latin-400-italic)-.*\.woff2$/.test(file))
  .map((file) => `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`);

const write = (route, file, feedProject) => {
  const { html, head } = render(route, feedProject);
  const page = template
    // Replacer functions: a replacement string would expand $$, $&, $` and $' found in page text.
    .replace('<!--app-head-->', () => [head, ...preloadFonts].join('\n    '))
    .replace('<div id="root"><!--app-html-->', () => `<div id="root" data-route="${route}">${html}`);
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

// Announced projects from the media site that have no hand-written case study.
// The build never fails because of the feed: if it can't be read, there are
// simply no extra pages (api/project-page.js still serves new ones at runtime).
const feedProjects = (await getFeedProjects({ timeoutMs: 8000 })).filter((project) => !getProject(project.slug));
const feedPaths = feedProjects.map((project) => {
  const route = `/projects/${project.slug}`;
  write(route, `${route.slice(1)}.html`, project);
  return route;
});
console.log(`Project feed (${FEED_BASE_URL}): ${feedPaths.length} page(s) without a case study.`);

// Page shell for api/project-page.js: the same template, fonts and 404 page as the build.
const notFound = fs.readFileSync(path.join(dist, '404.html'), 'utf8');
const shellTemplate = template.replace('<!--app-head-->', ['<!--app-head-->', ...preloadFonts].join('\n    '));
fs.writeFileSync(path.join(root, 'dist-ssr', 'shell.json'), JSON.stringify({ template: shellTemplate, notFound, caseStudySlugs: serverEntry.PROJECTS.map((p) => p.slug) }));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...STATIC_PATHS, ...feedPaths].map(
  (route) =>
    `  <url><loc>${route === '/' ? `${SITE_URL}/` : SITE_URL + route}</loc><lastmod>${today}</lastmod></url>`,
).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'llms.txt'), buildLlmsTxt({ ...serverEntry, FEED_PROJECTS: feedProjects }));
// dist-ssr stays: api/project-page.js renders feed projects announced after this build with it.
const total = STATIC_PATHS.length + feedPaths.length;
console.log(`Prerendered ${total} pages + 404, sitemap with ${total} URLs.`);
