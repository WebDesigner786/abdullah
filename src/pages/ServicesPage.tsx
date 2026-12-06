import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Container } from '../components/ui/Container';
import { ButtonLink } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { ProcessList, ServiceList } from '../sections/ServicesSection';
import { FaqSection } from '../sections/FaqSection';

export const ServicesPage: React.FC = () => (
  <>
    <PageHeader
      eyebrow="Services"
      breadcrumbs={[{ name: 'Services' }]}
      title={
        <>
          Web &amp; AI development services, <em className="text-[var(--accent)]">from idea to live.</em>
        </>
      }
      intro="I build full-stack web apps, MVPs and AI features for startups, small businesses and students, in Pakistan and remotely for clients worldwide. Everything I list here is something I have already shipped."
    >
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/contact" variant="primary" size="lg">
          <span>Start a project</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
        <ButtonLink href="/projects" variant="secondary" size="lg">
          <span>See past work</span>
        </ButtonLink>
      </div>
    </PageHeader>
    <section aria-labelledby="what-i-build" className="pb-10">
      <Container>
        <h2 id="what-i-build" className="visually-hidden">
          What I build
        </h2>
        <ServiceList headingLevel="h3" />
      </Container>
    </section>
    <Section id="process" number="01" eyebrow="Process" title="How a project with me works.">
      <ProcessList />
    </Section>
    <FaqSection number="02" />
  </>
);
