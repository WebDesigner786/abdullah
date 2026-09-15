import React from 'react';
import { motion } from 'framer-motion';
import { 
  Hammer, 
  FlaskConical, 
  TrendingUp, 
  Zap, 
  Sparkles, 
  RefreshCw, 
  ShieldCheck, 
  Users 
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { MINDSET_PRINCIPLES } from '../data/portfolioData';

export const MindsetSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Hammer':
        return <Hammer className="w-5 h-5 text-cyan-400" />;
      case 'FlaskConical':
        return <FlaskConical className="w-5 h-5 text-indigo-400" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-emerald-400" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-violet-400" />;
      case 'RefreshCw':
        return <RefreshCw className="w-5 h-5 text-rose-400" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-blue-400" />;
      case 'Users':
        return <Users className="w-5 h-5 text-teal-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="mindset" className="py-24 relative overflow-hidden bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Philosophy & Principles"
          title="Build. Learn."
          highlightedWord="Iterate."
          description="The mental models and core beliefs that guide how I write code, prioritize problems, and prepare myself for building ambitious technology."
        />

        {/* 8 Principles Interactive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {MINDSET_PRINCIPLES.map((principle, index) => (
            <motion.div
              key={principle.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="p-6 rounded-2xl glass-panel glass-panel-hover border border-white/[0.08] flex flex-col justify-between group"
            >
              <div>
                {/* Header: Icon & Principle Number */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                    {getIcon(principle.icon)}
                  </div>
                  <span className="text-xs font-mono text-slate-400 font-semibold">
                    0{principle.id}
                  </span>
                </div>

                {/* Principle Title */}
                <h3 className="text-base font-bold text-white tracking-tight mb-2 group-hover:text-cyan-300 transition-colors">
                  {principle.title}
                </h3>

                {/* Direct Authentic Quote */}
                <p className="text-xs font-mono text-cyan-400/90 font-medium mb-3 italic">
                  "{principle.quote}"
                </p>

                {/* Elaboration */}
                <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed font-normal">
                  {principle.detail}
                </p>
              </div>

              {/* Bottom Subtle Accent */}
              <div className="mt-6 pt-3 border-t border-white/[0.05] flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Core Pillar</span>
                <span className="text-cyan-400/70 group-hover:text-cyan-300 transition-colors">
                  Verified In Action
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Central Creed Highlight Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 max-w-3xl mx-auto text-center p-8 rounded-2xl glass-panel border border-indigo-500/20 bg-indigo-950/20"
        >
          <p className="text-sm sm:text-base font-mono text-slate-200 leading-relaxed">
            "I believe university is only the beginning. The engineer I become five years from now depends entirely on what I build, test, and ship today."
          </p>
          <span className="inline-block mt-3 text-xs font-mono text-cyan-400 font-semibold tracking-wide">
            — Muhammad Abdullah
          </span>
        </motion.div>
      </div>
    </section>
  );
};
