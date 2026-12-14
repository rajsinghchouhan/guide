import type { DiagramId } from '../types/ebook';

export const DIAGRAM_PALETTE = {
  bg: '#FBF9F5',
  card: '#F3EFE7',
  border: '#D6CEBE',
  sage: '#3D5A47',
  sageLight: '#E3EBE5',
  gold: '#B89146',
  goldLight: '#F7EEDB',
  ink: '#1C1917',
  muted: '#57534E',
  terracotta: '#9A3412',
  terracottaLight: '#FDEEE8',
};

export const diagramsPartA: Partial<Record<DiagramId, () => string>> = {
  'india-wellness-growth': () => `
    <svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="भारत में स्पा और वेलनेस उद्योग की वृद्धि">
      <rect width="760" height="320" rx="12" fill="#FBF9F5" stroke="#D6CEBE" stroke-width="1.2"/>
      <text x="32" y="36" font-family="Noto Sans Devanagari, sans-serif" font-size="16" font-weight="700" fill="#1C1917">भारत का स्पा और वेलनेस बाजार: प्रमुख अनुमान (स्रोत: Ken Research &amp; IMARC)</text>
      <text x="32" y="56" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#57534E">नोट: बाजार अनुमान अनुसंधान रिपोर्टों पर आधारित हैं (दिसंबर 2026 संदर्भ)</text>
      <!-- Left Card: India Spa Market -->
      <rect x="32" y="80" width="336" height="205" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="52" y="108" font-family="Noto Sans Devanagari, sans-serif" font-size="14" font-weight="700" fill="#3D5A47">1. भारत स्पा बाजार (Spa Market)</text>
      <rect x="65" y="175" width="76" height="70" rx="6" fill="#B89146"/>
      <text x="103" y="165" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#1C1917">$3.8B</text>
      <text x="103" y="264" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#57534E">वर्तमान स्तर</text>
      <rect x="195" y="130" width="76" height="115" rx="6" fill="#3D5A47"/>
      <text x="233" y="120" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#1C1917">$6.4B+</text>
      <text x="233" y="264" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#57534E">अनुमानित लक्ष्य</text>
      <path d="M148 180 L188 150" stroke="#3D5A47" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arrowG)"/>
      <rect x="285" y="152" width="68" height="36" rx="6" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="319" y="174" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#3D5A47">~8.8% CAGR</text>

      <!-- Right Card: Growth Drivers -->
      <rect x="392" y="80" width="336" height="205" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="412" y="108" font-family="Noto Sans Devanagari, sans-serif" font-size="14" font-weight="700" fill="#3D5A47">2. प्रमुख ग्रोथ ड्राइवर्स (महिला सेगमेंट)</text>
      <rect x="412" y="126" width="296" height="32" rx="6" fill="#FFFFFF" stroke="#D6CEBE"/>
      <text x="424" y="146" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• प्रिवेंटिव हेल्थ और स्ट्रेस-रिलीफ की बढ़ती मांग</text>
      <rect x="412" y="166" width="296" height="32" rx="6" fill="#FFFFFF" stroke="#D6CEBE"/>
      <text x="424" y="186" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• लेडीज़-ओनली सुरक्षित और प्राइवेट होम स्पा की पसंद</text>
      <rect x="412" y="206" width="296" height="32" rx="6" fill="#FFFFFF" stroke="#D6CEBE"/>
      <text x="424" y="226" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• Tier-1, Tier-2 और Tier-3 शहरों में डिस्पोजेबल आय</text>
      <rect x="412" y="246" width="296" height="28" rx="6" fill="#F7EEDB" stroke="#B89146"/>
      <text x="424" y="264" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#78350F">लक्ज़री स्पा (~10.8% CAGR) और वेलनेस टूरिज्म में उछाल</text>
      <defs>
        <marker id="arrowG" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#3D5A47"/>
        </marker>
      </defs>
    </svg>
  `,

  'business-models-comparison': () => `
    <svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="महिला मसाज बिजनेस के तीन मुख्य मॉडल">
      <rect width="760" height="310" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="36" font-family="Noto Sans Devanagari, sans-serif" font-size="16" font-weight="700" fill="#1C1917">लेडीज़ मसाज बिजनेस के 3 प्रमुख मॉडल — तुलनात्मक ढांचा</text>
      <!-- Col 1 -->
      <rect x="32" y="58" width="218" height="226" rx="10" fill="#E3EBE5" stroke="#3D5A47" stroke-width="1.2"/>
      <text x="141" y="86" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="14" font-weight="700" fill="#3D5A47">मॉडल A: होम-बेस्ड रूम</text>
      <text x="141" y="106" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#57534E">(घर का 1 कमरा वेलनेस ज़ोन)</text>
      <line x1="50" y1="118" x2="232" y2="118" stroke="#3D5A47" stroke-opacity="0.3"/>
      <text x="48" y="142" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• निवेश: ₹5,000 – ₹25,000</text>
      <text x="48" y="166" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• किराया खर्च: शून्य (₹0)</text>
      <text x="48" y="190" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• मुनाफा मार्जिन: 75% – 85%</text>
      <text x="48" y="214" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• सुरक्षा: स्थानीय सोसाइटी क्लाइंट्स</text>
      <rect x="48" y="236" width="186" height="30" rx="6" fill="#3D5A47"/>
      <text x="141" y="255" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#FFFFFF">शुरुआत के लिए सर्वश्रेष्ठ</text>
      <!-- Col 2 -->
      <rect x="271" y="58" width="218" height="226" rx="10" fill="#F7EEDB" stroke="#B89146" stroke-width="1.2"/>
      <text x="380" y="86" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="14" font-weight="700" fill="#78350F">मॉडल B: होम-विज़िट (मोबाइल)</text>
      <text x="380" y="106" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#57534E">(ग्राहक के घर जाकर सेवा)</text>
      <line x1="289" y1="118" x2="471" y2="118" stroke="#B89146" stroke-opacity="0.35"/>
      <text x="287" y="142" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• निवेश: ₹10,000 – ₹22,000</text>
      <text x="287" y="166" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• पोर्टेबल बेड: आवश्यक (13-16 kg)</text>
      <text x="287" y="190" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• मुनाफा मार्जिन: 65% – 75%</text>
      <text x="287" y="214" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• ध्यान: यात्रा समय व सुरक्षा KYC</text>
      <rect x="287" y="236" width="186" height="30" rx="6" fill="#B89146"/>
      <text x="380" y="255" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#FFFFFF">बिना अतिरिक्त कमरे के विकल्प</text>
      <!-- Col 3 -->
      <rect x="510" y="58" width="218" height="226" rx="10" fill="#F3EFE7" stroke="#57534E" stroke-width="1.2"/>
      <text x="619" y="86" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="14" font-weight="700" fill="#1C1917">मॉडल C: कमर्शियल स्टूडियो</text>
      <text x="619" y="106" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#57534E">(समर्पित स्पा/वेलनेस सेंटर)</text>
      <line x1="528" y1="118" x2="710" y2="118" stroke="#57534E" stroke-opacity="0.3"/>
      <text x="526" y="142" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• निवेश: ₹50,000 – ₹1,50,000+</text>
      <text x="526" y="166" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• लाइसेंस: ट्रेड, शॉप एक्ट, NOC</text>
      <text x="526" y="190" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• क्षमता: 2–4 थेरेपी रूम + स्टाफ</text>
      <text x="526" y="214" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• स्केल: मेंबरशिप और कॉर्पोरेट</text>
      <rect x="526" y="236" width="186" height="30" rx="6" fill="#1C1917"/>
      <text x="619" y="255" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#FFFFFF">ब्रांड विस्तार के लिए उपयुक्त</text>
    </svg>
  `,

  '48-hour-timeline': () => `
    <svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="48 घंटे का बिजनेस लॉन्च रोडमैप">
      <rect width="760" height="300" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="36" font-family="Noto Sans Devanagari, sans-serif" font-size="16" font-weight="700" fill="#1C1917">48-घंटे का व्यावहारिक लॉन्च रोडमैप (केवल बुनियादी नॉन-मेडिकल सेवाओं हेतु)</text>
      <!-- Day 1 -->
      <rect x="32" y="56" width="340" height="218" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <rect x="32" y="56" width="340" height="38" rx="10" fill="#3D5A47"/>
      <text x="202" y="80" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#FFFFFF">दिन 1: प्लानिंग, रिसर्च और खरीदारी</text>
      <text x="48" y="118" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#3D5A47">09:00 – 12:00 | सर्विस व मार्केट रिसर्च</text>
      <text x="48" y="136" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">पड़ोस के 5 सलून/होम-स्पा की कीमतों व मांग की जांच</text>
      <text x="48" y="164" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#3D5A47">12:00 – 15:00 | 3 सुरक्षित शुरुआती सेवाएं चुनें</text>
      <text x="48" y="182" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">हेड मसाज, फुट रिफ्लेक्सोलॉजी, शोल्डर-बैक रिलैक्सेशन</text>
      <text x="48" y="210" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#3D5A47">16:00 – 20:00 | एसेंशियल किट की खरीदारी</text>
      <text x="48" y="228" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">कोल्ड-प्रेस्ड तेल, 4 कॉटन तौलिए, चादरें, सैनिटाइज़र</text>
      <text x="48" y="256" font-family="Noto Sans Devanagari, sans-serif" font-size="11" font-weight="700" fill="#9A3412">*शर्त: यदि पहले से मसाज प्रशिक्षण प्राप्त है तभी फुल-बॉडी दें</text>

      <!-- Day 2 -->
      <rect x="388" y="56" width="340" height="218" rx="10" fill="#F7EEDB" stroke="#B89146"/>
      <rect x="388" y="56" width="340" height="38" rx="10" fill="#B89146"/>
      <text x="558" y="80" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#FFFFFF">दिन 2: सेटअप, ब्रांडिंग और पहले क्लाइंट्स</text>
      <text x="404" y="118" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#78350F">09:00 – 12:00 | रूम हाइजीन व एम्बिएंस सेटअप</text>
      <text x="404" y="136" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">रोशनी, गोपनीयता पर्दा, अरोमा डिफ्यूज़र व फॉर्म प्रिंटिंग</text>
      <text x="404" y="164" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#78350F">12:00 – 15:00 | WhatsApp Business व प्राइस मेन्यू</text>
      <text x="404" y="182" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">डिजिटल कैटलॉग, Google Business Profile व उध्यम पंजीकरण</text>
      <text x="404" y="210" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#78350F">16:00 – 19:00 | सॉफ्ट लॉन्च व परिचय ऑफर</text>
      <text x="404" y="228" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">20 परिचित महिलाओं व लोकल ग्रुप में इंट्रोडक्टरी बुकिंग</text>
      <text x="404" y="256" font-family="Noto Sans Devanagari, sans-serif" font-size="11" font-weight="700" fill="#3D5A47">लक्ष्य: पहले 48 घंटों में 2–3 फीडबैक सेशन पूर्ण करना</text>
    </svg>
  `,

  'training-vs-launch-boundary': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="48 घंटे में क्या शुरू करें बनाम प्रमाणित प्रशिक्षण">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">सुरक्षा सीमा: 48 घंटे में शुरुआत बनाम अनिवार्य सर्टिफाइड ट्रेनिंग</text>
      <rect x="32" y="54" width="340" height="202" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="50" y="82" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#3D5A47">✓ पहले दिन से सुरक्षित (बेसिक रिलैक्सेशन)</text>
      <text x="50" y="110" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">1. पारंपरिक चंपी / हेड व स्कैल्प मसाज (20–30 मिनट)</text>
      <text x="50" y="134" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">2. हल्का फुट सोक और फुट रिलैक्सेशन मसाज</text>
      <text x="50" y="158" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">3. हाथ, हथेली व ऊपरी कंधे का हल्का रिलैक्सेशन</text>
      <text x="50" y="182" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">4. अरोमाथेरेपी डिफ्यूजन व फेसियल रिलैक्सेशन</text>
      <text x="50" y="216" font-family="Noto Sans Devanagari, sans-serif" font-size="11" font-weight="700" fill="#3D5A47">नोट: इन सेवाओं में भी ग्राहक की सहमति व एलर्जी जांच जरूरी है।</text>

      <rect x="388" y="54" width="340" height="202" rx="10" fill="#FDEEE8" stroke="#9A3412"/>
      <text x="406" y="82" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#9A3412">! सर्टिफाइड ट्रेनिंग (B&amp;WSSC) के बाद ही दें</text>
      <text x="406" y="110" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">1. प्रीनेटल (गर्भावस्था) व पोस्टनेटल मसाज + डॉक्टर अनुमति</text>
      <text x="406" y="134" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">2. डीप टिश्यू, स्पोर्ट्स या हाई-प्रेशर बैक थेरेपी</text>
      <text x="406" y="158" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">3. लिम्फैटिक ड्रेनेज या हॉट स्टोन थेरेपी</text>
      <text x="406" y="182" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">4. किसी भी दर्द, चोट, नस दबने या बीमारी का उपचार</text>
      <text x="406" y="216" font-family="Noto Sans Devanagari, sans-serif" font-size="11" font-weight="700" fill="#9A3412">अनिवार्य: NSQF Level 4 (BWS/Q1002) प्रशिक्षण प्राप्त करें।</text>
    </svg>
  `,

  'budget-5k-10k-25k-allocation': () => `
    <svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="लो-बजट सेटअप आवंटन चार्ट">
      <rect width="760" height="320" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="36" font-family="Noto Sans Devanagari, sans-serif" font-size="16" font-weight="700" fill="#1C1917">लो-बजट बिजनेस सेटअप आवंटन: ₹5,000 बनाम ₹10,000 बनाम ₹25,000</text>
      <!-- Legend -->
      <rect x="32" y="54" width="14" height="14" rx="3" fill="#3D5A47"/><text x="52" y="65" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">बेड / सीटिंग</text>
      <rect x="165" y="54" width="14" height="14" rx="3" fill="#B89146"/><text x="185" y="65" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">तेल व कंज्यूमेबल्स</text>
      <rect x="325" y="54" width="14" height="14" rx="3" fill="#7D9B84"/><text x="345" y="65" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">लिनन व हाइजीन</text>
      <rect x="475" y="54" width="14" height="14" rx="3" fill="#57534E"/><text x="495" y="65" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">मार्केटिंग व एम्बिएंस</text>

      <!-- Bar 1: ₹5,000 -->
      <text x="32" y="112" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#1C1917">₹5,000 माइक्रो स्टार्टर</text>
      <text x="32" y="129" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#57534E">(फ्लोर मैट + हेड/फुट किट)</text>
      <rect x="220" y="96" width="130" height="36" rx="4" fill="#3D5A47"/><text x="285" y="118" text-anchor="middle" font-size="11" fill="#FFF">₹1,300 (26%)</text>
      <rect x="352" y="96" width="160" height="36" rx="4" fill="#B89146"/><text x="432" y="118" text-anchor="middle" font-size="11" fill="#FFF">₹1,600 (32%)</text>
      <rect x="514" y="96" width="130" height="36" rx="4" fill="#7D9B84"/><text x="579" y="118" text-anchor="middle" font-size="11" fill="#FFF">₹1,300 (26%)</text>
      <rect x="646" y="96" width="80" height="36" rx="4" fill="#57534E"/><text x="686" y="118" text-anchor="middle" font-size="11" fill="#FFF">₹800</text>

      <!-- Bar 2: ₹10,000 -->
      <text x="32" y="182" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#1C1917">₹10,000 होम स्टार्टर</text>
      <text x="32" y="199" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#57534E">(रिक्लाइनर/बेसिक बेड + अरोमा)</text>
      <rect x="220" y="166" width="205" height="36" rx="4" fill="#3D5A47"/><text x="322" y="188" text-anchor="middle" font-size="11" fill="#FFF">₹4,000 (40%)</text>
      <rect x="427" y="166" width="125" height="36" rx="4" fill="#B89146"/><text x="489" y="188" text-anchor="middle" font-size="11" fill="#FFF">₹2,500 (25%)</text>
      <rect x="554" y="166" width="100" height="36" rx="4" fill="#7D9B84"/><text x="604" y="188" text-anchor="middle" font-size="11" fill="#FFF">₹2,000 (20%)</text>
      <rect x="656" y="166" width="70" height="36" rx="4" fill="#57534E"/><text x="691" y="188" text-anchor="middle" font-size="11" fill="#FFF">₹1,500</text>

      <!-- Bar 3: ₹25,000 -->
      <text x="32" y="252" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#1C1917">₹25,000 प्रोफेशनल होम</text>
      <text x="32" y="269" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#57534E">(फोल्डिंग मसाज टेबल + वार्मर)</text>
      <rect x="220" y="236" width="235" height="36" rx="4" fill="#3D5A47"/><text x="337" y="258" text-anchor="middle" font-size="11" fill="#FFF">₹11,500 (46%)</text>
      <rect x="457" y="236" width="102" height="36" rx="4" fill="#B89146"/><text x="508" y="258" text-anchor="middle" font-size="11" fill="#FFF">₹5,000 (20%)</text>
      <rect x="561" y="236" width="92" height="36" rx="4" fill="#7D9B84"/><text x="607" y="258" text-anchor="middle" font-size="11" fill="#FFF">₹4,500 (18%)</text>
      <rect x="655" y="236" width="71" height="36" rx="4" fill="#57534E"/><text x="690" y="258" text-anchor="middle" font-size="11" fill="#FFF">₹4,000</text>
    </svg>
  `,

  'massage-types-matrix': () => `
    <svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="मसाज के प्रकार दबाव और अवधि मैट्रिक्स">
      <rect width="760" height="310" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="16" font-weight="700" fill="#1C1917">प्रमुख मसाज सेवाएं: दबाव स्तर (Pressure) बनाम अवधि और लाइसेंस आवश्यकता</text>
      <line x1="80" y1="255" x2="710" y2="255" stroke="#57534E" stroke-width="1.5"/>
      <line x1="80" y1="65" x2="80" y2="255" stroke="#57534E" stroke-width="1.5"/>
      <text x="395" y="285" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#57534E">सेशन की अवधि (20 मिनट → 90 मिनट)</text>
      <text x="32" y="160" text-anchor="middle" transform="rotate(-90 32 160)" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#57534E">दबाव स्तर (हल्का → मध्यम)</text>

      <!-- Bubbles -->
      <circle cx="170" cy="205" r="34" fill="#E3EBE5" stroke="#3D5A47" stroke-width="1.5"/>
      <text x="170" y="202" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#3D5A47">हेड मसाज</text>
      <text x="170" y="218" text-anchor="middle" font-size="10" fill="#57534E">20-30m</text>

      <circle cx="240" cy="145" r="38" fill="#E3EBE5" stroke="#3D5A47" stroke-width="1.5"/>
      <text x="240" y="142" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#3D5A47">फुट मसाज</text>
      <text x="240" y="158" text-anchor="middle" font-size="10" fill="#57534E">20-30m</text>

      <circle cx="350" cy="135" r="40" fill="#F7EEDB" stroke="#B89146" stroke-width="1.5"/>
      <text x="350" y="132" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#78350F">बैक व नेक</text>
      <text x="350" y="148" text-anchor="middle" font-size="10" fill="#57534E">30-45m</text>

      <circle cx="485" cy="185" r="46" fill="#E3EBE5" stroke="#3D5A47" stroke-width="2"/>
      <text x="485" y="181" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#3D5A47">अरोमाथेरेपी</text>
      <text x="485" y="197" text-anchor="middle" font-size="10" fill="#57534E">60m (हल्का)</text>

      <circle cx="535" cy="110" r="48" fill="#F7EEDB" stroke="#B89146" stroke-width="2"/>
      <text x="535" y="106" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#78350F">स्वीडिश मसाज</text>
      <text x="535" y="122" text-anchor="middle" font-size="10" fill="#57534E">60-75m (मध्यम)</text>

      <circle cx="655" cy="195" r="44" fill="#FDEEE8" stroke="#9A3412" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="655" y="189" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" font-weight="700" fill="#9A3412">प्रीनेटल मसाज</text>
      <text x="655" y="205" text-anchor="middle" font-size="9.5" fill="#9A3412">प्रमाणपत्र + डॉक्टर NOC</text>
    </svg>
  `,

  'aromatherapy-oil-blending': () => `
    <svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="अरोमाथेरेपी तेल मिश्रण का सुरक्षित अनुपात">
      <rect width="760" height="270" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">अरोमाथेरेपी सेफ डाइल्यूशन गाइड (Essential Oil Blending Formula)</text>
      <!-- Step 1 -->
      <rect x="32" y="56" width="215" height="186" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="140" y="84" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#3D5A47">1. बेस / कैरियर ऑयल (98%)</text>
      <text x="48" y="112" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• कोल्ड-प्रेस्ड मीठा बादाम तेल</text>
      <text x="48" y="136" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• सफेद तिल का तेल (Til Oil)</text>
      <text x="48" y="160" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• वर्जिन नारियल / जोजोबा तेल</text>
      <text x="48" y="202" font-family="Noto Sans Devanagari, sans-serif" font-size="11" font-weight="700" fill="#57534E">मात्रा: 30 ml (1 फुल बॉडी सेशन)</text>

      <!-- Plus -->
      <text x="262" y="155" text-anchor="middle" font-size="24" font-weight="700" fill="#B89146">+</text>

      <!-- Step 2 -->
      <rect x="278" y="56" width="215" height="186" rx="10" fill="#F7EEDB" stroke="#B89146"/>
      <text x="385" y="84" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#78350F">2. प्योर एसेंशियल ऑयल (1-2%)</text>
      <text x="294" y="112" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• लैवेंडर: गहरी नींद व शांति</text>
      <text x="294" y="136" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• लेमनग्रास: ताजगी व थकान दूर</text>
      <text x="294" y="160" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• रोज़ / चंदन: स्किन ग्लो</text>
      <text x="294" y="202" font-family="Noto Sans Devanagari, sans-serif" font-size="11" font-weight="700" fill="#9A3412">मात्रा: 30 ml में केवल 6–10 बूंदें</text>

      <!-- Equals -->
      <text x="508" y="155" text-anchor="middle" font-size="24" font-weight="700" fill="#3D5A47">=</text>

      <!-- Step 3 -->
      <rect x="524" y="56" width="204" height="186" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="626" y="84" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#3D5A47">3. पैच टेस्ट व सुरक्षा</text>
      <text x="540" y="114" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">• कलाई के अंदर 1 बूंद जांच</text>
      <text x="540" y="140" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">• गर्भावस्था में एसेंशियल</text>
      <text x="540" y="158" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">  ऑयल का उपयोग न करें</text>
      <text x="540" y="186" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">• हमेशा एम्बर ग्लास बोतल</text>
      <text x="540" y="204" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">  में ही मिश्रण रखें</text>
    </svg>
  `,

  'effleurage-stroke-diagram': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="एफ्ल्यूरेज (Effleurage) ग्लाइडिंग स्ट्रोक दिशा चित्र">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">तकनीक 1: एफ्ल्यूरेज (Effleurage) — लंबे, लयबद्ध ग्लाइडिंग स्ट्रोक्स की दिशा</text>
      <!-- Stylized Back Outline -->
      <rect x="42" y="58" width="290" height="196" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <path d="M135 86 Q187 72 239 86 L252 135 Q240 190 225 232 L149 232 Q134 190 122 135 Z" fill="#FFFFFF" stroke="#3D5A47" stroke-width="2"/>
      <!-- Spine line -->
      <line x1="187" y1="84" x2="187" y2="230" stroke="#D6CEBE" stroke-width="2" stroke-dasharray="4 3"/>
      <!-- Upward strokes towards heart -->
      <path d="M168 220 C165 180 160 140 150 100" fill="none" stroke="#3D5A47" stroke-width="3" marker-end="url(#arrowE)"/>
      <path d="M206 220 C209 180 214 140 224 100" fill="none" stroke="#3D5A47" stroke-width="3" marker-end="url(#arrowE)"/>
      <path d="M150 100 C138 96 130 112 136 135" fill="none" stroke="#B89146" stroke-width="2" stroke-dasharray="3 3"/>
      <path d="M224 100 C236 96 244 112 238 135" fill="none" stroke="#B89146" stroke-width="2" stroke-dasharray="3 3"/>
      <text x="187" y="248" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#57534E">रीढ़ पर सीधा दबाव न डालें — दोनों ओर ग्लाइड करें</text>

      <!-- Instructions -->
      <rect x="355" y="58" width="373" height="196" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="375" y="86" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#3D5A47">एफ्ल्यूरेज के 4 स्वर्णिम नियम:</text>
      <text x="375" y="114" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">1. दिशा: हमेशा कमर से ऊपर कंधों (हृदय) की ओर ले जाएं।</text>
      <text x="375" y="140" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">2. वापसी: नीचे लौटते समय हल्का पंख-जैसा स्पर्श रखें।</text>
      <text x="375" y="166" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">3. हाथ की स्थिति: पूरी हथेली व उंगलियां त्वचा से जुड़ी रहें।</text>
      <text x="375" y="192" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">4. उपयोग: सेशन की शुरुआत, तेल फैलाने व अंत में शांत करने हेतु।</text>
      <text x="375" y="228" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#78350F">दबाव: हल्का से मध्यम (ग्राहक के आराम के अनुसार)</text>
      <defs>
        <marker id="arrowE" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#3D5A47"/>
        </marker>
      </defs>
    </svg>
  `,

  'petrissage-stroke-diagram': () => `
    <svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="पेट्रिसाज (Petrissage) नीडिंग तकनीक चित्र">
      <rect width="760" height="270" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">तकनीक 2: पेट्रिसाज (Petrissage) — मांसपेशियों को हल्के से गूंधने (Kneading) की विधि</text>
      <rect x="32" y="56" width="220" height="186" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <circle cx="102" cy="145" r="38" fill="#E3EBE5" stroke="#3D5A47" stroke-width="2"/>
      <circle cx="182" cy="145" r="38" fill="#F7EEDB" stroke="#B89146" stroke-width="2"/>
      <path d="M84 125 A22 22 0 1 1 82 162" fill="none" stroke="#3D5A47" stroke-width="2.5" marker-end="url(#arrowP)"/>
      <path d="M200 165 A22 22 0 1 1 202 128" fill="none" stroke="#B89146" stroke-width="2.5" marker-end="url(#arrowP2)"/>
      <text x="102" y="206" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#3D5A47">बायां हाथ (उठाएं)</text>
      <text x="182" y="206" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#78350F">दायां हाथ (दबाएं)</text>

      <rect x="272" y="56" width="456" height="186" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="292" y="84" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#1C1917">कहां और कैसे उपयोग करें?</text>
      <text x="292" y="112" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• मुख्य क्षेत्र: ऊपरी कंधे (Trapezius), पिंडलियां (Calves), ऊपरी बांह और पीठ के किनारे।</text>
      <text x="292" y="138" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• विधि: अंगूठे और उंगलियों के बीच मांसपेशी को धीरे से पकड़कर लयबद्ध ढंग से घुमाएं।</text>
      <text x="292" y="164" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• सावधानी: कभी भी त्वचा को चुटकी (Pinch) न काटें; पूरे हाथ के गद्देदार हिस्से का उपयोग करें।</text>
      <text x="292" y="190" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• लाभ: मांसपेशियों की जकड़न कम करता है और स्थानीय रक्त प्रवाह बेहतर बनाता है।</text>
      <text x="292" y="220" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#9A3412">हड्डियों व जोड़ों (रीढ़, घुटना) पर पेट्रिसाज बिल्कुल न करें।</text>
      <defs>
        <marker id="arrowP" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#3D5A47"/></marker>
        <marker id="arrowP2" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#B89146"/></marker>
      </defs>
    </svg>
  `,

  'friction-tapotement-diagram': () => `
    <svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="फ्रिक्शन और टैपोटमेंट मसाज तकनीक">
      <rect width="760" height="270" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">तकनीक 3 एवं 4: फ्रिक्शन (Friction) व टैपोटमेंट (Tapotement) की सही विधि</text>
      <rect x="32" y="56" width="340" height="186" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="52" y="84" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#3D5A47">फ्रिक्शन (गोलाकार सूक्ष्म दबाव)</text>
      <circle cx="110" cy="142" r="24" fill="none" stroke="#3D5A47" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="110" cy="142" r="12" fill="none" stroke="#B89146" stroke-width="2"/>
      <circle cx="110" cy="142" r="4" fill="#3D5A47"/>
      <text x="155" y="122" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• उंगलियों के पोरों से छोटे गोल</text>
      <text x="155" y="140" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">  चक्रों में कंधे की गांठों पर।</text>
      <text x="155" y="164" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• बिना ज़्यादा फिसले गहरी परतों</text>
      <text x="155" y="182" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">  को गर्माहट देना।</text>
      <text x="52" y="220" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#3D5A47">ग्राहक से हमेशा पूछें: "क्या यह दबाव आरामदायक है?"</text>

      <rect x="388" y="56" width="340" height="186" rx="10" fill="#F7EEDB" stroke="#B89146"/>
      <text x="408" y="84" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#78350F">टैपोटमेंट (लयबद्ध थपथपाहट)</text>
      <rect x="415" y="114" width="16" height="50" rx="6" fill="#B89146"/>
      <rect x="439" y="124" width="16" height="40" rx="6" fill="#B89146" fill-opacity="0.7"/>
      <rect x="463" y="114" width="16" height="50" rx="6" fill="#B89146"/>
      <text x="500" y="122" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• कपिंग (Cupping) व हैकिंग</text>
      <text x="500" y="140" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">  के हल्के, स्फूर्तिदायक टैप।</text>
      <text x="500" y="164" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• केवल मांसल हिस्सों (पीठ,</text>
      <text x="500" y="182" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">  जांघ) पर 15–30 सेकंड तक।</text>
      <text x="408" y="220" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#9A3412">किडनी क्षेत्र (निचली पसलियों) व रीढ़ पर कतई न करें।</text>
    </svg>
  `,

  'contraindications-safety-map': () => `
    <svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="कब मसाज नहीं करनी चाहिए — कॉन्ट्राइंडिकेशन सेफ्टी मैप">
      <rect width="760" height="310" rx="12" fill="#FBF9F5" stroke="#9A3412" stroke-width="1.4"/>
      <rect x="0" y="0" width="760" height="44" rx="12" fill="#9A3412"/>
      <text x="32" y="28" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#FFFFFF">रेड-फ्लैग सुरक्षा गाइड: कब मसाज बिल्कुल न करें (Contraindications)</text>

      <!-- Left: Full Stop -->
      <rect x="28" y="62" width="342" height="226" rx="10" fill="#FDEEE8" stroke="#9A3412"/>
      <text x="44" y="88" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#9A3412">पूर्ण निषेध (Absolute — सेशन रद्द/स्थगित करें)</text>
      <text x="44" y="116" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• तेज़ बुखार, वायरल या संक्रामक संक्रमण</text>
      <text x="44" y="140" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• डीप वेन थ्रोम्बोसिस (DVT / खून का थक्का)</text>
      <text x="44" y="164" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• संक्रामक त्वचा रोग, खुले घाव, फंगल दाद</text>
      <text x="44" y="188" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• हाल की सर्जरी, फ्रैक्चर या गंभीर अंदरूनी चोट</text>
      <text x="44" y="212" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• अनियंत्रित हाई BP, गंभीर हृदय रोग या नशा</text>
      <text x="44" y="246" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#9A3412">नियम: ग्राहक को विनम्रता से डॉक्टर से परामर्श की सलाह दें।</text>

      <!-- Right: Local / Medical Clearance -->
      <rect x="390" y="62" width="342" height="226" rx="10" fill="#F7EEDB" stroke="#B89146"/>
      <text x="406" y="88" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#78350F">स्थानीय सावधानी व डॉक्टर की अनुमति जरूरी</text>
      <text x="406" y="116" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• गर्भावस्था (पहली तिमाही में बचें; डॉक्टर NOC लें)</text>
      <text x="406" y="140" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• वेरिकोज़ वेन्स (उभरी नीली नसों पर दबाव न डालें)</text>
      <text x="406" y="164" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• डायबिटीज (पैरों की संवेदनशीलता जांचें, हल्का दबाव)</text>
      <text x="406" y="188" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• स्लिप डिस्क / साइटिका / कैंसर (चिकित्सक स्वीकृति)</text>
      <text x="406" y="212" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• मासिक धर्म के पहले 1-2 दिन (ग्राहक इच्छा अनुसार)</text>
      <text x="406" y="246" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#78350F">स्मरण: वेलनेस मसाज किसी बीमारी का इलाज नहीं है।</text>
    </svg>
  `,

  'equipment-cost-breakdown': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="भारतीय बाजार उपकरण मूल्य सीमा">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">उपकरण मूल्य गाइड (भारतीय ई-कॉमर्स व स्थानीय थोक बाजार अनुमान)</text>
      <text x="32" y="76" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">फोल्डिंग मसाज बेड (2/3-सेक्शन)</text>
      <rect x="275" y="60" width="380" height="22" rx="4" fill="#E3EBE5"/><rect x="275" y="60" width="260" height="22" rx="4" fill="#3D5A47"/>
      <text x="548" y="76" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">₹7,000 – ₹15,000</text>

      <text x="32" y="114" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">टॉवल वार्मर / स्टीमर कैबिनेट</text>
      <rect x="275" y="98" width="380" height="22" rx="4" fill="#E3EBE5"/><rect x="275" y="98" width="210" height="22" rx="4" fill="#B89146"/>
      <text x="498" y="114" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">₹4,000 – ₹12,000</text>

      <text x="32" y="152" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">कॉटन तौलिए व बेडशीट (6 सेट)</text>
      <rect x="275" y="136" width="380" height="22" rx="4" fill="#E3EBE5"/><rect x="275" y="136" width="120" height="22" rx="4" fill="#3D5A47"/>
      <text x="408" y="152" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">₹1,800 – ₹3,500</text>

      <text x="32" y="190" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">कोल्ड-प्रेस्ड व एसेंशियल ऑयल्स</text>
      <rect x="275" y="174" width="380" height="22" rx="4" fill="#E3EBE5"/><rect x="275" y="174" width="95" height="22" rx="4" fill="#B89146"/>
      <text x="382" y="190" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">₹1,200 – ₹2,500</text>

      <text x="32" y="228" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">अरोमा डिफ्यूज़र व लैंप सेटअप</text>
      <rect x="275" y="212" width="380" height="22" rx="4" fill="#E3EBE5"/><rect x="275" y="212" width="85" height="22" rx="4" fill="#57534E"/>
      <text x="372" y="228" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">₹600 – ₹2,500</text>

      <text x="32" y="260" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#57534E">*स्रोत: Flipkart, Amazon India व IndiaMART (दिसंबर 2026 अनुमानित मूल्य सीमा)</text>
    </svg>
  `,

  'draping-privacy-diagram': () => `
    <svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ग्राहक की गोपनीयता और ड्रेपिंग मानक">
      <rect width="760" height="270" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">प्रोफेशनल ड्रेपिंग (Draping) एवं प्राइवेसी मानक — गरिमा और आराम</text>
      <!-- Bed diagram -->
      <rect x="42" y="64" width="300" height="170" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <rect x="64" y="96" width="256" height="90" rx="12" fill="#FFFFFF" stroke="#3D5A47" stroke-width="2"/>
      <!-- Sheet covering body except active zone -->
      <rect x="130" y="98" width="188" height="86" rx="10" fill="#E3EBE5" stroke="#3D5A47" stroke-dasharray="4 3"/>
      <rect x="74" y="114" width="52" height="54" rx="8" fill="#F7EEDB" stroke="#B89146"/>
      <text x="100" y="145" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="10.5" font-weight="700" fill="#78350F">केवल सक्रिय</text>
      <text x="100" y="159" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="10.5" font-weight="700" fill="#78350F">भाग खुला</text>
      <text x="224" y="145" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" font-weight="700" fill="#3D5A47">शेष पूरा शरीर कॉटन शीट से ढका</text>
      <text x="192" y="216" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#57534E">टॉवल व शीट को हमेशा टक (Tuck) करके सुरक्षित रखें</text>

      <rect x="364" y="64" width="364" height="170" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="384" y="92" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#3D5A47">ड्रेपिंग के 4 अनिवार्य नियम:</text>
      <text x="384" y="120" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">1. कपड़े बदलते समय थेरेपिस्ट हमेशा कमरे से बाहर रहें।</text>
      <text x="384" y="144" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">2. जिस हिस्से की मसाज हो रही हो, केवल वही हिस्सा खोलें।</text>
      <text x="384" y="168" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">3. डिस्पोजेबल अंडरगारमेंट या ग्राहक के निजी वस्त्र का विकल्प दें।</text>
      <text x="384" y="192" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">4. घुटनों/टखनों के नीचे बोल्स्टर (कुशन) लगाकर आराम दें।</text>
      <text x="384" y="218" font-family="Noto Sans Devanagari, sans-serif" font-size="11" font-weight="700" fill="#78350F">गोपनीयता ही महिला ग्राहकों का सबसे बड़ा भरोसा है।</text>
    </svg>
  `,

  'client-consultation-flow': () => `
    <svg viewBox="0 0 760 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ग्राहक सेवा के 5 प्रोफेशनल चरण">
      <rect width="760" height="230" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">प्रोफेशनल क्लाइंट सेशन फ्लो — 5 चरणों की मानक प्रक्रिया (SOP)</text>
      ${[
        ['1. स्वागत', 'हर्बल टी/पानी,', 'शांत मुस्कुराहट', '#E3EBE5', '#3D5A47'],
        ['2. इनटेक फॉर्म', 'स्वास्थ्य जांच व', 'एलर्जी/दबाव पसंद', '#F7EEDB', '#B89146'],
        ['3. लिखित सहमति', 'Informed Consent', 'व गोपनीयता भरोसा', '#E3EBE5', '#3D5A47'],
        ['4. मसाज सेशन', 'ड्रेपिंग, तापमान', 'व प्रेशर चेक-इन', '#F7EEDB', '#B89146'],
        ['5. पोस्ट-केयर', 'पानी, आराम, फीडबैक', 'व अगली बुकिंग', '#E3EBE5', '#3D5A47'],
      ]
        .map(
          ([t, l1, l2, bg, st], idx) => `
        <rect x="${28 + idx * 144}" y="62" width="126" height="134" rx="10" fill="${bg}" stroke="${st}"/>
        <text x="${91 + idx * 144}" y="94" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13" font-weight="700" fill="#1C1917">${t}</text>
        <line x1="${44 + idx * 144}" y1="106" x2="${138 + idx * 144}" y2="106" stroke="${st}" stroke-opacity="0.35"/>
        <text x="${91 + idx * 144}" y="132" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">${l1}</text>
        <text x="${91 + idx * 144}" y="152" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11.5" fill="#1C1917">${l2}</text>
        <text x="${91 + idx * 144}" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="${st}">चरण 0${idx + 1}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'home-room-blueprint': () => `
    <svg viewBox="0 0 760 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="10x10 फीट होम मसाज रूम फ्लोर प्लान">
      <rect width="760" height="290" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">होम मसाज रूम ब्लूप्रिंट (आदर्श 10 × 10 फीट कमरे की व्यवस्था)</text>
      <!-- Room outer wall -->
      <rect x="42" y="54" width="330" height="210" fill="#FFFFFF" stroke="#1C1917" stroke-width="3"/>
      <!-- Door swing -->
      <path d="M42 214 L82 214 A40 40 0 0 1 42 254" fill="none" stroke="#B89146" stroke-width="2"/>
      <text x="72" y="252" font-family="Noto Sans Devanagari, sans-serif" font-size="10.5" fill="#78350F">प्रवेश द्वार (पर्दा)</text>
      <!-- Window -->
      <line x1="140" y1="54" x2="270" y2="54" stroke="#3D5A47" stroke-width="6"/>
      <text x="205" y="72" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="10" fill="#3D5A47">खिड़की (शीयर + ब्लैकआउट पर्दा)</text>
      <!-- Massage Table in Center -->
      <rect x="135" y="106" width="144" height="72" rx="6" fill="#E3EBE5" stroke="#3D5A47" stroke-width="2"/>
      <text x="207" y="140" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#3D5A47">मसाज टेबल / मैट</text>
      <text x="207" y="158" text-anchor="middle" font-size="10" fill="#57534E">(चारों ओर 2.5 फीट जगह)</text>
      <!-- Side trolley -->
      <rect x="305" y="114" width="52" height="56" rx="4" fill="#F7EEDB" stroke="#B89146"/>
      <text x="331" y="140" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="10" font-weight="700" fill="#78350F">तेल व</text>
      <text x="331" y="154" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="10" font-weight="700" fill="#78350F">ट्रॉली</text>
      <!-- Storage / Chair -->
      <rect x="54" y="68" width="56" height="44" rx="4" fill="#F3EFE7" stroke="#57534E"/>
      <text x="82" y="94" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="10" fill="#1C1917">कुर्सी/कपड़े</text>
      <rect x="290" y="212" width="70" height="40" rx="4" fill="#F3EFE7" stroke="#57534E"/>
      <text x="325" y="236" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="10" fill="#1C1917">तौलिया कैबिनेट</text>

      <!-- Checklist right -->
      <rect x="396" y="54" width="332" height="210" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="414" y="82" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#3D5A47">कमरा चुनने के 5 मुख्य बिंदु:</text>
      <text x="414" y="110" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• घर के मुख्य प्रवेश के पास हो ताकि निजता बनी रहे।</text>
      <text x="414" y="136" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• अटैच्ड या बिल्कुल पास स्वच्छ वॉशरूम उपलब्ध हो।</text>
      <text x="414" y="162" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• टेबल के चारों ओर कम से कम 2.5–3 फीट चलने की जगह।</text>
      <text x="414" y="188" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• परिवार की आवाजाही व शोर से अलग शांत कोना।</text>
      <text x="414" y="214" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">• पीली गर्म रोशनी (Warm Lamp) व वेंटिलेशन।</text>
      <text x="414" y="246" font-family="Noto Sans Devanagari, sans-serif" font-size="11" font-weight="700" fill="#9A3412">सुरक्षा: केवल पूर्व-पंजीकृत महिला क्लाइंट्स को ही प्रवेश।</text>
    </svg>
  `,

  'studio-floor-plan': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="400 वर्ग फुट कमर्शियल महिला मसाज स्टूडियो फ्लोर प्लान">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">कमर्शियल वेलनेस स्टूडियो लेआउट (आदर्श 400 – 500 Sq. Ft. प्लान)</text>
      <rect x="32" y="54" width="696" height="196" fill="#FFFFFF" stroke="#1C1917" stroke-width="2.5"/>
      <!-- Zone 1: Reception -->
      <rect x="32" y="54" width="210" height="196" fill="#F7EEDB" stroke="#B89146"/>
      <text x="137" y="94" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#78350F">रिसेप्शन एवं वेटिंग</text>
      <text x="137" y="116" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#1C1917">(120 Sq. Ft.)</text>
      <rect x="58" y="138" width="158" height="36" rx="5" fill="#FFFFFF" stroke="#B89146"/>
      <text x="137" y="160" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#1C1917">CCTV कैमरा केवल यहां अनिवार्य</text>
      <text x="137" y="218" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#57534E">कंसल्टेशन डेस्क व बिलिंग</text>

      <!-- Zone 2: Therapy Room 1 -->
      <rect x="242" y="54" width="180" height="196" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="332" y="94" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#3D5A47">थेरेपी रूम 1</text>
      <text x="332" y="116" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#1C1917">(100 Sq. Ft.)</text>
      <rect x="272" y="136" width="120" height="54" rx="6" fill="#FFFFFF" stroke="#3D5A47"/>
      <text x="332" y="167" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#3D5A47">बेड + अलार्म बेल</text>
      <text x="332" y="218" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="10.5" fill="#9A3412">अंदर से लॉक/CCTV निषेध</text>

      <!-- Zone 3: Therapy Room 2 -->
      <rect x="422" y="54" width="180" height="196" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="512" y="94" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="13.5" font-weight="700" fill="#3D5A47">थेरेपी रूम 2</text>
      <text x="512" y="116" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#1C1917">(100 Sq. Ft.)</text>
      <rect x="452" y="136" width="120" height="54" rx="6" fill="#FFFFFF" stroke="#3D5A47"/>
      <text x="512" y="167" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#3D5A47">बेड + अरोमा सेटअप</text>
      <text x="512" y="218" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="10.5" fill="#9A3412">सेल्फ-क्लोज़िंग दरवाजा</text>

      <!-- Zone 4: Washroom + Laundry -->
      <rect x="602" y="54" width="126" height="98" fill="#F3EFE7" stroke="#57534E"/>
      <text x="665" y="98" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#1C1917">वॉशरूम व शावर</text>
      <text x="665" y="118" text-anchor="middle" font-size="10.5" fill="#57534E">(45 Sq. Ft.)</text>

      <rect x="602" y="152" width="126" height="98" fill="#F3EFE7" stroke="#57534E"/>
      <text x="665" y="196" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#1C1917">लॉन्ड्री व स्टोरेज</text>
      <text x="665" y="216" text-anchor="middle" font-size="10.5" fill="#57534E">(35 Sq. Ft.)</text>
    </svg>
  `,

  'studio-monthly-cost-chart': () => `
    <svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="छोटे स्टूडियो का अनुमानित मासिक खर्च">
      <rect width="760" height="270" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Noto Sans Devanagari, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">छोटे स्टूडियो का अनुमानित मासिक संचालन खर्च (Tier-2 शहर उदाहरण: ₹48,000/माह)</text>
      ${[
        ['दुकान/कमरा किराया', '₹18,000 (37.5%)', 300, '#3D5A47'],
        ['1 सहायक महिला थेरेपिस्ट वेतन', '₹15,000 (31.3%)', 250, '#B89146'],
        ['तेल, शीट व डिस्पोजेबल सामग्री', '₹6,000 (12.5%)', 100, '#7D9B84'],
        ['बिजली, AC, पानी व लॉन्ड्री', '₹4,500 (9.4%)', 75, '#57534E'],
        ['डिजिटल मार्केटिंग व विविध', '₹4,500 (9.4%)', 75, '#9A3412'],
      ]
        .map(
          ([label, val, w, color], i) => `
        <text x="32" y="${78 + i * 36}" font-family="Noto Sans Devanagari, sans-serif" font-size="12" fill="#1C1917">${label}</text>
        <rect x="270" y="${62 + i * 36}" width="320" height="22" rx="4" fill="#F3EFE7"/>
        <rect x="270" y="${62 + i * 36}" width="${w}" height="22" rx="4" fill="${color}"/>
        <text x="605" y="${78 + i * 36}" font-family="Noto Sans Devanagari, sans-serif" font-size="12" font-weight="700" fill="#1C1917">${val}</text>
      `
        )
        .join('')}
      <text x="32" y="252" font-family="Noto Sans Devanagari, sans-serif" font-size="11" fill="#57534E">*अनुमानित उदाहरण: मेट्रो शहरों में किराया व वेतन शहर के क्षेत्र अनुसार अधिक हो सकता है।</text>
    </svg>
  `,
};
