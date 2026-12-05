import React, { useEffect, useRef, useState } from 'react';
import {
  Binary,
  Check,
  Compass,
  Cpu,
  GraduationCap,
  MapPin,
  Network,
  ShieldCheck,
} from 'lucide-react';
import {
  FUTURE_VISION_STAGES,
  MINDSET_PRINCIPLES,
  PERSONAL_INFO,
  TIMELINE_MILESTONES,
} from '../data/portfolioData';
import avatarImg from '../assets/abdullah.webp';
import { Section } from '../components/ui/Section';
import { BentoCard, Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Reveal } from '../components/ui/Reveal';

type AboutTabId = 'journey' | 'education' | 'mindset' | 'vision';

const TABS: { id: AboutTabId; label: string }[] = [
  { id: 'journey', label: 'Journey' },
  { id: 'education', label: 'Education' },
  { id: 'mindset', label: 'Mindset' },
  { id: 'vision', label: 'Vision' },
];

const INTEREST_DOMAINS = [
  'Software Engineering',
  'Artificial Intelligence',
  'Web Development',
  'SaaS Systems',
  'Startups & Ventures',
  'Automation',
  'Product Development',
  'Problem Solving',
];

const ACADEMIC_PILLARS = [
  {
    title: 'Algorithmic Rigor & Foundations',
    description:
      'Systematic problem solving, asymptotic complexity analysis, and discrete computational structures.',
    icon: Binary,
  },
  {
    title: 'Computing Systems & Architecture',
    description:
      'Understanding memory management, CPU execution, operating systems, and computer hardware interfaces.',
    icon: Cpu,
  },
  {
    title: 'Distributed Networks & Protocols',
    description:
      'Networking primitives, socket programming, client-server models, and internet architectures.',
    icon: Network,
  },
  {
    title: 'Software Engineering Principles',
    description:
      'Design patterns, modular architecture, version control, and collaborative software life cycles.',
    icon: ShieldCheck,
  },
];

const TAB_HASH_MAP: Record<string, AboutTabId> = {
  '#journey': 'journey',
  '#education': 'education',
  '#mindset': 'mindset',
  '#vision': 'vision',
};

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AboutTabId>('journey');
  const tabRefs = useRef<Record<AboutTabId, HTMLButtonElement | null>>({
    journey: null,
    education: null,
    mindset: null,
    vision: null,
  });

  // Support legacy deep-link anchors (#journey, #education, #mindset, #vision)
  useEffect(() => {
    const syncTabFromHash = () => {
      const targetTab = TAB_HASH_MAP[window.location.hash.toLowerCase()];
      if (targetTab) {
        setActiveTab(targetTab);
      }
    };

    syncTabFromHash();
    window.addEventListener('hashchange', syncTabFromHash);
    return () => window.removeEventListener('hashchange', syncTabFromHash);
  }, []);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % TABS.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = TABS.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = TABS[nextIndex].id;
      setActiveTab(nextTab);
      tabRefs.current[nextTab]?.focus();
    }
  };

  return (
    <Section
      id="about"
      eyebrow="About & Trajectory"
      title="Authentic Intent. Relentless Execution."
      description="Balancing computer science fundamentals at NUST SEECS with hands-on software engineering, AI workflows, and real-world product experiments."
    >
      {/* Redirect-safe anchors for legacy section IDs */}
      <div aria-hidden="true" className="pointer-events-none relative -top-24 h-0">
        <span id="journey" className="block h-0" />
        <span id="education" className="block h-0" />
        <span id="mindset" className="block h-0" />
        <span id="vision" className="block h-0" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Left Column: Portrait + Short Bio (5 cols) */}
        <Reveal className="lg:col-span-5">
          <BentoCard className="overflow-hidden p-6">
            <figure className="mb-6">
              <div className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--bg)]">
                <img
                  src={avatarImg}
                  alt="Portrait of Muhammad Abdullah, BSCS student at NUST SEECS"
                  width={768}
                  height={993}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                <div>
                  <p className="text-base font-semibold text-[var(--text)]">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="type-mono mt-0.5 text-[var(--text-muted)]">
                    BSCS · NUST SEECS
                  </p>
                </div>
                <Badge variant="neutral">{PERSONAL_INFO.location}</Badge>
              </figcaption>
            </figure>

            <div className="space-y-4 text-sm leading-relaxed text-[var(--text-muted)]">
              <p>
                I don’t want to just watch technology move forward—I want to build things that solve genuine problems. Code is the highest-leverage tool to turn an idea into software that delivers real value.
              </p>
              <p>
                {PERSONAL_INFO.missionStatement}
              </p>
            </div>

            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <p className="type-mono-upper mb-3 text-[var(--text-muted)]">
                Focus Areas
              </p>
              <div className="flex flex-wrap gap-1.5">
                {INTEREST_DOMAINS.map((domain) => (
                  <Badge key={domain} variant="subtle">
                    {domain}
                  </Badge>
                ))}
              </div>
            </div>

            <p className="type-mono mt-6 border-t border-[var(--border)] pt-4 text-xs text-[var(--text-muted)]">
              Primary philosophy: Consistency beats short bursts of motivation.
            </p>
          </BentoCard>
        </Reveal>

        {/* Right Column: Accessible Tabbed Bento (7 cols) */}
        <Reveal delayIndex={1} className="lg:col-span-7">
          <div className="flex flex-col gap-5">
            {/* Accessible Tablist */}
            <div
              role="tablist"
              aria-label="About Muhammad Abdullah"
              className="flex flex-wrap gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-1)] p-1.5"
            >
              {TABS.map((tab, index) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    id={`about-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`about-panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors duration-[var(--dur-fast)] ${
                      isSelected
                        ? 'bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border-strong)]'
                        : 'border border-transparent text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[rgba(255,255,255,0.03)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full bg-[var(--accent)] transition-opacity ${
                        isSelected ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Panel: Journey */}
            <div
              id="about-panel-journey"
              role="tabpanel"
              aria-labelledby="about-tab-journey"
              hidden={activeTab !== 'journey'}
              tabIndex={0}
              className="space-y-3 outline-none"
            >
              {TIMELINE_MILESTONES.map((milestone) => (
                <BentoCard key={milestone.year} className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="type-mono font-semibold text-[var(--text)]">
                        {milestone.year}
                      </span>
                      {milestone.status === 'current' && (
                        <Badge variant="status" dot="success">
                          Current
                        </Badge>
                      )}
                    </div>
                    <Badge variant="subtle" uppercase>
                      {milestone.badge}
                    </Badge>
                  </div>

                  <h3 className="type-h3 mt-3">{milestone.title}</h3>
                  <p className="type-mono mt-1 text-[var(--text-muted)]">
                    {milestone.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {milestone.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-3.5">
                    {milestone.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </BentoCard>
              ))}
            </div>

            {/* Tab Panel: Education */}
            <div
              id="about-panel-education"
              role="tabpanel"
              aria-labelledby="about-tab-education"
              hidden={activeTab !== 'education'}
              tabIndex={0}
              className="space-y-4 outline-none"
            >
              <BentoCard className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="status" dot="success">
                    {PERSONAL_INFO.currentYear}
                  </Badge>
                  <span className="type-mono text-[var(--text-muted)]">
                    Intake {PERSONAL_INFO.intakeYear}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--accent)]"
                  >
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="type-h3">{PERSONAL_INFO.degree}</h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text)]">
                      {PERSONAL_INFO.school}
                    </p>
                    <p className="text-sm text-[var(--text-muted)]">
                      {PERSONAL_INFO.university}
                    </p>
                  </div>
                </div>

                <p className="type-mono mt-4 inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--text-faint)]" aria-hidden="true" />
                  Sector H-12, Islamabad, Pakistan
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                  NUST SEECS provides an intellectually demanding environment centered on mathematical rigor, systems engineering, and collaborative innovation. University is the foundation, not the limit—I ground my software engineering and AI experiments in core computer science theory while proactively shipping products outside lecture halls.
                </p>
              </BentoCard>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ACADEMIC_PILLARS.map(({ title, description, icon: Icon }) => (
                  <Card key={title} className="p-5">
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h4 className="text-sm font-semibold text-[var(--text)]">
                      {title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {description}
                    </p>
                  </Card>
                ))}
              </div>
            </div>

            {/* Tab Panel: Mindset */}
            <div
              id="about-panel-mindset"
              role="tabpanel"
              aria-labelledby="about-tab-mindset"
              hidden={activeTab !== 'mindset'}
              tabIndex={0}
              className="space-y-4 outline-none"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {MINDSET_PRINCIPLES.map((principle) => (
                  <BentoCard key={principle.id} className="flex flex-col justify-between p-5">
                    <div>
                      <span className="type-mono text-[var(--text-faint)]">
                        0{principle.id}
                      </span>
                      <h3 className="mt-2 text-base font-semibold text-[var(--text)]">
                        {principle.title}
                      </h3>
                      <p className="mt-1.5 text-xs font-medium text-[var(--text)]">
                        &ldquo;{principle.quote}&rdquo;
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                        {principle.detail}
                      </p>
                    </div>
                  </BentoCard>
                ))}
              </div>

              <Card className="p-5 text-center">
                <blockquote className="text-sm leading-relaxed text-[var(--text)]">
                  &ldquo;I believe university is only the beginning. The engineer I become five years from now depends entirely on what I build, test, and ship today.&rdquo;
                </blockquote>
                <p className="type-mono mt-2 text-[var(--text-muted)]">
                  — {PERSONAL_INFO.name}
                </p>
              </Card>
            </div>

            {/* Tab Panel: Vision */}
            <div
              id="about-panel-vision"
              role="tabpanel"
              aria-labelledby="about-tab-vision"
              hidden={activeTab !== 'vision'}
              tabIndex={0}
              className="space-y-3 outline-none"
            >
              {FUTURE_VISION_STAGES.map((stage) => (
                <BentoCard key={stage.phase} className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="type-mono-upper text-[var(--text)]">
                      {stage.phase}
                    </span>
                    <Badge variant="neutral">{stage.timeframe}</Badge>
                  </div>

                  <h3 className="type-h3 mt-3">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {stage.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {stage.focusAreas.map((area) => (
                      <Badge key={area} variant="subtle">
                        {area}
                      </Badge>
                    ))}
                  </div>

                  <p className="type-mono mt-4 border-t border-[var(--border)] pt-3 text-xs text-[var(--text-muted)]">
                    &ldquo;{stage.mindsetNote}&rdquo;
                  </p>
                </BentoCard>
              ))}

              <p className="type-mono flex items-center gap-2 px-1 pt-1 text-xs text-[var(--text-muted)]">
                <Compass className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Direction &gt; Speed. Executing day-by-day at NUST SEECS.</span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};
