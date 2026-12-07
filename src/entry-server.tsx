import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { STATIC_PATHS, resolveRoute } from './routes';
import { renderHead } from './lib/seo';
import type { FeedProject } from './types/projectFeed';

/**
 * Used by scripts/prerender.mjs at build time and by api/project-page.js at
 * request time. `feedProject` must already be validated.
 */
export const render = (path: string, feedProject?: FeedProject | null) => {
  const route = resolveRoute(path, feedProject);
  const html = renderToString(
    <React.StrictMode>
      <App path={route.path} feedProject={feedProject} />
    </React.StrictMode>,
  );
  return { html, head: renderHead(route.seo), notFound: Boolean(route.notFound) };
};

export { STATIC_PATHS };
export { getProject } from './content/projects';

// Content for build-time text files (llms.txt).
export { PROJECTS } from './content/projects';
export { SERVICES, FAQS, PAGES, PERSON, CV_SUMMARY, EDUCATION, ACHIEVEMENTS, SITE_URL } from './content/site';
