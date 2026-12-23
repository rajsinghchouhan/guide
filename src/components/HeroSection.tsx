import { ArrowLeft, BookOpen, Download, ShieldCheck } from 'lucide-react';
import { getEbookData } from '../data/ebookIndex';
import type { Language } from '../types/ebook';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HeroSectionProps {
  lang: Language;
  pdfPages: { hi: number; en: number };
  onChangeLang: (lang: Language) => void;
  onBackHome: () => void;
  onStartReading: () => void;
  onOpenCalculator: () => void;
}

export function HeroSection({
  lang,
  pdfPages,
  onChangeLang,
  onBackHome,
  onStartReading,
  onOpenCalculator,
}: HeroSectionProps) {
  const isEn = lang === 'en';
  const meta = getEbookData(lang).meta;
  const currentPages = isEn ? pdfPages.en : pdfPages.hi;

  const hindiPdfHref = resolveAssetUrl('/ladies-massage-business-ebook-hindi.pdf');
  const englishPdfHref = resolveAssetUrl('/ladies-massage-business-ebook-english.pdf');

  return (
    <section id="top" className="border-b border-[#D6CEBE] bg-[#FBF9F5]">
      <div className="border-b border-[#D6CEBE] bg-[#E3EBE5]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs text-[#1C1917] sm:px-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 font-semibold text-[#3D5A47] hover:underline underline-offset-4 whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isEn ? 'Back to Home Page' : 'होम पेज पर वापस जाएं'}</span>
          </button>

          <div className="inline-flex items-center gap-1 rounded-md border border-[#3D5A47]/30 bg-[#FBF9F5] p-0.5">
            <button
              type="button"
              aria-pressed={lang === 'hi'}
              onClick={() => onChangeLang('hi')}
              className={`rounded px-2 py-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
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
              className={`rounded px-2 py-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-[#3D5A47] text-[#FBF9F5]'
                  : 'text-[#44403C] hover:text-[#1C1917]'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#78350F]">
                <span>
                  {isEn
                    ? 'PDF Download Center & Complete E-Book'
                    : 'PDF डाउनलोड पेज एवं संपूर्ण हिंदी ई-बुक'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{isEn ? `${currentPages} Pages PDF` : `${currentPages} पृष्ठ PDF`}</span>
                <span aria-hidden="true">·</span>
                <span>{isEn ? '21 Chapters & 15 Templates' : '21 अध्याय एवं 15 टेम्पलेट्स'}</span>
                <span aria-hidden="true">·</span>
                <span>{meta.researchDate}</span>
              </div>

              <h1 className="font-editorial headline-balance text-3xl font-bold leading-[1.32] text-[#1C1917] sm:text-4xl lg:text-[2.65rem]">
                {meta.title}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#44403C] sm:text-lg">
                {meta.subtitle}
              </p>

              {/* Dual-language PDF download bar + Online Reader CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={isEn ? englishPdfHref : hindiPdfHref}
                  download={
                    isEn
                      ? 'Ladies-Massage-Business-English-Ebook.pdf'
                      : 'Ladies-Massage-Business-Hindi-Ebook.pdf'
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#3D5A47] px-5 py-3 text-sm font-semibold text-[#FBF9F5] transition-colors duration-150 hover:bg-[#2E4536] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5A47]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isEn
                      ? `Download English PDF (${pdfPages.en} Pages)`
                      : `हिंदी PDF डाउनलोड करें (${pdfPages.hi} पृष्ठ)`}
                  </span>
                </a>

                <a
                  href={isEn ? hindiPdfHref : englishPdfHref}
                  download={
                    isEn
                      ? 'Ladies-Massage-Business-Hindi-Ebook.pdf'
                      : 'Ladies-Massage-Business-English-Ebook.pdf'
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#3D5A47] bg-[#F3EFE7] px-5 py-3 text-sm font-semibold text-[#3D5A47] transition-colors duration-150 hover:bg-[#E3EBE5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5A47]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isEn
                      ? `Download Hindi PDF (${pdfPages.hi} Pages)`
                      : `English PDF डाउनलोड करें (${pdfPages.en} पृष्ठ)`}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={onStartReading}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D6CEBE] bg-transparent px-4 py-3 text-sm font-semibold text-[#1C1917] transition-colors duration-150 hover:bg-[#F3EFE7] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5A47]"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>{isEn ? 'Read Online' : 'ऑनलाइन ई-बुक पढ़ें'}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenCalculator}
                  className="min-h-[44px] px-2 py-2 text-sm font-semibold text-[#78350F] underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5A47]"
                >
                  {isEn
                    ? 'Open ₹5,000/Day Calculator →'
                    : '₹5,000/दिन मॉडल कैलकुलेटर खोलें →'}
                </button>
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#3D5A47]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-[#44403C]">
                  {isEn ? (
                    <>
                      <strong>Realistic Business Clarification:</strong> The &ldquo;₹5,000 Daily Revenue&rdquo;
                      target in the title illustrates a potential gross-revenue scenario for an
                      established, active client base — never guaranteed income. The handbook covers
                      actual costs, slow months, legal registrations (Udyam, GST SAC 999729,
                      B&amp;WSSC), and health safety boundaries in depth.
                    </>
                  ) : (
                    <>
                      <strong>यथार्थवादी व्यावसायिक स्पष्टीकरण:</strong> शीर्षक में उल्लिखित &ldquo;₹5,000 रोज़ाना&rdquo; एक
                      सक्रिय, स्थापित ग्राहक आधार वाले व्यवसाय का संभावित सकल राजस्व लक्ष्य है — गारंटीकृत आय
                      नहीं। ई-बुक में वास्तविक खर्च, धीमे दिन, कानूनी पंजीकरण (Udyam, GST SAC 999729,
                      B&amp;WSSC) और स्वास्थ्य सुरक्षा सीमाएं विस्तार से शामिल हैं।
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-xl border border-[#D6CEBE] bg-[#24382B]">
              <img
                src={resolveAssetUrl('/src/assets/images/ebook_cover_spa_1797274716180.jpg')}
                alt={
                  isEn
                    ? 'Ladies Massage & Wellness Business E-Book Cover'
                    : 'प्रीमियम महिला मसाज एवं वेलनेस बिज़नेस ई-बुक आवरण'
                }
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-[#FBF9F5]">
                <div className="text-xs font-semibold tracking-wider text-[#DFC388]">
                  {isEn
                    ? 'BILINGUAL DIGITAL PUBLICATION · ENGLISH & HINDI PDF'
                    : 'द्विभाषी डिजिटल प्रकाशन · हिंदी एवं English PDF'}
                </div>
                <div className="font-editorial mt-1.5 text-lg font-semibold leading-snug">
                  {isEn
                    ? '6 Parts · 21 Chapters · 41+ Photos & Diagrams · 15 Print-Ready Templates'
                    : '6 भाग · 21 अध्याय · 41+ चित्र व आरेख · 15 प्रिंट-रेडी टेम्पलेट्स'}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#D6CEBE] pt-8 sm:grid-cols-4">
          <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
            <div className="text-xs text-[#57534E]">
              {isEn ? 'Complete E-Book Length' : 'संपूर्ण ई-बुक आकार'}
            </div>
            <div className="font-editorial mt-1 text-2xl font-bold tabular-nums text-[#3D5A47]">
              {isEn ? `${pdfPages.en} Pages` : `${pdfPages.hi} पृष्ठ`}
            </div>
            <div className="mt-0.5 text-xs text-[#57534E]">
              {isEn
                ? `A4 Print & Mobile PDF (HI: ${pdfPages.hi}p)`
                : `A4 प्रिंट व मोबाइल तैयार PDF (EN: ${pdfPages.en}p)`}
            </div>
          </div>
          <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
            <div className="text-xs text-[#57534E]">
              {isEn ? 'Minimum Startup Capital' : 'न्यूनतम शुरुआती पूंजी'}
            </div>
            <div className="font-editorial mt-1 text-2xl font-bold tabular-nums text-[#3D5A47]">
              ₹5,000+
            </div>
            <div className="mt-0.5 text-xs text-[#57534E]">
              {isEn ? '5 Budget Tiers (₹5K to ₹1L)' : '5 निवेश स्तर (₹5K से ₹1L)'}
            </div>
          </div>
          <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
            <div className="text-xs text-[#57534E]">
              {isEn ? 'Visual Diagrams & Photos' : 'व्यावहारिक दृश्य सामग्री'}
            </div>
            <div className="font-editorial mt-1 text-2xl font-bold tabular-nums text-[#3D5A47]">
              {isEn ? '41+ Visuals' : '41+ चित्र/चार्ट'}
            </div>
            <div className="mt-0.5 text-xs text-[#57534E]">
              {isEn ? 'Photos, Floor Plans & Stroke Maps' : 'फोटो, फ्लोर प्लान व सुरक्षा मैप'}
            </div>
          </div>
          <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
            <div className="text-xs text-[#57534E]">
              {isEn ? 'Ready-to-Use Toolkit' : 'रेडी-टू-यूज़ संसाधन'}
            </div>
            <div className="font-editorial mt-1 text-2xl font-bold tabular-nums text-[#3D5A47]">
              {isEn ? '15 Forms' : '15 फॉर्म'}
            </div>
            <div className="mt-0.5 text-xs text-[#57534E]">
              {isEn ? 'Checklists, Consent & Scripts' : 'चेकलिस्ट, सहमति फॉर्म व स्क्रिप्ट'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
