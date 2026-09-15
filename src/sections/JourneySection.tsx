import React from 'react';
import { motion } from 'framer-motion';
import { 
  Terminal, 
  Layers, 
  GraduationCap, 
  Cpu, 
  Rocket, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { TIMELINE_MILESTONES } from '../data/portfolioData';

export const JourneySection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Terminal':
        return <Terminal className="w-5 h-5 text-cyan-400" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-indigo-400" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-emerald-400" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-cyan-300" />;
      case 'Rocket':
        return <Rocket className="w-5 h-5 text-violet-400" />;
      default:
        return <Clock className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="journey" className="py-24 relative overflow-hidden bg-white/[0.01]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-indigo-500/[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-cyan-500/[0.03] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Timeline & Trajectory"
          title="My Learning"
          highlightedWord="& Building Journey"
          description="A chronological look at how I started, where I am right now at NUST SEECS, and where I am steering my software engineering career."
        />

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-8 w-0.5 bg-gradient-to-b from-cyan-500 via-indigo-500/50 to-violet-500/20 -translate-x-1/2 hidden sm:block" />
          <div className="absolute left-6 top-4 bottom-8 w-0.5 bg-gradient-to-b from-cyan-500 via-indigo-500/50 to-violet-500/20 sm:hidden" />

          <div className="space-y-12 sm:space-y-16">
            {TIMELINE_MILESTONES.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Node Badge */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-11 h-11 rounded-2xl bg-[#080d18] border border-cyan-500/40 flex items-center justify-center z-20 shadow-lg shadow-cyan-950/50 mt-1">
                    {getIcon(item.icon)}
                  </div>

                  {/* Content Card (Left or Right on desktop, offset on mobile) */}
                  <div className="w-full sm:w-[calc(50%-2.5rem)] pl-16 sm:pl-0">
                    <div
                      className={`p-6 sm:p-7 rounded-2xl glass-panel glass-panel-hover border ${
                        item.status === 'current'
                          ? 'border-cyan-500/40 bg-[#0e1628]/80'
                          : 'border-white/[0.08] bg-[#0c101a]/70'
                      }`}
                    >
                      {/* Milestone Header */}
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="text-xl sm:text-2xl font-black font-mono tracking-tight text-white flex items-center gap-2">
                          {item.year}
                          {item.status === 'current' && (
                            <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 animate-pulse">
                              Current Focus
                            </span>
                          )}
                        </span>
                        <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] text-slate-300">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-100 mb-1 tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs font-mono text-cyan-400/90 mb-4">
                        {item.subtitle}
                      </p>

                      <p className="text-sm text-slate-300/90 leading-relaxed mb-5 font-normal">
                        {item.description}
                      </p>

                      {/* Highlights */}
                      <div className="space-y-2 pt-3 border-t border-white/[0.06]">
                        {item.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
