import { Download } from 'lucide-react';
import type { Language } from '../types/ebook';
import { resolveAssetUrl } from '../utils/assetUrl';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  pdfPages: { hi: number; en: number };
}

export function Navbar({
  activeSection,
  onNavigate,
  lang,
  onChangeLang,
  pdfPages,
}: NavbarProps) {
  const isEn = lang === 'en';

  const navItems = isEn
    ? [
        { id: 'reader', label: 'Read E-Book' },
        { id: 'calculator', label: 'Calculator' },
        { id: 'templates', label: '15 Templates' },
        { id: 'references', label: 'Sources' },
      ]
    : [
        { id: 'reader', label: 'ई-बुक पढ़ें' },
        { id: 'calculator', label: 'कैलकुलेटर' },
        { id: 'templates', label: '15 टेम्पलेट्स' },
        { id: 'references', label: 'स्रोत व अस्वीकरण' },
      ];

  const activePdfHref = resolveAssetUrl(
    isEn ? '/ladies-massage-business-ebook-english.pdf' : '/ladies-massage-business-ebook-hindi.pdf'
  );
  const activePdfDownload = isEn
    ? 'Ladies-Massage-Business-English-Ebook.pdf'
    : 'Ladies-Massage-Business-Hindi-Ebook.pdf';

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6CEBE] bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-editorial text-lg font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 sm:text-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D5A47]"
        >
          {isEn ? 'Sukoon Wellness Guide' : 'सुकून वेलनेस गाइड'}
        </a>

        <nav
          aria-label={isEn ? 'Primary Navigation' : 'मुख्य नेविगेशन'}
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#57534E]"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D5A47] ${
                activeSection === item.id
                  ? 'border-[#3D5A47] text-[#1C1917] font-semibold'
                  : 'border-transparent hover:border-[#B89146] hover:text-[#1C1917]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={isEn ? 'Select Language' : 'भाषा चुनें'}
            className="inline-flex rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-0.5"
          >
            <button
              type="button"
              aria-pressed={lang === 'hi'}
              onClick={() => onChangeLang('hi')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                lang === 'hi'
                  ? 'bg-[#3D5A47] text-[#FBF9F5]'
                  : 'text-[#44403C] hover:text-[#1C1917]'
              }`}
            >
              हिंदी
            </button>
            <button
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-[#3D5A47] text-[#FBF9F5]'
                  : 'text-[#44403C] hover:text-[#1C1917]'
              }`}
            >
              English
            </button>
          </div>

          <a
            href={activePdfHref}
            download={activePdfDownload}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3D5A47] px-3 py-2 text-xs font-semibold text-[#FBF9F5] transition-colors duration-150 hover:bg-[#2E4536] whitespace-nowrap shrink-0 sm:px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5A47]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">
              {isEn
                ? `English PDF (${pdfPages.en} Pages)`
                : `PDF डाउनलोड (${pdfPages.hi} पृष्ठ)`}
            </span>
            <span className="sm:hidden">{isEn ? 'PDF' : 'PDF'}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
