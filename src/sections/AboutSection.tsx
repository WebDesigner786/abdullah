import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  BrainCircuit, 
  Layers, 
  Rocket, 
  Bot, 
  Cpu, 
  Boxes, 
  Wrench, 
  ArrowRight,
  Sparkles,
  BookOpen,
  Target
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';

export const AboutSection: React.FC = () => {
  const interests = [
    { name: 'Software Engineering', icon: Code2, desc: 'Clean architecture & robust code' },
    { name: 'Artificial Intelligence', icon: BrainCircuit, desc: 'LLM integrations & agents' },
    { name: 'Web Development', icon: Layers, desc: 'Modern responsive full-stack apps' },
    { name: 'SaaS Systems', icon: Boxes, desc: 'Scalable subscription software' },
    { name: 'Startups & Ventures', icon: Rocket, desc: 'Building products users love' },
    { name: 'Automation', icon: Bot, desc: 'Eliminating repetitive friction' },
    { name: 'Product Development', icon: Wrench, desc: 'Rapid prototyping & user feedback' },
    { name: 'Problem Solving', icon: Target, desc: 'First-principles logic & DSA' },
  ];

  const progression = [
    {
      stage: 'Past',
      year: '2024',
      badge: 'Curiosity',
      title: 'Active Exploration',
      desc: 'Realized that consuming software is easy; engineering it requires genuine grit. Committed to mastering the foundations of computer science and syntax.'
    },
    {
      stage: 'Learning',
      year: '2025',
      badge: 'Acceleration',
      title: 'Web & Programming',
      desc: 'Pushed beyond basic tutorials into modern web development, frontend frameworks, backend APIs, and building small tools from scratch.'
    },
    {
      stage: 'Building',
      year: '2026',
      badge: 'Now',
      title: 'NUST SEECS & SaaS',
      desc: 'Pursuing BSCS at Pakistan’s top engineering institute while shipping real prototypes like "Ab Hogi Parhai" to solve student workflows.'
    },
    {
      stage: 'Future',
      year: 'Beyond',
      badge: 'North Star',
      title: 'Scalable Products',
      desc: 'Aiming to become an exceptional engineer, architecting resilient platforms, and founding digital products that reach users worldwide.'
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="About Me"
          title="Authentic Intent."
          highlightedWord="Relentless Execution."
          description="I believe university is only the beginning. My focus is centered on mastering computer science from first principles while building real-world software products."
        />

        {/* Story Narrative & Mindset Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Main Story Narrative (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-2xl flex flex-col justify-between"
          >
            <div className="space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
              <p>
                I am <span className="text-white font-semibold">Muhammad Abdullah</span>, currently pursuing my Bachelor of Science in Computer Science at <span className="text-cyan-300 font-semibold">NUST SEECS</span> in Islamabad, Pakistan.
              </p>
              <p>
                I don’t want to be someone who just watches technology move forward. I want to build things that solve genuine problems. To me, code is the highest leverage tool available to take an abstract idea and translate it into a product that delivers tangible value to people.
              </p>
              <p>
                Right now, I am balancing the theoretical rigor of NUST’s computer science curriculum with practical product experimentation. I am actively learning modern software engineering, artificial intelligence workflows, and SaaS architectures by building hands-on projects rather than just passively watching tutorials.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Primary Philosophy</p>
                  <p className="text-sm font-semibold text-white">Consistency beats short bursts of motivation</p>
                </div>
              </div>

              <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300">
                Islamabad, Pakistan
              </span>
            </div>
          </motion.div>

          {/* Quick Technical Interests Matrix (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5 glass-panel p-8 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.08]">
                <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  Areas of Deep Interest
                </h3>
                <span className="text-[11px] font-mono text-slate-400">8 DOMAINS</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {interests.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.05] hover:border-cyan-500/30 transition-all duration-200 group"
                    >
                      <div className="flex items-center gap-2.5 mb-1">
                        <Icon className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform duration-200 shrink-0" />
                        <span className="text-xs font-semibold text-slate-200 group-hover:text-white">
                          {item.name}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 pl-6 leading-tight">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-xs font-mono text-slate-400 mt-6 pt-4 border-t border-white/[0.06] text-center">
              Constantly expanding these through coursework & experiments
            </p>
          </motion.div>
        </div>

        {/* Progression: Past → Learning → Building → Future */}
        <div className="mt-8">
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-white font-mono tracking-tight inline-flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              The Progression Spectrum
            </h3>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Tracing my trajectory from early curiosity to long-term impact
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {progression.map((item, idx) => (
              <motion.div
                key={item.stage}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`p-6 rounded-2xl glass-panel relative overflow-hidden flex flex-col justify-between ${
                  item.stage === 'Building'
                    ? 'border-cyan-500/40 bg-cyan-950/20'
                    : 'border-white/[0.08]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold tracking-wider text-cyan-400 uppercase">
                      {item.stage}
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/[0.06] text-slate-300">
                      {item.year}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white mb-2 tracking-tight">
                    {item.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400">{item.badge}</span>
                  {idx < progression.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 hidden lg:block" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
