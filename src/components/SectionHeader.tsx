import React from 'react';
import { Reveal } from './ui/Reveal';

interface SectionHeaderProps {
  badge: string;
  title: string;
  highlightedWord?: string;
  description: string;
  alignment?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  highlightedWord,
  description,
  alignment = 'left',
}) => {
  return (
    <Reveal
      className={`mb-12 max-w-2xl lg:mb-16 ${
        alignment === 'center' ? 'mx-auto text-center' : 'text-left'
      }`}
    >
      <p
        className={`type-mono-upper mb-3 inline-flex items-center gap-2 text-[var(--text-muted)] ${
          alignment === 'center' ? 'justify-center' : ''
        }`}
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
        />
        {badge}
      </p>

      <h2 className="type-h2 mb-4">
        {title}
        {highlightedWord ? ` ${highlightedWord}` : ''}
      </h2>

      <p className={`type-body ${alignment === 'center' ? 'mx-auto' : ''}`}>
        {description}
      </p>
    </Reveal>
  );
};
