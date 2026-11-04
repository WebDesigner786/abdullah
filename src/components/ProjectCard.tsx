import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock3, ExternalLink, Globe2, Sparkles } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { REPOSITORY_WEBSITE_OVERRIDES } from '../data/portfolioData';
import { GitHubRepository, GitHubRepositoryDetails, RepositorySummaryStatus } from '../types/portfolio';

interface ProjectCardProps {
  repository: GitHubRepository;
  index: number;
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

  return timestamp.toLocaleDateString(undefined, { month: 'short', year: 'numeric' });
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ repository, index }) => {
  const cardRef = useRef<HTMLElement | null>(null);
  const [details, setDetails] = useState<GitHubRepositoryDetails | null>(null);
  const [summaryStatus, setSummaryStatus] = useState<RepositorySummaryStatus | 'idle' | 'loading'>('idle');

  useEffect(() => {
    const card = cardRef.current;
    if (!card || details) return;

    const controller = new AbortController();
    let requestStarted = false;

    const loadDetails = async () => {
      if (requestStarted) return;
      requestStarted = true;
      setSummaryStatus('loading');

      try {
        const response = await fetch(
          `/api/repo-summary?repo=${encodeURIComponent(repository.name)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Repository overview request failed (HTTP ${response.status}).`);
        }

        const repositoryDetails: GitHubRepositoryDetails = await response.json();
        setDetails(repositoryDetails);
        setSummaryStatus(repositoryDetails.summaryStatus);
      } catch {
        if (!controller.signal.aborted) {
          setSummaryStatus('unavailable');
        }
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
    ...new Set([homepage, ...(details?.deploymentUrls ?? [])].filter((url): url is string => Boolean(url))),
  ];
  const description =
    details?.summary ??
    repository.description ??
    (summaryStatus === 'loading'
      ? 'Preparing an overview from this repository’s public information…'
      : summaryStatus === 'not-configured'
        ? 'Add a GitHub description or README, or configure GEMINI_API_KEY to enable an AI overview.'
        : summaryStatus === 'unavailable'
          ? 'No GitHub description is available yet. The AI overview could not be loaded.'
          : 'Loading the repository description…');
  const updatedDate = formatUpdatedDate(repository.pushed_at);
  const summaryLabel =
    summaryStatus === 'ready'
      ? 'AI overview'
      : summaryStatus === 'not-configured'
        ? 'AI setup needed'
        : summaryStatus === 'unavailable'
          ? 'Overview unavailable'
          : 'Generating overview';
  const linkLabel =
    deploymentUrls.length > 0
      ? 'Website link listed'
      : summaryStatus === 'loading'
        ? 'Checking for a website link'
        : 'No deployment link listed';

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index % 3, 2) * 0.07, ease: 'easeOut' }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl glass-panel glass-panel-hover border border-white/[0.08] bg-[#0c101a]/70 p-6"
    >
      <div className="absolute top-0 right-0 -mr-16 -mt-16 h-40 w-40 rounded-full bg-cyan-500/[0.04] blur-3xl transition-colors duration-500 group-hover:bg-cyan-500/[0.08]" />

      <div className="relative">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-[11px] font-mono text-slate-300">
            <GithubIcon className="h-3.5 w-3.5" />
            Repository
          </span>
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-mono ${
              deploymentUrls.length > 0 ? 'text-emerald-300' : 'text-slate-400'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${deploymentUrls.length > 0 ? 'bg-emerald-400' : 'bg-slate-500'}`} />
            {linkLabel}
          </span>
        </div>

        <h3 className="mb-2 break-words text-xl font-bold tracking-tight text-white transition-colors group-hover:text-cyan-300">
          {repository.name}
        </h3>
        <p className="mb-5 min-h-20 text-sm leading-relaxed text-slate-300">
          {description}
        </p>

        <div className="mb-5 flex flex-wrap gap-1.5">
          {repository.language && (
            <span className="rounded-md border border-cyan-500/15 bg-cyan-500/[0.06] px-2.5 py-1 text-[11px] font-mono text-cyan-200">
              {repository.language}
            </span>
          )}
          {repository.topics.slice(0, 4).map((topic) => (
            <span
              key={topic}
              className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-slate-400"
            >
              {topic}
            </span>
          ))}
          {repository.archived && (
            <span className="rounded-md border border-amber-500/20 bg-amber-500/[0.06] px-2.5 py-1 text-[11px] font-mono text-amber-200">
              Archived
            </span>
          )}
        </div>

        <div className="mb-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4 text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            {summaryLabel}
          </span>
          {updatedDate && (
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-3.5 w-3.5" />
              Updated {updatedDate}
            </span>
          )}
        </div>

        {details && deploymentUrls.length > 1 && (
          <div className="mb-5 flex flex-wrap gap-2">
            {deploymentUrls.slice(0, 3).map((url) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-1.5 text-xs text-cyan-300 hover:text-cyan-200 focus:outline-none focus-visible:underline"
              >
                <Globe2 className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{new URL(url).hostname}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" />
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="relative flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-5">
        {deploymentUrls[0] && (
          <a
            href={deploymentUrls[0]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/20 bg-cyan-500/[0.08] px-4 py-2.5 text-xs font-semibold text-cyan-100 transition-colors hover:bg-cyan-500/[0.14] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Globe2 className="h-3.5 w-3.5" />
            Visit website
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
        <a
          href={repository.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <GithubIcon className="h-3.5 w-3.5" />
          View source
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.article>
  );
};
