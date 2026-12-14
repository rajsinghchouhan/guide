import fs from 'node:fs';
import path from 'node:path';
import { getEbookData } from '../src/data/ebookIndex';
import { renderDiagramSvg } from '../src/data/diagrams';
import type { Chapter, ContentBlock, Language, TableData, TemplateResource } from '../src/types/ebook';

const langArg = process.argv.find((a) => a.startsWith('--lang='));
const LANG: Language = langArg === '--lang=en' ? 'en' : 'hi';
const IS_EN = LANG === 'en';
const EBOOK_DATA = getEbookData(LANG);

function esc(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function imgToDataUri(webPath: string): string {
  const clean = webPath.startsWith('/') ? webPath.slice(1) : webPath;
  const fullPath = path.resolve(process.cwd(), clean);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing image asset: ${fullPath}`);
  }
  const buf = fs.readFileSync(fullPath);
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
}

function renderTable(data: TableData): string {
  const rowsHtml = data.rows
    .map((row, idx) => {
      const isLast = data.highlightLastRow && idx === data.rows.length - 1;
      const cells = row.map((cell) => `<td>${esc(String(cell))}</td>`).join('');
      return `<tr class="${isLast ? 'row-highlight' : ''}">${cells}</tr>`;
    })
    .join('');

  return `
    <figure class="table-block avoid-break">
      ${data.caption ? `<figcaption class="table-caption">${esc(data.caption)}</figcaption>` : ''}
      <table>
        <thead>
          <tr>${data.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </figure>
  `;
}

function renderBlock(block: ContentBlock): string {
  switch (block.type) {
    case 'subheading':
      return `<h3 class="subhead">${esc(block.text)}</h3>`;
    case 'paragraph':
      return `<p class="body-para">${esc(block.text)}</p>`;
    case 'list': {
      const tag = block.ordered ? 'ol' : 'ul';
      const items = block.items.map((item) => `<li>${esc(item)}</li>`).join('');
      return `
        <div class="list-wrap">
          ${block.title ? `<div class="list-title">${esc(block.title)}</div>` : ''}
          <${tag} class="styled-list">${items}</${tag}>
        </div>
      `;
    }
    case 'table':
      return renderTable(block.data);
    case 'callout':
      return `
        <aside class="callout callout-${block.tone} avoid-break">
          <div class="callout-title">${esc(block.title)}</div>
          <p>${esc(block.text)}</p>
        </aside>
      `;
    case 'quote':
      return `
        <blockquote class="editorial-quote avoid-break">
          <p>“${esc(block.text)}”</p>
          ${block.attribution ? `<footer>— ${esc(block.attribution)}</footer>` : ''}
        </blockquote>
      `;
    case 'photo':
      return `
        <figure class="photo-figure avoid-break">
          <img src="${imgToDataUri(block.src)}" alt="${esc(block.alt)}" />
          <figcaption>${esc(block.caption)}</figcaption>
        </figure>
      `;
    case 'diagram':
      return `
        <figure class="diagram-figure avoid-break">
          <div class="diagram-title">${esc(block.title)}</div>
          <div class="svg-wrap">${renderDiagramSvg(block.id, LANG)}</div>
          <figcaption>${esc(block.caption)}</figcaption>
        </figure>
      `;
    case 'worksheet':
      return `
        <section class="worksheet-box avoid-break">
          <div class="worksheet-header">${esc(block.data.title)}</div>
          <p class="worksheet-inst">${esc(block.data.instructions)}</p>
          <div class="worksheet-prompts">
            ${block.data.prompts
              .map(
                (p) => `
              <div class="prompt-item">
                <div class="prompt-q">${esc(p.question)}</div>
                <div class="write-line"></div>
                <div class="write-line"></div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `;
    case 'caseStudy': {
      const cs = block.data;
      const breakClass = cs.id !== 'cs-1' ? 'page-break' : '';
      return `
        <article class="case-study-card avoid-break ${breakClass}">
          <div class="cs-badge">${esc(cs.label)}</div>
          <h4 class="cs-title">${esc(cs.title)}</h4>
          <div class="cs-meta">${esc(cs.profile)} · ${esc(cs.cityType)}</div>
          <div class="cs-grid">
            <div><strong>${IS_EN ? 'Starting Investment:' : 'प्रारंभिक निवेश:'}</strong> ${esc(cs.startingInvestment)}</div>
            <div><strong>${IS_EN ? 'Core Services:' : 'प्रमुख सेवाएं:'}</strong> ${esc(cs.servicesOffered.join(' | '))}</div>
            <div><strong>${IS_EN ? 'Pricing Strategy:' : 'मूल्य रणनीति:'}</strong> ${esc(cs.pricingStrategy)}</div>
            <div><strong>${IS_EN ? 'Marketing:' : 'मार्केटिंग:'}</strong> ${esc(cs.marketingStrategy)}</div>
          </div>
          <div class="cs-metrics">
            <div class="cs-metric"><span>${IS_EN ? 'Monthly Revenue' : 'मासिक राजस्व'}</span><strong>${esc(cs.monthlyRevenue)}</strong></div>
            <div class="cs-metric"><span>${IS_EN ? 'Monthly Expenses' : 'मासिक खर्च'}</span><strong>${esc(cs.monthlyExpenses)}</strong></div>
            <div class="cs-metric cs-net"><span>${IS_EN ? 'Est. Net Profit' : 'अनुमानित शुद्ध लाभ'}</span><strong>${esc(cs.netProfit)}</strong></div>
          </div>
          <div class="cs-cols">
            <div>
              <div class="cs-sub">${IS_EN ? 'Key Challenges' : 'प्रमुख चुनौतियां'}</div>
              <ul>${cs.challenges.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
            </div>
            <div>
              <div class="cs-sub">${IS_EN ? 'Key Lessons' : 'मुख्य सीख'}</div>
              <ul>${cs.lessonsLearned.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
            </div>
          </div>
        </article>
      `;
    }
  }
}

function renderChapter(ch: Chapter): string {
  const worksheetBlocks = ch.blocks.filter((b) => b.type === 'worksheet');
  const mainBlocks = ch.blocks.filter((b) => b.type !== 'worksheet');

  const endWorksheetHtml =
    worksheetBlocks.length > 0
      ? worksheetBlocks.map(renderBlock).join('\n')
      : IS_EN
        ? `
      <section class="worksheet-box avoid-break">
        <div class="worksheet-header">Chapter ${ch.number} Action Workbook</div>
        <p class="worksheet-inst">Write your own responses below to apply this chapter directly to your business launch:</p>
        <div class="worksheet-prompts">
          <div class="prompt-item">
            <div class="prompt-q">1. The single most important rule from this chapter I will adopt starting today:</div>
            <div class="write-line"></div>
            <div class="write-line"></div>
          </div>
          <div class="prompt-item">
            <div class="prompt-q">2. Two concrete action items I will complete in the next 48 hours (with target dates):</div>
            <div class="write-line"></div>
            <div class="write-line"></div>
          </div>
          <div class="prompt-item">
            <div class="prompt-q">3. Key adjustment needed for my specific neighbourhood, home layout, or target clients:</div>
            <div class="write-line"></div>
            <div class="write-line"></div>
          </div>
        </div>
      </section>
    `
        : `
      <section class="worksheet-box avoid-break">
        <div class="worksheet-header">अध्याय ${ch.number} व्यावहारिक कार्यपत्रक (Action Workbook)</div>
        <p class="worksheet-inst">इस अध्याय की सीख को तुरंत अपने व्यवसाय में लागू करने के लिए नीचे अपने उत्तर लिखें:</p>
        <div class="worksheet-prompts">
          <div class="prompt-item">
            <div class="prompt-q">1. इस अध्याय का सबसे महत्वपूर्ण नियम जो मैं आज से अपनाऊंगी:</div>
            <div class="write-line"></div>
            <div class="write-line"></div>
          </div>
          <div class="prompt-item">
            <div class="prompt-q">2. अगले 48 घंटों में पूरा किए जाने वाले 2 ठोस कार्य और उनकी तिथि:</div>
            <div class="write-line"></div>
            <div class="write-line"></div>
          </div>
          <div class="prompt-item">
            <div class="prompt-q">3. मेरे स्थानीय क्षेत्र या ग्राहकों के संदर्भ में विशेष ध्यान रखने योग्य बात:</div>
            <div class="write-line"></div>
            <div class="write-line"></div>
          </div>
        </div>
      </section>
    `;

  const selfCheckHtml = `
    <section class="self-check-box avoid-break">
      <div class="sc-title">${IS_EN ? `Chapter ${ch.number} Self-Check Review` : `अध्याय ${ch.number} त्वरित स्व-मूल्यांकन (Self-Check Review)`}</div>
      <ul>
        ${ch.keyTakeaways.map((k) => `<li>${IS_EN ? '[ ] Understood and noted:' : '[ ] मैंने समझा और नोट किया:'} ${esc(k)}</li>`).join('')}
      </ul>
    </section>
  `;

  return `
    <section class="chapter-section page-break" id="${esc(ch.id)}">
      <header class="chapter-opener">
        <div class="chapter-kicker">${
          IS_EN
            ? `Chapter ${String(ch.number).padStart(2, '0')} · Part ${ch.partNumber} · Reading Time: ${ch.readingMinutes} mins`
            : `अध्याय ${String(ch.number).padStart(2, '0')} · भाग ${ch.partNumber} · पठन समय: ${ch.readingMinutes} मिनट`
        }</div>
        <h2 class="chapter-title">${esc(ch.title)}</h2>
        <p class="chapter-subtitle">${esc(ch.subtitle)}</p>
        <div class="takeaways-box">
          <div class="takeaways-label">${IS_EN ? 'What You Will Learn in This Chapter (Key Takeaways)' : 'इस अध्याय से आप क्या सीखेंगी (Key Takeaways)'}</div>
          <ul>
            ${ch.keyTakeaways.map((k) => `<li>${esc(k)}</li>`).join('')}
          </ul>
        </div>
      </header>

      <div class="chapter-body">
        ${mainBlocks.map(renderBlock).join('\n')}
      </div>

      <div class="chapter-end-workbook page-break">
        <div class="workbook-kicker">${
          IS_EN
            ? `Chapter ${String(ch.number).padStart(2, '0')} • Workbook & Review`
            : `अध्याय ${String(ch.number).padStart(2, '0')} • कार्यपुस्तिका एवं पुनरावलोकन`
        }</div>
        ${endWorksheetHtml}
        ${selfCheckHtml}
        <footer class="chapter-summary avoid-break">
          <div class="summary-label">${IS_EN ? 'Chapter Summary' : 'अध्याय सारांश (Chapter Summary)'}</div>
          <p>${esc(ch.summary)}</p>
        </footer>
      </div>
    </section>
  `;
}

function renderTemplate(tpl: TemplateResource): string {
  return `
    <section class="template-page page-break" id="${esc(tpl.id)}">
      <div class="tpl-kicker">${
        IS_EN
          ? `Premium Resource #${tpl.number} · ${esc(tpl.category)}`
          : `प्रीमियम संसाधन #${tpl.number} · ${esc(tpl.category)}`
      }</div>
      <h2 class="tpl-title">${esc(tpl.title)}</h2>
      <p class="tpl-note">${esc(tpl.usageNote)}</p>

      ${
        tpl.checklist
          ? `<div class="tpl-checklist">${tpl.checklist.map((c) => `<div class="chk-row">${esc(c)}</div>`).join('')}</div>`
          : ''
      }

      ${
        tpl.fields
          ? `<div class="tpl-fields">${tpl.fields.map((f) => `<div class="field-row">${esc(f)}</div>`).join('')}</div>`
          : ''
      }

      ${tpl.table ? renderTable(tpl.table) : ''}

      ${
        tpl.scripts
          ? `<div class="tpl-scripts">${tpl.scripts
              .map(
                (s) => `
              <div class="script-card avoid-break">
                <div class="script-title">${esc(s.title)}</div>
                <p class="script-body">${esc(s.body)}</p>
              </div>
            `
              )
              .join('')}</div>`
          : ''
      }

      <div class="tpl-footer-note">${
        IS_EN
          ? 'Note: Print this sheet or copy it into your digital notes and customize it with your own studio branding.'
          : 'नोट: इसे प्रिंट करके या डिजिटल नोटपैड में कॉपी करके अपनी ब्रांडिंग के अनुसार उपयोग करें।'
      }</div>
    </section>
  `;
}

function fontToDataUri(fontPath: string): string {
  const buf = fs.readFileSync(fontPath);
  return `data:font/ttf;base64,${buf.toString('base64')}`;
}

function generateHtml(): string {
  const coverImage = imgToDataUri('/src/assets/images/ebook_cover_spa_1797274716180.jpg');
  const fontSansDevReg = fontToDataUri('/usr/share/fonts/truetype/noto/NotoSansDevanagari-Regular.ttf');
  const fontSansDevBold = fontToDataUri('/usr/share/fonts/truetype/noto/NotoSansDevanagari-Bold.ttf');
  const fontSerifDevReg = fontToDataUri('/usr/share/fonts/truetype/noto/NotoSerifDevanagari-Regular.ttf');
  const fontSerifDevBold = fontToDataUri('/usr/share/fonts/truetype/noto/NotoSerifDevanagari-Bold.ttf');

  const fontSansEnReg = IS_EN ? fontToDataUri('/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf') : '';
  const fontSansEnBold = IS_EN ? fontToDataUri('/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf') : '';
  const fontSerifEnReg = IS_EN ? fontToDataUri('/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf') : '';
  const fontSerifEnBold = IS_EN ? fontToDataUri('/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf') : '';

  const tocPartsHtml = EBOOK_DATA.parts
    .map((part) => {
      const chaps = EBOOK_DATA.chapters.filter((c) => c.partNumber === part.partNumber);
      const secondaryLabel = IS_EN
        ? part.titleEnglish.replace(/^PART\s*\d+\s*•\s*/i, '')
        : part.titleEnglish;
      return `
        <div class="toc-part">
          <div class="toc-part-head">
            <a href="#${esc(part.id)}">${esc(part.titleHindi)}</a>
            <span>${esc(secondaryLabel)}</span>
          </div>
          <ul class="toc-chaps">
            ${chaps
              .map(
                (c) => `
              <li>
                <a href="#${esc(c.id)}">
                  <span class="toc-num">${IS_EN ? `Chapter ${String(c.number).padStart(2, '0')}` : `अध्याय ${String(c.number).padStart(2, '0')}`}</span>
                  <span class="toc-name">${esc(c.title)}</span>
                </a>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
      `;
    })
    .join('');

  const bodyPartsHtml = EBOOK_DATA.parts
    .map((part) => {
      const chaps = EBOOK_DATA.chapters.filter((c) => c.partNumber === part.partNumber);
      return `
        <section class="part-opener page-break" id="${esc(part.id)}">
          <div class="part-frame">
            <div class="part-en">${esc(part.titleEnglish)}</div>
            <h1 class="part-hi">${esc(part.titleHindi)}</h1>
            <div class="gold-rule"></div>
            <p class="part-desc">${esc(part.description)}</p>
            <div class="part-chap-list">
              <div class="pcl-label">${IS_EN ? 'Chapters Included in This Part' : 'इस भाग के अंतर्गत अध्याय'}</div>
              ${chaps
                .map(
                  (c) => `
                <a href="#${esc(c.id)}" class="pcl-item">
                  <strong>${IS_EN ? `Chapter ${c.number}:` : `अध्याय ${c.number}:`}</strong> ${esc(c.title)}
                </a>
              `
                )
                .join('')}
            </div>
          </div>
        </section>
        ${chaps.map(renderChapter).join('\n')}
      `;
    })
    .join('\n');

  return `<!doctype html>
<html lang="${LANG}">
<head>
  <meta charset="UTF-8" />
  <title>${esc(EBOOK_DATA.meta.title)}</title>
  <style>
    @font-face {
      font-family: 'NotoSansDev';
      src: url('${fontSansDevReg}') format('truetype');
      font-weight: 400;
      font-style: normal;
    }
    @font-face {
      font-family: 'NotoSansDev';
      src: url('${fontSansDevBold}') format('truetype');
      font-weight: 700;
      font-style: normal;
    }
    @font-face {
      font-family: 'NotoSerifDev';
      src: url('${fontSerifDevReg}') format('truetype');
      font-weight: 400;
      font-style: normal;
    }
    @font-face {
      font-family: 'NotoSerifDev';
      src: url('${fontSerifDevBold}') format('truetype');
      font-weight: 700;
      font-style: normal;
    }
    ${
      IS_EN
        ? `
    @font-face {
      font-family: 'NotoSansEn';
      src: url('${fontSansEnReg}') format('truetype');
      font-weight: 400;
      font-style: normal;
    }
    @font-face {
      font-family: 'NotoSansEn';
      src: url('${fontSansEnBold}') format('truetype');
      font-weight: 700;
      font-style: normal;
    }
    @font-face {
      font-family: 'NotoSerifEn';
      src: url('${fontSerifEnReg}') format('truetype');
      font-weight: 400;
      font-style: normal;
    }
    @font-face {
      font-family: 'NotoSerifEn';
      src: url('${fontSerifEnBold}') format('truetype');
      font-weight: 700;
      font-style: normal;
    }
    `
        : ''
    }

    :root {
      --font-sans: ${IS_EN ? "'NotoSansEn', 'NotoSansDev', system-ui, sans-serif" : "'NotoSansDev', sans-serif"};
      --font-serif: ${IS_EN ? "'NotoSerifEn', 'NotoSerifDev', Georgia, serif" : "'NotoSerifDev', 'NotoSansDev', serif"};
    }

    @page {
      size: A4;
      margin: 22mm 19mm 22mm 19mm;
    }
    @page :first {
      margin: 0;
    }

    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #FFFFFF;
      color: #1C1917;
      font-family: var(--font-serif);
      font-size: ${IS_EN ? '11.4pt' : '11.4pt'};
      line-height: ${IS_EN ? '1.86' : '1.82'};
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    a { color: inherit; text-decoration: none; }
    .page-break { break-before: page; page-break-before: always; }
    .avoid-break { break-inside: avoid; page-break-inside: avoid; }

    /* COVER PAGE */
    .cover-page {
      width: 210mm;
      height: 296mm;
      position: relative;
      background: #24382B;
      color: #FBF9F5;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }
    .cover-photo-wrap {
      position: relative;
      height: 148mm;
      width: 100%;
      overflow: hidden;
    }
    .cover-photo-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .cover-scrim {
      position: absolute;
      inset: 0;
      background: linear-gradient(to bottom, rgba(36,56,43,0.18) 0%, rgba(36,56,43,0.92) 96%);
    }
    .cover-top-badge {
      position: absolute;
      top: 16mm;
      left: 18mm;
      right: 18mm;
      display: flex;
      justify-content: space-between;
      font-family: var(--font-sans), sans-serif;
      font-size: 9.5pt;
      letter-spacing: 0.08em;
      color: #F7EEDB;
      border-bottom: 1px solid rgba(247,238,219,0.35);
      padding-bottom: 4mm;
    }
    .cover-content {
      padding: 10mm 18mm 18mm 18mm;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: #24382B;
    }
    .cover-kicker {
      font-family: var(--font-sans), sans-serif;
      font-size: 10pt;
      color: #DFC388;
      font-weight: 700;
      margin-bottom: 4mm;
      letter-spacing: 0.05em;
    }
    .cover-title {
      font-family: var(--font-serif), serif;
      font-size: 25pt;
      line-height: 1.38;
      font-weight: 700;
      color: #FBF9F5;
      margin: 0 0 6mm 0;
    }
    .cover-gold-line {
      width: 48mm;
      height: 2.5pt;
      background: #B89146;
      margin: 0 0 6mm 0;
    }
    .cover-subtitle {
      font-family: var(--font-sans), sans-serif;
      font-size: 11.5pt;
      line-height: 1.7;
      color: #E7E0D3;
      margin: 0;
    }
    .cover-bottom-bar {
      border-top: 1px solid rgba(184,145,70,0.45);
      padding-top: 5mm;
      display: flex;
      justify-content: space-between;
      font-family: var(--font-sans), sans-serif;
      font-size: 9.2pt;
      color: #DFC388;
    }

    /* FRONT MATTER & DISCLAIMERS */
    .front-box {
      background: #FBF9F5;
      border: 1px solid #D6CEBE;
      border-radius: 8px;
      padding: 8mm;
      margin-bottom: 6mm;
    }
    .section-h1 {
      font-family: var(--font-serif), serif;
      font-size: 20pt;
      font-weight: 700;
      color: #3D5A47;
      margin: 0 0 4mm 0;
      padding-bottom: 3mm;
      border-bottom: 1.5pt solid #B89146;
    }
    .disclaimer-card {
      background: #FBF9F5;
      border: 1px solid #D6CEBE;
      border-radius: 6px;
      padding: 5mm 6mm;
      margin-bottom: 5mm;
    }
    .disclaimer-card h3 {
      font-family: var(--font-sans), sans-serif;
      font-size: 11pt;
      color: #9A3412;
      margin: 0 0 2mm 0;
    }
    .disclaimer-card p {
      font-size: 10pt;
      line-height: 1.7;
      margin: 0;
      color: #292524;
    }

    /* TABLE OF CONTENTS */
    .toc-part {
      margin-bottom: 5mm;
      break-inside: avoid;
    }
    .toc-part-head {
      background: #E3EBE5;
      border-left: 3pt solid #3D5A47;
      padding: 2.5mm 4mm;
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-family: var(--font-sans), sans-serif;
    }
    .toc-part-head a {
      font-weight: 700;
      font-size: 11pt;
      color: #1C1917;
    }
    .toc-part-head span {
      font-size: 8.5pt;
      color: #57534E;
    }
    .toc-chaps {
      list-style: none;
      padding: 2mm 0 0 0;
      margin: 0;
    }
    .toc-chaps li {
      border-bottom: 0.5pt dotted #D6CEBE;
      padding: 1.8mm 2mm;
      font-family: var(--font-sans), sans-serif;
      font-size: 10pt;
    }
    .toc-chaps a {
      display: flex;
      gap: 4mm;
      align-items: baseline;
    }
    .toc-num {
      font-weight: 700;
      color: #3D5A47;
      min-width: 20mm;
    }
    .toc-extra-links {
      background: #F7EEDB;
      border: 1px solid #B89146;
      border-radius: 6px;
      padding: 4mm 5mm;
      margin-top: 4mm;
      font-family: var(--font-sans), sans-serif;
      font-size: 9.8pt;
    }
    .toc-extra-links a {
      display: block;
      padding: 1mm 0;
      color: #78350F;
      font-weight: 700;
    }

    /* PART OPENER */
    .part-opener {
      min-height: 245mm;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .part-frame {
      width: 100%;
      background: #FBF9F5;
      border: 1.5pt solid #B89146;
      border-radius: 10px;
      padding: 18mm 14mm;
      text-align: center;
    }
    .part-en {
      font-family: var(--font-sans), sans-serif;
      font-size: 10pt;
      letter-spacing: 0.14em;
      color: #78350F;
      font-weight: 700;
      margin-bottom: 4mm;
    }
    .part-hi {
      font-family: var(--font-serif), serif;
      font-size: 24pt;
      color: #3D5A47;
      margin: 0 0 5mm 0;
      line-height: 1.4;
    }
    .gold-rule {
      width: 40mm;
      height: 2pt;
      background: #B89146;
      margin: 0 auto 6mm auto;
    }
    .part-desc {
      font-size: 11.5pt;
      color: #44403C;
      margin: 0 0 10mm 0;
    }
    .part-chap-list {
      text-align: left;
      background: #FFFFFF;
      border: 1px solid #D6CEBE;
      border-radius: 8px;
      padding: 5mm 6mm;
    }
    .pcl-label {
      font-family: var(--font-sans), sans-serif;
      font-size: 9.5pt;
      font-weight: 700;
      color: #3D5A47;
      margin-bottom: 3mm;
    }
    .pcl-item {
      display: block;
      padding: 2mm 0;
      border-bottom: 0.5pt solid #EDE8DE;
      font-family: var(--font-sans), sans-serif;
      font-size: 10.5pt;
    }

    /* CHAPTER STYLING */
    .chapter-opener {
      background: #FBF9F5;
      border: 1px solid #D6CEBE;
      border-top: 4pt solid #3D5A47;
      border-radius: 8px;
      padding: 7mm 8mm;
      margin-bottom: 7mm;
    }
    .chapter-kicker {
      font-family: var(--font-sans), sans-serif;
      font-size: 9.5pt;
      font-weight: 700;
      color: #78350F;
      margin-bottom: 2.5mm;
    }
    .chapter-title {
      font-family: var(--font-serif), serif;
      font-size: 20pt;
      line-height: 1.38;
      color: #1C1917;
      margin: 0 0 2.5mm 0;
    }
    .chapter-subtitle {
      font-family: var(--font-sans), sans-serif;
      font-size: 10.5pt;
      color: #57534E;
      margin: 0 0 5mm 0;
      line-height: 1.6;
    }
    .takeaways-box {
      background: #E3EBE5;
      border-radius: 6px;
      padding: 4mm 5mm;
    }
    .takeaways-label {
      font-family: var(--font-sans), sans-serif;
      font-size: 10pt;
      font-weight: 700;
      color: #3D5A47;
      margin-bottom: 2mm;
    }
    .takeaways-box ul {
      margin: 0;
      padding-left: 5mm;
      font-family: var(--font-sans), sans-serif;
      font-size: 9.8pt;
      line-height: 1.65;
    }
    .takeaways-box li { margin-bottom: 1.5mm; }

    .subhead {
      font-family: var(--font-sans), sans-serif;
      font-size: 13pt;
      font-weight: 700;
      color: #3D5A47;
      margin: 7mm 0 3mm 0;
      padding-bottom: 1.5mm;
      border-bottom: 0.8pt solid #D6CEBE;
      break-after: avoid;
      page-break-after: avoid;
    }
    .body-para {
      margin: 0 0 4.2mm 0;
      text-align: justify;
    }
    .list-wrap {
      margin: 4mm 0 5mm 0;
      background: #FBF9F5;
      border: 1px solid #E5DFD3;
      border-radius: 6px;
      padding: 4mm 6mm;
    }
    .list-title {
      font-family: var(--font-sans), sans-serif;
      font-size: 10.8pt;
      font-weight: 700;
      color: #1C1917;
      margin-bottom: 2.5mm;
    }
    .styled-list {
      margin: 0;
      padding-left: 5.5mm;
      font-size: 10.5pt;
      line-height: 1.75;
    }
    .styled-list li {
      margin-bottom: 2.2mm;
    }

    /* TABLES */
    .table-block {
      margin: 5mm 0 6mm 0;
    }
    .table-caption {
      font-family: var(--font-sans), sans-serif;
      font-size: 10pt;
      font-weight: 700;
      color: #3D5A47;
      margin-bottom: 2mm;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-family: var(--font-sans), sans-serif;
      font-size: 9.2pt;
      line-height: 1.55;
      font-variant-numeric: tabular-nums;
    }
    th {
      background: #3D5A47;
      color: #FFFFFF;
      text-align: left;
      padding: 2.6mm 3mm;
      font-weight: 700;
      border: 0.5pt solid #3D5A47;
    }
    td {
      padding: 2.4mm 3mm;
      border: 0.5pt solid #D6CEBE;
      vertical-align: top;
    }
    tbody tr:nth-child(even) { background: #FBF9F5; }
    .row-highlight td {
      background: #F7EEDB !important;
      font-weight: 700;
      color: #1C1917;
    }

    /* CALLOUTS */
    .callout {
      border-radius: 6px;
      padding: 4.5mm 5.5mm;
      margin: 5mm 0;
      font-family: var(--font-sans), sans-serif;
    }
    .callout-fact { background: #E3EBE5; border: 1px solid #3D5A47; }
    .callout-tip { background: #F7EEDB; border: 1px solid #B89146; }
    .callout-warning, .callout-safety { background: #FDEEE8; border: 1px solid #9A3412; }
    .callout-title {
      font-size: 10.5pt;
      font-weight: 700;
      margin-bottom: 1.5mm;
      color: #1C1917;
    }
    .callout p {
      font-size: 9.8pt;
      line-height: 1.65;
      margin: 0;
    }

    /* FIGURES & DIAGRAMS */
    .photo-figure, .diagram-figure {
      margin: 5mm 0 6mm 0;
      padding: 3.5mm;
      background: #FBF9F5;
      border: 1px solid #D6CEBE;
      border-radius: 8px;
    }
    @media screen {
      body {
        max-width: 210mm;
        margin: 0 auto;
        box-shadow: 0 0 24px rgba(28, 25, 23, 0.08);
      }
    }
    .photo-figure img {
      width: 100%;
      height: auto;
      max-height: 125mm;
      object-fit: contain;
      border-radius: 5px;
      display: block;
    }
    .diagram-title {
      font-family: var(--font-sans), sans-serif;
      font-size: 10pt;
      font-weight: 700;
      color: #3D5A47;
      margin-bottom: 2mm;
    }
    .svg-wrap svg {
      width: 100%;
      height: auto;
      display: block;
    }
    figure figcaption {
      font-family: var(--font-sans), sans-serif;
      font-size: 9pt;
      color: #57534E;
      margin-top: 2.2mm;
      line-height: 1.5;
    }

    /* WORKSHEETS */
    .worksheet-box {
      margin: 6mm 0;
      background: #FBF9F5;
      border: 1.2pt dashed #3D5A47;
      border-radius: 8px;
      padding: 5mm 6mm;
    }
    .worksheet-header {
      font-family: var(--font-sans), sans-serif;
      font-size: 11pt;
      font-weight: 700;
      color: #3D5A47;
      margin-bottom: 1.5mm;
    }
    .worksheet-inst {
      font-family: var(--font-sans), sans-serif;
      font-size: 9.5pt;
      color: #57534E;
      margin: 0 0 4mm 0;
    }
    .prompt-item { margin-bottom: 4mm; }
    .prompt-q {
      font-family: var(--font-sans), sans-serif;
      font-size: 9.8pt;
      font-weight: 700;
      margin-bottom: 2mm;
    }
    .write-line {
      height: 8mm;
      border-bottom: 0.7pt solid #A8A29E;
    }
    .workbook-kicker {
      font-family: var(--font-sans), sans-serif;
      font-size: 9.5pt;
      font-weight: 700;
      color: #78350F;
      letter-spacing: 0.04em;
      padding-bottom: 2.5mm;
      border-bottom: 1.2pt solid #B89146;
      margin-bottom: 5mm;
    }
    .self-check-box {
      margin: 5mm 0;
      background: #F7EEDB;
      border: 1px solid #B89146;
      border-radius: 6px;
      padding: 4.5mm 5.5mm;
      font-family: var(--font-sans), sans-serif;
    }
    .sc-title {
      font-size: 10.5pt;
      font-weight: 700;
      color: #78350F;
      margin-bottom: 2mm;
    }
    .self-check-box ul {
      list-style: none;
      margin: 0;
      padding: 0;
      font-size: 9.5pt;
      line-height: 1.65;
    }
    .self-check-box li {
      margin-bottom: 1.8mm;
    }

    /* CASE STUDIES */
    .case-study-card {
      background: #FBF9F5;
      border: 1px solid #D6CEBE;
      border-top: 3pt solid #B89146;
      border-radius: 8px;
      padding: 5mm 6mm;
      margin: 5mm 0 6mm 0;
      font-family: var(--font-sans), sans-serif;
    }
    .cs-badge {
      font-size: 8.5pt;
      font-weight: 700;
      color: #9A3412;
      margin-bottom: 1.5mm;
    }
    .cs-title {
      font-family: var(--font-serif), serif;
      font-size: 13pt;
      margin: 0 0 1.5mm 0;
      color: #1C1917;
    }
    .cs-meta {
      font-size: 9.2pt;
      color: #57534E;
      margin-bottom: 3.5mm;
    }
    .cs-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2.5mm 5mm;
      font-size: 9.2pt;
      line-height: 1.55;
      margin-bottom: 4mm;
    }
    .cs-metrics {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 3mm;
      margin-bottom: 4mm;
    }
    .cs-metric {
      background: #FFFFFF;
      border: 1px solid #D6CEBE;
      border-radius: 5px;
      padding: 2.5mm 3mm;
    }
    .cs-metric span { display: block; font-size: 8.2pt; color: #57534E; }
    .cs-metric strong { font-size: 9.5pt; color: #1C1917; }
    .cs-net { background: #E3EBE5; border-color: #3D5A47; }
    .cs-net strong { color: #3D5A47; }
    .cs-cols {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4mm;
      font-size: 9pt;
    }
    .cs-sub { font-weight: 700; color: #3D5A47; margin-bottom: 1mm; }
    .cs-cols ul { margin: 0; padding-left: 4mm; line-height: 1.55; }

    /* CHAPTER SUMMARY */
    .chapter-summary {
      margin-top: 6mm;
      background: #E3EBE5;
      border: 1px solid #3D5A47;
      border-radius: 6px;
      padding: 4.5mm 6mm;
      font-family: var(--font-sans), sans-serif;
    }
    .summary-label {
      font-size: 10pt;
      font-weight: 700;
      color: #3D5A47;
      margin-bottom: 1.5mm;
    }
    .chapter-summary p {
      margin: 0;
      font-size: 9.8pt;
      line-height: 1.65;
    }

    /* TEMPLATES */
    .template-page {
      font-family: var(--font-sans), sans-serif;
    }
    .tpl-kicker {
      font-size: 9.5pt;
      font-weight: 700;
      color: #78350F;
      margin-bottom: 2mm;
    }
    .tpl-title {
      font-family: var(--font-serif), serif;
      font-size: 17pt;
      color: #3D5A47;
      margin: 0 0 2.5mm 0;
      padding-bottom: 2.5mm;
      border-bottom: 1.2pt solid #B89146;
    }
    .tpl-note {
      font-size: 10pt;
      color: #57534E;
      margin: 0 0 5mm 0;
    }
    .tpl-checklist, .tpl-fields {
      background: #FBF9F5;
      border: 1px solid #D6CEBE;
      border-radius: 8px;
      padding: 5mm 6mm;
      margin-bottom: 5mm;
    }
    .chk-row, .field-row {
      padding: 2.8mm 0;
      border-bottom: 0.6pt dashed #D6CEBE;
      font-size: 10.2pt;
      line-height: 1.6;
    }
    .chk-row:last-child, .field-row:last-child { border-bottom: none; }
    .script-card {
      background: #FBF9F5;
      border: 1px solid #D6CEBE;
      border-radius: 6px;
      padding: 4mm 5mm;
      margin-bottom: 4mm;
    }
    .script-title { font-weight: 700; color: #3D5A47; font-size: 10.2pt; margin-bottom: 1.5mm; }
    .script-body { margin: 0; font-size: 9.8pt; line-height: 1.65; }
    .tpl-footer-note {
      margin-top: 6mm;
      font-size: 9pt;
      color: #78350F;
      border-top: 0.6pt solid #D6CEBE;
      padding-top: 2.5mm;
    }

    /* REFERENCES */
    .ref-item {
      background: #FBF9F5;
      border: 1px solid #D6CEBE;
      border-radius: 6px;
      padding: 4mm 5mm;
      margin-bottom: 3.5mm;
      font-family: var(--font-sans), sans-serif;
    }
    .ref-cat { font-size: 8.5pt; font-weight: 700; color: #78350F; }
    .ref-title { font-size: 10.2pt; font-weight: 700; color: #1C1917; margin: 1mm 0; }
    .ref-org { font-size: 9.2pt; color: #57534E; }
    .ref-url { font-size: 9pt; color: #3D5A47; text-decoration: underline; word-break: break-all; }
    .ref-note { font-size: 9.2pt; margin-top: 1.5mm; color: #292524; }
  </style>
</head>
<body>

  <!-- COVER PAGE -->
  <section class="cover-page">
    <div class="cover-photo-wrap">
      <img src="${coverImage}" alt="${IS_EN ? 'Ladies Massage & Wellness Business Guide' : 'प्रीमियम महिला मसाज एवं वेलनेस गाइड'}" />
      <div class="cover-scrim"></div>
      <div class="cover-top-badge">
        <span>${IS_EN ? 'COMMERCIAL ENGLISH BUSINESS E-BOOK' : 'व्यावसायिक हिंदी ई-बुक गाइड'}</span>
        <span>${IS_EN ? `${esc(EBOOK_DATA.meta.researchDate)} Edition` : `${esc(EBOOK_DATA.meta.researchDate)} संस्करण`}</span>
      </div>
    </div>
    <div class="cover-content">
      <div>
        <div class="cover-kicker">${
          IS_EN
            ? "WOMEN'S ENTREPRENEURSHIP & WELLNESS HANDBOOK • 21 CHAPTERS + 15 TEMPLATES"
            : 'महिला उद्यमिता एवं वेलनेस बिज़नेस हैंडबुक • 21 अध्याय + 15 टेम्पलेट्स'
        }</div>
        <h1 class="cover-title">${esc(EBOOK_DATA.meta.title)}</h1>
        <div class="cover-gold-line"></div>
        <p class="cover-subtitle">${esc(EBOOK_DATA.meta.subtitle)}</p>
      </div>
      <div class="cover-bottom-bar">
        <span>${
          IS_EN
            ? '6 Parts • 21 Detailed Chapters • 15 Customizable Templates'
            : '6 भाग • 21 विस्तृत अध्याय • 15 कस्टमाइज़ेबल संसाधन'
        }</span>
        <span>${IS_EN ? 'Verified Indian Data & Legal Guide' : 'सत्यापित भारतीय डेटा व कानूनी गाइड'}</span>
      </div>
    </div>
  </section>

  <!-- COPYRIGHT & DISCLAIMER -->
  <section class="page-break" id="disclaimer">
    <h1 class="section-h1">${
      IS_EN
        ? 'Publication Notice, Research Methodology & Important Disclaimers'
        : 'प्रकाशन सूचना, अनुसंधान पद्धति एवं महत्वपूर्ण अस्वीकरण'
    }</h1>
    <div class="front-box">
      <p class="body-para"><strong>${IS_EN ? 'Book Title:' : 'पुस्तक शीर्षक:'}</strong> ${esc(EBOOK_DATA.meta.title)}</p>
      <p class="body-para"><strong>${IS_EN ? 'Edition & Research Date:' : 'संस्करण व अनुसंधान तिथि:'}</strong> ${esc(EBOOK_DATA.meta.edition)}</p>
      <p class="body-para"><strong>${IS_EN ? 'Intended Readership:' : 'लक्षित पाठक वर्ग:'}</strong> ${
        IS_EN
          ? 'Indian homemakers, women seeking dignified self-employment, beauticians transitioning into bodywork, aspiring women entrepreneurs, and solo studio founders.'
          : 'भारतीय गृहिणियां, स्वरोजगार चाहने वाली महिलाएं, ब्यूटीशियन, महिला वेलनेस उद्यमी और छोटे स्पा स्टूडियो संचालिकाएं।'
      }</p>
      <p class="body-para" style="margin-bottom:0;"><strong>${IS_EN ? 'Fact-Checking Standard:' : 'तथ्य-जांच मानक:'}</strong> ${
        IS_EN
          ? 'All government registration rules (Udyam, GST SAC 999729, B&WSSC, PMMY), industry benchmarks, and Indian equipment prices cited in this edition are verified against official Government of India portals and December 2026 market data. Wherever financial projections or case profiles are illustrative, they are explicitly marked as hypothetical scenarios.'
          : 'इस पुस्तक में दिए गए सभी सरकारी पंजीकरण नियम (Udyam, GST, B&WSSC, PMMY), उद्योग आंकड़े और उपकरण मूल्य भारत सरकार के आधिकारिक पोर्टलों तथा दिसंबर 2026 के उपलब्ध बाजार अनुसंधान पर आधारित हैं। जहां भी अनुमानित उदाहरण दिए गए हैं, वहां उन्हें स्पष्ट रूप से अनुमान या काल्पनिक परिदृश्य के रूप में चिह्नित किया गया है।'
      }</p>
    </div>
    ${EBOOK_DATA.disclaimer
      .map(
        (d) => `
      <div class="disclaimer-card avoid-break">
        <h3>${esc(d.title)}</h3>
        <p>${esc(d.body)}</p>
      </div>
    `
      )
      .join('')}
  </section>

  <!-- CLICKABLE TABLE OF CONTENTS -->
  <section class="page-break" id="toc">
    <h1 class="section-h1">${IS_EN ? 'Table of Contents (Clickable Navigation)' : 'विषय-सूची (क्लिकेबल Table of Contents)'}</h1>
    <p class="tpl-note">${
      IS_EN
        ? 'In the digital PDF, click any chapter or resource below to jump straight to that page:'
        : 'डिजिटल PDF में किसी भी अध्याय या संसाधन पर क्लिक करके सीधे उस पृष्ठ पर जाएं:'
    }</p>
    <div class="toc-extra-links" style="margin-top:0; margin-bottom:4mm;">
      <a href="#disclaimer">• ${IS_EN ? 'Publication Notice & Important Disclaimers' : 'प्रकाशन सूचना एवं महत्वपूर्ण अस्वीकरण (Disclaimer)'}</a>
      <a href="#intro">• ${IS_EN ? "Introduction: The Women's Wellness Opportunity & How to Use This Guide" : 'प्रस्तावना: महिला वेलनेस क्रांति और पुस्तक उपयोग गाइड'}</a>
    </div>
    ${tocPartsHtml}
    <div class="toc-part">
      <div class="toc-part-head">
        <a href="#templates-hub">${IS_EN ? 'APPENDIX: 15 Ready-to-Use Business Templates & Forms' : 'परिशिष्ट: 15 प्रीमियम बिज़नेस संसाधन एवं टेम्पलेट्स'}</a>
        <span>${IS_EN ? 'Print & Customize Toolkit' : 'APPENDIX: Ready-to-Use Templates & Checklists'}</span>
      </div>
      <ul class="toc-chaps">
        ${EBOOK_DATA.templates
          .map(
            (t) => `
          <li>
            <a href="#${esc(t.id)}">
              <span class="toc-num">${IS_EN ? `Template ${String(t.number).padStart(2, '0')}` : `संसाधन ${String(t.number).padStart(2, '0')}`}</span>
              <span class="toc-name">${esc(t.title.replace(/^\d+\.\s*/, ''))}</span>
            </a>
          </li>
        `
          )
          .join('')}
      </ul>
    </div>
    <div class="toc-extra-links">
      <a href="#conclusion">• ${IS_EN ? 'Conclusion & Immediate Next Steps' : 'निष्कर्ष एवं अगले कदम'}</a>
      <a href="#references">• ${IS_EN ? 'Verified Sources & Official Reference Links' : 'सत्यापित स्रोत एवं संदर्भ लिंक (References & Official Links)'}</a>
    </div>
  </section>

  <!-- INTRODUCTION -->
  <section class="page-break" id="intro">
    <h1 class="section-h1">${IS_EN ? 'Introduction' : 'प्रस्तावना (Introduction)'}</h1>
    ${EBOOK_DATA.introduction
      .map(
        (sec) => `
      <h3 class="subhead">${esc(sec.heading)}</h3>
      ${sec.paragraphs.map((p) => `<p class="body-para">${esc(p)}</p>`).join('')}
    `
      )
      .join('')}
    <div class="callout callout-tip avoid-break">
      <div class="callout-title">${IS_EN ? 'What Makes This Handbook Practical?' : 'पुस्तक के भीतर क्या विशेष है?'}</div>
      <p>${
        IS_EN
          ? 'This e-book brings together 21 detailed chapters across 6 structured parts, 13 editorial photographs, floor-plan & massage stroke diagrams, 5 realistic illustrative case studies, a day-by-day 30-day action plan, self-check workbooks, and 15 print-ready templates.'
          : 'इस ई-बुक में 6 भागों के अंतर्गत 21 विस्तृत अध्याय, 41+ संपादकीय चित्र, फ्लोर प्लान व तकनीकी आरेख, 5 यथार्थवादी काल्पनिक केस स्टडीज, 30-दिवसीय दैनिक कार्ययोजना, व्यावहारिक अभ्यास और 15 प्रिंट-रेडी टेम्पलेट्स शामिल हैं।'
      }</p>
    </div>
  </section>

  <!-- ALL 6 PARTS & 21 CHAPTERS -->
  ${bodyPartsHtml}

  <!-- TEMPLATES HUB OPENER -->
  <section class="part-opener page-break" id="templates-hub">
    <div class="part-frame">
      <div class="part-en">PREMIUM BUSINESS TOOLKIT · READY TO USE</div>
      <h1 class="part-hi">${IS_EN ? 'Appendix: 15 Ready-to-Use Business Templates & Forms' : 'परिशिष्ट: 15 प्रीमियम बिज़नेस संसाधन एवं टेम्पलेट्स'}</h1>
      <div class="gold-rule"></div>
      <p class="part-desc">${
        IS_EN
          ? 'Print or copy any of these 15 checklists, client intake & consent forms, pricing menus, WhatsApp scripts, and accounting ledgers and customize them with your brand name.'
          : 'नीचे दिए गए सभी 15 चेकलिस्ट, फॉर्म, प्राइसिंग शीट, व्हाट्सएप स्क्रिप्ट और बहीखाता टेम्पलेट्स को प्रिंट करें या अपने ब्रांड के अनुसार उपयोग करें।'
      }</p>
      <div class="part-chap-list">
        <div class="pcl-label">${IS_EN ? 'Included Resources' : 'शामिल संसाधनों की सूची'}</div>
        ${EBOOK_DATA.templates
          .map((t) => `<a href="#${esc(t.id)}" class="pcl-item">${esc(t.title)}</a>`)
          .join('')}
      </div>
    </div>
  </section>

  ${EBOOK_DATA.templates.map(renderTemplate).join('\n')}

  <!-- CONCLUSION -->
  <section class="page-break" id="conclusion">
    <h1 class="section-h1">${IS_EN ? 'Conclusion' : 'निष्कर्ष (Conclusion)'}</h1>
    ${EBOOK_DATA.conclusion
      .map(
        (sec) => `
      <h3 class="subhead">${esc(sec.heading)}</h3>
      ${sec.paragraphs.map((p) => `<p class="body-para">${esc(p)}</p>`).join('')}
    `
      )
      .join('')}
  </section>

  <!-- VERIFIED REFERENCES -->
  <section class="page-break" id="references">
    <h1 class="section-h1">${IS_EN ? 'Verified Sources & Official References' : 'संदर्भ एवं सत्यापित स्रोत (References & Official URLs)'}</h1>
    <p class="tpl-note">${
      IS_EN
        ? `Research updated: ${esc(EBOOK_DATA.meta.researchDate)}. All policies and market figures are cross-checked against the official government portals and industry sources listed below:`
        : `अनुसंधान अद्यतन तिथि: ${esc(EBOOK_DATA.meta.researchDate)}। सभी नीतियां व बाजार आंकड़े नीचे दिए गए आधिकारिक सरकारी पोर्टलों और प्रतिष्ठित शोध संस्थानों से सत्यापित हैं:`
    }</p>
    ${EBOOK_DATA.references
      .map(
        (r) => `
      <div class="ref-item avoid-break">
        <div class="ref-cat">[${r.id}] ${esc(r.category)}</div>
        <div class="ref-title">${esc(r.title)}</div>
        <div class="ref-org">${esc(r.organization)}</div>
        <a class="ref-url" href="${esc(r.url)}">${esc(r.url)}</a>
        <div class="ref-note">${esc(r.verifiedNote)}</div>
      </div>
    `
      )
      .join('')}
  </section>

</body>
</html>`;
}

const outDir = path.resolve(process.cwd(), '.playwright-cli');
fs.mkdirSync(outDir, { recursive: true });
const outHtmlPath = path.join(outDir, IS_EN ? 'ebook-print-en.html' : 'ebook-print.html');
fs.writeFileSync(outHtmlPath, generateHtml(), 'utf8');
console.log('Generated print HTML at:', outHtmlPath);
