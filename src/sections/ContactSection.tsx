import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  Send, 
  Copy, 
  Check, 
  ExternalLink, 
  Sparkles, 
  MessageSquare,
  School
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SectionHeader } from '../components/SectionHeader';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, XTwitterIcon } from '../components/BrandIcons';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNotify }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  
  // Interactive Message Form State
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleCopy = (text: string, label: string, key: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedKey(key);
      onNotify(`Copied ${label} to clipboard!`);
      setTimeout(() => setCopiedKey(null), 2500);
    }).catch(() => {
      onNotify(`Could not copy automatically. Value: ${text}`);
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName || !senderEmail || !message) {
      onNotify('Please fill in your name, email, and message.');
      return;
    }

    // Trigger subtle confetti burst
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#22d3ee', '#6366f1', '#10b981']
    });

    // Create structured mailto link
    const mailtoSubject = encodeURIComponent(subject || `Collaboration inquiry from ${senderName}`);
    const mailtoBody = encodeURIComponent(
      `Hi Muhammad Abdullah,\n\nName: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${message}\n\nSent via your portfolio website`
    );
    
    window.location.href = `mailto:webmasterskp338@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    setFormSubmitted(true);
    onNotify('Opening your email client to send the message...');
  };

  const getChannelIcon = (name: string) => {
    switch (name) {
      case 'GitHub':
        return <GithubIcon className="w-5 h-5 text-cyan-400" />;
      case 'LinkedIn':
        return <LinkedinIcon className="w-5 h-5 text-blue-400" />;
      case 'X (Twitter)':
        return <XTwitterIcon className="w-5 h-5 text-sky-400" />;
      case 'Personal Email':
        return <Mail className="w-5 h-5 text-emerald-400" />;
      case 'NUST / SEECS Email':
        return <School className="w-5 h-5 text-indigo-400" />;
      case 'Phone / WhatsApp':
        return <Phone className="w-5 h-5 text-teal-400" />;
      default:
        return <Mail className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background glowing gradients */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-gradient-to-t from-indigo-950/20 via-cyan-950/10 to-transparent pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Let's Connect"
          title="Have an idea"
          highlightedWord="worth building?"
          description="I'm always interested in technology, interesting problems, ambitious products, and meaningful collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Verified Channels & Copy Utilities (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/[0.08]">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.08]">
                <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  Direct Channels
                </h3>
                <span className="text-xs font-mono text-slate-400">FAST RESPONSE</span>
              </div>

              <div className="space-y-3.5">
                {SOCIAL_LINKS.map((link) => {
                  const isCopied = copiedKey === link.name;

                  return (
                    <div
                      key={link.name}
                      className="p-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.06] hover:border-cyan-500/30 transition-all duration-200 flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center shrink-0">
                          {getChannelIcon(link.name)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-mono text-slate-400">{link.name}</p>
                          <a
                            href={link.url}
                            target={link.url.startsWith('mailto:') || link.url.startsWith('tel:') ? undefined : '_blank'}
                            rel={link.url.startsWith('mailto:') || link.url.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                            className="text-sm font-semibold text-white hover:text-cyan-300 transition-colors truncate block focus:outline-none focus-visible:underline"
                          >
                            {link.handle}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {link.isCopyable && link.valueToCopy && (
                          <button
                            type="button"
                            onClick={() => handleCopy(link.valueToCopy!, link.name, link.name)}
                            aria-label={`Copy ${link.name}`}
                            title={`Copy ${link.name}`}
                            className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                          >
                            {isCopied ? (
                              <Check className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        )}

                        <a
                          href={link.url}
                          target={link.url.startsWith('mailto:') || link.url.startsWith('tel:') ? undefined : '_blank'}
                          rel={link.url.startsWith('mailto:') || link.url.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                          aria-label={`Open ${link.name}`}
                          className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-cyan-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Context Card */}
            <div className="p-5 rounded-2xl bg-indigo-950/20 border border-indigo-500/20 flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Whether you want to discuss software engineering, student productivity tools, AI/SaaS prototypes, or upcoming internships and hackathons, feel free to reach out anytime.
              </p>
            </div>
          </div>

          {/* Right Column: Direct Message Composer (6 cols) */}
          <div className="lg:col-span-6">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/[0.08] relative">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.08]">
                <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <Send className="w-4 h-4 text-cyan-400" />
                  Send a Quick Message
                </h3>
                <span className="text-xs font-mono text-slate-400">DIRECT DISPATCH</span>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono text-slate-400 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Alex Turing"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 focus:bg-white/[0.06] text-white text-sm placeholder:text-slate-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono text-slate-400 mb-1.5">
                      Your Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="alex@domain.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 focus:bg-white/[0.06] text-white text-sm placeholder:text-slate-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-mono text-slate-400 mb-1.5">
                    Subject / Topic
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="SaaS project, collaboration, or opportunity"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 focus:bg-white/[0.06] text-white text-sm placeholder:text-slate-400 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-slate-400 mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about what you're working on or how we might collaborate..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 focus:bg-white/[0.06] text-white text-sm placeholder:text-slate-400 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-mono text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-indigo-600 via-cyan-600 to-blue-600 hover:opacity-95 shadow-lg shadow-indigo-950/60 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <span>Dispatch Message</span>
                  <Send className="w-4 h-4" />
                </button>

                {formSubmitted && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono text-center flex items-center justify-center gap-2">
                    <Check className="w-4 h-4" />
                    <span>Email client opened! You can also copy my email directly from the left.</span>
                  </div>
                )}

                <p className="text-[11px] font-mono text-slate-400 text-center mt-2">
                  * Clicking dispatch opens your preferred email client directly addressed to webmasterskp338@gmail.com
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
