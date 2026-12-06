import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { GITHUB_USERNAME, getRepositoryDisplayName } from '../data/portfolioData';
import { GitHubRepository, GitHubRepositoryDetails } from '../types/portfolio';
import { ButtonLink } from './ui/Button';
import { Reveal } from './ui/Reveal';

interface ProjectCardProps {
  repository: GitHubRepository;
  index: number;
  className?: string;
}

const getSafeWebsiteUrl = (value: string | null): string | null => {
  if (!value) return null;

  try {
    const url = new URL(value.includes('://') ? value : `https://${value}`);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    // A link back to GitHub is not a deployment.
    if (url.hostname.toLowerCase() === 'github.com') return null;

    return url.toString();
  } catch {
    return null;
  }
};

const formatUpdatedDate = (date: string | null): string | null => {
  if (!date) return null;

  const timestamp = new Date(date);
  if (Number.isNaN(timestamp.getTime())) return null;

  return timestamp.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  repository,
  index,
  className = '',
}) => {
  const cardRef = useRef<HTMLElement | null>(null);
  const [details, setDetails] = useState<GitHubRepositoryDetails | null>(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || details) return;

    const controller = new AbortController();
    let requestStarted = false;

    const loadDetails = async () => {
      if (requestStarted) return;
      requestStarted = true;
      setIsLoadingDetails(true);

      try {
        const response = await fetch(
          `/api/repo-summary?owner=${encodeURIComponent(repository.owner ?? GITHUB_USERNAME)}&repo=${encodeURIComponent(repository.name)}`,
          { signal: controller.signal },
        );

        const contentType = response.headers.get('content-type') ?? '';
        if (!response.ok || !contentType.includes('application/json')) {
          return;
        }

        const repositoryDetails: GitHubRepositoryDetails = await response.json();
        setDetails(repositoryDetails);
      } catch {
        // Repository metadata description stays visible if serverless overview isn't available.
      } finally {
        if (!controller.signal.aborted) setIsLoadingDetails(false);
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      void loadDetails();
      return () => controller.abort();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void loadDetails();
        }
      },
      { rootMargin: '180px' },
    );

    observer.observe(card);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, [details, repository.name, repository.owner]);

  // Live links come only from the repository's website field. From
  // /api/repositories that field is already verified to respond; README links
  // are not checked, so they never produce a Live badge.
  const liveUrl = getSafeWebsiteUrl(repository.homepage);
  const description =
    details?.summary ??
    repository.description ??
    (isLoadingDetails
      ? 'Loading project summary…'
      : `Public${repository.language ? ` ${repository.language}` : ''} repository on GitHub.`);
  const updatedDate = formatUpdatedDate(repository.pushed_at);
  const displayName = getRepositoryDisplayName(repository.name);
  const liveHostname = liveUrl ? new URL(liveUrl).hostname.replace(/^www\./, '') : null;

  const stackTags = [
    ...(repository.language ? [repository.language] : []),
    ...repository.topics.slice(0, 4),
  ];
  const number = String(index + 1).padStart(2, '0');

  return (
    <Reveal delayIndex={Math.min(index, 4)} className={className}>
      <article
        ref={cardRef}
        className="project-row group relative grid grid-cols-1 gap-x-8 gap-y-5 border-t border-[var(--border)] px-1 py-8 sm:px-3 lg:grid-cols-12 lg:py-10 hover:bg-[var(--surface-1)]"
      >
        <div className="flex items-baseline gap-5 lg:col-span-5">
          <span className="type-mono shrink-0 text-[var(--accent)]">{number}</span>
          <div className="min-w-0">
            <h3 className="font-serif-display break-words text-[clamp(2rem,1.5rem+2vw,3.1rem)] leading-[1.02] text-[var(--text)]">
              {displayName}
            </h3>
            <p className="type-mono mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--text-faint)]">
              {liveUrl && (
                <span className="inline-flex items-center gap-1.5 text-[var(--success)]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                  Live
                </span>
              )}
              {liveUrl && <span aria-hidden="true">·</span>}
              {updatedDate && <span>Updated {updatedDate}</span>}
              {repository.archived && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Archived</span>
                </>
              )}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="line-clamp-4 max-w-[60ch] text-[0.975rem] leading-relaxed text-[var(--text-muted)]">
            {description}
          </p>
          {stackTags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5" aria-label="Built with">
              {stackTags.map((tag) => (
                <li key={tag} className="type-mono text-xs text-[var(--text-faint)]">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-start gap-2.5 lg:col-span-2 lg:flex-col lg:items-end">
          {liveUrl && (
            <ButtonLink href={liveUrl} external variant="primary" size="sm" title={liveHostname ?? undefined}>
              <span>Visit site</span>
              <span className="visually-hidden"> for {displayName}</span>
              <ArrowUpRight aria-hidden="true" className="project-arrow h-3.5 w-3.5" />
            </ButtonLink>
          )}
          <ButtonLink href={repository.html_url} external variant="secondary" size="sm">
            <GithubIcon className="h-3.5 w-3.5" />
            <span>Code</span>
            <span className="visually-hidden"> for {displayName} on GitHub</span>
          </ButtonLink>
        </div>
      </article>
    </Reveal>
  );
};
