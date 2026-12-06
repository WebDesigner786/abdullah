import React from 'react';
import { Download } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Container } from '../components/ui/Container';
import { ButtonLink } from '../components/ui/Button';
import { AboutStory, AchievementsBlock, BeliefsBlock, EducationBlock, TimelineBlock } from '../sections/AboutSection';
import { SkillsSection } from '../sections/SkillsSection';
import { BUILDER_CV_URL, CV_URL } from '../content/site';

export const AboutPage: React.FC = () => (
  <>
    <PageHeader
      eyebrow="About"
      breadcrumbs={[{ name: 'About' }]}
      title={
        <>
          About Muhammad Abdullah: <em className="text-[var(--accent)]">developer, student, builder.</em>
        </>
      }
      intro="I’m a full-stack developer from Sheikhupura, now studying computer science at NUST SEECS in Islamabad. Here’s the longer version."
    >
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href={CV_URL} download variant="primary" size="lg">
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download CV (PDF)</span>
        </ButtonLink>
        <ButtonLink href={BUILDER_CV_URL} download variant="secondary" size="lg">
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Builder CV, for startups</span>
        </ButtonLink>
        <ButtonLink href="/cv" variant="ghost" size="lg">
          <span>Read my CV online</span>
        </ButtonLink>
      </div>
    </PageHeader>
    <section aria-label="My story" className="pb-10">
      <Container>
        <AboutStory />
        <TimelineBlock />
        <EducationBlock />
        <AchievementsBlock />
        <BeliefsBlock />
      </Container>
    </section>
    <SkillsSection number="01" />
  </>
);
