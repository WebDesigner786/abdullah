/**
 * /sitemap-projects.xml: project pages built from the media feed, including
 * ones announced after the last build. Listed in robots.txt next to the main
 * sitemap. Only projects whose JSON validates are listed; an unreadable feed
 * gives an empty (still valid) sitemap.
 */
import { getFeedProjects } from './_lib/project-feed.js';
import { getPageShell } from './_lib/page-shell.js';

const SITE_URL = 'https://www.m-abdullah.me';
const xml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const buildProjectSitemap = (projects) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${projects
  .map((p) => `  <url><loc>${xml(`${SITE_URL}/projects/${p.slug}`)}</loc><lastmod>${p.announcedAt.slice(0, 10)}</lastmod></url>`)
  .join('\n')}
</urlset>
`;

export default async function handler(request, response) {
  let projects = [];
  try {
    projects = await getFeedProjects({ excludeSlugs: getPageShell()?.caseStudySlugs ?? [], timeoutMs: 4000 });
  } catch (error) {
    console.error('Project sitemap: feed unavailable.', error);
  }
  response.setHeader('Content-Type', 'application/xml; charset=utf-8');
  response.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
  response.status(200).send(buildProjectSitemap(projects));
}
