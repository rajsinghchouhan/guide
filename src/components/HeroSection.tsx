import { BookOpen, Download, ShieldCheck } from 'lucide-react';
import { BOOK_META } from '../data/frontAndBackMatter';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HeroSectionProps {
  onStartReading: () => void;
  onOpenCalculator: () => void;
}

export function HeroSection({ onStartReading, onOpenCalculator }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#D6CEBE] bg-[#FBF9F5]">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#78350F]">
                <span>संपूर्ण व्यावसायिक हिंदी ई-बुक</span>
                <span aria-hidden="true">·</span>
                <span>133 पृष्ठ PDF</span>
                <span aria-hidden="true">·</span>
                <span>21 अध्याय एवं 15 टेम्पलेट्स</span>
                <span aria-hidden="true">·</span>
                <span>{BOOK_META.researchDate}</span>
              </div>

              <h1 className="font-editorial headline-balance text-3xl font-bold leading-[1.32] text-[#1C1917] sm:text-4xl lg:text-[2.65rem]">
                {BOOK_META.title}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#44403C] sm:text-lg">
                {BOOK_META.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={resolveAssetUrl('/ladies-massage-business-ebook-hindi.pdf')}
                  download="Ladies-Massage-Business-Hindi-Ebook.pdf"
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#3D5A47] px-6 py-3 text-sm font-semibold text-[#FBF9F5] transition-colors duration-150 hover:bg-[#2E4536] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5A47]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>संपूर्ण 133-पृष्ठ PDF डाउनलोड करें</span>
                </a>

                <button
                  type="button"
                  onClick={onStartReading}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#3D5A47] bg-transparent px-5 py-3 text-sm font-semibold text-[#3D5A47] transition-colors duration-150 hover:bg-[#E3EBE5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5A47]"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>ऑनलाइन ई-बुक पढ़ें</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenCalculator}
                  className="min-h-[44px] px-3 py-2 text-sm font-semibold text-[#78350F] underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5A47]"
                >
                  ₹5,000/दिन मॉडल कैलकुलेटर खोलें →
                </button>
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#3D5A47]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-[#44403C]">
                  <strong>यथार्थवादी व्यावसायिक स्पष्टीकरण:</strong> शीर्षक में उल्लिखित “₹5,000 रोज़ाना” एक सक्रिय, स्थापित ग्राहक आधार वाले व्यवसाय का संभावित सकल राजस्व लक्ष्य है — गारंटीकृत आय नहीं। ई-बुक में वास्तविक खर्च, धीमे दिन, कानूनी पंजीकरण (Udyam, GST SAC 999729, B&amp;WSSC) और स्वास्थ्य सुरक्षा सीमाएं विस्तार से शामिल हैं।
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-xl border border-[#D6CEBE] bg-[#24382B]">
              <img
                src={resolveAssetUrl('/src/assets/images/ebook_cover_spa_1797274716180.jpg')}
                alt="प्रीमियम महिला मसाज एवं वेलनेस बिज़नेस ई-बुक आवरण"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-[#FBF9F5]">
                <div className="text-xs font-semibold tracking-wider text-[#DFC388]">
                  व्यावसायिक डिजिटल प्रकाशन · हिंदी (देवनागरी)
                </div>
                <div className="font-editorial mt-1.5 text-lg font-semibold leading-snug">
                  6 भाग · 21 अध्याय · 41+ चित्र व आरेख · 15 प्रिंट-रेडी टेम्पलेट्स
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#D6CEBE] pt-8 sm:grid-cols-4">
          <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
            <div className="text-xs text-[#57534E]">संपूर्ण ई-बुक आकार</div>
            <div className="font-editorial mt-1 text-2xl font-bold tabular-nums text-[#3D5A47]">
              133 पृष्ठ
            </div>
            <div className="mt-0.5 text-xs text-[#57534E]">A4 प्रिंट व मोबाइल तैयार PDF</div>
          </div>
          <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
            <div className="text-xs text-[#57534E]">न्यूनतम शुरुआती पूंजी</div>
            <div className="font-editorial mt-1 text-2xl font-bold tabular-nums text-[#3D5A47]">
              ₹5,000+
            </div>
            <div className="mt-0.5 text-xs text-[#57534E]">5 निवेश स्तर (₹5K से ₹1L)</div>
          </div>
          <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
            <div className="text-xs text-[#57534E]">व्यावहारिक दृश्य सामग्री</div>
            <div className="font-editorial mt-1 text-2xl font-bold tabular-nums text-[#3D5A47]">
              41+ चित्र/चार्ट
            </div>
            <div className="mt-0.5 text-xs text-[#57534E]">फोटो, फ्लोर प्लान व सुरक्षा मैप</div>
          </div>
          <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
            <div className="text-xs text-[#57534E]">रेडी-टू-यूज़ संसाधन</div>
            <div className="font-editorial mt-1 text-2xl font-bold tabular-nums text-[#3D5A47]">
              15 फॉर्म
            </div>
            <div className="mt-0.5 text-xs text-[#57534E]">चेकलिस्ट, सहमति फॉर्म व स्क्रिप्ट</div>
          </div>
        </div>
      </div>
    </section>
  );
}
