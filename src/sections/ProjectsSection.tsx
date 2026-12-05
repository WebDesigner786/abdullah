import React, { useState } from 'react';
import { AlertCircle, ArrowUpRight, ChevronDown, RefreshCw } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { ProjectCard } from '../components/ProjectCard';
import { Section } from '../components/ui/Section';
import { Button, ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { GITHUB_USERNAME } from '../data/portfolioData';
import { GitHubRepository } from '../types/portfolio';

interface ProjectsSectionProps {
  repositories: GitHubRepository[];
  isLoading: boolean;
  errorMessage: string | null;
  onRetry: () => void;
}

/** Number of repositories shown in the bento grid before "Show all". */
const FEATURED_COUNT = 6;

/**
 * Bento layout for the first six cards: one tall featured card with two
 * stacked beside it, then a row of three. The sixth card spans both columns
 * on the 2-column tablet grid so no row is left with a gap.
 */
const getBentoSpanClass = (index: number, total: number): string => {
  if (index === 0) {
    return total >= 3
      ? 'sm:col-span-2 lg:col-span-7 lg:row-span-2'
      : 'sm:col-span-2 lg:col-span-12';
  }
  if (index === 1 || index === 2) return 'sm:col-span-1 lg:col-span-5';
  if (index === total - 1 && total % 2 === 0) return 'sm:col-span-2 lg:col-span-4';
  return 'sm:col-span-1 lg:col-span-4';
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
      description="Selected work, synced live from GitHub. Each card links to the source code, plus a Live link when the project is deployed."
      headerRight={
        <ButtonLink
          href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
          external
          variant="secondary"
          size="sm"
        >
          <GithubIcon className="h-4 w-4" />
          <span>github.com/{GITHUB_USERNAME}</span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
          />
        </ButtonLink>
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
                key={repository.id}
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
                      key={repository.id}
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
            There are no public, non-fork repositories to show yet.
          </p>
        </Card>
      )}

      <p className="type-mono mt-8 text-xs text-[var(--text-muted)]">
        Forks and test repositories are excluded. Live links come from each repository’s GitHub website field or deployment links in its README.
      </p>
    </Section>
  );
};
