import { useMemo, useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';
import { getEbookData } from '../data/ebookIndex';
import type { Language, TemplateResource } from '../types/ebook';

function serializeTemplateToText(tpl: TemplateResource, lang: Language): string {
  const catLabel = lang === 'en' ? 'Category' : 'श्रेणी';
  const lines: string[] = [tpl.title, `${catLabel}: ${tpl.category}`, tpl.usageNote, ''];
  if (tpl.checklist) {
    lines.push(...tpl.checklist, '');
  }
  if (tpl.fields) {
    lines.push(...tpl.fields, '');
  }
  if (tpl.table) {
    if (tpl.table.caption) lines.push(tpl.table.caption);
    lines.push(tpl.table.headers.join(' | '));
    tpl.table.rows.forEach((r) => lines.push(r.join(' | ')));
    lines.push('');
  }
  if (tpl.scripts) {
    tpl.scripts.forEach((s) => {
      lines.push(s.title, s.body, '');
    });
  }
  return lines.join('\n');
}

export function TemplatesLibrary({ lang }: { lang: Language }) {
  const isEn = lang === 'en';
  const templates = useMemo(() => getEbookData(lang).templates, [lang]);
  const [selectedId, setSelectedId] = useState<number>(1);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const activeTemplate = useMemo(
    () => templates.find((t) => t.number === selectedId) ?? templates[0],
    [templates, selectedId]
  );

  const handleCopy = async (tpl: TemplateResource) => {
    try {
      await navigator.clipboard.writeText(serializeTemplateToText(tpl, lang));
      setCopiedId(tpl.number);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="templates" className="scroll-mt-20 border-b border-[#D6CEBE] bg-[#FBF9F5] py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 border-b border-[#D6CEBE] pb-6">
          <div className="text-xs font-semibold tracking-wider text-[#78350F]">
            {isEn
              ? 'Premium Appendix · Customizable Business Toolkit'
              : 'प्रीमियम परिशिष्ट · कस्टमाइज़ेबल बिज़नेस टूलकिट'}
          </div>
          <h2 className="font-editorial mt-1 text-3xl font-bold text-[#1C1917]">
            {isEn
              ? '15 Ready-to-Use Business Templates & Forms'
              : '15 रेडी-टू-यूज़ बिज़नेस टेम्पलेट्स और फॉर्म'}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E]">
            {isEn
              ? 'Checklists, client intake & consent forms, WhatsApp scripts, a 30-day Instagram calendar, and sample service menus — select any template to copy or print.'
              : 'चेकलिस्ट, क्लाइंट इनटेक व सहमति फॉर्म, व्हाट्सएप संदेश, 30-दिन इंस्टाग्राम कैलेंडर और सैंपल मेन्यू — किसी भी टेम्पलेट को चुनें, कॉपी करें या प्रिंट करें।'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="max-h-[520px] space-y-1.5 overflow-y-auto rounded-xl border border-[#D6CEBE] bg-[#F3EFE7] p-3">
              {templates.map((tpl) => {
                const isSelected = tpl.number === activeTemplate.number;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setSelectedId(tpl.number)}
                    className={`w-full rounded-lg border px-3 py-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-[#3D5A47] bg-[#E3EBE5] text-[#1C1917]'
                        : 'border-transparent bg-transparent text-[#44403C] hover:bg-[#FBF9F5]'
                    }`}
                  >
                    <div className="text-[11px] font-semibold text-[#78350F]">{tpl.category}</div>
                    <div className="mt-0.5 text-xs font-semibold leading-snug">{tpl.title}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-[#D6CEBE] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D6CEBE] pb-5">
              <div>
                <div className="text-xs font-semibold text-[#78350F]">
                  {isEn ? 'Resource' : 'संसाधन'} #{activeTemplate.number} · {activeTemplate.category}
                </div>
                <h3 className="font-editorial mt-1 text-xl font-bold text-[#1C1917] sm:text-2xl">
                  {activeTemplate.title}
                </h3>
                <p className="mt-1 text-xs text-[#57534E]">{activeTemplate.usageNote}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(activeTemplate)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#3D5A47] px-3.5 py-2 text-xs font-semibold text-[#3D5A47] transition-colors hover:bg-[#E3EBE5] whitespace-nowrap"
                >
                  {copiedId === activeTemplate.number ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isEn ? 'Copied' : 'कॉपी हो गया'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isEn ? 'Copy Text' : 'टेक्स्ट कॉपी करें'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#3D5A47] px-3.5 py-2 text-xs font-semibold text-[#FBF9F5] transition-colors hover:bg-[#2E4536] whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isEn ? 'Print' : 'प्रिंट करें'}</span>
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {activeTemplate.checklist && (
                <ul className="space-y-2.5 rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-5 text-sm text-[#1C1917]">
                  {activeTemplate.checklist.map((item, idx) => (
                    <li
                      key={idx}
                      className="border-b border-dashed border-[#D6CEBE] pb-2 last:border-none last:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {activeTemplate.fields && (
                <div className="space-y-3 rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-5 text-sm leading-relaxed text-[#1C1917]">
                  {activeTemplate.fields.map((field, idx) => (
                    <div
                      key={idx}
                      className="border-b border-dashed border-[#D6CEBE] pb-2.5 last:border-none last:pb-0"
                    >
                      {field}
                    </div>
                  ))}
                </div>
              )}

              {activeTemplate.table && (
                <div className="overflow-x-auto rounded-xl border border-[#D6CEBE]">
                  <table className="w-full border-collapse text-left text-xs tabular-nums sm:text-sm">
                    <thead>
                      <tr className="bg-[#3D5A47] text-[#FBF9F5]">
                        {activeTemplate.table.headers.map((h, i) => (
                          <th key={i} className="px-3.5 py-2.5 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {activeTemplate.table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={
                            activeTemplate.table?.highlightLastRow &&
                            rIdx === activeTemplate.table.rows.length - 1
                              ? 'border-t border-[#B89146] bg-[#F7EEDB] font-bold'
                              : rIdx % 2 === 1
                                ? 'border-t border-[#E5DFD3] bg-[#F3EFE7]/50'
                                : 'border-t border-[#E5DFD3] bg-[#FBF9F5]'
                          }
                        >
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-3.5 py-2.5 align-top">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTemplate.scripts && (
                <div className="space-y-4">
                  {activeTemplate.scripts.map((sc, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-4"
                    >
                      <div className="text-sm font-bold text-[#3D5A47]">{sc.title}</div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#292524]">{sc.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
