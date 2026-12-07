import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import App from './App';
import { STATIC_PATHS, normalizePath, projectSlugOf } from './routes';
import { FEED_PROJECT_SCRIPT_ID, parseFeedProject } from './types/projectFeed';
import { rememberCampaign } from './lib/campaign';
import './index.css';

rememberCampaign();

// Vercel paths are case-sensitive: send /projects/Wasooli to /projects/wasooli.
const normalized = normalizePath(window.location.pathname);
if (window.location.pathname !== normalized && STATIC_PATHS.includes(normalized)) {
  window.location.replace(normalized + window.location.search + window.location.hash);
}

// Project pages built from the media feed carry their (already validated) data
// in the page; validate it again here before using it.
const readFeedProject = () => {
  const slug = projectSlugOf(window.location.pathname);
  const script = document.getElementById(FEED_PROJECT_SCRIPT_ID);
  if (!slug || !script?.textContent) return null;
  try {
    return parseFeedProject(JSON.parse(script.textContent), slug);
  } catch {
    return null;
  }
};

const container = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <App path={window.location.pathname} feedProject={readFeedProject()} />
  </React.StrictMode>
);

// Pages are prerendered to static HTML at build time; hydrate them. In
// `npm run dev` the root is empty, so render from scratch.
const prerenderedFor = container.dataset.route;
if (container.hasChildNodes() && prerenderedFor === normalizePath(window.location.pathname)) {
  ReactDOM.hydrateRoot(container, app);
} else {
  container.textContent = '';
  ReactDOM.createRoot(container).render(app);
}
