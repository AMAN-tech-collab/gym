/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useMemo, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_LINKS, ProgramItem, TrainerItem } from './data/gymData';
import { useActiveSection } from './hooks/useActiveSection';
import { IntroLoader } from './components/IntroLoader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/Hero';
import { AboutSection } from './components/About';
import { ProgramsSection } from './components/Programs';
import { CinematicSection } from './components/VideoSection';
import { TrainersSection } from './components/Trainers';
import { MembershipSection } from './components/Membership';
import { GallerySection } from './components/Gallery';
import { TestimonialsSection } from './components/Testimonials';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { DeveloperCredit } from './components/DeveloperCredit';
import { ProgramModal } from './components/ProgramModal';
import { TrainerModal } from './components/TrainerModal';
import { LightboxModal } from './components/LightboxModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const sectionIds = useMemo(() => NAV_LINKS.map((l) => l.id), []);
  const [activeSection, setActiveSection] = useActiveSection(sectionIds, 'home');
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);
  const [selectedTrainer, setSelectedTrainer] = useState<TrainerItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      setActiveSection(sectionId);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [setActiveSection]
  );

  return (
    <div className="min-h-screen bg-[#080808] text-white relative">
      <IntroLoader />
      <CustomCursor />

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection
          onExploreAvero={() => handleNavigate('about')}
          onDiscoverPrograms={() => handleNavigate('programs')}
        />

        <AboutSection onExplorePrograms={() => handleNavigate('programs')} />

        <ProgramsSection onSelectProgram={setSelectedProgram} />

        <CinematicSection onExploreGallery={() => handleNavigate('gallery')} />

        <TrainersSection onSelectTrainer={setSelectedTrainer} />

        <MembershipSection />

        <GallerySection onOpenLightbox={setLightboxIndex} />

        <TestimonialsSection />

        <FinalCtaSection onExploreExperience={() => handleNavigate('gallery')} />

        <Contact />
      </main>

      <Footer onNavigate={handleNavigate} />

      <DeveloperCredit />

      {/* Showcase Modals & Full-Screen Gallery Lightbox */}
      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
      />

      <TrainerModal
        trainer={selectedTrainer}
        onClose={() => setSelectedTrainer(null)}
      />

      <LightboxModal
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
