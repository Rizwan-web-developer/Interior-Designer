/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ConsultationAndContactSection } from './components/ConsultationAndContactSection';
import { FooterAndOverlays } from './components/FooterAndOverlays';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessWhyStatsSection } from './components/ProcessWhyStatsSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsInspirationFaqSection } from './components/TestimonialsInspirationFaqSection';
import {
  STUDIO_CONFIG,
  type InspirationCategory,
  type StudioProject,
} from './config/studioConfig';

function isValidInitialPath(pathname: string): boolean {
  return pathname === '/' || pathname === '' || pathname === '/index.html';
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<StudioProject | null>(null);
  const [preselectedProjectType, setPreselectedProjectType] = useState<
    string | undefined
  >(undefined);
  const [preselectedStyle, setPreselectedStyle] = useState<string | undefined>(
    undefined
  );
  const [isNotFound, setIsNotFound] = useState<boolean>(() =>
    typeof window !== 'undefined' ? !isValidInitialPath(window.location.pathname) : false
  );

  useEffect(() => {
    const onPopState = () => {
      setIsNotFound(!isValidInitialPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedProject]);

  const scrollToSection = (sectionId: string) => {
    if (isNotFound) {
      window.history.pushState({}, '', '/');
      setIsNotFound(false);
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBookConsultation = (projectOrService?: string) => {
    if (projectOrService) {
      setPreselectedProjectType(projectOrService);
    }
    scrollToSection('consultation');
  };

  const handleViewProjectById = (projectId: string) => {
    const found = STUDIO_CONFIG.projects.find((p) => p.id === projectId);
    if (found) {
      setSelectedProject(found);
    }
  };

  const handleSelectInspiration = (inspiration: InspirationCategory) => {
    setPreselectedStyle(inspiration.title);
    scrollToSection('consultation');
  };

  const handleReturnHomeFrom404 = () => {
    window.history.pushState({}, '', '/');
    setIsNotFound(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isNotFound) {
    return (
      <div className="min-h-screen bg-[#F7F5F0] text-[#252525] flex flex-col justify-between p-6 sm:p-12 lg:p-16">
        <header className="flex items-center justify-between border-b border-[#252525]/12 pb-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleReturnHomeFrom404();
            }}
            className="font-serif text-xl tracking-[0.16em] uppercase font-bold"
          >
            {STUDIO_CONFIG.brand.name}
          </a>
          <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#A99B8A]">
            {STUDIO_CONFIG.brand.subtitle}
          </span>
        </header>

        <main className="max-w-2xl my-auto py-16">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#A99B8A] mb-4">
            Error 404 · Page Not Found
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] font-bold mb-6">
            This Architectural Volume Could Not Be Located.
          </h1>
          <p className="text-base text-[#252525]/75 leading-relaxed mb-10 max-w-lg">
            The page you requested may have been archived or moved. Return to the main studio showcase to explore our portfolio, design services, and transformations.
          </p>
          <button
            type="button"
            onClick={handleReturnHomeFrom404}
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#252525] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase font-bold hover:bg-[#3a3835] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Studio
          </button>
        </main>

        <footer className="border-t border-[#252525]/12 pt-6 text-xs text-[#A99B8A]">
          {STUDIO_CONFIG.brand.copyright}
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#252525]">
      <Navbar onNavigateSection={scrollToSection} />

      <main>
        <HeroSection
          onExploreWork={() => scrollToSection('portfolio')}
          onBookConsultation={() => handleBookConsultation()}
        />

        <AboutSection
          onBookConsultation={() => handleBookConsultation()}
        />

        <ServicesSection
          onSelectServiceForConsultation={(serviceTitle) =>
            handleBookConsultation(serviceTitle)
          }
        />

        <PortfolioSection
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
          onBookConsultation={(projectTitle) =>
            handleBookConsultation(projectTitle)
          }
        />

        <BeforeAfterSection onViewProject={handleViewProjectById} />

        <ProcessWhyStatsSection />

        <TestimonialsInspirationFaqSection
          onSelectInspiration={handleSelectInspiration}
        />

        <ConsultationAndContactSection
          preselectedProjectType={preselectedProjectType}
          preselectedStyle={preselectedStyle}
        />
      </main>

      <FooterAndOverlays
        onNavigateSection={scrollToSection}
        onTrigger404={() => setIsNotFound(true)}
      />
    </div>
  );
}
