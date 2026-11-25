import React from 'react';
import { ArrowRight, Bot, Code2, Layers, Server, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Badge } from '../components/ui/Badge';
import { ButtonLink } from '../components/ui/Button';
import { Container } from '../components/ui/Container';

interface HeroSectionProps {
  repositoryCount?: number | null;
}

const PROOF_STACK = [
  { name: 'React.js', icon: Layers },
  { name: 'JavaScript (ES6+)', icon: Code2 },
  { name: 'Python', icon: Terminal },
  { name: 'Node.js', icon: Server },
  { name: 'Generative AI', icon: Bot },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ repositoryCount }) => {
  return (
    <section
      id="hero"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[min(100svh,840px)] items-center overflow-x-clip pb-16 pt-28 outline-none lg:pb-20 lg:pt-32"
    >
      {/* Hero-only 1px grid at 3.5% opacity */}
      <div
        aria-hidden="true"
        className="hero-grid-bg pointer-events-none absolute inset-0 -z-20"
      />

      {/* Single static ambient radial accent glow (<10% viewport) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[560px] -translate-x-1/2 md:left-[24%] md:translate-x-0"
        style={{
          background:
            'radial-gradient(closest-side, var(--accent-glow), transparent 72%)',
        }}
      />

      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center md:mx-0 md:items-start md:text-left">
          {/* Status badge + Academic tag */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
            <Badge variant="status" dot="success" pulseDot>
              Available for projects
            </Badge>
            <Badge variant="subtle">
              {PERSONAL_INFO.badge}
            </Badge>
          </div>

          {/* Primary Display Heading (LCP text element) */}
          <h1 id="hero-heading" className="type-display">
            {PERSONAL_INFO.name}
            <span className="mt-3 block text-[clamp(1.5rem,1.05rem+2.1vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-muted)]">
              {PERSONAL_INFO.headline}
            </span>
          </h1>

          {/* Supporting one-liner (<= 2 lines) */}
          <p className="type-body mt-5 text-[var(--text-muted)] md:mt-6">
            BSCS student at NUST SEECS turning ideas into full-stack web applications and AI-integrated SaaS products.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row md:justify-start">
            <ButtonLink
              href="#projects"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>View Projects</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5"
              />
            </ButtonLink>

            <ButtonLink
              href="#contact"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>Get in Touch</span>
            </ButtonLink>
          </div>

          {/* Quick proof bar (verifiable facts & stack only) */}
          <div className="mt-10 w-full border-t border-[var(--border)] pt-6 md:mt-12">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 md:justify-start">
              {PROOF_STACK.map(({ name, icon: Icon }) => (
                <span
                  key={name}
                  className="type-mono inline-flex items-center gap-1.5 text-[var(--text-muted)]"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[var(--text-faint)]"
                  />
                  {name}
                </span>
              ))}

              {typeof repositoryCount === 'number' && repositoryCount > 0 && (
                <>
                  <span
                    aria-hidden="true"
                    className="hidden h-3.5 w-px bg-[var(--border-strong)] sm:inline-block"
                  />
                  <a
                    href="#projects"
                    className="type-mono inline-flex items-center gap-1.5 text-[var(--text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                    />
                    {repositoryCount} public {repositoryCount === 1 ? 'repository' : 'repositories'}
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
