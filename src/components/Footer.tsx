import React from 'react';
import { ArrowUp } from 'lucide-react';
import { NAVIGATION_LINKS, PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { PROJECTS } from '../content/projects';
import { CV_URL, FREELANCE_PROFILES } from '../content/site';
import { GithubIcon, LinkedinIcon, XTwitterIcon } from './BrandIcons';
import { Container } from './ui/Container';

export const Footer: React.FC = () => {
  const socialProfiles = SOCIAL_LINKS.filter((link) =>
    ['GitHub', 'LinkedIn', 'X (Twitter)'].includes(link.name),
  );

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const getSocialIcon = (name: string) => {
    switch (name) {
      case 'GitHub':
        return <GithubIcon className="h-4 w-4" />;
      case 'LinkedIn':
        return <LinkedinIcon className="h-4 w-4" />;
      case 'X (Twitter)':
        return <XTwitterIcon className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <footer className="no-print border-t border-[var(--border)] bg-[var(--bg)] pb-12 pt-16">
      <Container>
        <p className="font-serif-display mb-14 max-w-4xl text-[clamp(2.2rem,1.4rem+3.6vw,4.75rem)] leading-[1.02] text-[var(--text)]">
          Thanks for scrolling this far. <em className="text-[var(--text-faint)]">Now go build something.</em>
        </p>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Wordmark + Motto */}
          <div>
            <a
              href="/"
              aria-label={`${PERSONAL_INFO.name}, back to top`}
              className="font-serif-display inline-flex text-3xl text-[var(--text)]"
            >
              Abdullah<span className="text-[var(--accent)]">.</span>
            </a>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Learning, building, shipping. NUST SEECS.
            </p>
          </div>

          {/* Compact Navigation Links */}
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Socials + Back to Top */}
          <div className="flex items-center gap-2">
            {socialProfiles.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
              >
                {getSocialIcon(link.name)}
                <span className="visually-hidden"> (opens in new tab)</span>
              </a>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="ml-1 inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="mt-8 text-sm text-[var(--text-muted)]">
          Hire me on{' '}
          {FREELANCE_PROFILES.map((profile, index) => (
            <React.Fragment key={profile.name}>
              {index > 0 && ' · '}
              <a href={profile.url} target="_blank" rel="noopener noreferrer" className="text-link">
                {profile.name}
                <span className="visually-hidden"> (opens in new tab)</span>
              </a>
            </React.Fragment>
          ))}
        </p>

        <nav aria-label="Case studies" className="mt-10 border-t border-[var(--border)] pt-6">
          <p className="type-mono-upper mb-3 text-[var(--text-faint)]">Case studies</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {PROJECTS.map((project) => (
              <li key={project.slug}>
                <a
                  href={`/projects/${project.slug}`}
                  className="text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                >
                  {project.name}
                </a>
              </li>
            ))}
            <li>
              <a href="/recovery-sheet" className="text-sm text-[var(--accent)] hover:text-[var(--accent-strong)]">
                Free recovery sheet
              </a>
            </li>
            <li>
              <a href="/cv" className="text-sm text-[var(--accent)] hover:text-[var(--accent-strong)]">
                CV
              </a>
            </li>
            <li>
              <a href={CV_URL} download className="text-sm text-[var(--accent)] hover:text-[var(--accent-strong)]">
                CV (PDF)
              </a>
            </li>
          </ul>
        </nav>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center">
          <p className="type-mono text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}
          </p>
          <p className="type-mono text-xs text-[var(--text-muted)]">
            Made in Islamabad, Pakistan ·{' '}
            <a href="/privacy" className="hover:text-[var(--text)]">
              Privacy
            </a>{' '}
            ·{' '}
            <a href="/terms" className="hover:text-[var(--text)]">
              Terms
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
};
