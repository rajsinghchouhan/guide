import { ExternalLink } from 'lucide-react';
import { BOOK_META, DISCLAIMER_SECTIONS, VERIFIED_REFERENCES } from '../data/frontAndBackMatter';
import { resolveAssetUrl } from '../utils/assetUrl';

export function ReferencesSection() {
  return (
    <section id="references" className="scroll-mt-20 bg-[#F3EFE7] py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 border-b border-[#D6CEBE] pb-6">
          <div className="text-xs font-semibold tracking-wider text-[#78350F]">
            तथ्य-सत्यापन एवं आधिकारिक लिंक · अनुसंधान अद्यतन: {BOOK_META.researchDate}
          </div>
          <h2 className="font-editorial mt-1 text-3xl font-bold text-[#1C1917]">
            सत्यापित सरकारी पोर्टल, शोध स्रोत और अस्वीकरण
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {VERIFIED_REFERENCES.map((refItem) => (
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
          {DISCLAIMER_SECTIONS.map((d, idx) => (
            <div key={idx} className="rounded-xl border border-[#D6CEBE] bg-[#FFFFFF] p-5">
              <h3 className="text-sm font-bold text-[#9A3412]">{d.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#44403C]">{d.body}</p>
            </div>
          ))}
        </div>

        <footer className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#D6CEBE] pt-6 text-xs text-[#57534E] sm:flex-row sm:items-center">
          <div>
            © 2026 सुकून महिला वेलनेस प्रकाशन · केवल शैक्षिक एवं व्यावसायिक मार्गदर्शन हेतु
          </div>
          <a
            href={resolveAssetUrl('/ladies-massage-business-ebook-hindi.pdf')}
            download="Ladies-Massage-Business-Hindi-Ebook.pdf"
            className="font-semibold text-[#3D5A47] underline-offset-4 hover:underline"
          >
            संपूर्ण 128-पृष्ठ PDF डाउनलोड करें
          </a>
        </footer>
      </div>
    </section>
  );
}
