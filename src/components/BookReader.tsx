import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { getEbookData } from '../data/ebookIndex';
import { renderDiagramSvg } from '../data/diagrams';
import type { Chapter, ContentBlock, Language, TableData } from '../types/ebook';
import { resolveAssetUrl } from '../utils/assetUrl';

function PhotoBlock({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className="my-6 rounded-xl border border-[#D6CEBE] bg-[#F3EFE7] p-3">
      {failed ? (
        <div className="flex h-56 items-center justify-center rounded-lg bg-[#E3EBE5] px-6 text-center text-sm font-medium text-[#3D5A47]">
          {alt}
        </div>
      ) : (
        <img
          src={resolveAssetUrl(src)}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-auto w-full rounded-lg object-contain"
        />
      )}
      <figcaption className="mt-2.5 text-xs leading-relaxed text-[#57534E]">{caption}</figcaption>
    </figure>
  );
}

function TableBlock({ data }: { data: TableData }) {
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-[#D6CEBE] bg-[#FBF9F5]">
      {data.caption && (
        <figcaption className="border-b border-[#D6CEBE] bg-[#F3EFE7] px-4 py-2.5 text-xs font-bold text-[#3D5A47]">
          {data.caption}
        </figcaption>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs tabular-nums sm:text-sm">
          <thead>
            <tr className="bg-[#3D5A47] text-[#FBF9F5]">
              {data.headers.map((h, i) => (
                <th key={i} className="px-3.5 py-2.5 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, rIdx) => {
              const isHighlight = data.highlightLastRow && rIdx === data.rows.length - 1;
              return (
                <tr
                  key={rIdx}
                  className={
                    isHighlight
                      ? 'border-t border-[#B89146] bg-[#F7EEDB] font-bold text-[#1C1917]'
                      : rIdx % 2 === 1
                        ? 'border-t border-[#E5DFD3] bg-[#F3EFE7]/50'
                        : 'border-t border-[#E5DFD3] bg-[#FBF9F5]'
                  }
                >
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2.5 align-top leading-relaxed">
                      {cell}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function renderChapterBlock(block: ContentBlock, idx: number, lang: Language) {
  const isEn = lang === 'en';
  switch (block.type) {
    case 'subheading':
      return (
        <h3
          key={idx}
          className="font-editorial mt-8 mb-3 border-b border-[#D6CEBE] pb-2 text-xl font-bold text-[#3D5A47]"
        >
          {block.text}
        </h3>
      );
    case 'paragraph':
      return (
        <p key={idx} className="mb-4 max-w-prose text-[15.5px] leading-[1.85] text-[#1C1917]">
          {block.text}
        </p>
      );
    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <div key={idx} className="my-5 rounded-xl border border-[#D6CEBE] bg-[#F3EFE7] p-5">
          {block.title && (
            <div className="mb-3 text-sm font-bold text-[#1C1917]">{block.title}</div>
          )}
          <ListTag
            className={`space-y-2.5 pl-5 text-sm leading-relaxed text-[#292524] ${
              block.ordered ? 'list-decimal' : 'list-disc'
            }`}
          >
            {block.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ListTag>
        </div>
      );
    }
    case 'table':
      return <TableBlock key={idx} data={block.data} />;
    case 'callout': {
      const styles =
        block.tone === 'fact'
          ? 'border-[#3D5A47] bg-[#E3EBE5]'
          : block.tone === 'tip'
            ? 'border-[#B89146] bg-[#F7EEDB]'
            : 'border-[#9A3412] bg-[#FDEEE8]';
      return (
        <aside key={idx} className={`my-6 rounded-xl border p-5 ${styles}`}>
          <div className="mb-1.5 text-sm font-bold text-[#1C1917]">{block.title}</div>
          <p className="text-sm leading-relaxed text-[#292524]">{block.text}</p>
        </aside>
      );
    }
    case 'quote':
      return (
        <blockquote
          key={idx}
          className="my-6 border-y border-[#D6CEBE] py-5 text-center font-editorial text-xl italic text-[#292524]"
        >
          <p>“{block.text}”</p>
          {block.attribution && (
            <footer className="mt-2 text-xs not-italic text-[#57534E]">
              — {block.attribution}
            </footer>
          )}
        </blockquote>
      );
    case 'photo':
      return <PhotoBlock key={idx} src={block.src} alt={block.alt} caption={block.caption} />;
    case 'diagram':
      return (
        <figure key={idx} className="my-6 rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-4">
          <div className="mb-2 text-xs font-bold text-[#3D5A47]">{block.title}</div>
          <div
            className="w-full overflow-hidden rounded-lg"
            dangerouslySetInnerHTML={{ __html: renderDiagramSvg(block.id, lang) }}
          />
          <figcaption className="mt-2 text-xs leading-relaxed text-[#57534E]">
            {block.caption}
          </figcaption>
        </figure>
      );
    case 'worksheet':
      return (
        <section
          key={idx}
          className="my-7 rounded-xl border border-dashed border-[#3D5A47] bg-[#F3EFE7] p-5"
        >
          <div className="text-base font-bold text-[#3D5A47]">{block.data.title}</div>
          <p className="mt-1 mb-4 text-xs text-[#57534E]">{block.data.instructions}</p>
          <div className="space-y-4">
            {block.data.prompts.map((p, i) => (
              <label key={i} className="block">
                <span className="mb-1.5 block text-xs font-semibold text-[#1C1917]">
                  {p.question}
                </span>
                <textarea
                  rows={2}
                  placeholder={isEn ? 'Write your notes here...' : 'यहाँ अपने नोट्स लिखें...'}
                  className="w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] focus:border-[#3D5A47] focus:outline-none"
                />
              </label>
            ))}
          </div>
        </section>
      );
    case 'caseStudy': {
      const cs = block.data;
      return (
        <article
          key={idx}
          className="my-6 rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-5 shadow-xs"
        >
          <div className="text-xs font-bold text-[#9A3412]">{cs.label}</div>
          <h4 className="font-editorial mt-1 text-xl font-bold text-[#1C1917]">{cs.title}</h4>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
            <span>{cs.profile}</span>
            <span aria-hidden="true">·</span>
            <span>{cs.cityType}</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 text-xs leading-relaxed text-[#292524] sm:grid-cols-2">
            <div>
              <strong>{isEn ? 'Starting Investment:' : 'प्रारंभिक निवेश:'}</strong> {cs.startingInvestment}
            </div>
            <div>
              <strong>{isEn ? 'Services:' : 'सेवाएं:'}</strong> {cs.servicesOffered.join(' · ')}
            </div>
            <div>
              <strong>{isEn ? 'Pricing:' : 'प्राइसिंग:'}</strong> {cs.pricingStrategy}
            </div>
            <div>
              <strong>{isEn ? 'Marketing:' : 'मार्केटिंग:'}</strong> {cs.marketingStrategy}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-3">
              <div className="text-[11px] text-[#57534E]">
                {isEn ? 'Monthly Revenue' : 'मासिक राजस्व'}
              </div>
              <div className="mt-0.5 text-sm font-bold tabular-nums text-[#1C1917]">
                {cs.monthlyRevenue}
              </div>
            </div>
            <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-3">
              <div className="text-[11px] text-[#57534E]">
                {isEn ? 'Monthly Expenses' : 'मासिक खर्च'}
              </div>
              <div className="mt-0.5 text-sm font-bold tabular-nums text-[#1C1917]">
                {cs.monthlyExpenses}
              </div>
            </div>
            <div className="rounded-lg border border-[#3D5A47] bg-[#E3EBE5] p-3">
              <div className="text-[11px] text-[#3D5A47]">
                {isEn ? 'Est. Net Profit' : 'अनुमानित शुद्ध लाभ'}
              </div>
              <div className="mt-0.5 text-sm font-bold tabular-nums text-[#3D5A47]">
                {cs.netProfit}
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
            <div>
              <div className="mb-1 font-bold text-[#9A3412]">
                {isEn ? 'Challenges' : 'चुनौतियां'}
              </div>
              <ul className="list-disc space-y-1 pl-4 text-[#44403C]">
                {cs.challenges.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-1 font-bold text-[#3D5A47]">
                {isEn ? 'Key Lessons' : 'मुख्य सीख'}
              </div>
              <ul className="list-disc space-y-1 pl-4 text-[#44403C]">
                {cs.lessonsLearned.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      );
    }
  }
}

export function BookReader({ lang }: { lang: Language }) {
  const isEn = lang === 'en';
  const ebookData = useMemo(() => getEbookData(lang), [lang]);
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [partFilter, setPartFilter] = useState<number | 'all'>('all');

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ebookData.chapters.filter((ch) => {
      if (partFilter !== 'all' && ch.partNumber !== partFilter) return false;
      if (!q) return true;
      return (
        ch.title.toLowerCase().includes(q) ||
        ch.subtitle.toLowerCase().includes(q) ||
        String(ch.number).includes(q) ||
        ch.summary.toLowerCase().includes(q)
      );
    });
  }, [ebookData, searchQuery, partFilter]);

  const activeChapter: Chapter =
    ebookData.chapters.find((c) => c.number === selectedChapterNum) ?? ebookData.chapters[0];

  const handleSelectChapter = (num: number) => {
    setSelectedChapterNum(num);
    const readerEl = document.getElementById('chapter-canvas');
    if (readerEl) {
      readerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="reader" className="scroll-mt-20 border-b border-[#D6CEBE] bg-[#FBF9F5] py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#D6CEBE] pb-6 md:flex-row md:items-end">
          <div>
            <div className="text-xs font-semibold tracking-wider text-[#78350F]">
              {isEn
                ? 'Interactive E-Book Reader · 6 Parts · 21 Complete Chapters'
                : 'इंटरैक्टिव ई-बुक रीडर · 6 भाग · 21 संपूर्ण अध्याय'}
            </div>
            <h2 className="font-editorial mt-1 text-3xl font-bold text-[#1C1917]">
              {isEn
                ? 'Read the Complete Handbook Chapter by Chapter'
                : 'अध्याय-वार संपूर्ण हिंदी पुस्तक पढ़ें'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPartFilter('all')}
              className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                partFilter === 'all'
                  ? 'bg-[#3D5A47] text-[#FBF9F5]'
                  : 'bg-[#F3EFE7] text-[#44403C] hover:bg-[#E3EBE5]'
              }`}
            >
              {isEn ? 'All (21)' : 'सभी (21)'}
            </button>
            {ebookData.parts.map((part) => (
              <button
                key={part.partNumber}
                type="button"
                onClick={() => setPartFilter(part.partNumber)}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  partFilter === part.partNumber
                    ? 'bg-[#3D5A47] text-[#FBF9F5]'
                    : 'bg-[#F3EFE7] text-[#44403C] hover:bg-[#E3EBE5]'
                }`}
              >
                {isEn ? `Part ${part.partNumber}` : `भाग ${part.partNumber}`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sidebar TOC */}
          <aside className="lg:col-span-4">
            <div className="sticky top-20 rounded-xl border border-[#D6CEBE] bg-[#F3EFE7] p-4">
              <label className="relative block">
                <span className="sr-only">
                  {isEn ? 'Search chapter or topic' : 'अध्याय या विषय खोजें'}
                </span>
                <Search
                  className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[#57534E]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isEn
                      ? 'Search chapter or topic (e.g. GST, ₹5000, strokes)...'
                      : 'अध्याय या विषय खोजें (जैसे GST, ₹5000, चंपी)...'
                  }
                  className="w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] py-2.5 pr-3 pl-9 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3D5A47] focus:outline-none"
                />
              </label>

              <div className="mt-4 max-h-[540px] space-y-1.5 overflow-y-auto pr-1">
                {filteredChapters.length === 0 ? (
                  <p className="py-6 text-center text-xs text-[#57534E]">
                    {isEn
                      ? 'No matching chapters found. Try a different search term.'
                      : 'कोई मिलान वाला अध्याय नहीं मिला। कृपया खोज शब्द बदलें।'}
                  </p>
                ) : (
                  filteredChapters.map((ch) => {
                    const isActive = ch.number === activeChapter.number;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => handleSelectChapter(ch.number)}
                        className={`w-full rounded-lg border px-3 py-2.5 text-left transition-colors ${
                          isActive
                            ? 'border-[#3D5A47] bg-[#E3EBE5] text-[#1C1917]'
                            : 'border-transparent bg-transparent text-[#44403C] hover:bg-[#FBF9F5]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[#78350F]">
                          <span>
                            {isEn
                              ? `Chapter ${String(ch.number).padStart(2, '0')}`
                              : `अध्याय ${String(ch.number).padStart(2, '0')}`}
                          </span>
                          <span>{isEn ? `Part ${ch.partNumber}` : `भाग ${ch.partNumber}`}</span>
                        </div>
                        <div className="mt-0.5 text-sm font-semibold leading-snug">
                          {ch.title}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </aside>

          {/* Main Chapter Canvas */}
          <article
            id="chapter-canvas"
            className="scroll-mt-24 rounded-xl border border-[#D6CEBE] bg-[#FFFFFF] p-6 sm:p-10 lg:col-span-8"
          >
            <header className="border-b border-[#D6CEBE] pb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#78350F]">
                <span>
                  {isEn
                    ? `Chapter ${String(activeChapter.number).padStart(2, '0')}`
                    : `अध्याय ${String(activeChapter.number).padStart(2, '0')}`}
                </span>
                <span aria-hidden="true">·</span>
                <span>{isEn ? `Part ${activeChapter.partNumber}` : `भाग ${activeChapter.partNumber}`}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {isEn
                    ? `${activeChapter.readingMinutes} min read`
                    : `पठन समय ${activeChapter.readingMinutes} मिनट`}
                </span>
              </div>
              <h3 className="font-editorial headline-balance mt-2 text-2xl font-bold leading-snug text-[#1C1917] sm:text-3xl">
                {activeChapter.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                {activeChapter.subtitle}
              </p>

              <div className="mt-5 rounded-xl border border-[#3D5A47]/30 bg-[#E3EBE5] p-4">
                <div className="mb-2 text-xs font-bold text-[#3D5A47]">
                  {isEn ? 'Key Takeaways' : 'प्रमुख बिंदु (Key Takeaways)'}
                </div>
                <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#1C1917]">
                  {activeChapter.keyTakeaways.map((kt, i) => (
                    <li key={i}>{kt}</li>
                  ))}
                </ul>
              </div>
            </header>

            <div className="mt-6">
              {activeChapter.blocks.map((block, i) => renderChapterBlock(block, i, lang))}
            </div>

            <footer className="mt-8 rounded-xl border border-[#3D5A47] bg-[#E3EBE5] p-5">
              <div className="text-xs font-bold text-[#3D5A47]">
                {isEn ? 'Chapter Summary' : 'अध्याय सारांश'}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[#1C1917]">{activeChapter.summary}</p>
            </footer>

            <nav
              aria-label={isEn ? 'Chapter Navigation' : 'अध्याय नेविगेशन'}
              className="mt-8 flex items-center justify-between gap-4 border-t border-[#D6CEBE] pt-6"
            >
              <button
                type="button"
                disabled={activeChapter.number <= 1}
                onClick={() => handleSelectChapter(activeChapter.number - 1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D6CEBE] px-4 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#F3EFE7] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>{isEn ? 'Previous Chapter' : 'पिछला अध्याय'}</span>
              </button>

              <span className="text-xs font-semibold tabular-nums text-[#57534E]">
                {isEn
                  ? `Chapter ${activeChapter.number} / ${ebookData.chapters.length}`
                  : `अध्याय ${activeChapter.number} / ${ebookData.chapters.length}`}
              </span>

              <button
                type="button"
                disabled={activeChapter.number >= ebookData.chapters.length}
                onClick={() => handleSelectChapter(activeChapter.number + 1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#3D5A47] px-4 py-2 text-xs font-semibold text-[#FBF9F5] transition-colors hover:bg-[#2E4536] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>{isEn ? 'Next Chapter' : 'अगला अध्याय'}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </nav>
          </article>
        </div>
      </div>
    </section>
  );
}
