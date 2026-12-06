import React from 'react';
import { FAQS } from '../content/site';
import { Section } from '../components/ui/Section';

/** Questions recruiters and clients actually ask. Mirrors the FAQPage JSON-LD. */
export const FaqSection: React.FC<{ number?: string }> = ({ number = '05' }) => (
  <Section id="faq" number={number} eyebrow="FAQ" title="Questions people ask me.">
    <div className="border-b border-[var(--border)]">
      {FAQS.map((faq) => (
        <details key={faq.question} className="group border-t border-[var(--border)]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium text-[var(--text)] [&::-webkit-details-marker]:hidden">
            <h3>{faq.question}</h3>
            <span
              aria-hidden="true"
              className="font-serif-display shrink-0 text-3xl leading-none text-[var(--accent)] transition-transform duration-[var(--dur-base)] group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="max-w-[70ch] pb-6 leading-relaxed text-[var(--text-muted)]">{faq.answer}</p>
        </details>
      ))}
    </div>
  </Section>
);
