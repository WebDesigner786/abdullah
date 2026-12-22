/**
 * /projects/<slug> for projects announced on the media site after the last
 * build (vercel.json rewrites here only when no prerendered page exists).
 * Fetches and validates https://media.m-abdullah.me/projects/<slug>.json and
 * renders it with the same React code as the build. Missing or invalid JSON,
 * or any error, gives the site's normal 404 page; never a broken page.
 */
import { getFeedProject } from './_lib/project-feed.js';
import { getPageShell, sendNotFound } from './_lib/page-shell.js';
import { SLUG_PATTERN } from './_lib/project-feed-schema.js';

export const config = { maxDuration: 10 };

/** Loaded lazily so a missing build output turns into a 404, not a crash. */
const loadRenderer = () => import('../dist-ssr/entry-server.js');

export default async function handler(request, response) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    return response.status(405).end();
  }

  const raw = typeof request.query?.slug === 'string' ? request.query.slug : '';
  const slug = raw.toLowerCase();
  if (!slug || slug.length > 60 || !SLUG_PATTERN.test(slug)) return sendNotFound(response);

  // Vercel paths are case-sensitive: send /projects/My-App to /projects/my-app.
  if (raw !== slug) {
    const query = new URL(request.url ?? '/', 'https://www.m-abdullah.me').searchParams;
    query.delete('slug');
    const search = query.toString();
    response.setHeader('Location', `/projects/${slug}${search ? `?${search}` : ''}`);
    return response.status(308).end();
  }

  try {
    const shell = getPageShell();
    if (!shell) return sendNotFound(response);
    const project = await getFeedProject(slug);
    if (!project) return sendNotFound(response);

    const { render } = await loadRenderer();
    const route = `/projects/${slug}`;
    const { html, head, notFound } = render(route, project);
    if (notFound) return sendNotFound(response);

    const page = shell.template
      // Replacer functions: a replacement string would expand $$, $&, $` and $' found in feed text.
      .replace('<!--app-head-->', () => head)
      .replace('<div id="root"><!--app-html-->', () => `<div id="root" data-route="${route}">${html}`);
    response.statusCode = 200;
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
    return response.end(request.method === 'HEAD' ? undefined : page);
  } catch (error) {
    console.error(`Project page "${slug}" could not be rendered.`, error);
    return sendNotFound(response);
  }
}
