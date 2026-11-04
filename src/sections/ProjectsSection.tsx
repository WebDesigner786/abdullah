import React, { useEffect, useState } from 'react';
import { AlertCircle, ExternalLink, RefreshCw, Sparkles } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';
import { fetchGitHubRepositories, GITHUB_USERNAME } from '../data/portfolioData';
import { GitHubRepository } from '../types/portfolio';

export const ProjectsSection: React.FC = () => {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setErrorMessage(null);

    fetchGitHubRepositories(controller.signal)
      .then(setRepositories)
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setErrorMessage(
          error instanceof Error ? error.message : 'GitHub repositories could not be loaded.',
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [reloadKey]);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="GitHub Projects"
          title="What I’m"
          highlightedWord="Building"
          description="My public repositories, updated directly from GitHub. Each project links to its source, with website links shown when they’re listed in repository settings or a recognized deployment URL appears in the README."
        />

        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-cyan-300">
              <GithubIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {isLoading
                  ? 'Loading public repositories…'
                  : errorMessage
                    ? 'Repositories could not be loaded'
                    : `${repositories.length} public ${repositories.length === 1 ? 'repository' : 'repositories'}`}
              </p>
              <a
                href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400 transition-colors hover:text-cyan-300"
              >
                github.com/{GITHUB_USERNAME}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-2 text-xs leading-relaxed text-slate-400 sm:max-w-md">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
            <p>
              AI overviews are generated from each public repository’s description and README.
              They run only as cards enter view and require a server-side <code className="text-cyan-200">GEMINI_API_KEY</code>.
            </p>
          </div>
        </div>

        {errorMessage ? (
          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-6 text-center">
            <AlertCircle className="mx-auto mb-3 h-6 w-6 text-rose-300" />
            <p className="text-sm text-slate-200">{errorMessage}</p>
            <button
              type="button"
              onClick={() => setReloadKey((key) => key + 1)}
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Try again
            </button>
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-64 animate-pulse rounded-2xl border border-white/[0.06] bg-white/[0.02]"
              />
            ))}
          </div>
        ) : repositories.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {repositories.map((repository, index) => (
              <ProjectCard key={repository.id} repository={repository} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 text-center">
            <p className="text-sm text-slate-300">There are no public, non-fork repositories to show yet.</p>
          </div>
        )}

        <p className="mt-8 text-center text-xs leading-relaxed text-slate-400">
          Forks are excluded. A listed website link comes from the repository’s GitHub Homepage or a recognized hosting domain in its README; link presence does not verify that a deployment is currently online.
        </p>
      </div>
    </section>
  );
};
