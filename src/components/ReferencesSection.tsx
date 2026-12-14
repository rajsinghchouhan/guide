import { ExternalLink } from 'lucide-react';
import { getEbookData } from '../data/ebookIndex';
import type { Language } from '../types/ebook';
import { resolveAssetUrl } from '../utils/assetUrl';

interface ReferencesSectionProps {
  lang: Language;
  pdfPages: { hi: number; en: number };
}

export function ReferencesSection({ lang, pdfPages }: ReferencesSectionProps) {
  const isEn = lang === 'en';
  const { meta, references, disclaimer } = getEbookData(lang);

  return (
    <section id="references" className="scroll-mt-20 bg-[#F3EFE7] py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 border-b border-[#D6CEBE] pb-6">
          <div className="text-xs font-semibold tracking-wider text-[#78350F]">
            {isEn
              ? `Fact Verification & Official Links · Research Updated: ${meta.researchDate}`
              : `तथ्य-सत्यापन एवं आधिकारिक लिंक · अनुसंधान अद्यतन: ${meta.researchDate}`}
          </div>
          <h2 className="font-editorial mt-1 text-3xl font-bold text-[#1C1917]">
            {isEn
              ? 'Verified Government Portals, Research Sources & Disclaimers'
              : 'सत्यापित सरकारी पोर्टल, शोध स्रोत और अस्वीकरण'}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {references.map((refItem) => (
            <article
              key={refItem.id}
              className="flex flex-col justify-between rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-5"
            >
              <div>
                <div className="text-xs font-semibold text-[#78350F]">
                  [{refItem.id}] {refItem.category}
                </div>
                <h3 className="mt-1 text-sm font-bold leading-snug text-[#1C1917]">
                  {refItem.title}
                </h3>
                <div className="mt-1 text-xs text-[#57534E]">{refItem.organization}</div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#292524]">
                  {refItem.verifiedNote}
                </p>
              </div>

              <div className="mt-3 pt-2">
                <a
                  href={refItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3D5A47] underline-offset-4 hover:underline"
                >
                  <span>{refItem.url}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {disclaimer.map((d, idx) => (
            <div key={idx} className="rounded-xl border border-[#D6CEBE] bg-[#FFFFFF] p-5">
              <h3 className="text-sm font-bold text-[#9A3412]">{d.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#44403C]">{d.body}</p>
            </div>
          ))}
        </div>

        <footer className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#D6CEBE] pt-6 text-xs text-[#57534E] sm:flex-row sm:items-center">
          <div>
            {isEn
              ? '© 2026 Sukoon Women Wellness Publications · Strictly Educational & Business Guidance'
              : '© 2026 सुकून महिला वेलनेस प्रकाशन · केवल शैक्षिक एवं व्यावसायिक मार्गदर्शन हेतु'}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={resolveAssetUrl('/ladies-massage-business-ebook-english.pdf')}
              download="Ladies-Massage-Business-English-Ebook.pdf"
              className="font-semibold text-[#3D5A47] underline-offset-4 hover:underline"
            >
              {isEn
                ? `Download English PDF (${pdfPages.en} Pages)`
                : `English PDF डाउनलोड (${pdfPages.en} पृष्ठ)`}
            </a>
            <a
              href={resolveAssetUrl('/ladies-massage-business-ebook-hindi.pdf')}
              download="Ladies-Massage-Business-Hindi-Ebook.pdf"
              className="font-semibold text-[#3D5A47] underline-offset-4 hover:underline"
            >
              {isEn
                ? `Download Hindi PDF (${pdfPages.hi} Pages)`
                : `हिंदी PDF डाउनलोड (${pdfPages.hi} पृष्ठ)`}
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
