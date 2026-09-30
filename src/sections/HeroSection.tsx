import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal, Sparkles, Code, Cpu, ChevronDown, Compass, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { InteractiveCanvas } from '../components/InteractiveCanvas';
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
            {/* Profile Avatar & Status Badge */}
            <div className="flex items-center gap-3.5 mb-6">
              <div className="relative group shrink-0">
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border-2 border-cyan-400/40 p-0.5 bg-gradient-to-br from-indigo-500/30 to-cyan-500/30 shadow-lg shadow-cyan-950/40 group-hover:border-cyan-400 transition-all duration-300">
                  <img
                    src={avatarImg}
                    alt="Muhammad Abdullah"
                    className="w-full h-full object-cover object-top rounded-[13px]"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#05070B] shadow-sm shadow-emerald-950" title="Active Builder" />
              </div>
              <div className="flex flex-col">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wide border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 shadow-sm shadow-cyan-950/40 w-fit">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span>{PERSONAL_INFO.badge}</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400 mt-1 pl-1">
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

          {/* Right Column: Interactive System Architecture & Telemetry Visual (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5 relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-[480px] rounded-2xl glass-panel border border-white/[0.12] overflow-hidden flex flex-col shadow-2xl shadow-black/80"
          >
            {/* Interactive Node Canvas Background */}
            <InteractiveCanvas />

            {/* Terminal Window Header Bar */}
            <div className="relative z-10 flex items-center justify-between px-4 py-3 bg-[#080c14]/90 border-b border-white/[0.08] backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/70 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/70 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/70 inline-block" />
                <span className="ml-2 text-[11px] font-mono text-slate-400 font-medium">
                  system_telemetry.sh
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                LIVE
              </span>
            </div>

            {/* Telemetry Dashboard Overlay Card */}
            <div className="relative z-10 p-5 font-mono text-xs text-slate-300 flex-1 flex flex-col justify-between pointer-events-none">
              {/* Architecture Specs */}
              <div className="space-y-2.5 bg-black/45 p-4 rounded-xl border border-white/[0.06] backdrop-blur-sm">
                <div className="flex items-center justify-between text-[11px] pb-2 border-b border-white/[0.06]">
                  <span className="text-slate-400">// BUILDER PROFILE</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> VERIFIED
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">OPERATOR:</span>
                  <span className="text-white font-semibold flex items-center gap-1.5">
                    <img
                      src={avatarImg}
                      alt="Muhammad Abdullah"
                      className="w-4 h-4 rounded-full object-cover object-top border border-cyan-400/60"
                    />
                    Muhammad Abdullah
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">AFFILIATION:</span>
                  <span className="text-cyan-300">NUST SEECS, Islamabad</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">DEGREE PROGRAM:</span>
                  <span className="text-slate-200">BS Computer Science</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">CURRENT FOCUS:</span>
                  <span className="text-indigo-300">AI SaaS, DSA & Systems</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">ACTIVE EXPERIMENT:</span>
                  <span className="text-emerald-300">Ab Hogi Parhai (Live)</span>
                </div>
              </div>

              {/* Bottom Interactive Command Bar */}
              <div className="pt-4">
                <div className="flex items-center gap-2 text-[11px] text-slate-400 bg-white/[0.03] px-3.5 py-2 rounded-lg border border-white/[0.05]">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="text-cyan-400">abdullah@seecs</span>
                  <span className="text-slate-400">:~$</span>
                  <span className="text-slate-200 animate-pulse">
                    ship --next-experiment
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 mt-2 text-center">
                  Move cursor over canvas to interact with system nodes
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
