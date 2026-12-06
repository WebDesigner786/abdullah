import React, { useState } from 'react';
import { AlertCircle, ArrowUpRight, ChevronDown, RefreshCw } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { ProjectCard } from '../components/ProjectCard';
import { Section } from '../components/ui/Section';
import { Button, ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { GITHUB_ACCOUNTS } from '../data/portfolioData';
import { GitHubRepository } from '../types/portfolio';

interface ProjectsSectionProps {
  repositories: GitHubRepository[];
  isLoading: boolean;
  errorMessage: string | null;
  onRetry: () => void;
}

/** Number of projects listed before "Show all". */
const FEATURED_COUNT = 6;

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  repositories,
  isLoading,
  errorMessage,
  onRetry,
}) => {
  const [showAll, setShowAll] = useState(false);
  const featuredRepositories = repositories.slice(0, FEATURED_COUNT);
  const moreRepositories = repositories.slice(FEATURED_COUNT);

  return (
    <Section
      id="github"
      number="02"
      eyebrow="Straight from GitHub"
      title={
        <>
          Ranked <em className="text-[var(--accent)]">automatically.</em>
        </>
      }
      description="This list updates itself. It pulls public repositories from both of my GitHub accounts and sorts them by what holds up: a working deployment, a real README, steady commits. A “Visit site” button only appears after the link has been checked."
      headerRight={
        <div className="flex flex-wrap gap-2">
          {GITHUB_ACCOUNTS.map((account) => (
            <ButtonLink
              key={account}
              href={`https://github.com/${account}?tab=repositories`}
              external
              variant="secondary"
              size="sm"
            >
              <GithubIcon className="h-4 w-4" />
              <span>{account}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
              />
            </ButtonLink>
          ))}
        </div>
      }
    >
      {errorMessage ? (
        <Card className="p-8 text-center">
          <AlertCircle
            className="mx-auto mb-3 h-6 w-6 text-rose-300"
            aria-hidden="true"
          />
          <p className="text-sm text-[var(--text)]">{errorMessage}</p>
          <div className="mt-5 flex justify-center">
            <Button variant="secondary" size="sm" onClick={onRetry}>
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Try again</span>
            </Button>
          </div>
        </Card>
      ) : isLoading ? (
        <div aria-busy="true" aria-label="Loading projects" className="border-b border-[var(--border)]">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="grid grid-cols-1 gap-5 border-t border-[var(--border)] py-10 lg:grid-cols-12">
              <div className="h-10 w-3/4 animate-pulse rounded-md bg-[var(--surface-2)] lg:col-span-5" />
              <div className="space-y-2.5 lg:col-span-5">
                <div className="h-3.5 animate-pulse rounded bg-[var(--surface-2)]" />
                <div className="h-3.5 w-5/6 animate-pulse rounded bg-[var(--surface-2)]" />
              </div>
            </div>
          ))}
        </div>
      ) : repositories.length > 0 ? (
        <>
          <div className="border-b border-[var(--border)]">
            {featuredRepositories.map((repository, index) => (
              <ProjectCard key={repository.full_name} repository={repository} index={index} />
            ))}
          </div>

          {moreRepositories.length > 0 && (
            <>
              <div
                id="more-projects"
                hidden={!showAll}
                className="border-b border-[var(--border)]"
              >
                {moreRepositories.map((repository, index) => (
                  <ProjectCard
                    key={repository.full_name}
                    repository={repository}
                    index={FEATURED_COUNT + index}
                  />
                ))}
              </div>

              <div className="mt-8 flex justify-center">
                <Button
                  variant="secondary"
                  size="md"
                  aria-expanded={showAll}
                  aria-controls="more-projects"
                  onClick={() => setShowAll((value) => !value)}
                >
                  <span>
                    {showAll
                      ? 'Show fewer projects'
                      : `Show all ${repositories.length} projects`}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform duration-[var(--dur-fast)] ${
                      showAll ? 'rotate-180' : ''
                    }`}
                  />
                </Button>
              </div>
            </>
          )}
        </>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-sm text-[var(--text-muted)]">
            No projects meet the showcase bar yet. Browse everything on GitHub.
          </p>
        </Card>
      )}

      <p className="mt-8 text-sm text-[var(--text-faint)]">
        Coursework, forks and half-finished experiments are left out on purpose. Everything else lives on GitHub.
      </p>
    </Section>
  );
};
