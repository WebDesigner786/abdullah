import React, { useCallback, useEffect, useRef } from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  ...props
}) => (
  <div className={`surface-card ${className}`} {...props}>
    {children}
  </div>
);

interface BentoCardProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'article' | 'section';
  children: React.ReactNode;
  innerRef?: React.Ref<HTMLElement>;
}

export const BentoCard: React.FC<BentoCardProps> = ({
  as = 'div',
  children,
  className = '',
  innerRef,
  onPointerMove,
  ...props
}) => {
  const localRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const coordsRef = useRef<{ x: number; y: number } | null>(null);

  const setRefs = useCallback(
    (node: HTMLElement | null) => {
      localRef.current = node;
      if (typeof innerRef === 'function') {
        innerRef(node);
      } else if (innerRef && 'current' in innerRef) {
        (innerRef as React.MutableRefObject<HTMLElement | null>).current = node;
      }
    },
    [innerRef],
  );

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      onPointerMove?.(event);
      if (event.pointerType === 'touch') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const el = localRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      coordsRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          if (!localRef.current || !coordsRef.current) return;
          localRef.current.style.setProperty('--mx', `${coordsRef.current.x}px`);
          localRef.current.style.setProperty('--my', `${coordsRef.current.y}px`);
        });
      }
    },
    [onPointerMove],
  );

  const Tag = as as React.ElementType;

  return (
    <Tag
      ref={setRefs}
      onPointerMove={handlePointerMove}
      className={`bento-card ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
};
