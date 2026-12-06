import React, { useEffect, useState } from 'react';
import { ProjectTile } from './ProjectTile';
import { PROJECTS, PROJECT_FILTERS } from '../content/projects';

// Filters with at least two projects; one-project filters aren't worth a button.
const FILTERS = PROJECT_FILTERS.map((f) => ({ ...f, count: PROJECTS.filter(f.match).length })).filter((f) => f.count >= 2);

const readFilter = () => {
  const value = new URLSearchParams(window.location.search).get('filter')?.toLowerCase();
  return FILTERS.some((f) => f.key === value) ? value! : 'all';
};

/** Case-study grid with filter chips. Prerendered with "All", so every project is in the HTML. */
export const ProjectFilters: React.FC = () => {
  const [active, setActive] = useState('all');

  // Read ?filter= after hydration so the server HTML and first client render match.
  useEffect(() => {
    setActive(readFilter());
    const onPop = () => setActive(readFilter());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const choose = (key: string) => {
    setActive(key);
    const url = new URL(window.location.href);
    if (key === 'all') url.searchParams.delete('filter');
    else url.searchParams.set('filter', key);
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  };

  const current = FILTERS.find((f) => f.key === active);
  const shown = current ? PROJECTS.filter(current.match) : PROJECTS;
  const chip = (selected: boolean) =>
    `rounded-pill border px-4 py-2 text-sm transition-colors ${
      selected
        ? 'border-[var(--accent)] bg-[var(--accent)] font-medium text-[var(--accent-ink)]'
        : 'border-[var(--border-strong)] text-[var(--text-muted)] hover:border-[var(--text-faint)] hover:text-[var(--text)]'
    }`;

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
        <button type="button" aria-pressed={active === 'all'} onClick={() => choose('all')} className={chip(active === 'all')}>
          All <span className="type-mono text-xs opacity-70">{PROJECTS.length}</span>
        </button>
        {FILTERS.map((f) => (
          <button key={f.key} type="button" aria-pressed={active === f.key} onClick={() => choose(f.key)} className={chip(active === f.key)}>
            {f.label} <span className="type-mono text-xs opacity-70">{f.count}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">
        {current ? `Showing ${shown.length} ${current.label} projects of ${PROJECTS.length}` : `Showing all ${PROJECTS.length} projects`}
      </p>
      <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
        {shown.map((project, index) => (
          <ProjectTile key={project.slug} project={project} index={index} eager={index < 2} />
        ))}
      </div>
    </>
  );
};
