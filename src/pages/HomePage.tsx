import React from 'react';
import { HeroSection } from '../sections/HeroSection';
import { FeaturedWorkSection } from '../sections/FeaturedWorkSection';
import { AboutSection } from '../sections/AboutSection';
import { ServicesSection } from '../sections/ServicesSection';
import { SkillsSection } from '../sections/SkillsSection';
import { FaqSection } from '../sections/FaqSection';
import { ContactSection } from '../sections/ContactSection';
import { PROJECTS } from '../content/projects';
import type { PageProps } from './types';

export const HomePage: React.FC<PageProps> = ({ onNotify }) => (
  <>
    <HeroSection repositoryCount={PROJECTS.length} />
    <FeaturedWorkSection />
    <AboutSection />
    <ServicesSection />
    <SkillsSection number="04" />
    <FaqSection number="05" />
    <ContactSection onNotify={onNotify} number="06" />
  </>
);
