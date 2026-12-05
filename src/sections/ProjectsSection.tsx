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

/** Number of repositories shown in the bento grid before "Show all". */
const FEATURED_COUNT = 6;

const LG_SPAN_BY_ROW_COUNT: Record<number, string> = {
  1: 'lg:col-span-12',
  2: 'lg:col-span-6',
  3: 'lg:col-span-4',
};

/**
 * Gap-free bento layout for up to six cards. Desktop: a tall featured card
 * with two cards stacked beside it, then rows of three where the last row
 * stretches to fill the width. Tablet (2 columns): the featured card spans
 * both columns and a leftover final card does too.
 */
const getBentoSpanClass = (index: number, total: number): string => {
  const classes: string[] = [];

  // Tablet
  const isLastOdd = index === total - 1 && (total - 1) % 2 === 1;
  classes.push(index === 0 || isLastOdd ? 'sm:col-span-2' : 'sm:col-span-1');

  // Desktop
  if (index === 0) {
    if (total === 1) classes.push('lg:col-span-12');
    else if (total === 2) classes.push('lg:col-span-7');
    else classes.push('lg:col-span-7 lg:row-span-2');
  } else if (index <= 2) {
    classes.push('lg:col-span-5');
  } else {
    const remaining = total - 3;
    const lastRowCount = remaining % 3 || 3;
    const isInLastRow = index >= total - lastRowCount;
    classes.push(LG_SPAN_BY_ROW_COUNT[isInLastRow ? lastRowCount : 3]);
  }

  return classes.join(' ');
};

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
      id="projects"
      eyebrow="Featured Projects"
      title="What I’m Building"
      description="My strongest work, picked automatically from GitHub. Projects are ranked on working deployments, documentation, commit history and activity, and only verified live demos get a Live link."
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
        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5"
          aria-busy="true"
          aria-label="Loading GitHub repositories"
        >
          <div className="surface-card h-72 animate-pulse sm:col-span-2 lg:col-span-7 lg:row-span-2 lg:h-auto" />
          <div className="surface-card h-52 animate-pulse lg:col-span-5" />
          <div className="surface-card h-52 animate-pulse lg:col-span-5" />
          <div className="surface-card h-52 animate-pulse lg:col-span-4" />
          <div className="surface-card h-52 animate-pulse lg:col-span-4" />
          <div className="surface-card h-52 animate-pulse lg:col-span-4" />
        </div>
      ) : repositories.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            {featuredRepositories.map((repository, index) => (
              <ProjectCard
                key={repository.full_name}
                repository={repository}
                index={index}
                featured={index === 0}
                className={getBentoSpanClass(index, featuredRepositories.length)}
              />
            ))}
          </div>

          {moreRepositories.length > 0 && (
            <>
              <div
                id="more-projects"
                hidden={!showAll}
                className="mt-4 grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-5 lg:grid-cols-3 lg:gap-5 [&:not([hidden])]:grid"
              >
                  {moreRepositories.map((repository, index) => (
                    <ProjectCard
                      key={repository.full_name}
                      repository={repository}
                      index={index}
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

      <p className="type-mono mt-8 text-xs text-[var(--text-muted)]">
        Forks, coursework, experiments and repositories without working code or documentation are left out. The full list is on GitHub.
      </p>
    </Section>
  );
};
