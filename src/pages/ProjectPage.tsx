import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { PageHeader } from '../components/PageHeader';
import { ProjectTile } from '../components/ProjectTile';
import { ButtonLink } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { PROJECTS, ProjectCaseStudy, projectImageSrcSet } from '../content/projects';

const Block: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <Reveal className="grid grid-cols-1 gap-4 border-t border-[var(--border)] py-10 lg:grid-cols-12 lg:gap-10">
    <h2 className="font-serif-display text-3xl text-[var(--text)] lg:col-span-4">{title}</h2>
    <div className="text-lg leading-relaxed text-[var(--text-muted)] lg:col-span-8">{children}</div>
  </Reveal>
);

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
        <span>{item.replace(/`/g, '')}</span>
      </li>
    ))}
  </ul>
);

export const ProjectPage: React.FC<{ project: ProjectCaseStudy }> = ({ project }) => {
  const others = PROJECTS.filter((candidate) => candidate.slug !== project.slug);
  const index = PROJECTS.findIndex((candidate) => candidate.slug === project.slug);
  const next = [others[index % others.length], others[(index + 1) % others.length]];

  return (
    <article>
      <PageHeader
        eyebrow={`Case study · ${project.category}`}
        breadcrumbs={[{ name: 'Projects', href: '/projects' }, { name: project.name }]}
        title={project.name}
        intro={project.tagline}
      >
        <dl className="type-mono mt-8 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-[var(--border)] pt-5 text-xs sm:grid-cols-4">
          <div>
            <dt className="text-[var(--text-faint)]">Status</dt>
            <dd className="mt-1 text-[var(--text)]">{project.status}</dd>
          </div>
          <div>
            <dt className="text-[var(--text-faint)]">When</dt>
            <dd className="mt-1 text-[var(--text)]">{project.dateLabel}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[var(--text-faint)]">My role</dt>
            <dd className="mt-1 text-[var(--text)]">{project.role}</dd>
          </div>
        </dl>
        {project.team && <p className="mt-4 text-sm text-[var(--text-muted)]">{project.team}.</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <ButtonLink href={project.liveUrl} external variant="primary" size="lg">
              <span>Visit {project.name}</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
          )}
          {project.repoUrl && (
            <ButtonLink href={project.repoUrl} external variant="secondary" size="lg">
              <GithubIcon className="h-4 w-4" />
              <span>Source code</span>
            </ButtonLink>
          )}
        </div>
      </PageHeader>

      <Container>
        <figure className="overflow-hidden rounded-lg border border-[var(--border)]">
          <img
            src={project.image}
            srcSet={projectImageSrcSet(project.image)}
            sizes="(min-width: 1280px) 1136px, 92vw"
            alt={project.imageAlt}
            width={1200}
            height={750}
            fetchPriority="high"
            decoding="async"
            className="block w-full"
          />
          <figcaption className="visually-hidden">{project.imageAlt}</figcaption>
        </figure>

        <div className="mt-16">
          <Block title="The problem">
            <p>{project.problem}</p>
          </Block>
          <Block title="What I built">
            <Bullets items={project.built} />
          </Block>
          <Block title="Key decisions">
            <Bullets items={project.decisions} />
          </Block>
          <Block title="Where it stands">
            <Bullets items={project.outcome} />
          </Block>
          <Block title="Tech stack">
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="type-mono rounded-pill border border-[var(--border)] bg-[var(--surface-1)] px-3 py-1.5 text-xs text-[var(--text)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Block>
        </div>

        <Reveal className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--surface-1)] p-8 lg:p-10">
          <h2 className="font-serif-display text-3xl text-[var(--text)]">Want something like {project.name}?</h2>
          <p className="mt-3 max-w-[60ch] text-[var(--text-muted)]">
            I build full-stack and AI products like this for clients. Tell me what you have in mind.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="primary" size="md">
              <span>Contact Muhammad Abdullah</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary" size="md">
              <span>See web &amp; AI services</span>
            </ButtonLink>
          </div>
        </Reveal>

        <section aria-labelledby="more-projects" className="py-20">
          <h2 id="more-projects" className="font-serif-display mb-10 text-3xl text-[var(--text)]">
            More projects
          </h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {next.map((other, i) => (
              <ProjectTile key={other.slug} project={other} index={i} />
            ))}
          </div>
        </section>
      </Container>
    </article>
  );
};
