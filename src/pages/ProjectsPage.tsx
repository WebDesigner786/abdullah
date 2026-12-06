import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { Container } from '../components/ui/Container';
import { ProjectFilters } from '../components/ProjectFilters';
import { ProjectsSection } from '../sections/ProjectsSection';
import { useGitHubRepositories } from '../hooks/useGitHubRepositories';

export const ProjectsPage: React.FC = () => {
  const github = useGitHubRepositories();
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        breadcrumbs={[{ name: 'Projects' }]}
        title={
          <>
            Projects by Muhammad Abdullah: <em className="text-[var(--accent)]">SaaS, AI and full-stack.</em>
          </>
        }
        intro="Every project below is live or was demoed live. Open one for a short case study: the problem, what I built, the decisions behind it and the stack."
      />
      <section aria-labelledby="case-studies" className="pb-10">
        <Container>
          <h2 id="case-studies" className="visually-hidden">
            Case studies
          </h2>
          <ProjectFilters />
        </Container>
      </section>
      <ProjectsSection
        repositories={github.repositories}
        isLoading={github.isLoading}
        errorMessage={github.errorMessage}
        onRetry={github.retry}
      />
    </>
  );
};
