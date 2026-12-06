import React, { useEffect, useRef } from 'react';

interface RevealProps {
  children: React.ReactNode;
  delayIndex?: number;
  className?: string;
}

/**
 * Fades content up as it scrolls into view. CSS-only animation:
 * - The prerendered HTML is always visible (no JavaScript needed to read the page).
 * - After hydration, only content still below the fold is hidden, then revealed
 *   when it scrolls in; content already on screen never flickers.
 * - Reduced-motion users get no animation (see .reveal in index.css).
 */
export const Reveal: React.FC<RevealProps> = ({ children, delayIndex = 0, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight - 80) return; // already on screen

    el.classList.add('reveal-pending');
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        el.classList.add('reveal-in');
        el.classList.remove('reveal-pending');
        observer.disconnect();
      },
      { rootMargin: '0px 0px -80px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const delay = Math.min(Math.max(delayIndex, 0), 7) * 60;
  return (
    <div ref={ref} className={`reveal ${className}`} style={delay ? ({ '--reveal-delay': `${delay}ms` } as React.CSSProperties) : undefined}>
      {children}
    </div>
  );
};
