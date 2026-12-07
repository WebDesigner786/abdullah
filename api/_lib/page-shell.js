/**
 * The built page shell (dist-ssr/shell.json, written by scripts/prerender.mjs):
 * HTML template, the prerendered 404 page and the case-study slugs. Bundled
 * with the functions through `includeFiles` in vercel.json.
 */
import fs from 'node:fs';

let shell;

/** The shell, or null when the build output is not available (e.g. `vercel dev` before a build). */
export const getPageShell = () => {
  if (shell !== undefined) return shell;
  try {
    shell = JSON.parse(fs.readFileSync(new URL('../../dist-ssr/shell.json', import.meta.url), 'utf8'));
  } catch (error) {
    console.error('Page shell not found; run the build first.', error?.message);
    shell = null;
  }
  return shell;
};

const PLAIN_404 =
  '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Page not found | Muhammad Abdullah</title><meta name="robots" content="noindex"></head><body><h1>This page doesn’t exist.</h1><p><a href="/">Home</a> · <a href="/projects">Projects</a></p></body></html>';

/** Sends the site's normal 404 page. */
export const sendNotFound = (response) => {
  response.statusCode = 404;
  response.setHeader('Content-Type', 'text/html; charset=utf-8');
  response.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60');
  response.end(getPageShell()?.notFound ?? PLAIN_404);
};
