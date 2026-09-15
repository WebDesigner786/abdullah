import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, Beaker, CheckCircle } from 'lucide-react';
import { Project } from '../types/portfolio';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const isFeatured = project.featured;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className={`group relative rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between overflow-hidden p-6 sm:p-8 ${
        isFeatured
          ? 'border-indigo-500/30 bg-gradient-to-br from-indigo-950/20 via-[#0e1424]/80 to-[#080c16]/80'
          : 'border-white/[0.08] bg-[#0c101a]/70'
      }`}
    >
      {/* Subtle top-right ambient glow on hover */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-cyan-500/5 group-hover:bg-cyan-500/10 blur-3xl pointer-events-none transition-all duration-500" />

      <div>
        {/* Header row: Category & Status */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-md text-[11px] font-mono font-medium tracking-wide uppercase bg-white/[0.05] border border-white/[0.08] text-slate-300">
              {project.category}
            </span>
            {isFeatured && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold tracking-wide bg-indigo-500/15 border border-indigo-500/30 text-indigo-300">
                <Sparkles className="w-3 h-3 text-cyan-300" />
                Featured Experiment
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <span
              className={`w-2 h-2 rounded-full ${
                project.status === 'Live Prototype'
                  ? 'bg-emerald-400 animate-pulse'
                  : project.status === 'In the Lab'
                  ? 'bg-amber-400'
                  : 'bg-cyan-400'
              }`}
            />
            <span className="text-xs font-mono text-slate-400">{project.status}</span>
          </div>
        </div>

        {/* Title & Tagline */}
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors duration-200 mb-2">
          {project.title}
        </h3>
        <p className="text-sm font-medium text-cyan-400/90 font-mono mb-4">
          {project.tagline}
        </p>

        {/* Description */}
        <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed mb-6 font-normal">
          {project.description}
        </p>

        {/* Bullet Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="space-y-2 mb-6 pt-2 border-t border-white/[0.05]">
            {project.highlights.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-400">
                <div className="mt-1 shrink-0 w-1.5 h-1.5 rounded-full bg-cyan-400/80" />
                <span className="leading-snug">{highlight}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer: Tags & Action Buttons */}
      <div className="pt-6 border-t border-white/[0.06] mt-auto">
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono text-slate-400 bg-white/[0.03] border border-white/[0.05]"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-semibold tracking-wide text-white bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 shadow-md shadow-indigo-950/40 hover:shadow-cyan-950/60 transition-all duration-300 group/btn focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>Visit Project</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </a>
          ) : (
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300/80 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg">
              <Beaker className="w-3.5 h-3.5" />
              <span>{project.metricsOrState || 'Under Active Prototyping'}</span>
            </div>
          )}

          {project.metricsOrState && project.liveUrl && (
            <span className="text-[11px] font-mono text-emerald-400/90 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5" />
              {project.metricsOrState}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
