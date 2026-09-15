import React from 'react';
import { motion } from 'framer-motion';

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
  alignment = 'center',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`max-w-3xl mb-14 md:mb-20 ${alignment === 'center' ? 'mx-auto text-center' : 'text-left'}`}
    >
      {/* Badge */}
      <div
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wide mb-4 border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 ${
          alignment === 'center' ? 'mx-auto' : ''
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        {badge}
      </div>

      {/* Main Title */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
        {title}{' '}
        {highlightedWord && (
          <span className="gradient-text-accent inline-block">
            {highlightedWord}
          </span>
        )}
      </h2>

      {/* Description */}
      <p className="text-slate-400 text-base sm:text-lg leading-relaxed font-normal">
        {description}
      </p>
    </motion.div>
  );
};
