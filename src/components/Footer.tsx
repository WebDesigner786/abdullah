import React from 'react';
import { ArrowUp } from 'lucide-react';
import { NAVIGATION_LINKS, PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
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
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-12">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Wordmark + Motto */}
          <div>
            <a
              href="#hero"
              className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-[var(--text)]"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] font-mono text-xs font-semibold"
              >
                MA
              </span>
              <span>{PERSONAL_INFO.name}</span>
            </a>
            <p className="type-mono mt-2 text-xs text-[var(--text-muted)]">
              &ldquo;Learning. Building. Becoming.&rdquo; · NUST SEECS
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

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center">
          <p className="type-mono text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p className="type-mono text-xs text-[var(--text-muted)]">
            Islamabad, Pakistan
          </p>
        </div>
      </Container>
    </footer>
  );
};
