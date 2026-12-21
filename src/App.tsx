import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Toast, ToastVariant } from './components/Toast';
import { resolveRoute } from './routes';
import type { FeedProject } from './types/projectFeed';
import { withCampaign } from './lib/campaign';

// The chat widget isn't needed for first paint; load it as a separate chunk.
const MiniAbdullahChat = lazy(() =>
  import('./components/MiniAbdullahChat').then((module) => ({ default: module.MiniAbdullahChat })),
);

interface AppProps {
  /** Current pathname: from window.location in the browser, from the prerenderer at build time. */
  path: string;
  /** Validated project from the media feed, for /projects/<slug> pages without a case study. */
  feedProject?: FeedProject | null;
}

export const App: React.FC<AppProps> = ({ path, feedProject }) => {
  const route = resolveRoute(path, feedProject);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastVariant, setToastVariant] = useState<ToastVariant>('success');
  const [isToastVisible, setIsToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const [chatReady, setChatReady] = useState(false);

  // Mount the chat only after hydration so server and client markup match.
  useEffect(() => setChatReady(true), []);

  // Older links point at home-page anchors (/#contact, /#about). Pages are
  // prerendered, so the browser normally handles these itself; this covers
  // late layout shifts from images.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, []);

  const showToast = useCallback((message: string, variant: ToastVariant = 'success') => {
    setToastMessage(message);
    setToastVariant(variant);
    setIsToastVisible(true);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setIsToastVisible(false), 3200);
  }, []);

  return (
        <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)]">
          <a href="#main" className="skip-link">
            Skip to content
          </a>

          <Navbar section={route.section} />

          <main id="main" tabIndex={-1} className="outline-none">
            {route.render({ onNotify: showToast })}
          </main>

          <Footer />

          <Toast message={toastMessage} variant={toastVariant} isVisible={isToastVisible} />

          {chatReady && (
            <Suspense fallback={null}>
              <MiniAbdullahChat />
            </Suspense>
          )}

          {/* Vercel Web Analytics: cookieless page views; mounted after hydration. Keeps the visit's utm_source/utm_campaign. */}
          {chatReady && <Analytics beforeSend={(event) => ({ ...event, url: withCampaign(event.url) })} />}
          {/* Vercel Speed Insights: Core Web Vitals from real visitors. */}
          {chatReady && <SpeedInsights />}
        </div>
  );
};

export default App;
