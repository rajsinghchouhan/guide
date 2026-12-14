import { Download } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetUrl';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const navItems = [
    { id: 'reader', label: 'ई-बुक पढ़ें' },
    { id: 'calculator', label: 'कैलकुलेटर' },
    { id: 'templates', label: '15 टेम्पलेट्स' },
    { id: 'references', label: 'स्रोत व अस्वीकरण' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6CEBE] bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-editorial text-xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D5A47]"
        >
          सुकून वेलनेस गाइड
        </a>

        <nav
          aria-label="मुख्य नेविगेशन"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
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

        <div className="flex items-center shrink-0">
          <a
            href={resolveAssetUrl('/ladies-massage-business-ebook-hindi.pdf')}
            download="Ladies-Massage-Business-Hindi-Ebook.pdf"
            className="inline-flex items-center gap-2 rounded-lg bg-[#3D5A47] px-4 py-2 text-xs font-semibold text-[#FBF9F5] transition-colors duration-150 hover:bg-[#2E4536] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5A47]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>PDF डाउनलोड (128 पृष्ठ)</span>
          </a>
        </div>
      </div>
    </header>
  );
}
