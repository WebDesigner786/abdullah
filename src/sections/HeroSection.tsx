import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Code, Cpu, ChevronDown, Compass } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import avatarImg from '../assets/abdullah.jpg';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[95vh] sm:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full bg-hero-glow pointer-events-none -z-10 blur-2xl" />
      <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-cyan-500/[0.04] pointer-events-none -z-10 blur-3xl" />
      <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-violet-500/[0.04] pointer-events-none -z-10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Bio & Primary CTAs (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start z-10"
          >
            {/* Academic affiliation */}
            <div className="flex flex-col items-start gap-1 mb-6">
              <div className="flex flex-col">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>{PERSONAL_INFO.badge}</span>
                </div>
                <span className="text-sm text-slate-400 mt-1">
                  Aspiring Software Engineer &amp; SaaS Builder
                </span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
              Building my way into the{' '}
              <span className="gradient-text-accent inline-block">
                future of software.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8 font-normal">
              {PERSONAL_INFO.subheadline}
            </p>

            {/* Micro Pillars Highlight */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-lg mb-9">
              <div className="px-3.5 py-2.5 rounded-xl glass-panel border border-white/[0.06] flex items-center gap-2">
                <Code className="w-4 h-4 text-cyan-400 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Track</span>
                  <span className="text-xs font-semibold text-white">BSCS SEECS</span>
                </div>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl glass-panel border border-white/[0.06] flex items-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-400 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Focus</span>
                  <span className="text-xs font-semibold text-white">AI & SaaS</span>
                </div>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl glass-panel border border-white/[0.06] flex items-center gap-2 col-span-2 sm:col-span-1">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Mindset</span>
                  <span className="text-xs font-semibold text-white">Build & Iterate</span>
                </div>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-mono text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 shadow-lg shadow-indigo-950/60 hover:shadow-cyan-900/40 transition-all duration-300 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-mono text-sm font-medium tracking-wide text-slate-200 bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.12] hover:border-white/30 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Let's Connect</span>
              </a>
            </div>

            {/* Secondary Scroll Link */}
            <a
              href="#journey"
              className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-cyan-300 transition-colors group"
            >
              <Compass className="w-3.5 h-3.5 text-cyan-400 group-hover:rotate-45 transition-transform duration-300" />
              <span>Explore my journey</span>
              <ChevronDown className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" />
            </a>
          </motion.div>

          {/* Portrait */}
          <motion.figure
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5 w-full max-w-[420px] mx-auto lg:ml-auto"
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F17] shadow-2xl shadow-black/30">
              <img
                src={avatarImg}
                alt="Portrait of Muhammad Abdullah"
                className="block aspect-[4/5] w-full object-cover object-center"
                fetchPriority="high"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-100">Muhammad Abdullah</p>
                <p className="mt-1 text-xs text-slate-400">BS Computer Science · NUST SEECS</p>
              </div>
              <span className="text-xs text-slate-400">Islamabad, Pakistan</span>
            </figcaption>
          </motion.figure>

        </div>
      </div>
    </section>
  );
};
