import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  MapPin, 
  Binary, 
  Network, 
  Cpu, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';

export const EducationSection: React.FC = () => {
  const academicPillars = [
    {
      title: 'Algorithmic Rigor & Foundations',
      description: 'Systematic problem solving, asymptotic complexity analysis, and discrete computational structures.',
      icon: Binary
    },
    {
      title: 'Computing Systems & Architecture',
      description: 'Understanding memory management, CPU execution, operating systems, and computer hardware interfaces.',
      icon: Cpu
    },
    {
      title: 'Distributed Networks & Protocols',
      description: 'Networking primitives, socket programming, client-server models, and internet architectures.',
      icon: Network
    },
    {
      title: 'Software Engineering Principles',
      description: 'Design patterns, modular architecture, version control, and collaborative software life cycles.',
      icon: ShieldCheck
    }
  ];

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Academic Institution"
          title="Education at"
          highlightedWord="NUST SEECS"
          description="Pursuing my Bachelor of Science in Computer Science at Pakistan's premier science and technology university."
        />

        {/* Prestigious Education Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl glass-panel border border-cyan-500/30 p-8 sm:p-12 relative overflow-hidden bg-gradient-to-br from-[#0c1222]/90 via-[#0a0e1a]/90 to-[#060810]/90 shadow-2xl mb-12"
        >
          {/* Subtle crest / academic ambient glow */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info (7 cols) */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wide bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" />
                  Undergraduate Degree
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Currently Pursuing
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
                BS Computer Science
              </h3>
              
              <h4 className="text-lg sm:text-xl font-semibold text-cyan-300 mb-1">
                SEECS — School of Electrical Engineering & Computer Science
              </h4>
              
              <p className="text-base text-slate-300 font-medium mb-4">
                National University of Sciences & Technology (NUST)
              </p>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-400 mb-6">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Sector H-12, Islamabad, Pakistan</span>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                NUST SEECS provides an intellectually demanding environment centered on mathematical rigor, systems engineering, and collaborative innovation. I am grounding my software engineering and AI experiments in core computer science theory taught by leading faculty.
              </p>
            </div>

            {/* Right Academic Pillars & Badges (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-slate-400 uppercase">Degree Verification</span>
                  <span className="text-xs font-mono text-cyan-300">Class of 2026+</span>
                </div>
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between py-1 border-b border-white/[0.05]">
                    <span className="text-slate-400">University:</span>
                    <span className="text-slate-200">NUST, Islamabad</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/[0.05]">
                    <span className="text-slate-400">Department:</span>
                    <span className="text-slate-200">SEECS</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/[0.05]">
                    <span className="text-slate-400">Major:</span>
                    <span className="text-slate-200">Computer Science</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-400">Academic Email:</span>
                    <span className="text-cyan-300">muhammab.bscs26seecs@seecs.edu.pk</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-slate-300 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  University is the foundation, not the limit. I use NUST's academic rigor to sharpen my engineering fundamentals while proactively shipping products outside lecture halls.
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Academic Core Competencies */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {academicPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 rounded-2xl glass-panel border border-white/[0.07] hover:border-cyan-500/30 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-white mb-2 tracking-tight">
                  {pillar.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
