import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './components/Footer';
import { Toast, ToastVariant } from './components/Toast';
import { useGitHubRepositories } from './hooks/useGitHubRepositories';

// The chat widget isn't needed for first paint; load it as a separate chunk.
const MiniAbdullahChat = lazy(() =>
  import('./components/MiniAbdullahChat').then((module) => ({ default: module.MiniAbdullahChat })),
);

export const App: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastVariant, setToastVariant] = useState<ToastVariant>('success');
  const [isToastVisible, setIsToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const githubRepos = useGitHubRepositories();
  const userScrolledRef = useRef(false);

  // The browser tries to jump to a URL hash (e.g. /#contact) before React has
  // rendered, so it lands at the top. Scroll once the sections exist, and again
  // after the project grid finishes loading and shifts the layout, unless the
  // visitor has already started scrolling themselves.
  useEffect(() => {
    const markScrolled = () => {
      userScrolledRef.current = true;
    };
    window.addEventListener('wheel', markScrolled, { passive: true, once: true });
    window.addEventListener('touchmove', markScrolled, { passive: true, once: true });
    window.addEventListener('keydown', markScrolled, { once: true });
    return () => {
      window.removeEventListener('wheel', markScrolled);
      window.removeEventListener('touchmove', markScrolled);
      window.removeEventListener('keydown', markScrolled);
    };
  }, []);

  useEffect(() => {
    if (userScrolledRef.current) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [githubRepos.isLoading]);

  const showToast = useCallback((message: string, variant: ToastVariant = 'success') => {
    setToastMessage(message);
    setToastVariant(variant);
    setIsToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setIsToastVisible(false);
    }, 3200);
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)]">
          <a href="#main" className="skip-link">
            Skip to content
          </a>

          <Navbar />

          <main id="main" tabIndex={-1} className="outline-none">
            <HeroSection
              repositoryCount={
                !githubRepos.isLoading && !githubRepos.errorMessage
                  ? githubRepos.repositories.length
                  : null
              }
            />
            <ProjectsSection
              repositories={githubRepos.repositories}
              isLoading={githubRepos.isLoading}
              errorMessage={githubRepos.errorMessage}
              onRetry={githubRepos.retry}
            />
            <AboutSection />
            <SkillsSection />
            <ContactSection onNotify={showToast} />
          </main>

          <Footer />

          <Toast
            message={toastMessage}
            variant={toastVariant}
            isVisible={isToastVisible}
          />

          <Suspense fallback={null}>
            <MiniAbdullahChat />
          </Suspense>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
};

export default App;
