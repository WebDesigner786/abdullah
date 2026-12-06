import React from 'react';
import { m } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  delayIndex?: number;
  className?: string;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Reveal: React.FC<RevealProps> = ({
  children,
  delayIndex = 0,
  className = '',
}) => {
  // Always the same element on server and client (no hydration mismatch);
  // MotionConfig reducedMotion="user" in App drops the movement when asked.
  const cappedIndex = Math.min(Math.max(delayIndex, 0), 7);

  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.34,
        delay: cappedIndex * 0.06,
        ease: EASE_OUT,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
};
