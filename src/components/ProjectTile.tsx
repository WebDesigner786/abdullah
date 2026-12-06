import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projectImageSrcSet, type ProjectCaseStudy } from '../content/projects';
import { Reveal } from './ui/Reveal';

interface ProjectTileProps {
  project: ProjectCaseStudy;
  index: number;
  /** Heading level inside the page outline. */
  headingLevel?: 'h2' | 'h3';
  eager?: boolean;
}

/** Screenshot card that links to a project's case study page. */
export const ProjectTile: React.FC<ProjectTileProps> = ({ project, index, headingLevel = 'h3', eager = false }) => {
  const Heading = headingLevel;
  return (
    <Reveal delayIndex={index % 4}>
      <article className="group relative">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-1)]">
          <img
            src={project.image}
            srcSet={projectImageSrcSet(project.image)}
            sizes="(min-width: 1280px) 560px, (min-width: 768px) 46vw, 92vw"
            alt={project.imageAlt}
            width={1200}
            height={750}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out)] group-hover:scale-[1.02]"
          />
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="type-mono text-xs text-[var(--text-faint)]">
              {project.category} · {project.dateLabel}
            </p>
            <Heading className="font-serif-display mt-2 text-[clamp(1.75rem,1.4rem+1.2vw,2.4rem)] leading-tight text-[var(--text)]">
              <a href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
                {project.name}
              </a>
            </Heading>
            <p className="mt-2 max-w-[52ch] text-[0.975rem] leading-relaxed text-[var(--text-muted)]">
              {project.tagline}
            </p>
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-7 h-5 w-5 shrink-0 text-[var(--text-faint)] transition-[transform,color] duration-[var(--dur-base)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
          />
        </div>
      </article>
    </Reveal>
  );
};
