import { useState, useEffect, useCallback, useRef } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/hero/Hero';
import { About } from './components/about/About';
import { Experience } from './components/experience/Experience';
import { SkillsMatrix } from './components/skills/SkillsMatrix';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { Footer } from './components/layout/Footer';
import { Toast } from './components/ui/Toast';
import type { ToastMessage } from './components/ui/Toast';

const SECTION_IDS = ['home', 'about', 'experience', 'skills', 'projects', 'contact'] as const;
type SectionId = (typeof SECTION_IDS)[number];

function resolveSectionFromLocation(): SectionId | null {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  if (hash === 'hero') return 'home';
  if ((SECTION_IDS as readonly string[]).includes(hash)) {
    return hash as SectionId;
  }

  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (path === 'hero') return 'home';
  if ((SECTION_IDS as readonly string[]).includes(path)) {
    return path as SectionId;
  }

  return null;
}

export function App() {
  const [activeSection, setActiveSection] = useState<string>(
    () => resolveSectionFromLocation() ?? 'home'
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const isProgrammaticScrollRef = useRef(false);
  const scrollLockTimeoutRef = useRef<number | null>(null);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (type: ToastMessage['type'], title: string, message: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      setToasts((prev) => [...prev, { id, type, title, message }]);
      setTimeout(() => dismissToast(id), 3500);
    },
    [dismissToast]
  );

  const navigateToSection = useCallback((sectionId: string, updateHistory = true) => {
    const targetId = sectionId === 'hero' ? 'home' : sectionId;
    if (scrollLockTimeoutRef.current !== null) {
      window.clearTimeout(scrollLockTimeoutRef.current);
    }

    isProgrammaticScrollRef.current = true;
    setActiveSection(targetId);

    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (updateHistory) {
      const nextPath = `/${targetId}`;
      if (window.location.pathname !== nextPath || window.location.hash) {
        window.history.pushState(null, '', nextPath);
      }
    }

    scrollLockTimeoutRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      scrollLockTimeoutRef.current = null;
    }, 700);
  }, []);

  // Sync initial URL and handle browser back/forward navigation
  useEffect(() => {
    const initialSection = resolveSectionFromLocation();
    if (initialSection) {
      const targetPath = `/${initialSection}`;
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.replaceState(null, '', targetPath);
      }
      if (initialSection !== 'home') {
        requestAnimationFrame(() => navigateToSection(initialSection, false));
      }
    } else if (window.location.hash) {
      window.history.replaceState(null, '', '/home');
    }

    const handlePopState = () => {
      const target = resolveSectionFromLocation() ?? 'home';
      if (window.location.hash) {
        window.history.replaceState(null, '', `/${target}`);
      }
      navigateToSection(target, false);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (scrollLockTimeoutRef.current !== null) {
        window.clearTimeout(scrollLockTimeoutRef.current);
      }
    };
  }, [navigateToSection]);

  // IntersectionObserver to track active section in viewport
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !isProgrammaticScrollRef.current) {
              setActiveSection(id);
              const nextPath = `/${id}`;
              if (window.location.pathname !== nextPath || window.location.hash) {
                window.history.replaceState(null, '', nextPath);
              }
            }
          });
        },
        { threshold: 0.25 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-500/20 selection:text-blue-900 font-sans">
      {/* Top Navigation Bar */}
      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

      {/* Main Content Sections */}
      <main>
        <Hero onNavigate={navigateToSection} />
        <About />
        <Experience />
        <SkillsMatrix />
        <ProjectsSection />
      </main>

      {/* Footer CTA & Copyright */}
      <Footer onShowToast={showToast} />

      {/* Toast Notification Layer */}
      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
