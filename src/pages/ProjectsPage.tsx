import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { Container } from '../components/ui/Container';
import { ProjectTile } from '../components/ProjectTile';
import { ProjectsSection } from '../sections/ProjectsSection';
import { PROJECTS } from '../content/projects';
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
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <ProjectTile key={project.slug} project={project} index={index} eager={index < 2} />
            ))}
          </div>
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
