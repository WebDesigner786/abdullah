import React, { useEffect, useState } from 'react';

const relative = (iso: string) => {
  const days = Math.round((Date.now() - new Date(iso).getTime()) / 86_400_000);
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  if (days < 1) return 'today';
  if (days < 31) return rtf.format(-days, 'day');
  if (days < 365) return rtf.format(-Math.round(days / 30), 'month');
  return rtf.format(-Math.round(days / 365), 'year');
};

/** "Code last updated 3 days ago", loaded after hydration. Space is reserved so nothing shifts. */
export const ProjectActivity: React.FC<{ repoUrl: string }> = ({ repoUrl }) => {
  const [pushedAt, setPushedAt] = useState<string | null>(null);
  const repo = repoUrl.replace(/^https:\/\/github\.com\//, '').replace(/\/$/, '');

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/project-activity?repo=${encodeURIComponent(repo)}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { pushedAt?: string } | null) => {
        if (data?.pushedAt && !Number.isNaN(Date.parse(data.pushedAt))) setPushedAt(data.pushedAt);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [repo]);

  return (
    <p className="type-mono mt-4 flex h-5 items-center gap-2 text-xs text-[var(--text-muted)]">
      {pushedAt && (
        <>
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          Code last updated{' '}
          <time dateTime={pushedAt} title={new Date(pushedAt).toUTCString()}>
            {relative(pushedAt)}
          </time>{' '}
          on GitHub
        </>
      )}
    </p>
  );
};
