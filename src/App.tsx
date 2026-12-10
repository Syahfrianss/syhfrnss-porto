import { useEffect, useState } from 'react';
import BackgroundParticles from './components/BackgroundParticles';
import Navbar from './components/Navbar';
import Hero3D from './components/Hero3D';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsCertsSection from './components/SkillsCertsSection';
import ContactSection from './components/ContactSection';
import ImageModal, { type ModalPayload } from './components/ImageModal';

type ThemeMode = 'dark' | 'light';

export default function App() {
  const [modalPayload, setModalPayload] = useState<ModalPayload>(null);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-slate-100 overflow-x-hidden transition-colors duration-300">
      {/* Three.js Interactive 3D Particle & Halo Background */}
      <BackgroundParticles theme={theme} />

      {/* Sticky Glassmorphic Navigation Bar */}
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      {/* Main Content Flow */}
      <main className="relative z-10">
        <Hero3D />
        <ExperienceSection />
        <ProjectsSection
          onSelectProject={(item) => setModalPayload({ type: 'project', item })}
        />
        <SkillsCertsSection
          onSelectCertificate={(item) => setModalPayload({ type: 'certificate', item })}
        />
        <ContactSection />
      </main>

      {/* Lightbox Modal for Project Previews & Certificates */}
      <ImageModal
        payload={modalPayload}
        onClose={() => setModalPayload(null)}
      />
    </div>
  );
}
