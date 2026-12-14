import React from 'react';
import { Container } from './ui/Container';

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  titleClassName?: string;
  intro?: React.ReactNode;
  breadcrumbs?: { name: string; href?: string }[];
  children?: React.ReactNode;
}

/** Top of an inner page: breadcrumb trail, the page's single <h1>, and an intro. */
export const PageHeader: React.FC<PageHeaderProps> = ({ eyebrow, title, titleClassName = '', intro, breadcrumbs, children }) => (
  <header className="print-tight pb-10 pt-32 lg:pb-14 lg:pt-40">
    <Container>
      {breadcrumbs && (
        <nav aria-label="Breadcrumb" className="no-print mb-8">
          <ol className="type-mono flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-faint)]">
            {[{ name: 'Home', href: '/' }, ...breadcrumbs].map((crumb, index, all) => (
              <li key={crumb.name} className="flex items-center gap-2">
                {crumb.href && index < all.length - 1 ? (
                  <a href={crumb.href} className="hover:text-[var(--text)]">
                    {crumb.name}
                  </a>
                ) : (
                  <span aria-current="page" className="text-[var(--text-muted)]">
                    {crumb.name}
                  </span>
                )}
                {index < all.length - 1 && <span aria-hidden="true">/</span>}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <p className="type-mono-upper mb-5 text-[var(--accent)]">{eyebrow}</p>
      <h1 className={`type-h2 max-w-4xl text-[clamp(2.6rem,1.6rem+4vw,5.2rem)] ${titleClassName}`}>{title}</h1>
      {intro && <div className="type-body mt-6 text-lg">{intro}</div>}
      {children}
    </Container>
  </header>
);
