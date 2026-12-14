/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BookReader } from './components/BookReader';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ReferencesSection } from './components/ReferencesSection';
import { RevenueCalculator } from './components/RevenueCalculator';
import { TemplatesLibrary } from './components/TemplatesLibrary';

const SECTION_IDS = ['reader', 'calculator', 'templates', 'references'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('reader');

  const navigateTo = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] font-prose-hi">
      <Navbar activeSection={activeSection} onNavigate={navigateTo} />
      <main>
        <HeroSection
          onStartReading={() => navigateTo('reader')}
          onOpenCalculator={() => navigateTo('calculator')}
        />
        <BookReader />
        <RevenueCalculator />
        <TemplatesLibrary />
        <ReferencesSection />
      </main>
    </div>
  );
}

