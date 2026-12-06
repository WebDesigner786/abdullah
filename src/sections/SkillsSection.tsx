import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Section } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';

export const SkillsSection: React.FC<{ number?: string }> = ({ number = '04' }) => {
  return (
    <Section
      id="stack"
      number={number}
      eyebrow="Toolbox"
      title={
        <>
          What I work with, <em className="text-[var(--accent)]">honestly.</em>
        </>
      }
      description="No skill bars with made-up percentages. Just what I reach for daily, what I'm comfortable with, and what I'm still learning."
    >
      {/* Anchor kept for older #skills links */}
      <span id="skills" aria-hidden="true" className="relative -top-24 block h-0" />

      <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
        {SKILL_CATEGORIES.map((category, categoryIndex) => (
          <Reveal key={category.title} delayIndex={categoryIndex}>
            <h3 className="font-serif-display text-3xl text-[var(--text)]">{category.title}</h3>
            <p className="mt-1.5 text-sm text-[var(--text-faint)]">{category.description}</p>
            <ul className="mt-6 border-t border-[var(--border)]">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="group border-b border-[var(--border)] py-3.5 transition-colors duration-[var(--dur-fast)]"
                >
                  <p className="flex items-center gap-2.5 font-medium text-[var(--text)]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)] transition-colors duration-[var(--dur-fast)] group-hover:bg-[var(--accent)]"
                    />
                    {skill.name}
                  </p>
                  <p className="mt-1 pl-4 text-sm leading-relaxed text-[var(--text-faint)]">
                    {skill.levelDescription}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};
