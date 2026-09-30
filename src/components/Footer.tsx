import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, XTwitterIcon } from './BrandIcons';
import avatarImg from '../assets/abdullah.jpg';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getSocialIcon = (name: string) => {
    switch (name) {
      case 'GitHub':
        return <GithubIcon className="w-4 h-4" />;
      case 'LinkedIn':
        return <LinkedinIcon className="w-4 h-4" />;
      case 'X (Twitter)':
        return <XTwitterIcon className="w-4 h-4" />;
      default:
        return <Mail className="w-4 h-4" />;
    }
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#030508] py-14 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          {/* Identity & Motto */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-white tracking-tight flex items-center justify-center md:justify-start gap-2.5">
              <div className="w-7 h-7 rounded-lg overflow-hidden border border-cyan-500/40 shrink-0">
                <img
                  src={avatarImg}
                  alt="Muhammad Abdullah"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              Muhammad Abdullah
              <span className="text-xs font-mono font-normal px-2 py-0.5 rounded-full bg-white/[0.06] text-cyan-300 border border-white/[0.08]">
                NUST SEECS
              </span>
            </h3>
            <p className="text-sm font-mono text-slate-400 mt-1 italic">
              "Learning. Building. Becoming."
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.slice(0, 4).map((link) => (
              <a
                key={link.name}
                href={link.url}
                target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={link.label}
                className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-white/[0.05] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {getSocialIcon(link.name)}
              </a>
            ))}

            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/[0.05] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ml-2"
              aria-label="Scroll back to top"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-400 gap-4">
          <p>© 2026 Muhammad Abdullah. All rights reserved.</p>
          <p className="flex items-center gap-1 text-slate-400">
            Crafted with discipline, React, TypeScript & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};
