import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../content/projects';
import { ProjectTile } from '../components/ProjectTile';
import { Section } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';

/** Home page: the featured case studies, each linking to its own page. */
export const FeaturedWorkSection: React.FC = () => {
  const featured = PROJECTS.filter((project) => project.featured);
  return (
    <Section
      id="projects"
      number="01"
      eyebrow="Selected work"
      title={
        <>
          Things I&rsquo;ve <em className="text-[var(--accent)]">actually</em> shipped.
        </>
      }
      description="Live products, not tutorials: a fintech SaaS, an AI study workspace, a developer tool and a hackathon build. Each one has a short case study on what I built and why."
    >
      <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
        {featured.map((project, index) => (
          <ProjectTile key={project.slug} project={project} index={index} />
        ))}
      </div>
      <Reveal className="mt-14">
        <a href="/projects" className="text-link inline-flex items-center gap-2 text-base font-medium">
          See all {PROJECTS.length} projects by Muhammad Abdullah
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </Reveal>
    </Section>
  );
};
