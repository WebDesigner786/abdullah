import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { STATIC_PATHS, resolveRoute } from './routes';
import { renderHead } from './lib/seo';

/** Used by scripts/prerender.mjs at build time. */
export const render = (path: string) => {
  const route = resolveRoute(path);
  const html = renderToString(
    <React.StrictMode>
      <App path={route.path} />
    </React.StrictMode>,
  );
  return { html, head: renderHead(route.seo), notFound: Boolean(route.notFound) };
};

export { STATIC_PATHS };

// Content for build-time text files (llms.txt).
export { PROJECTS } from './content/projects';
export { SERVICES, FAQS, PAGES, PERSON, CV_SUMMARY, EDUCATION, ACHIEVEMENTS, SITE_URL } from './content/site';
