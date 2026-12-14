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
import { getEbookData } from './data/ebookIndex';
import type { Language } from './types/ebook';

const SECTION_IDS = ['reader', 'calculator', 'templates', 'references'] as const;
const PDF_PAGES = { hi: 133, en: 141 } as const;

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'hi';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'en' || param === 'hi') return param;
  try {
    const saved = window.localStorage.getItem('ebook_lang');
    if (saved === 'en' || saved === 'hi') return saved;
  } catch {
    // Ignore storage restriction
  }
  return 'hi';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('reader');
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  const handleLanguageChange = useCallback((nextLang: Language) => {
    setLang(nextLang);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('ebook_lang', nextLang);
      } catch {
        // Ignore storage restriction
      }
      const url = new URL(window.location.href);
      url.searchParams.set('lang', nextLang);
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = getEbookData(lang).meta.title;
  }, [lang]);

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
    <div
      className={`min-h-screen bg-[#FBF9F5] text-[#1C1917] ${
        lang === 'en' ? 'font-prose-en' : 'font-prose-hi'
      }`}
    >
      <Navbar
        activeSection={activeSection}
        onNavigate={navigateTo}
        lang={lang}
        onChangeLang={handleLanguageChange}
        pdfPages={PDF_PAGES}
      />
      <main>
        <HeroSection
          lang={lang}
          pdfPages={PDF_PAGES}
          onStartReading={() => navigateTo('reader')}
          onOpenCalculator={() => navigateTo('calculator')}
        />
        <BookReader lang={lang} />
        <RevenueCalculator lang={lang} />
        <TemplatesLibrary lang={lang} />
        <ReferencesSection lang={lang} pdfPages={PDF_PAGES} />
      </main>
    </div>
  );
}

