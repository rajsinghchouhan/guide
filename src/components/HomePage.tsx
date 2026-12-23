import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Download,
  FileText,
  ShieldCheck,
  X,
} from 'lucide-react';
import { getEbookData } from '../data/ebookIndex';
import type { CaseStudyData, Language } from '../types/ebook';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HomePageProps {
  lang: Language;
  pdfPages: { hi: number; en: number };
  onChangeLang: (lang: Language) => void;
  onOpenDownloadPage: (sectionId?: string) => void;
}

type ScenarioFilter = 'all' | 'home' | 'studio';
type CurriculumTab = 'modules' | 'templates';

const GALLERY_ITEMS = {
  hi: [
    {
      src: '/src/assets/images/massage_strokes_guide_1797277650581.jpg',
      alt: 'सही ड्रेपिंग और बैक मसाज स्ट्रोक्स का संपादकीय चित्र',
      caption: 'अध्याय 5 · सुरक्षित ड्रेपिंग व 4 मूल स्ट्रोक्स',
    },
    {
      src: '/src/assets/images/head_foot_champi_1797277651364.jpg',
      alt: 'हेड चंपी और फुट मसाज वेलनेस सेटअप',
      caption: 'अध्याय 4 · चंपी एवं फुट रिलेक्सेशन सेवाएं',
    },
    {
      src: '/src/assets/images/massage_oils_equipment_1797274718084.jpg',
      alt: 'कोल्ड-प्रेस्ड तेल, तौलिये और स्पा उपकरण',
      caption: 'अध्याय 6 · तेल व उपकरण खरीद मूल्य गाइड',
    },
    {
      src: '/src/assets/images/financial_ledger_desk_1797277668078.jpg',
      alt: 'दैनिक बहीखाता और आय-व्यय योजना डेस्क',
      caption: 'अध्याय 12–13 · ₹5,000/दिन मॉडल व ROI',
    },
  ],
  en: [
    {
      src: '/src/assets/images/massage_strokes_guide_1797277650581.jpg',
      alt: 'Proper draping and upper-back massage strokes illustration',
      caption: 'Ch 5 · Safe Draping & 4 Core Strokes',
    },
    {
      src: '/src/assets/images/head_foot_champi_1797277651364.jpg',
      alt: 'Head champi and soothing foot massage setup',
      caption: 'Ch 4 · Head Champi & Foot Wellness',
    },
    {
      src: '/src/assets/images/massage_oils_equipment_1797274718084.jpg',
      alt: 'Cold-pressed carrier oils, fresh towels, and wellness supplies',
      caption: 'Ch 6 · Equipment & Oil Price Guide',
    },
    {
      src: '/src/assets/images/financial_ledger_desk_1797277668078.jpg',
      alt: 'Daily income and expense ledger desk',
      caption: 'Ch 12–13 · ₹5,000/Day Model & ROI',
    },
  ],
};

const FAQ_ITEMS = {
  hi: [
    {
      q: 'क्या मुझे हिंदी और English दोनों PDF एक साथ मिलेंगी?',
      a: 'हाँ। PDF डाउनलोड पेज पर जाकर आप बिना किसी अतिरिक्त चरण के 133 पृष्ठों की संपूर्ण हिंदी PDF और 141 पृष्ठों की संपूर्ण English PDF — दोनों डाउनलोड कर सकती हैं या ऑनलाइन पढ़ सकती हैं।',
    },
    {
      q: 'क्या सच में ₹5,000 रोज़ाना की कमाई की गारंटी है?',
      a: 'बिल्कुल नहीं। “₹5,000 रोज़ाना” एक स्थापित और सक्रिय ग्राहक आधार वाले व्यवसाय का यथार्थवादी सकल राजस्व लक्ष्य (Target Revenue Scenario) है — उदाहरण के लिए 4 ग्राहक × ₹1,250 औसत शुल्क। ई-बुक में धीमे दिनों (75% ऑक्यूपेंसी), तेल/लॉन्ड्री खर्च, किराए और वास्तविक शुद्ध लाभ की पूरी गणना दी गई है।',
    },
    {
      q: 'इस बिज़नेस को शुरू करने में कम से कम कितना निवेश लगता है?',
      a: 'आप घर से ₹5,000 माइक्रो स्टार्टर किट (फ्लोर थेरेपी मैट, तौलिये, तेल, स्वच्छता किट) के साथ शुरुआत कर सकती हैं। गाइड में ₹5,000 से लेकर ₹1,00,000 तक के 5 अलग-अलग बजट मॉडल विस्तार से समझाए गए हैं।',
    },
    {
      q: 'क्या 1–2 दिन में बिना ट्रेनिंग के फुल-बॉडी मसाज शुरू कर सकती हैं?',
      a: 'नहीं। पहले 48 घंटों में आप प्लानिंग, प्राइसिंग, किट खरीद, Udyam पंजीकरण और सुरक्षित बेसिक सेटअप पूरा कर सकती हैं। फुल-बॉडी या प्रीनेटल जैसी सेवाओं से पहले B&WSSC (NSQF Level 3/4) या मान्यता प्राप्त संस्थान से व्यावहारिक प्रशिक्षण अनिवार्य रूप से अनुशंसित है।',
    },
    {
      q: 'क्या इसमें कानूनी नियम (Udyam, GST, नगर निगम) शामिल हैं?',
      a: 'हाँ। अध्याय 10 में मुफ्त Udyam MSME पंजीकरण, ₹20 लाख टर्नओवर के बाद GST (SAC 999729, बिना ITC के 5%), स्थानीय शॉप्स एंड एस्टैब्लिशमेंट नियम और महिला ग्राहकों की गोपनीयता सुरक्षा विस्तार से दी गई है।',
    },
    {
      q: 'PDF मोबाइल और प्रिंट दोनों में कैसी दिखेगी?',
      a: 'दोनों PDF A4 साइज में साफ देवनागरी व अंग्रेज़ी Noto फ़ॉन्ट्स, क्लिकेबल विषय-सूची, 13 संपादकीय तस्वीरों, तकनीकी आरेखों और प्रिंट-रेडी सहमति फॉर्म के साथ तैयार की गई हैं, जिन्हें आप फोन, लैपटॉप या प्रिंटर पर आसानी से उपयोग कर सकती हैं।',
    },
  ],
  en: [
    {
      q: 'Do I get both the English and Hindi PDFs?',
      a: 'Yes. On the PDF Download Page you can download both the complete 141-page English PDF and the 133-page Hindi PDF anytime, or read every chapter interactively online.',
    },
    {
      q: 'Is ₹5,000 per day guaranteed income?',
      a: 'No. "₹5,000 daily" illustrates a target gross-revenue scenario for an established, active practice (for example, 4 women clients × ₹1,250 average fee). The handbook walks through realistic expenses, rent, slow months (75% occupancy), and actual net profit math.',
    },
    {
      q: 'How much minimum capital is needed to start?',
      a: 'You can start lean at home with a ₹5,000 micro starter kit (floor therapy mat, clean cotton linens, oils, hygiene essentials). Inside Chapter 13 you get side-by-side budgets for five tiers from ₹5,000 up to a ₹1,00,000 small studio.',
    },
    {
      q: 'Can I start full-body massage in 1–2 days without training?',
      a: 'No. Within 48 hours you can realistically finish planning, service menus, buying essentials, Udyam MSME registration, and preparing your room. Hands-on training from a B&WSSC (NSQF Level 3/4) or accredited institute is strongly recommended before offering full-body or prenatal treatments.',
    },
    {
      q: 'Are Indian legal and tax rules covered accurately?',
      a: 'Yes. Chapter 10 covers free Udyam MSME registration, GST SAC 999729 (5% without ITC once crossing threshold), municipal Shops & Establishments rules, police verification for hired staff, and women’s privacy boundaries.',
    },
    {
      q: 'How do I receive and use the PDFs?',
      a: 'Click "Open PDF Download Page" anywhere on this page to instantly access direct A4 PDF downloads, clickable table of contents, the interactive ₹5,000/day calculator, and all 15 printable forms & scripts.',
    },
  ],
};

export function HomePage({
  lang,
  pdfPages,
  onChangeLang,
  onOpenDownloadPage,
}: HomePageProps) {
  const isEn = lang === 'en';
  const ebookData = useMemo(() => getEbookData(lang), [lang]);
  const [scenarioFilter, setScenarioFilter] = useState<ScenarioFilter>('all');
  const [curriculumTab, setCurriculumTab] = useState<CurriculumTab>('modules');
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  const allCaseStudies: CaseStudyData[] = useMemo(() => {
    const ch18 = ebookData.chapters.find((c) => c.number === 18);
    if (!ch18) return [];
    return ch18.blocks
      .filter((b): b is Extract<typeof b, { type: 'caseStudy' }> => b.type === 'caseStudy')
      .map((b) => b.data);
  }, [ebookData]);

  const filteredScenarios = useMemo(() => {
    if (scenarioFilter === 'home') {
      return allCaseStudies.filter((cs) => ['cs-1', 'cs-2', 'cs-4'].includes(cs.id));
    }
    if (scenarioFilter === 'studio') {
      return allCaseStudies.filter((cs) => ['cs-3', 'cs-5'].includes(cs.id));
    }
    return allCaseStudies;
  }, [allCaseStudies, scenarioFilter]);

  const painPoints = isEn
    ? [
        {
          title: 'Monthly Household Budget Pressure',
          body: 'Fixed salaries rarely stretch to cover rising home expenses, school fees, or savings — leaving little financial freedom.',
        },
        {
          title: 'Limited Flexible Work Options',
          body: 'Traditional 9-to-6 jobs demand long commutes, rigid hours, and fixed pay with very little room to balance family life.',
        },
        {
          title: 'Fear of Heavy Shop Rent & Risk',
          body: 'Opening a commercial parlour often locks up ₹1–₹3 lakh in deposits, rent, and interiors before your very first client walks in.',
        },
        {
          title: 'Confusion Over Safety, Rules & Pricing',
          body: 'Without clear guidance on hygiene, draping, legal registrations, and fair pricing, beginners either undercharge or stall.',
        },
      ]
    : [
        {
          title: 'हर महीने बजट और बचत की चिंता',
          body: 'बढ़ते घर खर्च और सीमित आय के कारण अपनी खुद की आर्थिक पहचान और आपातकालीन बचत बनाना मुश्किल हो जाता है।',
        },
        {
          title: 'परिवार और काम के बीच समय का दबाव',
          body: 'फिक्स 9-से-6 जॉब में आने-जाने का समय, बॉस की सख्ती और कम वेतन की वजह से परिवार को समय देना कठिन होता है।',
        },
        {
          title: 'महंगी दुकान और बड़े निवेश का डर',
          body: 'बिना ग्राहक बनाए ही ₹1–₹3 लाख किराया, डिपॉजिट और फर्नीचर में लगाने का जोखिम अधिकतर महिलाओं को रोक देता है।',
        },
        {
          title: 'सही नियम, सुरक्षा और रेट कार्ड की उलझन',
          body: 'हाइजीन, सहमति फॉर्म, कानूनी रजिस्ट्रेशन और सही प्राइसिंग की स्पष्ट जानकारी न होने से काम या तो सस्ते में होता है या अटक जाता है।',
        },
      ];

  const dayTimeline = isEn
    ? [
        {
          time: '09:30 AM',
          title: 'Calm Morning & Room Prep',
          desc: 'Complete family chores on your own rhythm. Wipe the bed, lay fresh single-use cotton linen, and check warm towel stock.',
        },
        {
          time: '11:30 AM',
          title: 'First Women-Only Appointment',
          desc: 'A regular neighbourhood client arrives for a 60-minute relaxation session (₹1,250). Complete quick intake check and respectful draping.',
        },
        {
          time: '01:30 PM',
          title: 'Lunch & Family Break',
          desc: 'Zero office commute. Refresh, have lunch at home, rest your wrists, and stay available for your family.',
        },
        {
          time: '04:00 PM – 07:30 PM',
          title: 'Afternoon / Evening Slots & Follow-Up',
          desc: 'Serve 2–3 pre-booked women clients from nearby apartments, collect UPI payments cleanly, and send polite WhatsApp aftercare notes.',
        },
      ]
    : [
        {
          time: 'सुबह 09:30',
          title: 'शांत शुरुआत और रूम की तैयारी',
          desc: 'घर के जरूरी काम निपटाकर अपनी सुविधा से शुरुआत। मसाज बेड सैनिटाइज करें, नई सूती चादर बिछाएं और साफ तौलिये तैयार रखें।',
        },
        {
          time: 'दोपहर 11:30',
          title: 'पहली महिला क्लाइंट सेशन',
          desc: 'आस-पड़ोस की नियमित क्लाइंट 60-मिनट रिलेक्सेशन सेशन (₹1,250) के लिए आती हैं। स्वास्थ्य जांच व सुरक्षित ड्रेपिंग के साथ सेवा दें।',
        },
        {
          time: 'दोपहर 01:30',
          title: 'लंच और परिवार के साथ समय',
          desc: 'कोई ऑफिस भागदौड़ नहीं। घर पर आराम से भोजन करें, हाथों को आराम दें और बच्चों या परिवार की जिम्मेदारी आसानी से निभाएं।',
        },
        {
          time: 'शाम 04:00 – 07:30',
          title: 'शाम के अपॉइंटमेंट व फॉलो-अप',
          desc: 'पास की सोसाइटी से 2–3 प्री-बुक की हुई महिला क्लाइंट्स को सेवा दें, UPI पेमेंट रिकॉर्ड करें और विनम्र व्हाट्सएप केयर संदेश भेजें।',
        },
      ];

  const comparisonRows = isEn
    ? [
        {
          topic: 'Startup Budget',
          without: 'Buying pricey, unused machines or signing costly rent leases too early',
          withGuide: 'Clear ₹5K to ₹1L tiered checklists buying only what pays back fast',
        },
        {
          topic: 'Safety & Hygiene',
          without: 'Guesswork on pressure, oil allergies, draping, or contraindications',
          withGuide: 'Structured stroke flow, red-flag medical checks & printed consent forms',
        },
        {
          topic: 'Legal Compliance',
          without: 'Confusion about Udyam MSME, GST rules, or municipal permissions',
          withGuide: 'Plain-language Indian rules: Udyam, GST SAC 999729 & privacy boundaries',
        },
        {
          topic: 'Pricing & Income Math',
          without: 'Undercharging ₹300–₹400 and burning out with zero real profit',
          withGuide: 'Cost-backed pricing sheet, ₹5K/day target math & slow-month buffer',
        },
        {
          topic: 'Finding Clients',
          without: 'Waiting passively for walk-ins or wasting money on random ads',
          withGuide: '30-day launch plan, WhatsApp scripts, Google Profile & society referrals',
        },
      ]
    : [
        {
          topic: 'शुरुआती बजट',
          without: 'महंगे गैर-जरूरी उपकरण और जल्दी दुकान का भारी किराया बांध लेना',
          withGuide: '₹5K से ₹1L तक के 5 स्पष्ट बजट मॉडल — सिर्फ जरूरी और जल्दी रिटर्न देने वाला सामान',
        },
        {
          topic: 'सुरक्षा व हाइजीन',
          without: 'प्रेशर, एलर्जी, ड्रेपिंग और किन स्थितियों में मसाज न करें — इसकी अनिश्चितता',
          withGuide: 'स्टेप-बाय-स्टेप स्ट्रोक्स, स्वास्थ्य सुरक्षा नियम व प्रिंट-रेडी सहमति फॉर्म',
        },
        {
          topic: 'कानूनी जानकारी',
          without: 'Udyam MSME, GST या नगर निगम नियमों को लेकर लगातार उलझन',
          withGuide: 'सरल भाषा में भारतीय नियम: Udyam, GST SAC 999729 व गोपनीयता सुरक्षा',
        },
        {
          topic: 'प्राइसिंग व मुनाफा',
          without: 'बहुत कम रेट (₹300–₹400) रखकर थकान ज़्यादा और शुद्ध लाभ लगभग शून्य',
          withGuide: 'लागत आधारित रेट कार्ड, ₹5,000/दिन लक्ष्य गणित व धीमे महीने का बफर',
        },
        {
          topic: 'ग्राहक कैसे मिलें',
          without: 'अनुमान के सहारे इंतजार करना या बिना योजना के विज्ञापन में पैसे गंवाना',
          withGuide: '30-दिवसीय दैनिक प्लान, व्हाट्सएप स्क्रिप्ट, गूगल प्रोफाइल व रेफरल सिस्टम',
        },
      ];

  const gallery = GALLERY_ITEMS[lang];
  const faqs = FAQ_ITEMS[lang];

  return (
    <div id="home" className="bg-[#FBF9F5] text-[#1C1917]">
      {/* Compact bilingual announcement bar inspired by landing page top strip */}
      <div className="border-b border-[#D6CEBE] bg-[#E3EBE5]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs text-[#1C1917] sm:px-6">
          <p className="font-medium">
            {isEn
              ? `Bilingual Edition Included · ${pdfPages.en}-Page English PDF & ${pdfPages.hi}-Page Hindi PDF · Instant Access`
              : `द्विभाषी संस्करण शामिल · ${pdfPages.hi} पृष्ठ हिंदी PDF एवं ${pdfPages.en} पृष्ठ English PDF · तुरंत एक्सेस`}
          </p>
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

      {/* 1. HERO SECTION */}
      <section className="border-b border-[#D6CEBE] bg-[#FBF9F5]">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="mb-4 flex flex-col items-start gap-1 text-xs font-semibold tracking-wide text-[#78350F] sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
                  <span>
                    {isEn
                      ? "India's Women-Only Wellness Business Handbook"
                      : 'भारत की महिलाओं के लिए संपूर्ण वेलनेस बिज़नेस गाइड'}
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·
                  </span>
                  <span>
                    {isEn
                      ? `Updated ${ebookData.meta.researchDate}`
                      : `अद्यतन ${ebookData.meta.researchDate}`}
                  </span>
                </div>

                <h1 className="font-editorial headline-balance text-3xl font-bold leading-[1.24] text-[#1C1917] sm:text-4xl lg:text-[3.15rem]">
                  {isEn
                    ? 'Start Your Own Ladies Massage Business from Home — With Dignity, Safety & Real Profit Math'
                    : 'बिना बड़े निवेश के घर से शुरू करें अपना लेडीज़ मसाज बिज़नेस — ₹5,000 रोज़ाना तक के लक्ष्य का पूरा रोडमैप'}
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-[1.78] text-[#44403C] sm:text-lg">
                  {isEn
                    ? 'Across India, women seek clean, safe, strictly ladies-only massage services — yet rarely find one they trust. This step-by-step handbook shows homemakers, beauticians, and beginners how to launch legally, price sustainably, and win repeat neighbourhood clients.'
                    : 'आज भारत में लाखों महिलाएं एक स्वच्छ, सुरक्षित और सिर्फ महिलाओं के लिए भरोसेमंद मसाज सेवा ढूंढ रही हैं। यह व्यावहारिक ई-बुक गृहिणियों और शुरुआती महिलाओं को कानूनी रूप से, सुरक्षित तरीके से और सही मुनाफे के साथ अपना काम शुरू करना सिखाती है।'}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-[#1C1917] sm:grid-cols-2">
                  {(isEn
                    ? [
                        'Start lean from home (₹5,000–₹25,000 tiers)',
                        'Both Hindi (133p) & English (141p) PDFs included',
                        'Safe strokes, draping & client consent forms',
                        'Udyam MSME, GST SAC 999729 & privacy rules',
                      ]
                    : [
                        'घर से कम पूंजी में शुरुआत (₹5,000–₹25,000 मॉडल)',
                        'हिंदी (133 पृष्ठ) व English (141 पृष्ठ) दोनों PDF',
                        'सुरक्षित स्ट्रोक्स, ड्रेपिंग व सहमति फॉर्म शामिल',
                        'Udyam MSME, GST SAC 999729 व सुरक्षा नियम',
                      ]
                  ).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#3D5A47]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenDownloadPage()}
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#3D5A47] px-6 py-3 text-sm font-semibold text-[#FBF9F5] transition-colors duration-150 hover:bg-[#2E4536] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5A47]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {isEn
                        ? 'Go to PDF Download Page'
                        : 'PDF डाउनलोड पेज पर जाएं'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#curriculum"
                    className="min-h-[44px] px-2 py-2.5 text-sm font-semibold text-[#78350F] underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5A47]"
                  >
                    {isEn ? 'See All 21 Chapters & 15 Bonuses ↓' : '21 अध्याय व 15 बोनस देखें ↓'}
                  </a>
                </div>
              </div>

              <div className="mt-8 flex items-start gap-3 rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#3D5A47]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-[#44403C]">
                  {isEn ? (
                    <>
                      <strong>Honest Target Note:</strong> Figures such as ₹5,000/day reflect an
                      illustrative gross-revenue scenario for an active, established client base —
                      not guaranteed income. Full expense, slow-month, and safety disclosures are
                      included throughout the guide.
                    </>
                  ) : (
                    <>
                      <strong>ईमानदार व्यावसायिक सूचना:</strong> “₹5,000 रोज़ाना” एक स्थापित ग्राहक आधार वाले
                      सक्रिय व्यवसाय का संभावित सकल राजस्व लक्ष्य है — गारंटीकृत आय नहीं। पूरी किताब में वास्तविक
                      खर्च, धीमे महीने और सुरक्षा सीमाएं स्पष्ट रूप से दी गई हैं।
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[360px] overflow-hidden rounded-xl border border-[#D6CEBE] bg-[#24382B]">
                <img
                  src={resolveAssetUrl('/src/assets/images/ebook_cover_spa_1797274716180.jpg')}
                  alt={
                    isEn
                      ? 'Serene women wellness massage oil and linen setup'
                      : 'स्वच्छ और शांत महिला मसाज एवं वेलनेस सेटअप'
                  }
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/88 via-[#1C1917]/28 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-[#FBF9F5]">
                  <div className="text-xs font-semibold tracking-wider text-[#DFC388]">
                    {isEn
                      ? 'HINDI + ENGLISH COMPLETE PACKAGE'
                      : 'हिंदी + ENGLISH संपूर्ण पैकेज'}
                  </div>
                  <div className="font-editorial mt-1.5 text-lg font-semibold leading-snug sm:text-[1.2rem]">
                    {isEn
                      ? `${pdfPages.en}p English · ${pdfPages.hi}p Hindi · 15 Templates`
                      : `${pdfPages.hi} पृष्ठ हिंदी · ${pdfPages.en} पृष्ठ English · 15 फॉर्म`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column summary strip below hero split */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#D6CEBE] pt-8 sm:grid-cols-4">
            <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
              <div className="text-xs text-[#57534E]">
                {isEn ? 'Total PDF Pages' : 'कुल PDF पृष्ठ'}
              </div>
              <div className="font-editorial mt-1 text-2xl font-bold tabular-nums text-[#3D5A47]">
                {isEn ? `${pdfPages.en} / ${pdfPages.hi}` : `${pdfPages.hi} / ${pdfPages.en}`}
              </div>
              <div className="mt-0.5 text-xs text-[#57534E]">
                {isEn ? 'English & Hindi A4 editions' : 'हिंदी और English A4 संस्करण'}
              </div>
            </div>
            <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
              <div className="text-xs text-[#57534E]">
                {isEn ? 'Structured Learning' : 'संरचित अध्याय'}
              </div>
              <div className="font-editorial mt-1 text-2xl font-bold tabular-nums text-[#3D5A47]">
                {isEn ? '21 Chapters' : '21 अध्याय'}
              </div>
              <div className="mt-0.5 text-xs text-[#57534E]">
                {isEn ? '6 parts, Day 1 to scaling' : '6 भाग, शुरुआत से स्केलिंग तक'}
              </div>
            </div>
            <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
              <div className="text-xs text-[#57534E]">
                {isEn ? 'Minimum Capital' : 'न्यूनतम शुरुआत'}
              </div>
              <div className="font-editorial mt-1 text-2xl font-bold tabular-nums text-[#3D5A47]">
                ₹5,000+
              </div>
              <div className="mt-0.5 text-xs text-[#57534E]">
                {isEn ? '5 tiers (₹5K up to ₹1L)' : '5 बजट स्तर (₹5K से ₹1L)'}
              </div>
            </div>
            <div className="rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-4">
              <div className="text-xs text-[#57534E]">
                {isEn ? 'Actionable Toolkit' : 'व्यावहारिक टूलकिट'}
              </div>
              <div className="font-editorial mt-1 text-2xl font-bold tabular-nums text-[#3D5A47]">
                {isEn ? '15 Templates' : '15 टेम्पलेट्स'}
              </div>
              <div className="mt-0.5 text-xs text-[#57534E]">
                {isEn ? 'Forms, checklists & scripts' : 'फॉर्म, चेकलिस्ट व स्क्रिप्ट'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PAIN POINTS — WHO THIS GUIDE IS FOR */}
      <section id="who-for" className="scroll-mt-20 border-b border-[#D6CEBE] bg-[#F3EFE7] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wider text-[#78350F]">
              {isEn ? 'Does This Sound Familiar?' : 'क्या आप भी इन चुनौतियों का सामना कर रही हैं?'}
            </div>
            <h2 className="font-editorial headline-balance mt-1.5 text-3xl font-bold text-[#1C1917] sm:text-4xl">
              {isEn
                ? 'Why So Many Talented Women Wait Years Before Starting'
                : 'अधिकतर महिलाएं सही शुरुआत के लिए वर्षों क्यों रुक जाती हैं?'}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {painPoints.map((pt, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-6"
              >
                <div className="text-xs font-bold tabular-nums text-[#9A3412]">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="font-editorial mt-2 text-xl font-bold leading-snug text-[#1C1917]">
                  {pt.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#44403C]">{pt.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. A DAY IN YOUR OWN FLEXIBLE PRACTICE */}
      <section className="border-b border-[#D6CEBE] bg-[#FBF9F5] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-xl border border-[#D6CEBE] bg-[#F3EFE7]">
                <img
                  src={resolveAssetUrl('/src/assets/images/home_massage_room_1797274715920.jpg')}
                  alt={
                    isEn
                      ? 'Clean dedicated home wellness massage room setup'
                      : 'घर के एक कमरे में बना स्वच्छ और शांत मसाज सेटअप'
                  }
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[320px] w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="text-xs font-semibold tracking-wider text-[#78350F]">
                  {isEn
                    ? 'Imagine a Calm, Respectful Daily Schedule'
                    : 'कल्पना करें एक संतुलित और सम्मानजनक दिनचर्या की'}
                </div>
                <h2 className="font-editorial headline-balance mt-1.5 text-3xl font-bold text-[#1C1917] sm:text-4xl">
                  {isEn
                    ? 'Build Around Your Family — On Appointments You Approve'
                    : 'परिवार के साथ संतुलन — अपनी पसंद के समय पर बुकिंग'}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#57534E]">
                  {isEn
                    ? 'Example illustrative schedule for an established solo home-based practitioner serving strictly women clients by pre-booked appointments:'
                    : 'एक स्थापित सोलो होम-बेस्ड वेलनेस प्रैक्टिशनर की सामान्य दिनचर्या का उदाहरण (केवल पूर्व-बुक की गई महिला क्लाइंट्स के साथ):'}
                </p>

                <ol className="mt-7 divide-y divide-[#D6CEBE] border-y border-[#D6CEBE]">
                  {dayTimeline.map((step, idx) => (
                    <li
                      key={idx}
                      className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                    >
                      <div className="text-xs font-bold tabular-nums text-[#3D5A47] sm:col-span-3 sm:pt-0.5">
                        {step.time}
                      </div>
                      <div className="sm:col-span-9">
                        <div className="text-sm font-bold text-[#1C1917]">{step.title}</div>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#44403C]">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#57534E]">
                  {isEn
                    ? 'Test exact client numbers, oil costs & slow-month profit in our calculator.'
                    : 'अपने शहर के किराए व ग्राहक संख्या के अनुसार असली गणित कैलकुलेटर में देखें।'}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenDownloadPage('calculator')}
                  className="text-xs font-semibold text-[#3D5A47] underline-offset-4 hover:underline whitespace-nowrap"
                >
                  {isEn ? 'Open Revenue Calculator →' : 'राजस्व कैलकुलेटर खोलें →'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE 3-PILLAR MODEL (ASYMMETRIC BENTO) */}
      <section className="border-b border-[#D6CEBE] bg-[#F3EFE7] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wider text-[#78350F]">
              {isEn ? 'The Home & Neighbourhood Model' : 'क्यों यह मॉडल सबसे सुरक्षित और व्यावहारिक है?'}
            </div>
            <h2 className="font-editorial headline-balance mt-1.5 text-3xl font-bold text-[#1C1917] sm:text-4xl">
              {isEn
                ? 'Three Reasons a Ladies-Only Wellness Service Scales Quietly'
                : 'कम जोखिम में भरोसा जीतने के तीन प्रमुख स्तंभ'}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Marquee pillar */}
            <article className="overflow-hidden rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] lg:col-span-7">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#E3EBE5]">
                <img
                  src={resolveAssetUrl('/src/assets/images/portable_kit_launch_1797277651576.jpg')}
                  alt={
                    isEn
                      ? 'Compact portable massage launch kit ready for home startup'
                      : 'घर से शुरुआत करने के लिए कॉम्पैक्ट पोर्टेबल मसाज किट'
                  }
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="text-xs font-semibold text-[#78350F]">
                  {isEn ? '01 · Zero Heavy Shop Rent' : '01 · भारी दुकान किराए से आज़ादी'}
                </div>
                <h3 className="font-editorial mt-1.5 text-2xl font-bold text-[#1C1917]">
                  {isEn
                    ? 'Start in a Single Clean Room or With a Portable Kit'
                    : 'एक साफ कमरे या पोर्टेबल किट से शुरुआत करें'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                  {isEn
                    ? 'Instead of locking up savings in commercial deposits, Chapters 3, 6 & 8 walk you through exact ₹5,000–₹25,000 setups — linen counts, warmers, lighting, ventilation, and storage — so you reach break-even far sooner.'
                    : 'कमर्शियल डिपॉजिट में बचत फंसाने के बजाय, अध्याय 3, 6 और 8 में ₹5,000 से ₹25,000 तक के संपूर्ण होम-रूम व पोर्टेबल सेटअप, तौलिया संख्या, रोशनी और स्टोरेज की पूरी सूची दी गई है।'}
                </p>
              </div>
            </article>

            {/* Stacked two pillars */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <article className="flex flex-1 flex-col justify-between overflow-hidden rounded-xl border border-[#D6CEBE] bg-[#FBF9F5]">
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#E3EBE5]">
                  <img
                    src={resolveAssetUrl('/src/assets/images/hygiene_draping_setup_1797277667123.jpg')}
                    alt={
                      isEn
                        ? 'Freshly laundered towels and towel warmer hygiene setup'
                        : 'स्वच्छ तौलिये और स्टरलाइज़र हाइजीन सेटअप'
                    }
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="text-xs font-semibold text-[#78350F]">
                    {isEn ? '02 · Trust & Hygiene Win Repeat Clients' : '02 · स्वच्छता से बनता है पक्का भरोसा'}
                  </div>
                  <h3 className="font-editorial mt-1 text-xl font-bold text-[#1C1917]">
                    {isEn
                      ? 'Hospital-Grade Cleanliness & Respectful Draping'
                      : 'साफ लिनन, सुरक्षित ड्रेपिंग और विनम्र सेवा'}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#44403C]">
                    {isEn
                      ? 'Women stay loyal where they feel spotless, unhurried, and completely safe — driving organic word-of-mouth inside apartment societies.'
                      : 'जहाँ महिलाओं को पूरी स्वच्छता, सम्मान और आराम मिलता है, वे खुद अपने परिवार और सोसाइटी में आपका नाम आगे बढ़ाती हैं।'}
                  </p>
                </div>
              </article>

              <article className="flex flex-1 flex-col justify-between rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-6">
                <div>
                  <div className="text-xs font-semibold text-[#78350F]">
                    {isEn ? '03 · Demand Right in Your Locality' : '03 · ग्राहक आपके अपने मोहल्ले में'}
                  </div>
                  <h3 className="font-editorial mt-1 text-xl font-bold text-[#1C1917]">
                    {isEn
                      ? 'Working Women, Homemakers & New Mothers Nearby'
                      : 'कामकाजी महिलाएं, गृहिणियां व नई माताएं'}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#44403C]">
                    {isEn
                      ? 'You do not need a metro mall address. Chapter 14 maps how to book your first 10 clients organically from nearby apartments, yoga groups, ladies parlours, and Google Business Profile.'
                      : 'आपको बड़े मॉल में दुकान की जरूरत नहीं। अध्याय 14 बताता है कि आसपास की सोसाइटी, योग ग्रुप, लेडीज़ पार्लर और गूगल प्रोफाइल से शुरुआती 10 ग्राहक कैसे जोड़ें।'}
                  </p>
                </div>
                <div className="mt-4 border-t border-[#E5DFD3] pt-3 text-xs font-semibold text-[#3D5A47]">
                  {isEn
                    ? 'Part-time weekends or full-time — your pace.'
                    : 'पार्ट-टाइम या फुल-टाइम — चुनाव पूरी तरह आपका।'}
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 5. REALISTIC CASE SCENARIOS (FROM CHAPTER 18 — HONEST PROOF) */}
      <section className="border-b border-[#D6CEBE] bg-[#FBF9F5] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[#D6CEBE] pb-6 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold tracking-wider text-[#78350F]">
                {isEn
                  ? 'Illustrative Scenarios from Chapter 18 · Real Expense Math'
                  : 'अध्याय 18 से 5 यथार्थवादी परिदृश्य · असली खर्च गणित'}
              </div>
              <h2 className="font-editorial mt-1 text-3xl font-bold text-[#1C1917] sm:text-4xl">
                {isEn
                  ? 'How Different Indian Budgets Map to Monthly Outcomes'
                  : 'अलग-अलग बजट से भारत में संभावित बिज़नेस मॉडल'}
              </h2>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#57534E]">
                {isEn
                  ? 'Note: These are transparent, educational hypothetical profiles — not fabricated buyer testimonials — built to show realistic startup costs, monthly expenses, and challenges.'
                  : 'नोट: ये काल्पनिक किंतु यथार्थवादी शैक्षिक केस स्टडीज हैं (नकली रिव्यू नहीं), ताकि आप असली पूंजी, मासिक खर्च और शुरुआती चुनौतियां सही से समझ सकें।'}
              </p>
            </div>

            <div className="inline-flex rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-1 shrink-0 self-start md:self-auto">
              {(
                [
                  { id: 'all', label: isEn ? 'All (5)' : 'सभी (5)' },
                  { id: 'home', label: isEn ? 'Home-Based' : 'होम-बेस्ड' },
                  { id: 'studio', label: isEn ? 'Studio & Team' : 'स्टूडियो व टीम' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScenarioFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    scenarioFilter === tab.id
                      ? 'bg-[#3D5A47] text-[#FBF9F5]'
                      : 'text-[#44403C] hover:text-[#1C1917]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredScenarios.map((cs) => (
              <article
                key={cs.id}
                className="flex flex-col justify-between rounded-xl border border-[#D6CEBE] bg-[#F3EFE7]/60 p-5"
              >
                <div>
                  <div className="text-[11px] font-semibold text-[#9A3412]">{cs.label}</div>
                  <h3 className="font-editorial mt-1 text-xl font-bold leading-snug text-[#1C1917]">
                    {cs.title}
                  </h3>
                  <div className="mt-1 text-xs text-[#57534E]">
                    {cs.profile} · {cs.cityType}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#44403C]">
                    <strong>{isEn ? 'Capital:' : 'निवेश:'}</strong> {cs.startingInvestment}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#D6CEBE] pt-4 text-xs tabular-nums">
                  <div>
                    <span className="block text-[11px] text-[#57534E]">
                      {isEn ? 'Monthly Revenue' : 'मासिक राजस्व'}
                    </span>
                    <strong className="mt-0.5 block font-bold text-[#1C1917]">
                      {cs.monthlyRevenue.split('(')[0].trim()}
                    </strong>
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#3D5A47]">
                      {isEn ? 'Est. Net Profit' : 'अनुमानित लाभ'}
                    </span>
                    <strong className="mt-0.5 block font-bold text-[#3D5A47]">
                      {cs.netProfit.split('(')[0].trim()}
                    </strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EXACTLY WHAT'S INSIDE — 6 MODULES (21 CHAPTERS) + 15 BONUSES */}
      <section id="curriculum" className="scroll-mt-20 border-b border-[#D6CEBE] bg-[#F3EFE7] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[#D6CEBE] pb-6 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold tracking-wider text-[#78350F]">
                {isEn
                  ? 'Complete Table of Contents · Inside Both PDFs'
                  : 'दोनों PDF के अंदर आपको ठीक-ठीक क्या मिलेगा'}
              </div>
              <h2 className="font-editorial mt-1 text-3xl font-bold text-[#1C1917] sm:text-4xl">
                {isEn
                  ? '6 Structured Parts (21 Chapters) + 15 Ready-to-Use Templates'
                  : '6 संपूर्ण भाग (21 अध्याय) + 15 रेडी-टू-यूज़ बोनस टेम्पलेट्स'}
              </h2>
            </div>

            <div className="inline-flex rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] p-1 shrink-0 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setCurriculumTab('modules')}
                className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  curriculumTab === 'modules'
                    ? 'bg-[#3D5A47] text-[#FBF9F5]'
                    : 'text-[#44403C] hover:text-[#1C1917]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isEn ? '6 Modules (21 Ch)' : '6 मॉड्यूल (21 अध्याय)'}</span>
              </button>
              <button
                type="button"
                onClick={() => setCurriculumTab('templates')}
                className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  curriculumTab === 'templates'
                    ? 'bg-[#3D5A47] text-[#FBF9F5]'
                    : 'text-[#44403C] hover:text-[#1C1917]'
                }`}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isEn ? '15 Bonus Templates' : '15 बोनस टेम्पलेट्स'}</span>
              </button>
            </div>
          </div>

          {curriculumTab === 'modules' ? (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {ebookData.parts.map((part) => {
                const chaps = ebookData.chapters.filter((c) => c.partNumber === part.partNumber);
                return (
                  <div
                    key={part.id}
                    className="flex flex-col justify-between rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-6"
                  >
                    <div>
                      <div className="text-[11px] font-bold tracking-wide text-[#78350F]">
                        {part.titleEnglish}
                      </div>
                      <h3 className="font-editorial mt-1 text-xl font-bold leading-snug text-[#1C1917]">
                        {part.titleHindi}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                        {part.description}
                      </p>
                      <ul className="mt-4 space-y-1.5 border-t border-[#E5DFD3] pt-3 text-xs text-[#292524]">
                        {chaps.map((ch) => (
                          <li key={ch.id} className="leading-snug">
                            <span className="font-semibold tabular-nums text-[#3D5A47]">
                              {isEn ? `Ch ${ch.number}:` : `अध्याय ${ch.number}:`}
                            </span>{' '}
                            {ch.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ebookData.templates.map((tpl) => (
                <div
                  key={tpl.id}
                  className="rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-5"
                >
                  <div className="text-[11px] font-semibold text-[#78350F]">
                    {isEn ? `Bonus #${tpl.number}` : `बोनस #${tpl.number}`} · {tpl.category}
                  </div>
                  <h3 className="mt-1 text-sm font-bold leading-snug text-[#1C1917]">
                    {tpl.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">{tpl.usageNote}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenDownloadPage('reader')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#3D5A47] px-6 py-2.5 text-sm font-semibold text-[#FBF9F5] transition-colors hover:bg-[#2E4536] whitespace-nowrap"
            >
              <span>
                {isEn
                  ? 'Preview Chapters & Download PDFs'
                  : 'अध्याय पढ़ें और PDF डाउनलोड करें'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. TWO PATHS COMPARISON — WITHOUT vs WITH THIS GUIDE */}
      <section className="border-b border-[#D6CEBE] bg-[#FBF9F5] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wider text-[#78350F]">
              {isEn ? 'Compare Your Two Paths' : 'अपनी शुरुआत की तुलना करें'}
            </div>
            <h2 className="font-editorial mt-1.5 text-3xl font-bold text-[#1C1917] sm:text-4xl">
              {isEn
                ? 'Trial-and-Error Alone vs. Starting With a Tested Playbook'
                : 'अकेले अनुमान लगाने और एक व्यवस्थित गाइड के साथ शुरुआत में अंतर'}
            </h2>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-[#D6CEBE] bg-[#FFFFFF]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#D6CEBE] bg-[#F3EFE7] text-xs font-bold text-[#1C1917]">
                    <th className="px-5 py-3.5">{isEn ? 'Area' : 'विषय'}</th>
                    <th className="px-5 py-3.5 text-[#9A3412]">
                      {isEn ? 'Without This Guide' : 'इस गाइड के बिना'}
                    </th>
                    <th className="px-5 py-3.5 text-[#3D5A47]">
                      {isEn ? 'With Sukoon Wellness Guide' : 'सुकून वेलनेस गाइड के साथ'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5DFD3] text-xs sm:text-sm">
                  {comparisonRows.map((row, idx) => (
                    <tr key={idx}>
                      <td className="px-5 py-4 font-semibold text-[#1C1917] whitespace-nowrap">
                        {row.topic}
                      </td>
                      <td className="px-5 py-4 text-[#57534E]">
                        <div className="flex items-start gap-2">
                          <X
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#9A3412]"
                            aria-hidden="true"
                          />
                          <span>{row.without}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 font-medium text-[#1C1917]">
                        <div className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#3D5A47]"
                            aria-hidden="true"
                          />
                          <span>{row.withGuide}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INSIDE VISUAL GALLERY */}
      <section className="border-b border-[#D6CEBE] bg-[#F3EFE7] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wider text-[#78350F]">
              {isEn ? 'Look Inside the Illustrated PDFs' : 'ई-बुक के भीतर की दृश्य झलक'}
            </div>
            <h2 className="font-editorial mt-1.5 text-3xl font-bold text-[#1C1917] sm:text-4xl">
              {isEn
                ? '13 Editorial Photos & 37 Diagrams Built for Easy Learning'
                : 'आसानी से समझने के लिए 13 संपादकीय तस्वीरें व 37 आरेख'}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((img, idx) => (
              <figure
                key={idx}
                className="overflow-hidden rounded-xl border border-[#D6CEBE] bg-[#FBF9F5]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E3EBE5]">
                  <img
                    src={resolveAssetUrl(img.src)}
                    alt={img.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-medium text-[#292524]">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section id="faq" className="scroll-mt-20 border-b border-[#D6CEBE] bg-[#FBF9F5] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <div className="text-xs font-semibold tracking-wider text-[#78350F]">
              {isEn ? 'Frequently Asked Questions' : 'अक्सर पूछे जाने वाले सवाल'}
            </div>
            <h2 className="font-editorial mt-1.5 text-3xl font-bold text-[#1C1917] sm:text-4xl">
              {isEn ? 'Everything You Should Know Before Starting' : 'शुरू करने से पहले महत्वपूर्ण जानकारी'}
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="overflow-hidden rounded-xl border border-[#D6CEBE] bg-[#F3EFE7]/60"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#1C1917] transition-colors hover:bg-[#F3EFE7]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#3D5A47] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#D6CEBE] bg-[#FBF9F5] px-5 py-4 text-sm leading-relaxed text-[#44403C]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FINAL CONVERSION BLOCK */}
      <section className="bg-[#24382B] py-16 text-[#FBF9F5]">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="text-xs font-semibold tracking-wider text-[#DFC388]">
            {isEn
              ? `Ready to Take Your First Step? · ${ebookData.meta.researchDate} Edition`
              : `अपना पहला कदम उठाने के लिए तैयार? · ${ebookData.meta.researchDate} संस्करण`}
          </div>
          <h2 className="font-editorial headline-balance mt-3 text-3xl font-bold leading-snug sm:text-4xl">
            {isEn
              ? 'Get Instant Access to Both Complete PDFs, Calculator & 15 Templates'
              : 'दोनों संपूर्ण PDF, कैलकुलेटर और 15 टेम्पलेट्स अभी एक्सेस करें'}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#E7E0D3] sm:text-base">
            {isEn
              ? `Open the dedicated PDF Download Page to choose your language (${pdfPages.en}-page English PDF or ${pdfPages.hi}-page Hindi PDF), read every chapter online, and test your numbers.`
              : `अपनी पसंद की भाषा में PDF (${pdfPages.hi} पृष्ठ हिंदी या ${pdfPages.en} पृष्ठ English) डाउनलोड करने, ऑनलाइन पढ़ने और कैलकुलेटर उपयोग करने के लिए डाउनलोड पेज खोलें।`}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenDownloadPage()}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#B89146] px-7 py-3 text-sm font-bold text-[#1C1917] transition-colors duration-150 hover:bg-[#CFA95D] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC388]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>
                {isEn ? 'Open PDF Download Page' : 'PDF डाउनलोड पेज खोलें'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={resolveAssetUrl('/ladies-massage-business-ebook-hindi.pdf')}
              download="Ladies-Massage-Business-Hindi-Ebook.pdf"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#FBF9F5]/40 px-5 py-3 text-sm font-semibold text-[#FBF9F5] transition-colors hover:bg-[#FBF9F5]/10 whitespace-nowrap"
            >
              <span>{isEn ? `Hindi PDF (${pdfPages.hi}p)` : `हिंदी PDF (${pdfPages.hi} पृष्ठ)`}</span>
            </a>

            <a
              href={resolveAssetUrl('/ladies-massage-business-ebook-english.pdf')}
              download="Ladies-Massage-Business-English-Ebook.pdf"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#FBF9F5]/40 px-5 py-3 text-sm font-semibold text-[#FBF9F5] transition-colors hover:bg-[#FBF9F5]/10 whitespace-nowrap"
            >
              <span>
                {isEn ? `English PDF (${pdfPages.en}p)` : `English PDF (${pdfPages.en} पृष्ठ)`}
              </span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-[#FBF9F5]/15 pt-6 text-xs text-[#DFC388]">
            <span>{isEn ? 'Instant PDF Download' : 'तुरंत PDF डाउनलोड'}</span>
            <span aria-hidden="true">·</span>
            <span>{isEn ? 'Mobile & A4 Print Ready' : 'मोबाइल व A4 प्रिंट तैयार'}</span>
            <span aria-hidden="true">·</span>
            <span>{isEn ? 'Educational & Verified Indian Rules' : 'सत्यापित भारतीय नियम व गाइड'}</span>
          </div>
        </div>
      </section>

      {/* QUIET FOOTER */}
      <footer className="bg-[#1C1917] py-10 text-[#D6CEBE]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 text-xs sm:flex-row sm:items-center">
          <div>
            <div className="font-editorial text-base font-bold text-[#FBF9F5]">
              {isEn ? 'Sukoon Wellness Guide' : 'सुकून वेलनेस गाइड'}
            </div>
            <p className="mt-1 text-[#A8A29E]">
              {isEn
                ? '© 2026 Sukoon Women Wellness Publications · Educational business guidance only.'
                : '© 2026 सुकून महिला वेलनेस प्रकाशन · केवल शैक्षिक एवं व्यावसायिक मार्गदर्शन हेतु।'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenDownloadPage()}
              className="hover:text-[#FBF9F5] hover:underline underline-offset-4"
            >
              {isEn ? 'Download Page' : 'डाउनलोड पेज'}
            </button>
            <button
              type="button"
              onClick={() => onOpenDownloadPage('calculator')}
              className="hover:text-[#FBF9F5] hover:underline underline-offset-4"
            >
              {isEn ? 'Calculator' : 'कैलकुलेटर'}
            </button>
            <button
              type="button"
              onClick={() => onOpenDownloadPage('templates')}
              className="hover:text-[#FBF9F5] hover:underline-offset-4"
            >
              {isEn ? '15 Templates' : '15 टेम्पलेट्स'}
            </button>
            <button
              type="button"
              onClick={() => onOpenDownloadPage('references')}
              className="hover:text-[#FBF9F5] hover:underline-offset-4"
            >
              {isEn ? 'Sources & Disclaimers' : 'स्रोत व अस्वीकरण'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
