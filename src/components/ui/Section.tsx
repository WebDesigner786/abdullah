import React from 'react';
import { Container } from './Container';
import { Reveal } from './Reveal';

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  headerRight?: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  id,
  eyebrow,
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
      className={`relative py-20 lg:py-28 outline-none ${className}`}
    >
      <Container>
        <Reveal className="mb-12 lg:mb-16 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="type-mono-upper mb-3 inline-flex items-center gap-2 text-[var(--text-muted)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
              />
              {eyebrow}
            </p>
            <h2 id={headingId} className="type-h2">
              {title}
            </h2>
            {description && (
              <p className="type-body mt-4">
                {description}
              </p>
            )}
          </div>
          {headerRight && <div className="shrink-0">{headerRight}</div>}
        </Reveal>

        {children}
      </Container>
    </section>
  );
};
