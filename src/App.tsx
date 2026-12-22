import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { StickyProfileCard } from './components/StickyProfileCard';
import { TechBackdrop } from './components/TechBackdrop';
import { portfolioData, type SectionId } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { AboutHeroSection } from './sections/AboutHeroSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { CollaborationSection } from './sections/CollaborationSection';
import { ContactSection } from './sections/ContactSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ResumeSection } from './sections/ResumeSection';
import { ServicesSection } from './sections/ServicesSection';
import { TechStackSection } from './sections/TechStackSection';

export function App() {
  const {
    profile,
    navigation,
    timeline,
    services,
    projects,
    certifications,
    collaborationModes,
    stack,
  } = portfolioData;

  const lenisRef = useRef<Lenis | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const sectionIds = useMemo(
    () => navigation.map((item) => item.id),
    [navigation],
  );

  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -96 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    window.history.replaceState(null, '', `#${id}`);
  }, []);

  const handleScrollTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleRequestService = useCallback(
    (serviceTitle: string) => {
      setSelectedService(serviceTitle);
      handleNavigate('contacto');
    },
    [handleNavigate],
  );

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#080A09] text-[#F8FAFC]">
      <TechBackdrop />

      <Navbar
        profile={profile}
        navigation={navigation}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main className="mx-auto w-full max-w-6xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 lg:px-8">
        {/* Upper 2-Column Layout: Sticky Profile Card (left) + #sobre-mi & #trayectoria (right) */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[330px_minmax(0,1fr)] xl:grid-cols-[350px_minmax(0,1fr)]">
          <StickyProfileCard profile={profile} />

          <div className="min-w-0 space-y-8">
            <AboutHeroSection profile={profile} onNavigate={handleNavigate} />
            <ResumeSection timeline={timeline} />
          </div>
        </div>

        {/* Full-Width Centered Sections Below */}
        <div className="mt-8 space-y-8">
          <ServicesSection
            services={services}
            onRequestService={handleRequestService}
          />
          <ProjectsSection projects={projects} />
          <CertificationsSection certifications={certifications} />
          <CollaborationSection
            modes={collaborationModes}
            onStartConversation={handleRequestService}
          />
          <TechStackSection stack={stack} />
          <ContactSection
            profile={profile}
            selectedService={selectedService}
          />
        </div>

        <Footer onScrollTop={handleScrollTop} />
      </main>
    </div>
  );
}

export default App;
