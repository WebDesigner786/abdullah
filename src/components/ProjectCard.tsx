import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Clock3 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { REPOSITORY_WEBSITE_OVERRIDES, getRepositoryDisplayName } from '../data/portfolioData';
import { GitHubRepository, GitHubRepositoryDetails } from '../types/portfolio';
import { BentoCard } from './ui/Card';
import { Badge } from './ui/Badge';
import { ButtonLink } from './ui/Button';
import { Reveal } from './ui/Reveal';

interface ProjectCardProps {
  repository: GitHubRepository;
  index: number;
  featured?: boolean;
  className?: string;
}

const getSafeWebsiteUrl = (value: string | null): string | null => {
  if (!value) return null;

  try {
    const url = new URL(value.includes('://') ? value : `https://${value}`);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    if (
      url.hostname.toLowerCase() === 'github.com' &&
      url.pathname.replace(/\/+$/, '').toLowerCase() === '/webdesigner786'
    ) {
      return null;
    }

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
  featured = false,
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
          `/api/repo-summary?repo=${encodeURIComponent(repository.name)}`,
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
  }, [details, repository.name]);

  const homepage =
    getSafeWebsiteUrl(repository.homepage) ??
    getSafeWebsiteUrl(REPOSITORY_WEBSITE_OVERRIDES[repository.name] ?? null);
  const deploymentUrls = [
    ...new Set(
      [homepage, ...(details?.deploymentUrls ?? [])].filter((url): url is string => Boolean(url)),
    ),
  ];
  const liveUrl = deploymentUrls[0] ?? null;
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
    ...repository.topics.slice(0, featured ? 5 : 3),
  ];

  return (
    <Reveal
      delayIndex={index < 6 ? index : 0}
      className={`h-full ${className}`}
    >
      <BentoCard
        as="article"
        innerRef={cardRef}
        className={`flex h-full flex-col ${
          featured ? 'p-7 lg:p-9' : 'p-6'
        }`}
      >
        <div className={featured ? '' : 'flex-1'}>
          {/* Top metadata row: Live badge ONLY when liveUrl exists */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {liveUrl && (
                <Badge variant="status" dot="success">
                  Live
                </Badge>
              )}
              {repository.archived && (
                <Badge variant="subtle" uppercase>
                  Archived
                </Badge>
              )}
            </div>

            {updatedDate && (
              <span className="type-mono inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                <Clock3 className="h-3.5 w-3.5 text-[var(--text-faint)]" aria-hidden="true" />
                {updatedDate}
              </span>
            )}
          </div>

          {/* Project Title */}
          <h3
            className={`break-words font-semibold tracking-tight text-[var(--text)] ${
              featured
                ? 'text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] leading-tight'
                : 'type-h3'
            }`}
          >
            {displayName}
          </h3>

          {/* Description (existing text, trimmed via CSS line-clamp) */}
          <p
            className={`mt-3 text-[var(--text-muted)] ${
              featured
                ? 'line-clamp-4 max-w-[58ch] text-base leading-relaxed'
                : 'line-clamp-2 text-sm leading-relaxed'
            }`}
          >
            {description}
          </p>

          {/* Tech stack mono pills */}
          {stackTags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {stackTags.map((tag) => (
                <Badge key={tag} variant="neutral">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Extra recognized deployment links if multiple exist */}
          {deploymentUrls.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-3">
              {deploymentUrls.slice(1, 3).map((url) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-mono inline-flex items-center gap-1 text-[var(--text-muted)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text)] hover:decoration-[var(--accent)]"
                >
                  <span>{new URL(url).hostname}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="visually-hidden"> (opens in new tab)</span>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Featured preview strip: fills the tall card with the deployment address */}
        {featured && (
          <div
            aria-hidden="true"
            className="mt-6 hidden min-h-[120px] flex-1 flex-col overflow-hidden rounded-md border border-[var(--border)] bg-[var(--bg)] lg:flex"
          >
            <div className="flex items-center gap-1.5 border-b border-[var(--border)] px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              <span className="type-mono ml-2 truncate text-xs text-[var(--text-faint)]">
                {liveHostname ?? `github.com/${repository.full_name}`}
              </span>
            </div>
            <div className="hero-grid-bg relative flex flex-1 items-center justify-center p-6">
              <span className="select-none text-center text-[clamp(1.75rem,1rem+2vw,2.75rem)] font-semibold tracking-tight text-[var(--text-faint)]">
                {displayName}
              </span>
            </div>
          </div>
        )}

        {/* Direct Actions: Live (only if URL exists) + GitHub */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-5">
          {liveUrl && (
            <ButtonLink
              href={liveUrl}
              external
              variant="primary"
              size="sm"
            >
              <span>Live</span>
              <span className="visually-hidden"> site for {displayName}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5"
              />
            </ButtonLink>
          )}
          <ButtonLink
            href={repository.html_url}
            external
            variant="secondary"
            size="sm"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <span className="visually-hidden"> source for {displayName}</span>
          </ButtonLink>
        </div>
      </BentoCard>
    </Reveal>
  );
};
