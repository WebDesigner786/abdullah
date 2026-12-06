import React from 'react';
import { Container } from './Container';
import { Reveal } from './Reveal';

interface SectionProps {
  id: string;
  /** Short label shown above the title, e.g. "Selected work". */
  eyebrow: string;
  /** Chapter number shown next to the eyebrow, e.g. "01". */
  number?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  headerRight?: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  id,
  eyebrow,
  number,
  title,
  description,
  children,
  className = '',
  headerRight,
}) => {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={headingId}
      className={`relative py-20 outline-none lg:py-28 ${className}`}
    >
      <Container>
        <Reveal className="mb-12 lg:mb-16">
          <div className="mb-8 flex items-center gap-4 border-t border-[var(--border)] pt-4 lg:mb-10">
            <p className="type-mono-upper flex items-center gap-3 text-[var(--text-muted)]">
              {number && <span className="text-[var(--accent)]">{number}</span>}
              <span>{eyebrow}</span>
            </p>
          </div>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h2 id={headingId} className="type-h2">
                {title}
              </h2>
              {description && <p className="type-body mt-5">{description}</p>}
            </div>
            {headerRight && <div className="shrink-0">{headerRight}</div>}
          </div>
        </Reveal>

        {children}
      </Container>
    </section>
  );
};
