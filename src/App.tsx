import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { JourneySection } from './sections/JourneySection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { EducationSection } from './sections/EducationSection';
import { MindsetSection } from './sections/MindsetSection';
import { FutureVisionSection } from './sections/FutureVisionSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { MiniAbdullahChat } from './components/MiniAbdullahChat';

export const App: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isToastVisible, setIsToastVisible] = useState(false);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const showToast = (message: string) => {
    setToastMessage(message);
    setIsToastVisible(true);
    setTimeout(() => {
      setIsToastVisible(false);
    }, 3200);
  };

  return (
    <div className="min-h-screen bg-[#05070B] text-slate-100 selection:bg-indigo-500/30 selection:text-cyan-300 relative">
      {/* Top Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500 origin-left z-50 shadow-sm shadow-cyan-500/50"
        style={{ scaleX }}
      />

      {/* Sticky Translucent Header & Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <JourneySection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <MindsetSection />
        <FutureVisionSection />
        <ContactSection onNotify={showToast} />
      </main>

      {/* Global Minimal Footer */}
      <Footer />

      {/* Interactive Toast Notifications */}
      <Toast message={toastMessage} isVisible={isToastVisible} />

      {/* Portfolio chat assistant */}
      <MiniAbdullahChat />
    </div>
  );
};

export default App;
