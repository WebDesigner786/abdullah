import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Beaker, Terminal, ExternalLink } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECTS } from '../data/portfolioData';

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'AI / SaaS', 'Experiment', 'University'];

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  const featuredProject = PROJECTS.find((p) => p.id === 'ab-hogi-parhai');

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Product Showcase & Labs"
          title="Engineered Products"
          highlightedWord="& SaaS Experiments"
          description="Real projects and iterative prototypes built to solve tangible problems. I focus on shipping practical software rather than theoretical mockups."
        />

        {/* Featured Project Flagship Banner: Ab Hogi Parhai */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="mb-16 rounded-3xl glass-panel border border-indigo-500/30 p-8 sm:p-10 lg:p-12 relative overflow-hidden bg-gradient-to-br from-[#0c1326]/90 via-[#0a0f1e]/90 to-[#070a14]/90 shadow-2xl shadow-indigo-950/40"
          >
            {/* Ambient subtle glow */}
            <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Flagship Info (7 cols) */}
              <div className="lg:col-span-7 flex flex-col items-start z-10">
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wide bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
                    Flagship AI Experiment
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live & Actively Improving
                  </span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
                  {featuredProject.title}
                </h3>
                <p className="text-cyan-400 font-mono text-sm sm:text-base mb-5">
                  {featuredProject.tagline}
                </p>

                <p className="text-slate-300 text-base leading-relaxed mb-6 font-normal">
                  {featuredProject.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2.5 mb-8 w-full">
                  {featuredProject.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300/90">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={featuredProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-mono text-xs sm:text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-indigo-600 via-cyan-600 to-blue-600 hover:opacity-95 shadow-lg shadow-indigo-950/60 transition-all duration-300 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <span>Visit Ab Hogi Parhai</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>

                  <span className="text-xs font-mono text-slate-400">
                    Deployed at: ab-hogi-parhai.netlify.app
                  </span>
                </div>
              </div>

              {/* Flagship Interactive Visual / Tech Deck (5 cols) */}
              <div className="lg:col-span-5 w-full">
                <div className="rounded-2xl glass-panel p-6 border border-white/[0.1] bg-[#070b14]/80 shadow-xl space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <Terminal className="w-4 h-4 text-cyan-400" />
                      <span>PROJECT METADATA</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.06] text-slate-300">
                      v1.2 Prototype
                    </span>
                  </div>

                  <div className="space-y-3 font-mono text-xs">
                    <div>
                      <span className="text-slate-400 block text-[11px]">Primary Mission:</span>
                      <span className="text-slate-200">Solve assignment and lab friction for college & university students</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[11px]">Architecture:</span>
                      <span className="text-cyan-300">React Frontend + AI Prompt Pipelines + Netlify Edge</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[11px]">Status:</span>
                      <span className="text-emerald-400">Continual feedback collection & rapid iteration</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.08]">
                    <p className="text-[11px] font-mono text-slate-400 mb-2">Core Stack Tags:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {featuredProject.tags.map((t) => (
                        <span key={t} className="text-[11px] font-mono px-2 py-1 rounded bg-white/[0.04] text-slate-300 border border-white/[0.06]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                activeCategory === cat
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950/50'
                  : 'glass-panel text-slate-400 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              {cat === 'All' ? 'All Initiatives' : cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </div>

        {/* Transparency Builder Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-6 rounded-2xl border border-white/[0.06] bg-white/[0.01] text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-400">
            <Beaker className="w-3.5 h-3.5 text-cyan-400" />
            <span>Honest Engineering Policy: I do not fabricate completed apps or fake metrics. Active experiments are clearly demarcated.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
