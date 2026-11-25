import React, { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { AboutSection } from './sections/AboutSection';
import { JourneySection } from './sections/JourneySection';
import { SkillsSection } from './sections/SkillsSection';
import { EducationSection } from './sections/EducationSection';
import { MindsetSection } from './sections/MindsetSection';
import { FutureVisionSection } from './sections/FutureVisionSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './components/Footer';
import { Toast, ToastVariant } from './components/Toast';
import { MiniAbdullahChat } from './components/MiniAbdullahChat';
import { useGitHubRepositories } from './hooks/useGitHubRepositories';

export const App: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastVariant, setToastVariant] = useState<ToastVariant>('success');
  const [isToastVisible, setIsToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const githubRepos = useGitHubRepositories();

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
          <JourneySection />
          <EducationSection />
          <MindsetSection />
          <FutureVisionSection />
          <div id="stack" tabIndex={-1} className="outline-none">
            <SkillsSection />
          </div>
          <ContactSection onNotify={showToast} />
        </main>

        <Footer />

        <Toast
          message={toastMessage}
          variant={toastVariant}
          isVisible={isToastVisible}
        />

        <MiniAbdullahChat />
      </div>
    </MotionConfig>
  );
};

export default App;
