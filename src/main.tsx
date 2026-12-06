import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import App from './App';
import { normalizePath } from './routes';
import './index.css';

const container = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <App path={window.location.pathname} />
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
