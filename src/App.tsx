/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BookReader } from './components/BookReader';
import { HeroSection } from './components/HeroSection';
import { HomePage } from './components/HomePage';
import { Navbar, type AppPage } from './components/Navbar';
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

function getInitialPage(): AppPage {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#/, '');
  const param = new URLSearchParams(window.location.search).get('page');
  if (
    hash === 'download' ||
    SECTION_IDS.includes(hash as (typeof SECTION_IDS)[number]) ||
    param === 'download'
  ) {
    return 'download';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(getInitialPage);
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

  const navigateToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navigatePage = useCallback(
    (nextPage: AppPage, sectionId?: string) => {
      if (nextPage === 'home') {
        setCurrentPage('home');
        if (typeof window !== 'undefined') {
          const url = new URL(window.location.href);
          url.searchParams.delete('page');
          url.hash = sectionId ? `#${sectionId}` : '#home';
          window.history.pushState({}, '', url.toString());
        }
        window.requestAnimationFrame(() => {
          if (sectionId) {
            const el = document.getElementById(sectionId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              return;
            }
          }
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
        });
        return;
      }

      const alreadyOnDownload = currentPage === 'download';
      setCurrentPage('download');
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.delete('page');
        url.hash = sectionId ? `#${sectionId}` : '#download';
        window.history.pushState({}, '', url.toString());
      }

      if (sectionId) {
        setActiveSection(sectionId);
        if (alreadyOnDownload) {
          navigateToSection(sectionId);
        } else {
          window.setTimeout(() => {
            navigateToSection(sectionId);
          }, 80);
        }
      } else {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
        });
      }
    },
    [currentPage, navigateToSection]
  );

  useEffect(() => {
    const onPopOrHash = () => {
      const next = getInitialPage();
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', onPopOrHash);
    window.addEventListener('popstate', onPopOrHash);
    return () => {
      window.removeEventListener('hashchange', onPopOrHash);
      window.removeEventListener('popstate', onPopOrHash);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const baseTitle = getEbookData(lang).meta.title;
    document.title =
      currentPage === 'download'
        ? lang === 'en'
          ? `PDF Download Page — ${baseTitle}`
          : `PDF डाउनलोड पेज — ${baseTitle}`
        : baseTitle;
  }, [lang, currentPage]);

  useEffect(() => {
    if (currentPage !== 'download') return;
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
  }, [currentPage]);

  return (
    <div
      className={`min-h-screen bg-[#FBF9F5] text-[#1C1917] ${
        lang === 'en' ? 'font-prose-en' : 'font-prose-hi'
      }`}
    >
      <Navbar
        currentPage={currentPage}
        activeSection={activeSection}
        onNavigatePage={navigatePage}
        lang={lang}
        pdfPages={PDF_PAGES}
      />

      {currentPage === 'home' ? (
        <main>
          <HomePage
            lang={lang}
            pdfPages={PDF_PAGES}
            onChangeLang={handleLanguageChange}
            onOpenDownloadPage={(sectionId) => navigatePage('download', sectionId)}
          />
        </main>
      ) : (
        <main>
          <HeroSection
            lang={lang}
            pdfPages={PDF_PAGES}
            onChangeLang={handleLanguageChange}
            onBackHome={() => navigatePage('home')}
            onStartReading={() => navigateToSection('reader')}
            onOpenCalculator={() => navigateToSection('calculator')}
          />
          <BookReader lang={lang} />
          <RevenueCalculator lang={lang} />
          <TemplatesLibrary lang={lang} />
          <ReferencesSection lang={lang} pdfPages={PDF_PAGES} />
        </main>
      )}
    </div>
  );
}

