import React from 'react';
import { ArrowDown } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import avatarImg from '../assets/muhammad-abdullah-portrait.webp';
import { ButtonLink } from '../components/ui/Button';
import { Container } from '../components/ui/Container';

interface HeroSectionProps {
  repositoryCount?: number | null;
}

const STACK = [
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'Tailwind CSS',
  'Gemini API',
  'REST APIs',
  'Vercel',
  'Netlify',
  'Git',
];

/** A loose, slightly uneven stroke so the underline looks drawn, not generated. */
// Two counter-moving layers reveal the line left to right using transforms only
// (GPU-composited), instead of animating stroke-dashoffset.
const Scribble: React.FC = () => (
  <span className="scribble-line" aria-hidden="true">
    <span className="scribble-ink">
  <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path
      d="M3 15 C 50 6, 95 19, 148 11 S 246 5, 297 13"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
    </span>
  </span>
);

export const HeroSection: React.FC<HeroSectionProps> = ({ repositoryCount }) => {
  return (
    <section
      id="hero"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip pt-28 outline-none lg:pt-36"
    >
      <Container>
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p className="type-mono mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-2 text-[var(--text)]">
                <span
                  aria-hidden="true"
                  className="status-dot-pulse h-2 w-2 rounded-full bg-[var(--success)]"
                />
                Available for projects
              </span>
              <span aria-hidden="true" className="text-[var(--text-faint)]">/</span>
              <span>{PERSONAL_INFO.location}</span>
            </p>

            <h1 id="hero-heading" className="hero-heading">
              <span className="mb-4 block text-lg font-medium text-[var(--text-muted)] sm:text-xl">
                Hi, I&rsquo;m {PERSONAL_INFO.name}.
              </span>
              <span className="hero-display type-display block">
                I build{' '}
                <span className="scribble">
                  useful
                  <Scribble />
                </span>{' '}
                things
                <br className="hidden sm:block" /> for the{' '}
                <em className="text-[var(--accent)]">web.</em>
              </span>
            </h1>

            <p className="type-body mt-8 text-lg">
              I&rsquo;m a full-stack developer studying computer science at NUST SEECS in Islamabad.
              I build web apps, SaaS products and AI tools, and I like getting them online where real
              people can use them.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ButtonLink href="#projects" variant="primary" size="lg">
                <span>See my work</span>
                <ArrowDown
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-y-0.5"
                />
              </ButtonLink>
              <a href="#contact" className="text-link text-base font-medium">
                or just say hello
              </a>
              <a href="/muhammad-abdullah-cv.pdf" download className="text-link text-base font-medium">
                download CV
              </a>
            </div>
          </div>

          {/* Portrait, pinned like a print on a wall */}
          <figure className="mx-auto w-full max-w-[240px] sm:max-w-[300px] lg:col-span-4 lg:mx-0 lg:ml-auto">
            <div className="rotate-[2.5deg] rounded-[4px] bg-[#E6EDE8] p-2.5 pb-11 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out)] hover:rotate-0">
              <img
                src={avatarImg}
                alt="Muhammad Abdullah, full-stack developer and computer science student at NUST SEECS"
                width={768}
                height={993}
                fetchPriority="high"
                decoding="async"
                className="block aspect-[4/5] w-full object-cover object-top"
              />
              <figcaption className="font-serif-display mt-2.5 text-center text-xl italic text-[#17201B]">
                that&rsquo;s me, hi!
              </figcaption>
            </div>
          </figure>
        </div>

        {/* "Now" strip */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-6 sm:grid-cols-3 lg:mt-24">
          <div>
            <p className="type-mono-upper text-[var(--text-faint)]">Now</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              Building{' '}
              <a
                href="https://ab-hogiparhai.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Ab Hogi Parhai
                <span className="visually-hidden"> (opens in new tab)</span>
              </a>
              , an AI study workspace for Pakistani students.
            </p>
          </div>
          <div>
            <p className="type-mono-upper text-[var(--text-faint)]">Studying</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              BS Computer Science at NUST SEECS, Islamabad. Started in 2026.
            </p>
          </div>
          <div>
            <p className="type-mono-upper text-[var(--text-faint)]">Shipped</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {typeof repositoryCount === 'number' && repositoryCount > 0 ? (
                <a href="#projects" className="text-link">
                  {repositoryCount} {repositoryCount === 1 ? 'project' : 'projects'} worth showing
                </a>
              ) : (
                <a href="#projects" className="text-link">
                  Projects worth showing
                </a>
              )}
              , each with a short case study.
            </p>
          </div>
        </div>
      </Container>

      {/* Stack ticker */}
      <div
        className="marquee-wrap mt-14 overflow-hidden border-y border-[var(--border)] py-4 lg:mt-20"
        aria-label="Tools I use"
        role="region"
      >
        <ul className="visually-hidden">
          {STACK.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="marquee" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {STACK.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="font-serif-display flex items-center whitespace-nowrap px-6 text-3xl text-[var(--text-muted)] sm:text-4xl"
                >
                  {item}
                  <span className="ml-12 text-lg text-[var(--accent)]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
