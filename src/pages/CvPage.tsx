import React from 'react';
import { Download } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ButtonLink } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { ACHIEVEMENTS, BUILDER_CV_URL, CV_SKILLS, CV_SUMMARY, CV_URL, EDUCATION, PERSON, isProfessionalProfile } from '../content/site';
import { PROJECTS } from '../content/projects';

/** Plain, text-first version of the CV: readable by search engines and applicant-tracking systems. */
const CvSection: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => (
  <section aria-labelledby={id} className="cv-section grid grid-cols-1 gap-4 border-t border-[var(--border)] py-10 lg:grid-cols-12 lg:gap-10">
    <h2 id={id} className="font-serif-display text-3xl text-[var(--text)] lg:col-span-3">
      {title}
    </h2>
    <div className="leading-relaxed text-[var(--text-muted)] lg:col-span-9">{children}</div>
  </section>
);

export const CvPage: React.FC = () => (
  <>
    <PageHeader
      eyebrow="Curriculum vitae"
      breadcrumbs={[{ name: 'About', href: '/about' }, { name: 'CV' }]}
      titleClassName="cv-title"
      title={
        <>
          Muhammad Abdullah <em className="text-[var(--accent)]">CV</em>
        </>
      }
      intro={
        <>
          Full-Stack Developer · AI Product Builder · BS Computer Science, NUST SEECS. Islamabad, Pakistan ·{' '}
          <a href={`mailto:${PERSON.email}`} className="text-link break-all">
            {PERSON.email}
          </a>
        </>
      }
    >
      <p className="print-only mt-2 text-sm">Online version: www.m-abdullah.me/cv · GitHub: WebDesigner786, itxmeabdullah</p>
      <div className="no-print mt-8 flex flex-wrap gap-3">
        <ButtonLink href={CV_URL} download variant="primary" size="lg">
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download PDF</span>
        </ButtonLink>
        <ButtonLink href={BUILDER_CV_URL} download variant="secondary" size="lg">
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Builder CV, for startups</span>
        </ButtonLink>
      </div>
    </PageHeader>

    <Container className="cv-body pb-24">
      <CvSection id="cv-summary" title="Summary">
        <p className="max-w-[70ch] text-lg">{CV_SUMMARY}</p>
      </CvSection>

      <CvSection id="cv-education" title="Education">
        <div className="space-y-6">
          {EDUCATION.map((entry) => (
            <div key={entry.school}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="text-lg font-medium text-[var(--text)]">{entry.credential}</h3>
                <span className="type-mono text-xs text-[var(--text-faint)]">{entry.period}</span>
              </div>
              <p>
                {entry.school}, {entry.place}
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {entry.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </CvSection>

      <CvSection id="cv-skills" title="Technical skills">
        <dl className="space-y-2">
          {CV_SKILLS.map((group) => (
            <div key={group.label} className="grid grid-cols-1 gap-x-6 sm:grid-cols-[10rem_1fr]">
              <dt className="font-medium text-[var(--text)]">{group.label}</dt>
              <dd>{group.items}</dd>
            </div>
          ))}
        </dl>
      </CvSection>

      <CvSection id="cv-projects" title="Projects">
        <div className="space-y-6">
          {PROJECTS.map((project) => (
            <div key={project.slug}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="text-lg font-medium text-[var(--text)]">
                  <a href={`/projects/${project.slug}`} className="hover:text-[var(--accent)]">
                    {project.name}
                  </a>
                </h3>
                <span className="type-mono text-xs text-[var(--text-faint)]">
                  {project.dateLabel} · {project.status}
                </span>
              </div>
              <p>{project.tagline}</p>
              <p className="mt-1 text-sm text-[var(--text-faint)]">
                {project.role}
                {project.team ? `. ${project.team}` : ''}. Stack: {project.stack.join(', ')}.
              </p>
            </div>
          ))}
        </div>
      </CvSection>

      <CvSection id="cv-hackathons" title="Hackathons & involvement">
        <ul className="space-y-3">
          {ACHIEVEMENTS.map((item) => (
            <li key={item.title}>
              <span className="font-medium text-[var(--text)]">{item.title}</span>, {item.org}
              {item.date && ` (${item.date})`}: {item.detail}
            </li>
          ))}
        </ul>
      </CvSection>

      <CvSection id="cv-links" title="Links">
        <ul className="space-y-1.5">
          <li>
            Portfolio:{' '}
            <a href="/" className="text-link">
              m-abdullah.me
            </a>
          </li>
          {PERSON.sameAs.filter(isProfessionalProfile).map((url) => (
            <li key={url}>
              <a href={url} className="text-link break-all" target="_blank" rel="noopener noreferrer">
                {url.replace('https://', '').replace(/\/$/, '')}
              </a>
            </li>
          ))}
        </ul>
      </CvSection>
    </Container>
  </>
);
