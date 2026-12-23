import { ArrowRight, Download } from 'lucide-react';
import type { Language } from '../types/ebook';
import { resolveAssetUrl } from '../utils/assetUrl';

export type AppPage = 'home' | 'download';

interface NavbarProps {
  currentPage: AppPage;
  activeSection: string;
  onNavigatePage: (page: AppPage, sectionId?: string) => void;
  lang: Language;
  pdfPages: { hi: number; en: number };
}

export function Navbar({
  currentPage,
  activeSection,
  onNavigatePage,
  lang,
  pdfPages,
}: NavbarProps) {
  const isEn = lang === 'en';
  const isHome = currentPage === 'home';

  const homeLinks = isEn
    ? [
        { label: 'Why It Fits', target: 'who-for', page: 'home' as AppPage },
        { label: 'Inside Guide', target: 'curriculum', page: 'home' as AppPage },
        { label: 'FAQ', target: 'faq', page: 'home' as AppPage },
        { label: 'Download Page', target: undefined, page: 'download' as AppPage },
      ]
    : [
        { label: 'किसके लिए', target: 'who-for', page: 'home' as AppPage },
        { label: 'अध्याय व बोनस', target: 'curriculum', page: 'home' as AppPage },
        { label: 'सवाल-जवाब', target: 'faq', page: 'home' as AppPage },
        { label: 'डाउनलोड पेज', target: undefined, page: 'download' as AppPage },
      ];

  const downloadLinks = isEn
    ? [
        { label: 'Home', target: undefined, page: 'home' as AppPage },
        { label: 'Read E-Book', target: 'reader', page: 'download' as AppPage },
        { label: 'Calculator', target: 'calculator', page: 'download' as AppPage },
        { label: '15 Templates', target: 'templates', page: 'download' as AppPage },
        { label: 'Sources', target: 'references', page: 'download' as AppPage },
      ]
    : [
        { label: 'होम पेज', target: undefined, page: 'home' as AppPage },
        { label: 'ई-बुक पढ़ें', target: 'reader', page: 'download' as AppPage },
        { label: 'कैलकुलेटर', target: 'calculator', page: 'download' as AppPage },
        { label: '15 टेम्पलेट्स', target: 'templates', page: 'download' as AppPage },
        { label: 'स्रोत', target: 'references', page: 'download' as AppPage },
      ];

  const navItems = isHome ? homeLinks : downloadLinks;

  const activePdfHref = resolveAssetUrl(
    isEn ? '/ladies-massage-business-ebook-english.pdf' : '/ladies-massage-business-ebook-hindi.pdf'
  );
  const activePdfDownload = isEn
    ? 'Ladies-Massage-Business-English-Ebook.pdf'
    : 'Ladies-Massage-Business-Hindi-Ebook.pdf';

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6CEBE] bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigatePage('home');
          }}
          className="font-editorial text-lg font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 sm:text-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D5A47]"
        >
          {isEn ? 'Sukoon Wellness Guide' : 'सुकून वेलनेस गाइड'}
        </a>

        <nav
          aria-label={isEn ? 'Primary Navigation' : 'मुख्य नेविगेशन'}
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#57534E]"
        >
          {navItems.map((item) => {
            const isActive =
              !isHome && item.page === 'download' && item.target === activeSection;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigatePage(item.page, item.target)}
                className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D5A47] ${
                  isActive
                    ? 'border-[#3D5A47] text-[#1C1917] font-semibold'
                    : 'border-transparent hover:border-[#B89146] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          {isHome ? (
            <button
              type="button"
              onClick={() => onNavigatePage('download')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#3D5A47] px-4 py-2 text-xs font-semibold text-[#FBF9F5] transition-colors duration-150 hover:bg-[#2E4536] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5A47]"
            >
              <span>{isEn ? 'Get Both PDFs' : 'PDF डाउनलोड'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <a
              href={activePdfHref}
              download={activePdfDownload}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#3D5A47] px-4 py-2 text-xs font-semibold text-[#FBF9F5] transition-colors duration-150 hover:bg-[#2E4536] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5A47]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">
                {isEn
                  ? `English PDF (${pdfPages.en} Pages)`
                  : `हिंदी PDF (${pdfPages.hi} पृष्ठ)`}
              </span>
              <span className="sm:hidden">PDF</span>
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
