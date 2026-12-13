import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PROCESS, SERVICES } from '../content/site';
import { getProject } from '../content/projects';
import { Section } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';

export const ServiceList: React.FC<{ headingLevel?: 'h2' | 'h3' }> = ({ headingLevel = 'h3' }) => {
  const Heading = headingLevel;
  return (
    <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] md:grid-cols-2">
      {SERVICES.map((service, index) => (
        <li key={service.slug} id={service.slug} className="scroll-mt-28 bg-[var(--bg)] p-7 md:last:odd:col-span-2">
          <Reveal delayIndex={index}>
            <p className="type-mono text-xs text-[var(--accent)]">0{index + 1}</p>
            <Heading className="font-serif-display mt-3 text-3xl leading-tight text-[var(--text)]">{service.title}</Heading>
            <p className="mt-3 leading-relaxed text-[var(--text-muted)]">{service.summary}</p>
            {'sample' in service && service.sample && (
              <p className="mt-4 text-sm text-[var(--text-faint)]">
                Try a sample:{' '}
                <a href={service.sample.url} className="text-link" target="_blank" rel="noopener noreferrer">
                  {service.sample.label}
                </a>
              </p>
            )}
            {service.proof.length > 0 && (
              <p className="mt-4 text-sm text-[var(--text-faint)]">
                See it in:{' '}
                {service.proof.map((slug, i) => {
                  const project = getProject(slug);
                  if (!project) return null;
                  return (
                    <React.Fragment key={slug}>
                      {i > 0 && ', '}
                      <a href={`/projects/${slug}`} className="text-link">
                        {project.name}
                      </a>
                    </React.Fragment>
                  );
                })}
              </p>
            )}
          </Reveal>
        </li>
      ))}
    </ul>
  );
};

export const ProcessList: React.FC = () => (
  <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
    {PROCESS.map((step, index) => (
      <li key={step.title} className="border-t border-[var(--border)] pt-5">
        <p className="type-mono text-xs text-[var(--text-faint)]">Step {index + 1}</p>
        <h3 className="mt-2 text-lg font-medium text-[var(--text)]">{step.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">{step.detail}</p>
      </li>
    ))}
  </ol>
);

/** Home page teaser for /services. */
export const ServicesSection: React.FC = () => (
  <Section
    id="services"
    number="03"
    eyebrow="Services"
    title={
      <>
        Need something built? <em className="text-[var(--accent)]">I can help.</em>
      </>
    }
    description="I take on freelance projects for small businesses and startups, in Pakistan and remotely worldwide."
  >
    <ServiceList />
    <Reveal className="mt-12">
      <a href="/services" className="text-link inline-flex items-center gap-2 text-base font-medium">
        How a project runs: web and AI development services
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </Reveal>
  </Section>
);
