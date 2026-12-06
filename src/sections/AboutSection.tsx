import React from 'react';
import { BELIEFS, PERSONAL_INFO, TIMELINE_MILESTONES } from '../data/portfolioData';
import { Section } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';

export const AboutSection: React.FC = () => {
  return (
    <Section
      id="about"
      number="02"
      eyebrow="About"
      title={
        <>
          The short version: <em className="text-[var(--accent)]">I like making things work.</em>
        </>
      }
    >
      {/* Anchors kept for older links (#journey, #education, #mindset, #vision) */}
      <span id="journey" aria-hidden="true" className="relative -top-24 block h-0" />
      <span id="education" aria-hidden="true" className="relative -top-24 block h-0" />

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Story */}
        <Reveal className="lg:col-span-7">
          <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed text-[var(--text-muted)]">
            <p>
              <span className="font-serif-display float-left mr-3 mt-1 text-[4.6rem] leading-[0.8] text-[var(--text)]">
                I
              </span>
              n 2024 I decided I wanted to <span className="text-[var(--text)]">make</span> software
              instead of just using it, so I started putting in a few hours every day: programming
              basics first, then how the web actually fits together.
            </p>
            <p>
              2025 was mostly JavaScript, React, Node and Tailwind, and the first projects that talked
              to real APIs. That&rsquo;s when it stopped being tutorials and started being fun.
            </p>
            <p>
              In 2026 I started my BS in Computer Science at{' '}
              <span className="text-[var(--text)]">NUST SEECS</span> in Islamabad. These days I split
              my time between coursework and building things like Ab Hogi Parhai, an AI study tool for
              students here.
            </p>
            <p>
              Where I want to end up: a genuinely good engineer, running software products of my own.
              I&rsquo;m not there yet. I&rsquo;m working on it every day.
            </p>
          </div>
        </Reveal>

        {/* Education card */}
        <Reveal delayIndex={1} className="lg:col-span-4 lg:col-start-9">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-1)] p-6">
            <p className="type-mono-upper text-[var(--text-faint)]">Currently</p>
            <p className="font-serif-display mt-3 text-3xl leading-tight text-[var(--text)]">
              BS Computer Science
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {PERSONAL_INFO.school}
              <br />
              {PERSONAL_INFO.university}
            </p>
            <dl className="type-mono mt-5 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-4 text-xs">
              <div>
                <dt className="text-[var(--text-faint)]">Started</dt>
                <dd className="mt-1 text-[var(--text)]">{PERSONAL_INFO.intakeYear}</dd>
              </div>
              <div>
                <dt className="text-[var(--text-faint)]">Based in</dt>
                <dd className="mt-1 text-[var(--text)]">{PERSONAL_INFO.location}</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>

      {/* Timeline */}
      <div className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-3">
          <h3 className="font-serif-display text-3xl text-[var(--text)]">How I got here</h3>
        </Reveal>
        <ol className="lg:col-span-9">
          {TIMELINE_MILESTONES.map((milestone, index) => (
            <li key={milestone.title} className="border-t border-[var(--border)]">
              <Reveal
                delayIndex={index}
                className="grid grid-cols-[5.5rem_1fr] gap-x-6 py-6 sm:grid-cols-[7rem_1fr]"
              >
                <span
                  className={`type-mono pt-1 ${
                    milestone.status === 'current' ? 'text-[var(--accent)]' : 'text-[var(--text-faint)]'
                  }`}
                >
                  {milestone.year}
                </span>
                <div>
                  <p className="text-lg font-medium text-[var(--text)]">
                    {milestone.title}
                    {milestone.status === 'current' && (
                      <span className="type-mono ml-3 align-middle text-xs text-[var(--success)]">
                        ● now
                      </span>
                    )}
                  </p>
                  <p className="mt-1.5 max-w-[60ch] text-[0.975rem] leading-relaxed text-[var(--text-muted)]">
                    {milestone.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      {/* Beliefs */}
      <span id="mindset" aria-hidden="true" className="relative -top-24 block h-0" />
      <span id="vision" aria-hidden="true" className="relative -top-24 block h-0" />
      <div className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-3">
          <h3 className="font-serif-display text-3xl text-[var(--text)]">Things I believe</h3>
          <p className="mt-2 text-sm text-[var(--text-faint)]">(so far, anyway)</p>
        </Reveal>
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:col-span-9">
          {BELIEFS.map((belief, index) => (
            <li key={belief.title} className="bg-[var(--bg)] p-6">
              <Reveal delayIndex={index}>
                <p className="font-serif-display text-2xl leading-snug text-[var(--text)]">
                  {belief.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{belief.detail}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};
