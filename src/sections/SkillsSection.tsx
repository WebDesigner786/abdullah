import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Layout, 
  Bot, 
  BookOpen, 
  Sparkles, 
  Zap
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState<number>(0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-cyan-400" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-indigo-400" />;
      case 'Bot':
        return <Bot className="w-5 h-5 text-emerald-400" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-amber-400" />;
      default:
        return <Zap className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Technical Capability"
          title="Skills, Frameworks"
          highlightedWord="& Active Learning"
          description="A transparent breakdown of my current software capabilities alongside the core computer science concepts I am actively mastering."
        />

        {/* Category Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const isSelected = selectedCategoryIndex === idx;
            return (
              <button
                key={cat.title}
                onClick={() => setSelectedCategoryIndex(idx)}
                className={`p-4 rounded-2xl text-left transition-all duration-200 glass-panel flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isSelected
                    ? 'border-cyan-500/40 bg-indigo-950/30 shadow-lg shadow-indigo-950/30'
                    : 'hover:bg-white/[0.03]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.05] flex items-center justify-center">
                    {getCategoryIcon(cat.icon)}
                  </div>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white tracking-tight">
                    {cat.title}
                  </h3>
                  <p className="text-[11px] font-mono text-slate-400 mt-0.5">
                    {cat.skills.length} skills tracked
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Category Skill Matrix */}
        <motion.div
          key={selectedCategoryIndex}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/[0.08] relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/[0.08]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                {getCategoryIcon(SKILL_CATEGORIES[selectedCategoryIndex].icon)}
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {SKILL_CATEGORIES[selectedCategoryIndex].title}
                </h3>
              </div>
              <p className="text-sm text-slate-400">
                {SKILL_CATEGORIES[selectedCategoryIndex].description}
              </p>
            </div>

            {selectedCategoryIndex === 3 ? (
              <span className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-mono bg-amber-500/10 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> High-Priority Growth Area
              </span>
            ) : (
              <span className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                Production & Prototyping
              </span>
            )}
          </div>

          {/* Skill Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILL_CATEGORIES[selectedCategoryIndex].skills.map((skill) => (
              <div
                key={skill.name}
                className={`p-5 rounded-2xl bg-white/[0.02] border transition-all duration-200 hover:bg-white/[0.05] ${
                  skill.highlight
                    ? 'border-indigo-500/30 hover:border-cyan-400/40'
                    : 'border-white/[0.06] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="text-base font-bold text-slate-100 flex items-center gap-2">
                    {skill.name}
                  </h4>
                  {skill.tag && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.06] text-cyan-300 border border-white/[0.06]">
                      {skill.tag}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-400 leading-snug">
                  {skill.levelDescription}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Engineering Rigor Note */}
        <div className="mt-8 text-center">
          <p className="text-xs font-mono text-slate-400">
            * I intentionally omit arbitrary percentage bars (e.g. "95% Python"). Competence is proven through working software and algorithmic fluency.
          </p>
        </div>

      </div>
    </section>
  );
};
