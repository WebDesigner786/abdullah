import React from 'react';
import {
  BookOpen,
  Bot,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Globe,
  Layers,
  Layout,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Section } from '../components/ui/Section';
import { BentoCard } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Reveal } from '../components/ui/Reveal';

const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'Code2':
      return Code2;
    case 'Layout':
      return Layout;
    case 'Bot':
      return Bot;
    case 'BookOpen':
      return BookOpen;
    default:
      return Code2;
  }
};

const getSkillIcon = (skillName: string) => {
  const lower = skillName.toLowerCase();
  if (lower.includes('python')) return Terminal;
  if (lower.includes('javascript')) return FileCode2;
  if (lower.includes('react')) return Layers;
  if (lower.includes('node') || lower.includes('backend')) return Server;
  if (lower.includes('html') || lower.includes('responsive')) return Globe;
  if (lower.includes('css') || lower.includes('ui / ux')) return Palette;
  if (lower.includes('api')) return Database;
  if (lower.includes('ai') || lower.includes('ml')) return Bot;
  if (lower.includes('workflow')) return Workflow;
  if (lower.includes('saas') || lower.includes('system')) return Cpu;
  if (lower.includes('product')) return Wrench;
  return Sparkles;
};

export const SkillsSection: React.FC = () => {
  return (
    <Section
      id="stack"
      eyebrow="Stack & Capabilities"
      title="Tools, Languages & Active Study"
      description="Technologies and engineering areas I build with today alongside the core computer science subjects I am actively mastering at NUST SEECS."
    >
      {/* Redirect-safe anchor for legacy #skills link */}
      <span id="skills" aria-hidden="true" className="relative -top-24 block h-0" />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category, categoryIndex) => {
          const CategoryIcon = getCategoryIcon(category.icon);

          return (
            <Reveal key={category.title} delayIndex={categoryIndex} className="h-full">
              <BentoCard className="flex h-full flex-col justify-between p-6 lg:p-7">
                <div>
                  <div className="mb-5 flex items-start justify-between gap-3 border-b border-[var(--border)] pb-4">
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--accent)]"
                      >
                        <CategoryIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="type-h3">{category.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                          {category.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Grouped Tech Chips (icon + label, 2px hover lift, no percentage bars) */}
                  <ul className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => {
                      const SkillIcon = getSkillIcon(skill.name);
                      return (
                        <li key={skill.name}>
                          <div
                            title={skill.levelDescription}
                            className="group inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] transition-[transform,border-color,background-color] duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)]"
                          >
                            <SkillIcon
                              className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]"
                              aria-hidden="true"
                            />
                            <span className="font-medium">{skill.name}</span>
                            {skill.tag && (
                              <Badge variant="subtle" className="ml-0.5 px-2 py-0.5 text-[11px]">
                                {skill.tag}
                              </Badge>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Compact capability legend */}
                <p className="type-mono mt-6 border-t border-[var(--border)] pt-4 text-xs text-[var(--text-muted)]">
                  {category.skills.length} tracked areas
                </p>
              </BentoCard>
            </Reveal>
          );
        })}
      </div>

      <p className="type-mono mt-8 text-xs text-[var(--text-muted)]">
        No arbitrary skill-percentage bars—competence is proven through working software and algorithmic fluency.
      </p>
    </Section>
  );
};
