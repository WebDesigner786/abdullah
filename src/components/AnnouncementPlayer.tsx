import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { FeedLanguage, FeedProject } from '../types/projectFeed';

const LANGUAGES: { key: FeedLanguage; label: string; lang: string }[] = [
  { key: 'en', label: 'English', lang: 'en' },
  { key: 'ur', label: 'اردو', lang: 'ur' },
];

type Orientation = 'landscape' | 'vertical';

/** Best video for a language and screen shape: the preferred shape, then the other, then the teaser. */
const pickSource = (project: FeedProject, language: FeedLanguage, orientation: Orientation) => {
  const set = project.media[language];
  if (!set) return null;
  const other: Orientation = orientation === 'landscape' ? 'vertical' : 'landscape';
  if (set[orientation]) return { src: set[orientation]!, shape: orientation };
  if (set[other]) return { src: set[other]!, shape: other };
  if (set.teaser) return { src: set.teaser, shape: orientation };
  return null;
};

/**
 * Announcement video with an English/Urdu switch. Landscape on wide screens,
 * vertical on phones when available. Nothing autoplays; nothing loads until
 * the visitor presses play (only metadata). A failed video shows a message
 * instead of a broken player.
 */
export const AnnouncementPlayer: React.FC<{ project: FeedProject }> = ({ project }) => {
  const available = LANGUAGES.filter(({ key }) => pickSource(project, key, 'landscape'));
  const [language, setLanguage] = useState<FeedLanguage>(available[0]?.key ?? 'en');
  // Server markup assumes landscape; switch after hydration on narrow screens.
  const [orientation, setOrientation] = useState<Orientation>('landscape');
  const [failed, setFailed] = useState<string | null>(null);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 640px)');
    const update = () => setOrientation(query.matches ? 'vertical' : 'landscape');
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const source = useMemo(() => pickSource(project, language, orientation), [project, language, orientation]);
  const videoRef = useRef<HTMLVideoElement>(null);

  // A prerendered <video> can fail before React attaches onError.
  useEffect(() => {
    if (source && videoRef.current?.error) setFailed(source.src);
  }, [source]);

  if (!available.length || !source) return null;

  const poster = source.shape === 'vertical' ? project.cards.portrait ?? project.cards.landscape : project.cards.landscape;
  const current = LANGUAGES.find(({ key }) => key === language)!;

  return (
    <section aria-labelledby="announcement-video" className="mt-2">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 id="announcement-video" className="font-serif-display text-3xl text-[var(--text)]">
          Announcement video
        </h2>
        {available.length > 1 && (
          <div role="group" aria-label="Video language" className="flex gap-1 rounded-pill border border-[var(--border)] p-1">
            {available.map(({ key, label, lang }) => (
              <button
                key={key}
                type="button"
                lang={lang}
                aria-pressed={language === key}
                onClick={() => {
                  setLanguage(key);
                  setFailed(null);
                }}
                className={`min-h-[44px] min-w-[44px] rounded-pill px-4 text-sm transition-colors ${
                  language === key
                    ? 'bg-[var(--accent)] font-semibold text-[var(--accent-ink)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div
        className={`overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-1)] ${
          source.shape === 'vertical' ? 'mx-auto aspect-[9/16] max-h-[80vh] max-w-[420px]' : 'aspect-video w-full'
        }`}
      >
        {failed === source.src ? (
          <p role="status" className="flex h-full items-center justify-center p-6 text-center text-[var(--text-muted)]">
            This video can’t be played right now.
          </p>
        ) : (
          <video
            key={source.src}
            ref={videoRef}
            src={source.src}
            poster={poster}
            controls
            playsInline
            preload="metadata"
            lang={current.lang}
            aria-label={`${project.displayName} announcement video (${current.key === 'ur' ? 'Urdu' : 'English'})`}
            onError={() => setFailed(source.src)}
            className="block h-full w-full object-contain"
          />
        )}
      </div>
    </section>
  );
};
