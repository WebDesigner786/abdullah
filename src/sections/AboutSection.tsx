import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { BELIEFS, TIMELINE_MILESTONES } from '../data/portfolioData';
import { ACHIEVEMENTS, CV_URL, EDUCATION } from '../content/site';
import { Section } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';

/** First-person story plus the "currently" card. Used on the home page and /about. */
export const AboutStory: React.FC = () => (
  <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
    <Reveal className="lg:col-span-7">
      <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed text-[var(--text-muted)]">
        <p>
          <span className="font-serif-display float-left mr-3 mt-1 text-[4.6rem] leading-[0.8] text-[var(--text)]">
            I
          </span>
          wrote my first web page in 7th grade in Sheikhupura, mostly by breaking things and
          fixing them. I never really stopped: through matric and ICS I kept building, and before
          university I had a full PHP and MySQL login and admin system running on my own machine.
        </p>
        <p>
          I scored <span className="text-[var(--text)]">93% in ICS</span>, sat the NUST entry test
          three times and pushed my score from 120 to 146, and earned a place in{' '}
          <span className="text-[var(--text)]">BS Computer Science at NUST SEECS</span> (merit 541).
          So in 2026 I moved to Islamabad as a hostelite.
        </p>
        <p>
          Since then I&rsquo;ve been shipping: a hackathon in my first month, FinDost AI at AICON&rsquo;26,
          and products like SignalMend and Ab Hogi Parhai (live) and Baqaya (in development). I work mostly in
          TypeScript, React, Next.js and Supabase, and I use AI where it genuinely helps.
        </p>
        <p>
          Where I want to end up: a genuinely good engineer, running software products of my own.
          I&rsquo;m not there yet. I&rsquo;m working on it every day.
        </p>
      </div>
    </Reveal>

    <Reveal delayIndex={1} className="lg:col-span-4 lg:col-start-9">
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-1)] p-6">
        <p className="type-mono-upper text-[var(--text-faint)]">Currently</p>
        <p className="font-serif-display mt-3 text-3xl leading-tight text-[var(--text)]">BS Computer Science</p>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
          School of Electrical Engineering and Computer Science (SEECS)
          <br />
          National University of Sciences &amp; Technology (NUST)
        </p>
        <dl className="type-mono mt-5 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-4 text-xs">
          <div>
            <dt className="text-[var(--text-faint)]">Class of</dt>
            <dd className="mt-1 text-[var(--text)]">2030</dd>
          </div>
          <div>
            <dt className="text-[var(--text-faint)]">Based in</dt>
            <dd className="mt-1 text-[var(--text)]">Islamabad, Pakistan</dd>
          </div>
        </dl>
        <a
          href={CV_URL}
          download
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-strong)]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download my CV (PDF)
        </a>
      </div>
    </Reveal>
  </div>
);

const SideHeading: React.FC<{ title: string; note?: string }> = ({ title, note }) => (
  <Reveal className="lg:col-span-3">
    <h2 className="font-serif-display text-3xl text-[var(--text)]">{title}</h2>
    {note && <p className="mt-2 text-sm text-[var(--text-faint)]">{note}</p>}
  </Reveal>
);

export const TimelineBlock: React.FC = () => (
  <div id="journey" className="mt-20 grid scroll-mt-28 grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
    <SideHeading title="How I got here" />
    <ol className="lg:col-span-9">
      {TIMELINE_MILESTONES.map((milestone, index) => (
        <li key={milestone.title} className="border-t border-[var(--border)]">
          <Reveal delayIndex={index} className="grid grid-cols-[6.5rem_1fr] gap-x-6 py-6 sm:grid-cols-[8rem_1fr]">
            <span
              className={`type-mono pt-1 ${
                milestone.status === 'current' ? 'text-[var(--accent)]' : 'text-[var(--text-faint)]'
              }`}
            >
              {milestone.year}
            </span>
            <div>
              <h3 className="text-lg font-medium text-[var(--text)]">
                {milestone.title}
                {milestone.status === 'current' && (
                  <span className="type-mono ml-3 align-middle text-xs text-[var(--success)]">● now</span>
                )}
              </h3>
              <p className="mt-1.5 max-w-[60ch] text-[0.975rem] leading-relaxed text-[var(--text-muted)]">
                {milestone.description}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  </div>
);

export const EducationBlock: React.FC = () => (
  <div id="education" className="mt-20 grid scroll-mt-28 grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
    <SideHeading title="Education" />
    <div className="lg:col-span-9">
      {EDUCATION.map((entry) => (
        <Reveal key={entry.school} className="block border-t border-[var(--border)] py-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-lg font-medium text-[var(--text)]">{entry.credential}</h3>
            <span className="type-mono text-xs text-[var(--text-faint)]">{entry.period}</span>
          </div>
          <p className="mt-1 text-[var(--text-muted)]">
            {entry.school}, {entry.place}
          </p>
          <ul className="mt-3 space-y-1.5 text-[0.975rem] leading-relaxed text-[var(--text-muted)]">
            {entry.details.map((detail) => (
              <li key={detail} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                {detail}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  </div>
);

export const AchievementsBlock: React.FC = () => (
  <div className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
    <SideHeading title="Hackathons & involvement" />
    <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:col-span-9">
      {ACHIEVEMENTS.map((item) => (
        <li key={item.title} className="bg-[var(--bg)] p-6">
          <p className="type-mono text-xs text-[var(--text-faint)]">
            {item.org}
            {item.date && ` · ${item.date}`}
          </p>
          <h3 className="font-serif-display mt-2 text-2xl leading-snug text-[var(--text)]">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            {item.detail}{' '}
            {item.link && (
              <a href={item.link} className="text-link">
                Read the FinDost AI case study
              </a>
            )}
          </p>
        </li>
      ))}
    </ul>
  </div>
);

export const BeliefsBlock: React.FC = () => (
  <div id="mindset" className="mt-20 grid scroll-mt-28 grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
    <SideHeading title="Things I believe" note="(so far, anyway)" />
    <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:col-span-9">
      {BELIEFS.map((belief, index) => (
        <li key={belief.title} className="bg-[var(--bg)] p-6">
          <Reveal delayIndex={index}>
            <h3 className="font-serif-display text-2xl leading-snug text-[var(--text)]">{belief.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{belief.detail}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  </div>
);

/** Home-page teaser: the story and a link to the full /about page. */
export const AboutSection: React.FC = () => (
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
    <AboutStory />
    <Reveal className="mt-12">
      <a href="/about" className="text-link inline-flex items-center gap-2 text-base font-medium">
        More about Muhammad Abdullah: education, hackathons and timeline
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </Reveal>
  </Section>
);
