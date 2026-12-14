import type { DiagramId } from '../types/ebook';

export const diagramsPartB: Partial<Record<DiagramId, () => string>> = {
  'legal-compliance-roadmap': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="भारत में मसाज बिजनेस कानूनी पंजीकरण रोडमैप">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">कानूनी व सरकारी अनुपालन रोडमैप (भारत — शहर व राज्य के अनुसार सत्यापन करें)</text>
      ${[
        ['1. कौशल प्रमाणपत्र', 'B&WSSC (NSQF)', 'स्तर 3 / 4 सर्टिफिकेट', '#E3EBE5', '#3D5A47'],
        ['2. उध्यम रजिस्ट्रेशन', 'udyamregistration', '.gov.in (निःशुल्क MSME)', '#F7EEDB', '#B89146'],
        ['3. शॉप एक्ट / ट्रेड', 'राज्य श्रम विभाग व', 'नगर निगम हेल्थ लाइसेंस', '#E3EBE5', '#3D5A47'],
        ['4. पुलिस NOC व KYC', 'स्टाफ वेरिफिकेशन व', 'क्लाइंट ID रजिस्टर', '#F7EEDB', '#B89146'],
        ['5. GST व बीमा', '₹20L सीमा पार पर', '5% GST (SAC 999729)', '#F3EFE7', '#57534E'],
      ]
        .map(
          ([t, l1, l2, bg, st], idx) => `
        <rect x="${26 + idx * 144}" y="58" width="130" height="142" rx="10" fill="${bg}" stroke="${st}"/>
        <text x="${91 + idx * 144}" y="88" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#1C1917">${t}</text>
        <line x1="${40 + idx * 144}" y1="100" x2="${142 + idx * 144}" y2="100" stroke="${st}" stroke-opacity="0.35"/>
        <text x="${91 + idx * 144}" y="128" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#1C1917">${l1}</text>
        <text x="${91 + idx * 144}" y="148" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#1C1917">${l2}</text>
        <text x="${91 + idx * 144}" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="${st}">चरण 0${idx + 1}</text>
      `
        )
        .join('')}
      <text x="32" y="228" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#9A3412">*नोट: नगर निगम ट्रेड लाइसेंस व शॉप एक्ट के नियम प्रत्येक राज्य और शहर (MCD, BMC, GCC आदि) में भिन्न होते हैं।</text>
    </svg>
  `,

  'gst-threshold-decision': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GST पंजीकरण व दर निर्णय चार्ट">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">GST नियम निर्णय चार्ट (स्रोत: gst.gov.in — SAC Code 999729)</text>
      <rect x="32" y="56" width="230" height="164" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="147" y="84" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#3D5A47">वार्षिक टर्नओवर जांच</text>
      <text x="48" y="114" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• सामान्य राज्य: ₹20 लाख/वर्ष</text>
      <text x="48" y="138" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• विशेष श्रेणी राज्य: ₹10 लाख</text>
      <text x="48" y="162" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">  (मणिपुर, मिज़ोरम, नागालैंड,</text>
      <text x="48" y="180" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">  त्रिपुरा आदि)</text>

      <rect x="284" y="56" width="210" height="164" rx="10" fill="#F3EFE7" stroke="#57534E"/>
      <text x="389" y="84" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#1C1917">सीमा से कम होने पर</text>
      <text x="300" y="116" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">✓ सामान्यतः GST पंजीकरण</text>
      <text x="300" y="136" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">  अनिवार्य नहीं है।</text>
      <text x="300" y="168" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#57534E">• पैन कार्ड, बैंक खाता व</text>
      <text x="300" y="186" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#57534E">  उध्यम सर्टिफिकेट पर्याप्त</text>

      <rect x="516" y="56" width="212" height="164" rx="10" fill="#F7EEDB" stroke="#B89146"/>
      <text x="622" y="84" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#78350F">सीमा पार होने पर</text>
      <text x="532" y="116" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#1C1917">• सेवा GST दर: 5%</text>
      <text x="532" y="136" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">  (2.5% CGST + 2.5% SGST)</text>
      <text x="532" y="162" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#9A3412">• बिना ITC (Input Tax Credit)</text>
      <text x="532" y="186" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">• रिटेल प्रोडक्ट्स पर अलग HSN</text>
    </svg>
  `,

  'pricing-pyramid': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="सर्विस प्राइसिंग पिरामिड">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">सर्विस प्राइसिंग आर्किटेक्चर पिरामिड — हर बजट के ग्राहक के लिए स्तर</text>
      <!-- Tier 4 Top -->
      <polygon points="310,56 450,56 485,102 275,102" fill="#3D5A47"/>
      <text x="380" y="84" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#FFF">VIP मेंबरशिप (₹4,500–₹8,000)</text>
      <!-- Tier 3 -->
      <polygon points="270,108 490,108 535,154 225,154" fill="#B89146"/>
      <text x="380" y="136" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#FFF">सिग्नेचर कॉम्बो 90 मिनट (₹1,699 – ₹2,499)</text>
      <!-- Tier 2 -->
      <polygon points="220,160 540,160 585,206 175,206" fill="#7D9B84"/>
      <text x="380" y="188" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#FFF">कोर 60-मिनट स्वीडिश / अरोमा मसाज (₹1,199 – ₹1,799)</text>
      <!-- Tier 1 Base -->
      <polygon points="170,212 590,212 635,258 125,258" fill="#57534E"/>
      <text x="380" y="240" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#FFF">एंट्री / ऐड-ऑन सेवाएं: हेड, फुट व शोल्डर 20-30 मिनट (₹399 – ₹699)</text>
    </svg>
  `,

  'hourly-cost-formula': () => `
    <svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="प्रति सेशन लागत और मुनाफा फॉर्मूला">
      <rect width="760" height="220" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">सही कीमत तय करने का 4-भाग फॉर्मूला (बिना नुकसान के मुनाफा)</text>
      ${[
        ['डायरेक्ट सामग्री', 'तेल, शीट, टिश्यू', '₹90 – ₹140', '#E3EBE5', '#3D5A47'],
        ['फिक्स्ड ओवरहेड', 'बिजली, किराया, लॉन्ड्री', '₹80 – ₹220', '#F7EEDB', '#B89146'],
        ['आपका समय/कौशल', '60m सेवा + 20m तैयारी', '₹450 – ₹700', '#E3EBE5', '#3D5A47'],
        ['ग्रोथ व लाभ मार्जिन', 'पुनर्निवेश व बचत', '₹350 – ₹600', '#F7EEDB', '#B89146'],
      ]
        .map(
          ([t, s, v, bg, st], i) => `
        <rect x="${32 + i * 178}" y="60" width="158" height="126" rx="10" fill="${bg}" stroke="${st}"/>
        <text x="${111 + i * 178}" y="88" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" font-weight="700" fill="#1C1917">${t}</text>
        <text x="${111 + i * 178}" y="116" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#57534E">${s}</text>
        <text x="${111 + i * 178}" y="156" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="${st}">${v}</text>
      `
        )
        .join('')}
      <text x="380" y="206" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">न्यूनतम संतुलित मूल्य उदाहरण = ₹970 से ₹1,660 प्रति 60-मिनट सेशन</text>
    </svg>
  `,

  'daily-5000-scenarios': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="रोजाना ₹5,000 राजस्व लक्ष्य के 3 मॉडल">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">रोज़ाना ₹5,000 राजस्व लक्ष्य हासिल करने के 3 व्यावहारिक परिदृश्य (Scenario Target)</text>
      ${[
        ['परिदृश्य 1: वॉल्यूम मॉडल', '5 ग्राहक/दिन × ₹1,000', 'औसत सेवा: 45-60 मिनट', 'कुल समय: ~5.5 घंटे/दिन', '₹5,000/दिन', '#E3EBE5', '#3D5A47'],
        ['परिदृश्य 2: संतुलित मॉडल', '4 ग्राहक/दिन × ₹1,250', 'औसत सेवा: 60 मिनट + ऐड-ऑन', 'कुल समय: ~5 घंटे/दिन', '₹5,000/दिन', '#F7EEDB', '#B89146'],
        ['परिदृश्य 3: प्रीमियम मॉडल', '3 ग्राहक/दिन × ₹1,700', 'औसत सेवा: 75-90 मिनट अरोमा', 'कुल समय: ~4.5 घंटे/दिन', '₹5,100/दिन', '#E3EBE5', '#3D5A47'],
      ]
        .map(
          ([h, m, s1, s2, res, bg, st], i) => `
        <rect x="${32 + i * 238}" y="58" width="220" height="184" rx="10" fill="${bg}" stroke="${st}"/>
        <text x="${142 + i * 238}" y="86" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="${st}">${h}</text>
        <text x="${142 + i * 238}" y="118" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#1C1917">${m}</text>
        <text x="${142 + i * 238}" y="144" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#57534E">${s1}</text>
        <text x="${142 + i * 238}" y="166" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#57534E">${s2}</text>
        <rect x="${62 + i * 238}" y="190" width="160" height="34" rx="6" fill="${st}"/>
        <text x="${142 + i * 238}" y="212" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF">${res}</text>
      `
        )
        .join('')}
      <text x="32" y="264" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#9A3412">*अस्वीकरण: ₹5,000 प्रतिदिन एक संभावित व्यावसायिक लक्ष्य है, गारंटीकृत आय नहीं; धीमे दिनों में आय कम हो सकती है।</text>
    </svg>
  `,

  'monthly-profit-waterfall': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="मासिक राजस्व से शुद्ध मुनाफा वाटरफॉल चार्ट">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">यथार्थवादी मासिक मुनाफा गणना (75% ऑक्यूपेंसी धीमे दिनों के साथ — होम सेटअप उदाहरण)</text>
      <!-- Bars -->
      <rect x="64" y="68" width="96" height="162" rx="6" fill="#3D5A47"/><text x="112" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#1C1917">₹1,30,000</text><text x="112" y="248" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#1C1917">आदर्श ग्रॉस (26 दिन)</text>
      <rect x="200" y="109" width="96" height="121" rx="6" fill="#7D9B84"/><text x="248" y="101" text-anchor="middle" font-size="12" font-weight="700" fill="#1C1917">₹97,500</text><text x="248" y="248" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#1C1917">75% धीमे दिन सहित</text>
      <rect x="336" y="206" width="96" height="24" rx="6" fill="#9A3412"/><text x="384" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#9A3412">-₹8,580</text><text x="384" y="248" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#1C1917">तेल व कंज्यूमेबल</text>
      <rect x="472" y="210" width="96" height="20" rx="6" fill="#B89146"/><text x="520" y="202" text-anchor="middle" font-size="12" font-weight="700" fill="#78350F">-₹7,000</text><text x="520" y="248" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#1C1917">बिजली, लॉन्ड्री, ऐड</text>
      <rect x="608" y="128" width="96" height="102" rx="6" fill="#3D5A47" stroke="#B89146" stroke-width="2"/><text x="656" y="120" text-anchor="middle" font-size="12.5" font-weight="700" fill="#3D5A47">₹81,920</text><text x="656" y="248" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" font-weight="700" fill="#3D5A47">यथार्थवादी शुद्ध लाभ</text>
    </svg>
  `,

  'breakeven-roi-curves': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="5 बजट श्रेणियों का ब्रेक-ईवन अवधि विश्लेषण">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">5 निवेश मॉडलों की अनुमानित ब्रेक-ईवन अवधि (निवेश वापसी समय)</text>
      ${[
        ['₹5,000 (माइक्रो स्टार्टर)', '10–15 दिन (1 माह के भीतर)', 45, '#3D5A47'],
        ['₹10,000 (होम बेसिक)', '15–25 दिन (1 माह के भीतर)', 68, '#3D5A47'],
        ['₹25,000 (प्रोफेशनल होम)', '1 – 1.5 माह (20–25 सेशन)', 105, '#B89146'],
        ['₹50,000 (प्रीमियम रूम)', '2 – 3 माह (रैंप-अप सहित)', 175, '#B89146'],
        ['₹1,00,000 (छोटा स्टूडियो)', '4 – 6 माह (किराया व स्टाफ सहित)', 290, '#57534E'],
      ]
        .map(
          ([label, val, w, color], i) => `
        <text x="32" y="${78 + i * 38}" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">${label}</text>
        <rect x="215" y="${62 + i * 38}" width="310" height="22" rx="4" fill="#F3EFE7"/>
        <rect x="215" y="${62 + i * 38}" width="${w}" height="22" rx="4" fill="${color}"/>
        <text x="538" y="${78 + i * 38}" font-family="Noto Sans Devanagari, sans-serif" font-size="11" font-weight="700" fill="#1C1917">${val}</text>
      `
        )
        .join('')}
      <text x="32" y="260" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#57534E">*नोट: ब्रेक-ईवन अवधि क्लाइंट अधिग्रहण की गति, शहर और नियमित ग्राहकों पर निर्भर करती है।</text>
    </svg>
  `,

  'first-10-clients-wheel': () => `
    <svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="पहले 10 ग्राहक पाने के 6 विश्वसनीय स्रोत">
      <rect width="760" height="270" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">पहले 10 महिला ग्राहक लाने के 6 विश्वसनीय माध्यम (कम लागत रणनीति)</text>
      <circle cx="380" cy="150" r="52" fill="#3D5A47"/>
      <text x="380" y="146" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#FFF">पहले 10</text>
      <text x="380" y="165" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#FFF">ग्राहक</text>
      ${[
        [44, 64, '1. परिचित व सहेलियां', 'फर्स्ट ट्रायल + फीडबैक (3 ग्राहक)'],
        [44, 134, '2. सोसाइटी व महिला मंडल', 'MyGate/RWA व किटी ग्रुप (2 ग्राहक)'],
        [44, 204, '3. WhatsApp Status/Broadcast', 'प्रोफेशनल मेन्यू कार्ड (2 ग्राहक)'],
        [506, 64, '4. Google Business Profile', 'नजदीकी "Ladies Spa" सर्च (1 ग्राहक)'],
        [506, 134, '5. ब्यूटी पार्लर/जिम पार्टनर', 'कमीशन या क्रॉस-रेफरल (1 ग्राहक)'],
        [506, 204, '6. "मित्र को लाएं" ऑफर', 'दोनों को 20% छूट (1+ ग्राहक)'],
      ]
        .map(
          ([x, y, t, s]) => `
        <rect x="${x}" y="${y}" width="210" height="52" rx="8" fill="#F3EFE7" stroke="#B89146"/>
        <text x="${Number(x) + 12}" y="${Number(y) + 22}" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#3D5A47">${t}</text>
        <text x="${Number(x) + 12}" y="${Number(y) + 40}" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#1C1917">${s}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'google-whatsapp-funnel': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="मार्केटिंग और बुकिंग फनल">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">डिजिटल मार्केटिंग एवं बुकिंग फनल (Awareness से Repeat Client तक)</text>
      ${[
        ['1. खोज (Discovery)', 'Instagram Reels व Google Maps', 200, '#3D5A47'],
        ['2. पूछताछ (Inquiry)', 'WhatsApp Business कैटलॉग क्लिक', 175, '#7D9B84'],
        ['3. विश्वास (Trust)', 'सत्यापित समीक्षा व स्वच्छ फोटो', 150, '#B89146'],
        ['4. पहला सेशन', 'परिचय ऑफर व आरामदायक अनुभव', 125, '#78350F'],
        ['5. पैकेज / रेफरल', 'मासिक मेंबरशिप व सहेली रेफरल', 100, '#1C1917'],
      ]
        .map(
          ([t, s, h, c], i) => `
        <rect x="${32 + i * 142}" y="${145 - Number(h) / 2}" width="128" height="${h}" rx="8" fill="${c}"/>
        <text x="${96 + i * 142}" y="${138}" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#FFF">${t}</text>
        <text x="${96 + i * 142}" y="${158}" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="10" fill="#FBF9F5">${String(s).slice(0, 18)}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'social-media-content-pillars': () => `
    <svg viewBox="0 0 760 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="सोशल मीडिया के 4 मुख्य कंटेंट स्तंभ">
      <rect width="760" height="260" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">इंस्टाग्राम व फेसबुक के 4 नैतिक कंटेंट स्तंभ (बिना किसी भ्रामक दावे के)</text>
      ${[
        ['1. शिक्षा (40%)', 'कंधे के दर्द में स्ट्रेचिंग, सही तेल का चुनाव, नींद के टिप्स', '#E3EBE5', '#3D5A47'],
        ['2. स्वच्छता व माहौल (25%)', 'तौलिया स्टरलाइज़ेशन, डिफ्यूज़र सेटअप, शांत कमरा टूर', '#F7EEDB', '#B89146'],
        ['3. भरोसा व रिव्यू (20%)', 'ग्राहक की सहमति से वीडियो/टेक्स्ट फीडबैक, सर्टिफिकेट', '#E3EBE5', '#3D5A47'],
        ['4. ऑफर व बुकिंग (15%)', 'वीकेंड स्लॉट अलर्ट, त्योहार पैकेज, WhatsApp CTA', '#F3EFE7', '#57534E'],
      ]
        .map(
          ([t, d, bg, st], i) => `
        <rect x="${32 + i * 178}" y="58" width="162" height="156" rx="10" fill="${bg}" stroke="${st}"/>
        <text x="${113 + i * 178}" y="88" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" font-weight="700" fill="${st}">${t}</text>
        <text x="${44 + i * 178}" y="122" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">${d.slice(0, 22)}</text>
        <text x="${44 + i * 178}" y="142" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">${d.slice(22, 44)}</text>
        <text x="${44 + i * 178}" y="162" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">${d.slice(44)}</text>
      `
        )
        .join('')}
      <text x="32" y="240" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#9A3412">*नैतिक नियम: कभी भी चिकित्सा "इलाज" या नकली "Before-After" फोटो का दावा न करें; ग्राहक की गोपनीयता सर्वोपरि है।</text>
    </svg>
  `,

  'instagram-reels-structure': () => `
    <svg viewBox="0 0 760 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="20 सेकंड की प्रोफेशनल रील्स स्क्रिप्ट संरचना">
      <rect width="760" height="230" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">20-सेकंड Instagram Reel स्क्रिप्ट संरचना (महिला ग्राहकों को आकर्षित करने हेतु)</text>
      ${[
        ['0–3 सेकंड: हुक (Hook)', '"क्या काम के बाद गर्दन व कंधे भारी लगते हैं?"', '#3D5A47'],
        ['3–14 सेकंड: मूल्य व झलक', 'अपना स्वच्छ सेटअप, गर्म तेल की तैयारी व रिलैक्सेशन दिखाएं', '#B89146'],
        ['14–20 सेकंड: कॉल टू एक्शन', '"लेडीज़-ओनली होम स्पा बुक करने के लिए DM या WhatsApp करें"', '#57534E'],
      ]
        .map(
          ([t, b, c], i) => `
        <rect x="${32 + i * 238}" y="60" width="220" height="140" rx="10" fill="#F3EFE7" stroke="${c}" stroke-width="1.5"/>
        <rect x="${32 + i * 238}" y="60" width="220" height="36" rx="10" fill="${c}"/>
        <text x="${142 + i * 238}" y="83" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" font-weight="700" fill="#FFF">${t}</text>
        <text x="${46 + i * 238}" y="128" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">${b.slice(0, 30)}</text>
        <text x="${46 + i * 238}" y="148" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">${b.slice(30)}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'brand-identity-board': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="वेलनेस ब्रांड आइडेंटिटी बोर्ड">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">प्रीमियम महिला वेलनेस ब्रांड मूड बोर्ड (रंग, नाम और पहचान)</text>
      <rect x="32" y="58" width="330" height="164" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="50" y="84" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#3D5A47">रंग संयोजन (Spa Palette)</text>
      <rect x="50" y="102" width="58" height="58" rx="8" fill="#FBF9F5" stroke="#D6CEBE"/><text x="79" y="178" text-anchor="middle" font-size="10" fill="#57534E">क्रीम #FBF9F5</text>
      <rect x="122" y="102" width="58" height="58" rx="8" fill="#3D5A47"/><text x="151" y="178" text-anchor="middle" font-size="10" fill="#57534E">सेज #3D5A47</text>
      <rect x="194" y="102" width="58" height="58" rx="8" fill="#B89146"/><text x="223" y="178" text-anchor="middle" font-size="10" fill="#57534E">गोल्ड #B89146</text>
      <rect x="266" y="102" width="58" height="58" rx="8" fill="#1C1917"/><text x="295" y="178" text-anchor="middle" font-size="10" fill="#57534E">चारकोल #1C1917</text>

      <rect x="386" y="58" width="342" height="164" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="406" y="84" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#3D5A47">ब्रांड टचपॉइंट्स चेकलिस्ट</text>
      <text x="406" y="112" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• सरल, गरिमामयी नाम (जैसे: सखी सुकून स्पा)</text>
      <text x="406" y="136" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• साफ-सुथरा लोगो (कमल, पत्ती या हस्त-मुद्रा)</text>
      <text x="406" y="160" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• WhatsApp डिजिटल सर्विस मेन्यू PDF</text>
      <text x="406" y="184" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• यूनिफॉर्म व नेम बैज (ग्राहक में भरोसा)</text>
    </svg>
  `,

  'customer-journey-touchpoints': () => `
    <svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="कस्टमर जर्नी टचपॉइंट्स">
      <rect width="760" height="220" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">ग्राहक अनुभव यात्रा (Booking से Repeat Visit तक के 6 स्पर्श बिंदु)</text>
      ${[
        ['1. त्वरित उत्तर', '15 मिनट में जवाब'],
        ['2. रिमाइंडर', 'सेशन से 3 घंटे पहले'],
        ['3. पहला प्रभाव', 'सुगंध व स्वच्छता'],
        ['4. केयर चेक', 'दबाव व तापमान पूछें'],
        ['5. धन्यवाद नोट', 'सेशन के 24 घंटे बाद'],
        ['6. री-बुकिंग', '15 दिन में रिमाइंडर'],
      ]
        .map(
          ([t, s], i) => `
        <rect x="${26 + i * 119}" y="68" width="108" height="114" rx="8" fill="${i % 2 === 0 ? '#E3EBE5' : '#F7EEDB'}" stroke="${i % 2 === 0 ? '#3D5A47' : '#B89146'}"/>
        <text x="${80 + i * 119}" y="102" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">${t}</text>
        <text x="${80 + i * 119}" y="136" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="10.5" fill="#57534E">${s}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'client-retention-flywheel': () => `
    <svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="क्लाइंट रिटेंशन फ्लाईव्हील">
      <rect width="760" height="240" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">ग्राहक रिटेंशन चक्र — एक खुश महिला ग्राहक 3 नए ग्राहक कैसे लाती है?</text>
      <circle cx="170" cy="136" r="66" fill="#E3EBE5" stroke="#3D5A47" stroke-width="2"/>
      <text x="170" y="132" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" font-weight="700" fill="#3D5A47">यादगार</text>
      <text x="170" y="150" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" font-weight="700" fill="#3D5A47">पहला सेशन</text>
      <rect x="280" y="64" width="445" height="150" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="300" y="92" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" font-weight="700" fill="#1C1917">रिटेंशन के 4 सिद्ध गणितीय नियम:</text>
      <text x="300" y="118" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• नया ग्राहक पाने में पुराने ग्राहक को बनाए रखने से 5× अधिक मेहनत लगती है।</text>
      <text x="300" y="142" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• 4-सेशन पैकेज बेचने पर ग्राहक 3-4 महीने तक आपके साथ जुड़ी रहती हैं।</text>
      <text x="300" y="166" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• जन्मदिन व एनिवर्सरी पर ₹200 का मुफ्त हेड/फुट ऐड-ऑन उपहार दें।</text>
      <text x="300" y="190" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#3D5A47" font-weight="700">• नियमित ग्राहक ही स्थिर ₹5,000/दिन राजस्व लक्ष्य की असली नींव हैं।</text>
    </svg>
  `,

  'membership-ltv-comparison': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="सिंगल विजिट बनाम मेंबरशिप लाइफटाइम वैल्यू">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">सिंगल बुकिंग बनाम 4-सेशन वेलनेस पास (6 महीने की ग्राहक आय तुलना)</text>
      <text x="32" y="94" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" fill="#1C1917">केवल सिंगल सेशन ग्राहक (औसत 1.5 विज़िट/6 माह)</text>
      <rect x="350" y="76" width="105" height="28" rx="4" fill="#57534E"/>
      <text x="466" y="95" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" font-weight="700" fill="#1C1917">₹1,800 (अनियमित आय)</text>

      <text x="32" y="148" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" fill="#1C1917">4-सेशन क्वाटरली वेलनेस पैकेज (₹4,200 अग्रिम)</text>
      <rect x="350" y="130" width="245" height="28" rx="4" fill="#B89146"/>
      <text x="606" y="149" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" font-weight="700" fill="#78350F">₹4,200+ (सुनिश्चित कैशफ्लो)</text>

      <text x="32" y="202" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" fill="#1C1917">वार्षिक VIP मेंबर (मासिक 2 विज़िट × 6 माह)</text>
      <rect x="350" y="184" width="330" height="28" rx="4" fill="#3D5A47"/>
      <text x="690" y="203" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" font-weight="700" fill="#3D5A47">₹12,000+</text>
    </svg>
  `,

  'case-study-income-comparison': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="5 काल्पनिक केस स्टडीज का तुलनात्मक चार्ट">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">5 काल्पनिक केस स्टडीज (Hypothetical): निवेश बनाम अनुमानित मासिक शुद्ध लाभ</text>
      ${[
        ['केस 1: गृहिणी (₹5K निवेश)', 'शुद्ध लाभ: ~₹19,500/माह', 110, '#7D9B84'],
        ['केस 2: होम रूम (₹18K निवेश)', 'शुद्ध लाभ: ~₹46,000/माह', 195, '#3D5A47'],
        ['केस 3: स्टूडियो (₹85K निवेश)', 'शुद्ध लाभ: ~₹74,000/माह', 275, '#B89146'],
        ['केस 4: इंस्टाग्राम (₹22K निवेश)', 'शुद्ध लाभ: ~₹58,500/माह', 235, '#3D5A47'],
        ['केस 5: 3-थेरेपिस्ट टीम (₹1.4L)', 'शुद्ध लाभ: ~₹1,18,000/माह', 350, '#1C1917'],
      ]
        .map(
          ([label, val, w, color], i) => `
        <text x="32" y="${78 + i * 38}" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">${label}</text>
        <rect x="240" y="${62 + i * 38}" width="360" height="22" rx="4" fill="#F3EFE7"/>
        <rect x="240" y="${62 + i * 38}" width="${w}" height="22" rx="4" fill="${color}"/>
        <text x="610" y="${78 + i * 38}" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">${val}</text>
      `
        )
        .join('')}
      <text x="32" y="260" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#9A3412">*अस्वीकरण: ये शैक्षिक उदाहरण (Hypothetical Scenarios) हैं, वास्तविक केस या गारंटीकृत आय नहीं।</text>
    </svg>
  `,

  '30-day-roadmap-calendar': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="30 दिन का साप्ताहिक ग्रोथ रोडमैप">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">30-दिवसीय बिजनेस ग्रोथ रोडमैप — 4 सप्ताह की कार्ययोजना</text>
      ${[
        ['सप्ताह 1 (दिन 1–7)', 'नींव और सॉफ्ट लॉन्च', 'सेटअप, मेन्यू, उध्यम,', 'पहले 3–5 ट्रायल ग्राहक', '#E3EBE5', '#3D5A47'],
        ['सप्ताह 2 (दिन 8–14)', 'डिजिटल उपस्थिति', 'Google Maps, 4 Reels,', 'पहले 10 भुगतान ग्राहक', '#F7EEDB', '#B89146'],
        ['सप्ताह 3 (दिन 15–21)', 'पार्टनरशिप व रेफरल', 'लोकल पार्लर टाई-अप,', 'रेफरल कार्ड व पैकेज', '#E3EBE5', '#3D5A47'],
        ['सप्ताह 4 (दिन 22–30)', 'समीक्षा व स्केलिंग', 'बहीखाता ऑडिट, रिपीट', 'बुकिंग व मासिक लक्ष्य', '#F3EFE7', '#57534E'],
      ]
        .map(
          ([w, h, l1, l2, bg, st], i) => `
        <rect x="${28 + i * 178}" y="58" width="166" height="162" rx="10" fill="${bg}" stroke="${st}"/>
        <rect x="${28 + i * 178}" y="58" width="166" height="34" rx="10" fill="${st}"/>
        <text x="${111 + i * 178}" y="80" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#FFF">${w}</text>
        <text x="${111 + i * 178}" y="118" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" font-weight="700" fill="#1C1917">${h}</text>
        <text x="${111 + i * 178}" y="148" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#57534E">${l1}</text>
        <text x="${111 + i * 178}" y="168" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#57534E">${l2}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'common-mistakes-risk-matrix': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="सामान्य गलतियां और बचाव मैट्रिक्स">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">7 बड़ी गलतियां जो नए वेलनेस बिजनेस को रोकती हैं — और उनका समाधान</text>
      <rect x="32" y="56" width="336" height="170" rx="10" fill="#FDEEE8" stroke="#9A3412"/>
      <text x="50" y="84" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#9A3412">उच्च जोखिम वाली गलतियां (तुरंत बचें)</text>
      <text x="50" y="112" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">1. उपयोग किए हुए तौलिए/शीट दोबारा बिछाना</text>
      <text x="50" y="136" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">2. बिना प्रशिक्षण के गर्भवती/घायल ग्राहक को मसाज</text>
      <text x="50" y="160" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">3. बहुत सस्ता दाम रखकर खुद का समय गंवाना</text>
      <text x="50" y="184" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">4. बिना KYC/ID जांच के होम-विज़िट पर जाना</text>

      <rect x="392" y="56" width="336" height="170" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="410" y="84" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#3D5A47">सुरक्षित और टिकाऊ उपाय</text>
      <text x="410" y="112" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">✓ हर ग्राहक के बाद नया व सैनिटाइज्ड सेट</text>
      <text x="410" y="136" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">✓ B&amp;WSSC कोर्स + लिखित सहमति फॉर्म</text>
      <text x="410" y="160" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">✓ लागत + 40% मार्जिन आधारित प्राइसिंग</text>
      <text x="410" y="184" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">✓ अलग बिजनेस बैंक खाता व दैनिक ट्रैकर</text>
    </svg>
  `,

  'scaling-org-chart': () => `
    <svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="सोलो से टीम और स्टूडियो चेन विस्तार चार्ट">
      <rect width="760" height="250" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">बिजनेस स्केलिंग मॉडल: सोलो थेरेपिस्ट से मल्टी-थेरेपिस्ट वेलनेस ब्रांड</text>
      ${[
        ['चरण 1: सोलो फाउंडर', 'माह 1–4', 'खुद सेवा + होम सेटअप', '3-4 ग्राहक/दिन क्षमता', '#E3EBE5', '#3D5A47'],
        ['चरण 2: 1 सहायक थेरेपिस्ट', 'माह 5–9', 'सर्टिफाइड महिला स्टाफ', '6-8 ग्राहक/दिन क्षमता', '#F7EEDB', '#B89146'],
        ['चरण 3: बुटीक स्टूडियो', 'माह 10–18', '2-3 रूम + रिसेप्शनिस्ट', '10-15 ग्राहक/दिन', '#E3EBE5', '#3D5A47'],
        ['चरण 4: कॉर्पोरेट व चेन', 'वर्ष 2+', 'ऑफिस वेलनेस + दूसरी शाखा', 'सदस्यता + प्रोडक्ट बिक्री', '#1C1917', '#1C1917'],
      ]
        .map(
          ([t, m, l1, l2, bg, st], i) => `
        <rect x="${26 + i * 178}" y="62" width="166" height="148" rx="10" fill="${i === 3 ? '#1C1917' : bg}" stroke="${st}"/>
        <text x="${109 + i * 178}" y="90" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="${i === 3 ? '#FFF' : st}">${t}</text>
        <text x="${109 + i * 178}" y="114" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" font-weight="700" fill="${i === 3 ? '#F7EEDB' : '#57534E'}">${m}</text>
        <text x="${109 + i * 178}" y="146" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="${i === 3 ? '#FFF' : '#1C1917'}">${l1}</text>
        <text x="${109 + i * 178}" y="168" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="${i === 3 ? '#FFF' : '#1C1917'}">${l2}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'corporate-wellness-model': () => `
    <svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="कॉर्पोरेट और सोसाइटी इवेंट वेलनेस मॉडल">
      <rect width="760" height="220" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">विस्तार के नए स्रोत: कॉर्पोरेट वेलनेस डेस्क, ब्राइडल पैकेज और रिटेल ऑयल्स</text>
      ${[
        ['कॉर्पोरेट महिला वेलनेस', 'IT/बैंक कार्यालयों में 15-मिनट चेयर नेक-शोल्डर मसाज इवेंट'],
        ['ब्राइडल व पोस्ट-इवेंट स्पा', 'शादी के घर में दुल्हन व परिवार की महिलाओं के लिए ग्रुप पैकेज'],
        ['नेचुरल ऑयल रिटेल लाइन', 'अपने ब्रांड लेबल के साथ बादाम/तिल अरोमा ऑयल की बिक्री'],
      ]
        .map(
          ([t, d], i) => `
        <rect x="${32 + i * 238}" y="60" width="220" height="128" rx="10" fill="#F3EFE7" stroke="#B89146"/>
        <text x="${142 + i * 238}" y="90" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12.5" font-weight="700" fill="#3D5A47">${t}</text>
        <text x="${46 + i * 238}" y="124" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">${d.slice(0, 30)}</text>
        <text x="${46 + i * 238}" y="144" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">${d.slice(30)}</text>
      `
        )
        .join('')}
    </svg>
  `,
};
