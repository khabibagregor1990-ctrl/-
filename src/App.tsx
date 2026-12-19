import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IdeaSection } from './components/IdeaSection';
import { ProcessSection } from './components/ProcessSection';
import { VerificationSection } from './components/VerificationSection';
import { AssessmentSection } from './components/AssessmentSection';
import { QuizSection } from './components/QuizSection';
import { FooterSection } from './components/FooterSection';

const OBSERVED_IDS = ['top', 'idea', 'process', 'verification', 'assessment', 'quiz'];

export default function App() {
  const [activeSection, setActiveSection] = useState('top');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? (window.scrollY / max) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, ratio)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  useEffect(() => {
    const elements = OBSERVED_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#idea"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-black focus:px-5 focus:py-2.5 focus:text-sm focus:text-white"
      >
        Негізгі мазмұнға өту
      </a>

      <Navbar activeSection={activeSection} scrollProgress={scrollProgress} />

      <main>
        <HeroSection />
        <IdeaSection />
        <ProcessSection />
        <VerificationSection />
        <AssessmentSection />
        <QuizSection />
      </main>

      <FooterSection />
    </div>
  );
}
