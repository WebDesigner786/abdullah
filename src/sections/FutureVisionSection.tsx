import React from 'react';
import { motion } from 'framer-motion';
import { 
  Check, 
  Compass 
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { FUTURE_VISION_STAGES } from '../data/portfolioData';

export const FutureVisionSection: React.FC = () => {
  return (
    <section id="vision" className="py-24 relative overflow-hidden">
      {/* Background soft ambient radial gradient */}
      <div className="absolute top-1/2 right-10 w-96 h-96 rounded-full bg-cyan-500/[0.03] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Strategic Roadmap"
          title="What's Next?"
          highlightedWord="Future Ambitions"
          description="A transparent look at my multi-year roadmap. These represent rigorous personal aspirations and intentional learning goals, not empty promises."
        />

        {/* Roadmap Stages Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FUTURE_VISION_STAGES.map((stage, idx) => {
            const isLongTerm = stage.phase === 'Long-Term';

            return (
              <motion.div
                key={stage.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className={`p-7 rounded-2xl glass-panel flex flex-col justify-between relative overflow-hidden ${
                  isLongTerm
                    ? 'border-indigo-500/40 bg-gradient-to-b from-indigo-950/40 via-[#0d1222]/90 to-[#070b14]/90 shadow-xl shadow-indigo-950/30'
                    : 'border-white/[0.08] bg-[#0c101a]/70'
                }`}
              >
                {isLongTerm && (
                  <div className="absolute top-0 right-0 px-3 py-1 bg-gradient-to-l from-indigo-500/30 to-transparent text-[10px] font-mono text-cyan-300 uppercase tracking-widest">
                    North Star
                  </div>
                )}

                <div>
                  {/* Phase & Timeframe */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono font-bold tracking-wider text-cyan-400 uppercase">
                      {stage.phase}
                    </span>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/[0.06] text-slate-300">
                      {stage.timeframe}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white tracking-tight mb-3">
                    {stage.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed mb-6 font-normal">
                    {stage.description}
                  </p>

                  {/* Focus Areas */}
                  <div className="space-y-2 mb-6 pt-3 border-t border-white/[0.06]">
                    <span className="text-[11px] font-mono text-slate-400 block mb-1 uppercase">
                      Key Milestones:
                    </span>
                    {stage.focusAreas.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mindset Note */}
                <div className="pt-4 border-t border-white/[0.06]">
                  <p className="text-[11px] font-mono text-slate-400 italic">
                    "{stage.mindsetNote}"
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Realism & Grounding Banner */}
        <div className="mt-14 max-w-2xl mx-auto text-center">
          <p className="text-xs font-mono text-slate-400 flex items-center justify-center gap-2">
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>Direction &gt; Speed. Executing day-by-day at NUST SEECS.</span>
          </p>
        </div>

      </div>
    </section>
  );
};
