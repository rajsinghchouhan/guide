import type { DiagramId } from '../../types/ebook';

export const diagramsPartBEn: Partial<Record<DiagramId, () => string>> = {
  'legal-compliance-roadmap': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="India Legal and Regulatory Compliance Roadmap">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Legal &amp; Government Compliance Roadmap (India — Verify by State/City)</text>
      ${[
        ['1. Skill Cert.', 'B&amp;WSSC (NSQF)', 'Level 3 / 4 Diploma', '#E3EBE5', '#3D5A47'],
        ['2. Udyam Reg.', 'udyamregistration', '.gov.in (Free MSME)', '#F7EEDB', '#B89146'],
        ['3. Shops / Trade', 'State Labour &amp;', 'Municipal Health', '#E3EBE5', '#3D5A47'],
        ['4. Police &amp; KYC', 'Staff Verification &amp;', 'Client ID Logs', '#F7EEDB', '#B89146'],
        ['5. GST &amp; Cover', 'Above ₹20L Limit', '5% GST (SAC 999729)', '#F3EFE7', '#57534E'],
      ]
        .map(
          ([t, l1, l2, bg, st], idx) => `
        <rect x="${26 + idx * 144}" y="58" width="130" height="142" rx="10" fill="${bg}" stroke="${st}"/>
        <text x="${91 + idx * 144}" y="88" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">${t}</text>
        <line x1="${40 + idx * 144}" y1="100" x2="${142 + idx * 144}" y2="100" stroke="${st}" stroke-opacity="0.35"/>
        <text x="${91 + idx * 144}" y="128" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#1C1917">${l1}</text>
        <text x="${91 + idx * 144}" y="148" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#1C1917">${l2}</text>
        <text x="${91 + idx * 144}" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="${st}">STEP 0${idx + 1}</text>
      `
        )
        .join('')}
      <text x="32" y="228" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#9A3412">*Note: Municipal trade licenses &amp; Shops Act fees differ across Indian cities (MCD, BMC, BBMP, GCC).</text>
    </svg>
  `,

  'gst-threshold-decision': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GST Registration Threshold and Rate Decision Chart">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">GST Threshold &amp; Service Rate Guide (gst.gov.in — SAC Code 999729)</text>
      <rect x="32" y="56" width="230" height="164" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="147" y="84" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#3D5A47">Annual Turnover Check</text>
      <text x="48" y="114" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Standard States: ₹20 Lakh/yr</text>
      <text x="48" y="138" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Special States: ₹10 Lakh/yr</text>
      <text x="48" y="162" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">  (Manipur, Mizoram,</text>
      <text x="48" y="180" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">  Nagaland, Tripura, etc.)</text>

      <rect x="284" y="56" width="210" height="164" rx="10" fill="#F3EFE7" stroke="#57534E"/>
      <text x="389" y="84" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#1C1917">Below Threshold</text>
      <text x="300" y="116" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">✓ GST registration generally</text>
      <text x="300" y="136" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">  NOT mandatory.</text>
      <text x="300" y="168" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">• PAN, bank account &amp;</text>
      <text x="300" y="186" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">  Udyam Cert. sufficient</text>

      <rect x="516" y="56" width="212" height="164" rx="10" fill="#F7EEDB" stroke="#B89146"/>
      <text x="622" y="84" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#78350F">Above Threshold</text>
      <text x="532" y="116" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">• Service GST Rate: 5%</text>
      <text x="532" y="136" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">  (2.5% CGST + 2.5% SGST)</text>
      <text x="532" y="162" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#9A3412">• Without ITC (Input Credit)</text>
      <text x="532" y="186" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">• Retail goods use product HSN</text>
    </svg>
  `,

  'pricing-pyramid': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Service Pricing Architecture Pyramid">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Service Pricing Architecture Pyramid — Tiers for Every Budget</text>
      <polygon points="295,56 465,56 500,102 260,102" fill="#3D5A47"/>
      <text x="380" y="84" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#FFF">VIP Passes (₹4,200 – ₹8,000)</text>
      <polygon points="255,108 505,108 550,154 210,154" fill="#B89146"/>
      <text x="380" y="136" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#FFF">Signature Combos 85–90m (₹1,699 – ₹2,499)</text>
      <polygon points="205,160 555,160 600,206 160,206" fill="#7D9B84"/>
      <text x="380" y="188" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#FFF">Core 60-Min Swedish &amp; Aroma Sessions (₹1,199 – ₹1,799)</text>
      <polygon points="155,212 605,212 650,258 110,258" fill="#57534E"/>
      <text x="380" y="240" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#FFF">Entry / Add-On Care: Head, Foot &amp; Shoulder 20–35m (₹399 – ₹699)</text>
    </svg>
  `,

  'hourly-cost-formula': () => `
    <svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Per-Session Costing and Profit Margin Formula">
      <rect width="760" height="220" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">4-Part Cost-Plus Service Pricing Formula (Margin Protection)</text>
      ${[
        ['Direct Supplies', 'Oil, sheet, tissues', '₹90 – ₹140', '#E3EBE5', '#3D5A47'],
        ['Fixed Overhead', 'Rent, power, laundry', '₹80 – ₹220', '#F7EEDB', '#B89146'],
        ['Skilled Time', '60m care + 20m prep', '₹450 – ₹700', '#E3EBE5', '#3D5A47'],
        ['Growth Margin', 'Reinvest &amp; savings', '₹350 – ₹600', '#F7EEDB', '#B89146'],
      ]
        .map(
          ([t, s, v, bg, st], i) => `
        <rect x="${32 + i * 178}" y="60" width="158" height="126" rx="10" fill="${bg}" stroke="${st}"/>
        <text x="${111 + i * 178}" y="88" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" font-weight="700" fill="#1C1917">${t}</text>
        <text x="${111 + i * 178}" y="116" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">${s}</text>
        <text x="${111 + i * 178}" y="156" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="${st}">${v}</text>
      `
        )
        .join('')}
      <text x="380" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">Balanced Example Tariff = ₹970 to ₹1,660 per 60-Minute Session</text>
    </svg>
  `,

  'daily-5000-scenarios': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three Scenarios for ₹5,000 Daily Gross Revenue Target">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">3 Practical Paths to ₹5,000 Daily Gross Revenue (Target Scenario)</text>
      ${[
        ['Scenario 1: Volume Mix', '5 Clients/Day × ₹1,000', 'Avg Service: 45–60 min', 'Total Hours: ~5.5 hrs/day', '₹5,000/day', '#E3EBE5', '#3D5A47'],
        ['Scenario 2: Balanced Mix', '4 Clients/Day × ₹1,250', 'Avg Service: 60m + Add-on', 'Total Hours: ~5.0 hrs/day', '₹5,000/day', '#F7EEDB', '#B89146'],
        ['Scenario 3: Luxury Focus', '3 Clients/Day × ₹1,700', 'Avg Service: 75–90m Aroma', 'Total Hours: ~4.5 hrs/day', '₹5,100/day', '#E3EBE5', '#3D5A47'],
      ]
        .map(
          ([h, m, s1, s2, res, bg, st], i) => `
        <rect x="${32 + i * 238}" y="58" width="220" height="184" rx="10" fill="${bg}" stroke="${st}"/>
        <text x="${142 + i * 238}" y="86" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="${st}">${h}</text>
        <text x="${142 + i * 238}" y="118" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#1C1917">${m}</text>
        <text x="${142 + i * 238}" y="144" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">${s1}</text>
        <text x="${142 + i * 238}" y="166" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">${s2}</text>
        <rect x="${62 + i * 238}" y="190" width="160" height="34" rx="6" fill="${st}"/>
        <text x="${142 + i * 238}" y="212" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF">${res}</text>
      `
        )
        .join('')}
      <text x="32" y="264" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#9A3412">*Disclaimer: ₹5,000/day is an illustrative mature-practice gross revenue target, never guaranteed income.</text>
    </svg>
  `,

  'monthly-profit-waterfall': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Realistic Monthly Profit Waterfall">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15" font-weight="700" fill="#1C1917">Realistic Monthly Net Profit Waterfall (With 75% Slow-Day Occupancy)</text>
      <rect x="64" y="68" width="96" height="162" rx="6" fill="#3D5A47"/><text x="112" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#1C1917">₹1,30,000</text><text x="112" y="248" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#1C1917">Ideal Gross (26d)</text>
      <rect x="200" y="109" width="96" height="121" rx="6" fill="#7D9B84"/><text x="248" y="101" text-anchor="middle" font-size="12" font-weight="700" fill="#1C1917">₹97,500</text><text x="248" y="248" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#1C1917">At 75% Occupancy</text>
      <rect x="336" y="206" width="96" height="24" rx="6" fill="#9A3412"/><text x="384" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#9A3412">-₹8,580</text><text x="384" y="248" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#1C1917">Oils &amp; Supplies</text>
      <rect x="472" y="210" width="96" height="20" rx="6" fill="#B89146"/><text x="520" y="202" text-anchor="middle" font-size="12" font-weight="700" fill="#78350F">-₹7,000</text><text x="520" y="248" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#1C1917">Power/Laundry/Ads</text>
      <rect x="608" y="128" width="96" height="102" rx="6" fill="#3D5A47" stroke="#B89146" stroke-width="2"/><text x="656" y="120" text-anchor="middle" font-size="12.5" font-weight="700" fill="#3D5A47">₹81,920</text><text x="656" y="248" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" font-weight="700" fill="#3D5A47">Realistic Net Profit</text>
    </svg>
  `,

  'breakeven-roi-curves': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Break-Even Payback Comparison Across 5 Investment Tiers">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Estimated Break-Even Payback Period Across 5 Startup Tiers</text>
      ${[
        ['₹5,000 (Micro Starter)', '10–15 Days (< 1 Month)', 45, '#3D5A47'],
        ['₹10,000 (Home Basic)', '15–25 Days (< 1 Month)', 68, '#3D5A47'],
        ['₹25,000 (Pro Home)', '1 – 1.5 Months (20–25 sessions)', 105, '#B89146'],
        ['₹50,000 (Premium Room)', '2 – 3 Months (w/ ramp-up)', 175, '#B89146'],
        ['₹1,00,000 (Small Studio)', '4 – 6 Months (rent + payroll)', 290, '#57534E'],
      ]
        .map(
          ([label, val, w, color], i) => `
        <text x="32" y="${78 + i * 38}" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">${label}</text>
        <rect x="215" y="${62 + i * 38}" width="310" height="22" rx="4" fill="#F3EFE7"/>
        <rect x="215" y="${62 + i * 38}" width="${w}" height="22" rx="4" fill="${color}"/>
        <text x="538" y="${78 + i * 38}" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#1C1917">${val}</text>
      `
        )
        .join('')}
      <text x="32" y="260" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#57534E">*Note: Actual payback speed depends on local acquisition pace and repeat bookings.</text>
    </svg>
  `,

  'first-10-clients-wheel': () => `
    <svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="6 Proven Sources for Your First 10 Clients">
      <rect width="760" height="270" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">6 Proven Channels to Win Your First 10 Female Clients (Low Ad Spend)</text>
      <circle cx="380" cy="150" r="52" fill="#3D5A47"/>
      <text x="380" y="146" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#FFF">First 10</text>
      <text x="380" y="165" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#FFF">Clients</text>
      ${[
        [40, 64, '1. Friends &amp; Neighbours', 'Trial privilege + feedback (3 clients)'],
        [40, 134, '2. Society Ladies Groups', 'MyGate / RWA &amp; kitty clubs (2 clients)'],
        [40, 204, '3. WhatsApp Status', 'Digital PDF menu updates (2 clients)'],
        [506, 64, '4. Google Maps Profile', 'Local "Ladies Spa" search (1 client)'],
        [506, 134, '5. Parlour &amp; Gym Tie-Ups', 'Referral credit exchange (1 client)'],
        [506, 204, '6. Bring-a-Friend Offer', '₹200 off for both (1+ clients)'],
      ]
        .map(
          ([x, y, t, s]) => `
        <rect x="${x}" y="${y}" width="214" height="52" rx="8" fill="#F3EFE7" stroke="#B89146"/>
        <text x="${Number(x) + 12}" y="${Number(y) + 22}" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#3D5A47">${t}</text>
        <text x="${Number(x) + 12}" y="${Number(y) + 40}" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#1C1917">${s}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'google-whatsapp-funnel': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Digital Marketing and Booking Funnel">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Digital Discovery-to-Repeat Booking Funnel</text>
      ${[
        ['1. Discovery', 'Reels &amp; Google Maps', 200, '#3D5A47'],
        ['2. Inquiry', 'WhatsApp Catalog Tap', 175, '#7D9B84'],
        ['3. Trust', 'Reviews &amp; Clean Photos', 150, '#B89146'],
        ['4. First Visit', 'Calm Intro Experience', 125, '#78350F'],
        ['5. Package', 'Pass &amp; Friend Referral', 100, '#1C1917'],
      ]
        .map(
          ([t, s, h, c], i) => `
        <rect x="${32 + i * 142}" y="${145 - Number(h) / 2}" width="128" height="${h}" rx="8" fill="${c}"/>
        <text x="${96 + i * 142}" y="138" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#FFF">${t}</text>
        <text x="${96 + i * 142}" y="158" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="9.5" fill="#FBF9F5">${s}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'social-media-content-pillars': () => `
    <svg viewBox="0 0 760 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four Ethical Social Media Content Pillars">
      <rect width="760" height="260" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">4 Ethical Social Media Content Pillars (Zero Misleading Claims)</text>
      ${[
        ['1. Education (40%)', 'Neck stretch tips,', 'picking pure oils,', 'better sleep habits', '#E3EBE5', '#3D5A47'],
        ['2. Hygiene (25%)', 'Towel steaming,', 'sanitizing beds,', 'calm lamp tour', '#F7EEDB', '#B89146'],
        ['3. Proof (20%)', 'Opt-in reviews,', 'training diplomas,', 'prep clips', '#E3EBE5', '#3D5A47'],
        ['4. Offers (15%)', 'Weekend slots,', 'festive bundles,', 'WhatsApp CTA', '#F3EFE7', '#57534E'],
      ]
        .map(
          ([t, l1, l2, l3, bg, st], i) => `
        <rect x="${32 + i * 178}" y="58" width="162" height="156" rx="10" fill="${bg}" stroke="${st}"/>
        <text x="${113 + i * 178}" y="88" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" font-weight="700" fill="${st}">${t}</text>
        <text x="${46 + i * 178}" y="122" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">${l1}</text>
        <text x="${46 + i * 178}" y="144" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">${l2}</text>
        <text x="${46 + i * 178}" y="166" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">${l3}</text>
      `
        )
        .join('')}
      <text x="32" y="240" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#9A3412">*Ethics Rule: Never claim medical "cures" or fake Before-After photos; always obtain written consent for reviews.</text>
    </svg>
  `,

  'instagram-reels-structure': () => `
    <svg viewBox="0 0 760 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="20-Second Instagram Reel Script Formula">
      <rect width="760" height="230" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">20-Second Faceless Instagram Reel Formula (Client Magnet)</text>
      ${[
        ['0–3 Sec: Hook', '"Stiff neck &amp; heavy', 'shoulders after desk work?"', '#3D5A47'],
        ['3–14 Sec: Value Shot', 'Show crisp towels, warm', 'oil pour &amp; diffuser mist', '#B89146'],
        ['14–20 Sec: Clear CTA', '"Ladies-Only Home Spa —', 'DM or WhatsApp to book"', '#57534E'],
      ]
        .map(
          ([t, l1, l2, c], i) => `
        <rect x="${32 + i * 238}" y="60" width="220" height="140" rx="10" fill="#F3EFE7" stroke="${c}" stroke-width="1.5"/>
        <rect x="${32 + i * 238}" y="60" width="220" height="36" rx="10" fill="${c}"/>
        <text x="${142 + i * 238}" y="83" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" font-weight="700" fill="#FFF">${t}</text>
        <text x="${48 + i * 238}" y="128" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">${l1}</text>
        <text x="${48 + i * 238}" y="150" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">${l2}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'brand-identity-board': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Women's Wellness Brand Mood Board">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Premium Women's Wellness Brand Mood Board</text>
      <rect x="32" y="58" width="330" height="164" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="50" y="84" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#3D5A47">Calming Spa Palette</text>
      <rect x="50" y="102" width="58" height="58" rx="8" fill="#FBF9F5" stroke="#D6CEBE"/><text x="79" y="178" text-anchor="middle" font-size="9.5" fill="#57534E">Cream #FBF9F5</text>
      <rect x="122" y="102" width="58" height="58" rx="8" fill="#3D5A47"/><text x="151" y="178" text-anchor="middle" font-size="9.5" fill="#57534E">Sage #3D5A47</text>
      <rect x="194" y="102" width="58" height="58" rx="8" fill="#B89146"/><text x="223" y="178" text-anchor="middle" font-size="9.5" fill="#57534E">Gold #B89146</text>
      <rect x="266" y="102" width="58" height="58" rx="8" fill="#1C1917"/><text x="295" y="178" text-anchor="middle" font-size="9.5" fill="#57534E">Ink #1C1917</text>

      <rect x="386" y="58" width="342" height="164" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="406" y="84" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#3D5A47">Brand Touchpoints Checklist</text>
      <text x="406" y="112" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Serene name (e.g., Sukoon Ladies Wellness)</text>
      <text x="406" y="136" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Minimal emblem (lotus, leaf, gentle hands)</text>
      <text x="406" y="160" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Clean WhatsApp PDF Service Menu</text>
      <text x="406" y="184" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Sage uniform apron &amp; printed consent cards</text>
    </svg>
  `,

  'customer-journey-touchpoints': () => `
    <svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="6 Client Journey Touchpoints">
      <rect width="760" height="220" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Client Experience Journey (6 Touchpoints to Repeat Loyalty)</text>
      ${[
        ['1. Fast Reply', 'Under 15 mins'],
        ['2. Reminder', '3 hrs pre-slot'],
        ['3. First Look', 'Scent &amp; spotless'],
        ['4. Care Check', 'Pressure &amp; warmth'],
        ['5. Care Note', '24 hrs post-visit'],
        ['6. Re-Book', 'Day-15 nudge'],
      ]
        .map(
          ([t, s], i) => `
        <rect x="${26 + i * 119}" y="68" width="108" height="114" rx="8" fill="${i % 2 === 0 ? '#E3EBE5' : '#F7EEDB'}" stroke="${i % 2 === 0 ? '#3D5A47' : '#B89146'}"/>
        <text x="${80 + i * 119}" y="102" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#1C1917">${t}</text>
        <text x="${80 + i * 119}" y="136" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#57534E">${s}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'client-retention-flywheel': () => `
    <svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Client Retention and Referral Flywheel">
      <rect width="760" height="240" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">The Retention Flywheel — How 1 Delighted Client Brings 3 New Ones</text>
      <circle cx="170" cy="136" r="66" fill="#E3EBE5" stroke="#3D5A47" stroke-width="2"/>
      <text x="170" y="130" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" font-weight="700" fill="#3D5A47">Serene</text>
      <text x="170" y="148" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" font-weight="700" fill="#3D5A47">First Visit</text>
      <rect x="280" y="64" width="445" height="150" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="300" y="92" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" font-weight="700" fill="#1C1917">4 Proven Retention Multipliers:</text>
      <text x="300" y="118" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Winning a cold stranger costs 5× more effort than retaining a client.</text>
      <text x="300" y="142" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• 4-Session Passes anchor clients steadily for 3–4 months.</text>
      <text x="300" y="166" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Gift a complimentary ₹200 head/foot treat on birthday weeks.</text>
      <text x="300" y="190" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#3D5A47" font-weight="700">• Regular repeaters build reliable ₹5,000/day target days.</text>
    </svg>
  `,

  'membership-ltv-comparison': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Single Booking vs Membership 6-Month Value">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Single Visits vs. Wellness Packages (6-Month Client Value)</text>
      <text x="32" y="94" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" fill="#1C1917">Walk-In Single Sessions (~1.5 visits / 6 mo)</text>
      <rect x="340" y="76" width="105" height="28" rx="4" fill="#57534E"/>
      <text x="456" y="95" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" font-weight="700" fill="#1C1917">₹1,800 (Erratic)</text>

      <text x="32" y="148" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" fill="#1C1917">4-Session Quarterly Pass (₹4,200 upfront)</text>
      <rect x="340" y="130" width="245" height="28" rx="4" fill="#B89146"/>
      <text x="596" y="149" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" font-weight="700" fill="#78350F">₹4,200+ (Upfront Cash)</text>

      <text x="32" y="202" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" fill="#1C1917">Me-Time Club Member (2 visits/mo × 6 mo)</text>
      <rect x="340" y="184" width="320" height="28" rx="4" fill="#3D5A47"/>
      <text x="670" y="203" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" font-weight="700" fill="#3D5A47">₹12,000+</text>
    </svg>
  `,

  'case-study-income-comparison': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="5 Hypothetical Case Studies Monthly Net Profit Comparison">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">5 Hypothetical Case Studies: Capital vs. Est. Monthly Net Profit</text>
      ${[
        ['Case 1: Homemaker (₹5K)', 'Net: ~₹19,500/mo', 110, '#7D9B84'],
        ['Case 2: Home Room (₹18K)', 'Net: ~₹46,000/mo', 195, '#3D5A47'],
        ['Case 3: 2-Rm Studio (₹85K)', 'Net: ~₹74,000/mo', 275, '#B89146'],
        ['Case 4: IG Reels (₹22K)', 'Net: ~₹58,500/mo', 235, '#3D5A47'],
        ['Case 5: 3-Staff Team (₹1.4L)', 'Net: ~₹1,18,000/mo', 345, '#1C1917'],
      ]
        .map(
          ([label, val, w, color], i) => `
        <text x="32" y="${78 + i * 38}" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">${label}</text>
        <rect x="235" y="${62 + i * 38}" width="360" height="22" rx="4" fill="#F3EFE7"/>
        <rect x="235" y="${62 + i * 38}" width="${w}" height="22" rx="4" fill="${color}"/>
        <text x="605" y="${78 + i * 38}" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">${val}</text>
      `
        )
        .join('')}
      <text x="32" y="260" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#9A3412">*Disclaimer: Educational hypothetical scenarios only — not verified real businesses or guaranteed earnings.</text>
    </svg>
  `,

  '30-day-roadmap-calendar': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="30-Day Weekly Growth Roadmap">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">30-Day Business Growth Plan — 4 Weekly Execution Phases</text>
      ${[
        ['Week 1 (Days 1–7)', 'Setup &amp; Soft Launch', 'Room, menu, Udyam,', 'first 3–5 trial clients', '#E3EBE5', '#3D5A47'],
        ['Week 2 (Days 8–14)', 'Digital Presence', 'Google Maps, 4 Reels,', 'first 10 paid clients', '#F7EEDB', '#B89146'],
        ['Week 3 (Days 15–21)', 'Tie-Ups &amp; Packs', 'Parlour/yoga tie-ups,', 'referral &amp; 4-pack pass', '#E3EBE5', '#3D5A47'],
        ['Week 4 (Days 22–30)', 'Audit &amp; Retention', 'P&amp;L close, Day-14', 'nudges &amp; Month-2 plan', '#F3EFE7', '#57534E'],
      ]
        .map(
          ([w, h, l1, l2, bg, st], i) => `
        <rect x="${28 + i * 178}" y="58" width="166" height="162" rx="10" fill="${bg}" stroke="${st}"/>
        <rect x="${28 + i * 178}" y="58" width="166" height="34" rx="10" fill="${st}"/>
        <text x="${111 + i * 178}" y="80" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#FFF">${w}</text>
        <text x="${111 + i * 178}" y="118" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" font-weight="700" fill="#1C1917">${h}</text>
        <text x="${111 + i * 178}" y="148" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">${l1}</text>
        <text x="${111 + i * 178}" y="168" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">${l2}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'common-mistakes-risk-matrix': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Common Startup Mistakes and Safeguards Matrix">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">High-Risk Startup Mistakes vs. Proven Operational Safeguards</text>
      <rect x="32" y="56" width="336" height="170" rx="10" fill="#FDEEE8" stroke="#9A3412"/>
      <text x="50" y="84" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#9A3412">High-Risk Pitfalls (Avoid Immediately)</text>
      <text x="50" y="112" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">1. Reusing sheets or towels between clients</text>
      <text x="50" y="136" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">2. Untrained prenatal or acute pain sessions</text>
      <text x="50" y="160" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">3. Desperation ₹250 full-body underpricing</text>
      <text x="50" y="184" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">4. Admitting unverified clients / mixing cash</text>

      <rect x="392" y="56" width="336" height="170" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="410" y="84" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#3D5A47">Durable Professional Safeguards</text>
      <text x="410" y="112" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">✓ Fresh sanitized linen &amp; disposable sheet</text>
      <text x="410" y="136" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">✓ B&amp;WSSC diploma + signed Informed Consent</text>
      <text x="410" y="160" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">✓ Cost-plus pricing preserving 40%+ margin</text>
      <text x="410" y="184" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">✓ Separate business UPI &amp; daily P&amp;L log</text>
    </svg>
  `,

  'scaling-org-chart': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Scaling from Solo Founder to Multi-Therapist Team">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Scaling Architecture: Solo Therapist to Multi-Therapist Brand</text>
      ${[
        ['Stage 1: Solo Founder', 'Months 1–4', 'Home room &amp; core care', '3–4 clients/day cap', '#E3EBE5', '#3D5A47'],
        ['Stage 2: +1 Therapist', 'Months 5–9', 'Certified female hire', '6–8 clients/day cap', '#F7EEDB', '#B89146'],
        ['Stage 3: Boutique Hub', 'Months 10–18', '2–3 rooms + front desk', '10–15 clients/day', '#E3EBE5', '#3D5A47'],
        ['Stage 4: Corporate/B2B', 'Year 2+', 'Office desks + Branch 2', 'Clubs &amp; oil retail', '#1C1917', '#1C1917'],
      ]
        .map(
          ([t, m, l1, l2, bg, st], i) => `
        <rect x="${26 + i * 178}" y="62" width="166" height="148" rx="10" fill="${i === 3 ? '#1C1917' : bg}" stroke="${st}"/>
        <text x="${109 + i * 178}" y="90" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="${i === 3 ? '#FFF' : st}">${t}</text>
        <text x="${109 + i * 178}" y="114" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" font-weight="700" fill="${i === 3 ? '#F7EEDB' : '#57534E'}">${m}</text>
        <text x="${109 + i * 178}" y="146" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="${i === 3 ? '#FFF' : '#1C1917'}">${l1}</text>
        <text x="${109 + i * 178}" y="168" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="${i === 3 ? '#FFF' : '#1C1917'}">${l2}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'corporate-wellness-model': () => `
    <svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Corporate Wellness, Bridal Packs and Retail Expansion">
      <rect width="760" height="220" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">3 High-Margin Growth Extensions: Corporate, Bridal &amp; Retail Oils</text>
      ${[
        ['Corporate Women\'s Desks', '15-min chair neck-shoulder', 'camps at IT &amp; bank offices'],
        ['Bridal &amp; Festive Spa', 'Pre-wedding relaxation &amp;', 'family group pass bundles'],
        ['Private-Label Oil Retail', 'Botanical almond &amp; sesame', 'oils in branded 100 ml jars'],
      ]
        .map(
          ([t, l1, l2], i) => `
        <rect x="${32 + i * 238}" y="60" width="220" height="128" rx="10" fill="#F3EFE7" stroke="#B89146"/>
        <text x="${142 + i * 238}" y="90" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" font-weight="700" fill="#3D5A47">${t}</text>
        <text x="${48 + i * 238}" y="124" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">${l1}</text>
        <text x="${48 + i * 238}" y="144" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">${l2}</text>
      `
        )
        .join('')}
    </svg>
  `,
};
