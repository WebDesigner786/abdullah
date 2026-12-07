import React from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { PageHeader } from '../components/PageHeader';
import { AnnouncementPlayer } from '../components/AnnouncementPlayer';
import { ProjectActivity } from '../components/ProjectActivity';
import { Button, ButtonLink } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import type { FeedProject } from '../types/projectFeed';
import { FEED_PROJECT_SCRIPT_ID } from '../types/projectFeed';
import { openMiniAbdullahChat } from '../lib/chatEvents';

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Karachi' }).format(
    new Date(iso),
  );

const Block: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <Reveal className="grid grid-cols-1 gap-4 border-t border-[var(--border)] py-10 lg:grid-cols-12 lg:gap-10">
    <h2 className="font-serif-display text-3xl text-[var(--text)] lg:col-span-4">{title}</h2>
    <div className="text-lg leading-relaxed text-[var(--text-muted)] lg:col-span-8">{children}</div>
  </Reveal>
);

/**
 * A project page built from the media site's announcement JSON, for projects
 * without a hand-written case study. All text is rendered as text (React
 * escapes it); links were checked to be https by the validator.
 */
export const FeedProjectPage: React.FC<{ project: FeedProject }> = ({ project }) => {
  const githubRepo = project.sourceUrl?.match(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/) ? project.sourceUrl : null;
  // Carries the validated data to the browser for hydration. "<" is escaped so no value can end the script.
  const dataJson = JSON.stringify(project).replace(/</g, '\\u003c');

  return (
    <article>
      <script
        type="application/json"
        id={FEED_PROJECT_SCRIPT_ID}
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: dataJson }}
      />
      <PageHeader
        eyebrow={`New project · Announced ${formatDate(project.announcedAt)}`}
        breadcrumbs={[{ name: 'Projects', href: '/projects' }, { name: project.displayName }]}
        title={project.displayName}
        intro={project.tagline}
      >
        {githubRepo && <ProjectActivity repoUrl={githubRepo} />}
        {/* First call to action: try the app. Second: hire me. Source code is secondary to both. */}
        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <ButtonLink href={project.liveUrl} external variant="primary" size="lg">
              <span>Try the live app</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
          )}
          <ButtonLink href="/contact" variant={project.liveUrl ? 'secondary' : 'primary'} size="lg">
            <span>Hire me / Contact</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </ButtonLink>
          {project.sourceUrl && (
            <ButtonLink href={project.sourceUrl} external variant="ghost" size="lg">
              <GithubIcon className="h-4 w-4" />
              <span>Source code</span>
            </ButtonLink>
          )}
        </div>
      </PageHeader>

      <Container>
        <AnnouncementPlayer project={project} />

        <div className="mt-16">
          <Block title="Overview">
            <p>{project.summary}</p>
          </Block>
          {project.features.length > 0 && (
            <Block title="Features">
              <ul className="space-y-3">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Block>
          )}
          {project.stack.length > 0 && (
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
          )}
        </div>

        <Reveal className="mb-20 mt-6 rounded-lg border border-[var(--border)] bg-[var(--surface-1)] p-8 lg:p-10">
          <h2 className="font-serif-display text-3xl text-[var(--text)]">Want something like {project.displayName}?</h2>
          <p className="mt-3 max-w-[60ch] text-[var(--text-muted)]">
            I build full-stack and AI products like this for clients. Hire me, or ask Mini Abdullah a quick question
            about this project first.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="primary" size="md">
              <span>Hire me / Contact</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <Button
              variant="secondary"
              size="md"
              onClick={() => openMiniAbdullahChat({ question: `Tell me about ${project.displayName}.` })}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Ask Mini Abdullah</span>
            </Button>
          </div>
        </Reveal>
      </Container>
    </article>
  );
};
