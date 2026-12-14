import type { BookPart, ReferenceSource, TemplateResource } from '../../types/ebook';

export const BOOK_META_EN = {
  title: 'Start Your Ladies Massage Business in 1\u2060–\u20602 Days — Target ₹5,000 Daily Revenue',
  subtitle:
    'Launch your women-only massage & wellness business from home without heavy investment. Master essential skills, client safety, marketing, and sustainable profit systems.',
  edition: 'Commercial Digital Edition • Research Updated: December 2026',
  language: 'English (India Business Edition)',
  researchDate: 'December 2026',
};

export const BOOK_PARTS_EN: BookPart[] = [
  {
    partNumber: 1,
    id: 'part-1',
    titleHindi: 'PART 1: Business Foundation & 48-Hour Launch',
    titleEnglish: 'PART 1 • FOUNDATIONS & LOW-COST STARTUP',
    description:
      'Opportunities in India\'s women wellness sector, a realistic 48-hour launch plan, and smart setups on ₹5,000–₹25,000 budgets.',
    chapterNumbers: [1, 2, 3],
  },
  {
    partNumber: 2,
    id: 'part-2',
    titleHindi: 'PART 2: Massage Skills, Equipment & Client Care',
    titleEnglish: 'PART 2 • TECHNIQUES, SAFETY & EXPERIENCE',
    description:
      '9 core women\'s wellness services, 4 foundational strokes, contraindications, Indian equipment pricing, and professional draping.',
    chapterNumbers: [4, 5, 6, 7],
  },
  {
    partNumber: 3,
    id: 'part-3',
    titleHindi: 'PART 3: Home Setup, Studio Launch & Legal Compliance',
    titleEnglish: 'PART 3 • OPERATIONS & GOVERNMENT COMPLIANCE',
    description:
      'Home room layout, 400 sq. ft. studio blueprint, Udyam MSME, municipal rules, GST (SAC 999729), and women\'s privacy law.',
    chapterNumbers: [8, 9, 10],
  },
  {
    partNumber: 4,
    id: 'part-4',
    titleHindi: 'PART 4: Pricing Strategy, ₹5,000/Day Model & ROI',
    titleEnglish: 'PART 4 • FINANCIAL MODELING & PROFITABILITY',
    description:
      'Profitable service pricing, realistic ₹5,000 daily gross revenue target model, slow-day buffers, and ₹5K–₹1L break-even math.',
    chapterNumbers: [11, 12, 13],
  },
  {
    partNumber: 5,
    id: 'part-5',
    titleHindi: 'PART 5: Marketing, Branding & Client Retention',
    titleEnglish: 'PART 5 • ACQUISITION, BRAND & LOYALTY',
    description:
      'Getting your first 10 clients, ethical Instagram/WhatsApp marketing, brand identity, and repeat retention systems.',
    chapterNumbers: [14, 15, 16, 17],
  },
  {
    partNumber: 6,
    id: 'part-6',
    titleHindi: 'PART 6: Case Studies, 30-Day Plan & Scaling',
    titleEnglish: 'PART 6 • CASE SCENARIOS, EXECUTION & GROWTH',
    description:
      '5 hypothetical Indian case studies, a day-by-day 30-day growth roadmap, avoiding costly mistakes, and team expansion.',
    chapterNumbers: [18, 19, 20, 21],
  },
];

export const INTRODUCTION_SECTIONS_EN = [
  {
    heading: 'How This Ebook Can Transform Your Financial Independence',
    paragraphs: [
      'Dear Reader, if you are a homemaker looking to turn your free hours into dignified self-employment, or an aspiring woman entrepreneur seeking a respectful service business with low startup capital — this practical handbook has been written specifically for you.',
      'Across India, the demand for Women\'s Wellness & Relaxation has grown rapidly. Yet millions of women still struggle to find a safe, hygienic, strictly "ladies-only" massage service. Many cannot afford ₹4,000–₹6,000 five-star hotel spas, and most do not feel comfortable visiting unfamiliar unisex parlours. That exact trust gap is the opportunity you can fill with certified skill, spotless linen, and warm hospitality.',
      'There are no hollow claims or unrealistic promises in this book. Every chapter provides real Indian market pricing benchmarks, verified government registration rules, strict health and safety boundaries, realistic revenue-and-expense calculations, and 15 ready-to-use templates that you can print and apply from Day 1.',
    ],
  },
  {
    heading: 'How to Read and Apply This Guide Effectively',
    paragraphs: [
      'If you are starting from scratch, read Part 1 and Part 2 carefully first so you clearly understand safety boundaries (what can safely start in 48 hours versus what requires certified hands-on training). Next, choose your startup budget tier from Part 4, verify local registrations in Part 3, and execute the day-by-day 30-Day Action Plan in Chapter 19.',
      'Our sincere wish is that this guide becomes more than something you read — let it serve as your practical blueprint toward financial independence, confidence, and respected local entrepreneurship.',
    ],
  },
];

export const DISCLAIMER_SECTIONS_EN = [
  {
    title: '1. Income & ₹5,000 Daily Target Disclaimer',
    body: 'All references to "₹5,000 daily" and monthly net profit figures in the title and chapters represent illustrative Target Business Scenarios for an established, active practice — never guaranteed earnings or instant Day-1 income. Actual earnings depend on your city tier, local demand, skill quality, marketing consistency, rent/overheads, and seasonal slow days.',
  },
  {
    title: '2. Health & Medical Safety Disclaimer',
    body: 'This ebook is a business operations and management guide, not a medical textbook or physiotherapy manual. Wellness massage is strictly for relaxation, stress relief, and general comfort — it does not diagnose, cure, or treat medical diseases, injuries, or spinal disorders. Before offering full-body, deep-pressure, or prenatal massage, obtain formal hands-on certification from B&WSSC (NSQF) or an accredited institute and require written physician clearance for high-risk clients.',
  },
  {
    title: '3. Legal & Regulatory Compliance Disclaimer',
    body: 'Details regarding MSME Udyam registration, GST (SAC 999729), Shops & Establishments Act, and municipal trade/health licensing reflect public official guidance as of December 2026. Municipal, police verification, and labour rules vary across Indian states and cities; always verify current requirements with your local municipal portal or a qualified Chartered Accountant (CA) before opening a commercial studio.',
  },
];

export const CONCLUSION_SECTIONS_EN = [
  {
    heading: 'Conclusion: Your First Small Step Creates the Biggest Shift',
    paragraphs: [
      'Across this complete commercial handbook, you have seen that building a trusted ladies massage and wellness business does not require lakhs of rupees in interiors or expensive machinery. True success rests on three pillars: (1) spotless hygiene and certified training, (2) complete respect for client privacy, draping, and informed consent, and (3) disciplined pricing paired with daily financial tracking.',
      'Remember, every respected wellness founder began with her very first one or two clients. Pick your startup checklist, intake form, and service menu from the Appendix today, complete your free Udyam registration, and deliver such a serene experience to your first five clients that they naturally become your strongest ambassadors. Wishing you a confident, dignified, and thriving entrepreneurial journey!',
    ],
  },
];

export const TEMPLATE_RESOURCES_EN: TemplateResource[] = [
  {
    number: 1,
    id: 'res-1',
    title: '1. Complete Business Startup Checklist',
    category: 'Launch Readiness',
    usageNote: 'Tick every checkbox below before welcoming your first paying client at home or in a studio.',
    checklist: [
      '[ ] Finalized business model (Home-Based Room / Mobile Home-Visit / Boutique Studio)',
      '[ ] Surveyed 5 local competitors and benchmarked service prices & durations',
      '[ ] Selected initial 3–4 safe non-medical wellness services and session durations',
      '[ ] Planned or completed certified skills training (B&WSSC / accredited spa course)',
      '[ ] Completed free MSME Udyam Registration at udyamregistration.gov.in',
      '[ ] Set up dedicated bank account and business UPI QR stand',
      '[ ] Prepared therapy room with double curtains, warm lighting, and aroma diffuser',
      '[ ] Activated WhatsApp Business catalog and Google Business Profile',
      '[ ] Printed 20 copies of Client Intake Form, Informed Consent Form, and Receipt Book',
      '[ ] Sent personal soft-launch invitations to at least 20 trusted women contacts',
    ],
  },
  {
    number: 2,
    id: 'res-2',
    title: '2. Massage Equipment & Supply Shopping Checklist',
    category: 'Procurement & Inventory',
    usageNote: 'Compare items and Indian market estimates against your budget tier before ordering.',
    table: {
      caption: 'Essential Equipment & Consumables Shopping Matrix',
      headers: ['Item Name', 'Recommended Qty', 'Quality Checkpoints', 'Est. Price (₹)', 'Bought?'],
      rows: [
        ['Portable Folding Massage Bed / Floor Mat', '1 Unit', '180+ kg load rating, 2-inch high-density foam', '₹1,300 (Mat) / ₹9,500 (Bed)', '[ ]'],
        ['Cotton Bath Towels (Beige / Cream)', '6 Pieces', '100% Cotton, 450+ GSM washable', '₹1,500 – ₹2,400', '[ ]'],
        ['Bedsheets & Pillow Cover Sets', '3 Sets', 'Soft cotton + waterproof oil protector', '₹1,000 – ₹1,800', '[ ]'],
        ['Cold-Pressed Sweet Almond & Sesame Oil', '1 Litre Total', 'Pure, free from mineral oil or harsh perfume', '₹800 – ₹1,400', '[ ]'],
        ['Pure Essential Oils (Lavender / Lemongrass)', '2 Bottles (15 ml)', '100% steam-distilled botanical oil', '₹450 – ₹1,000', '[ ]'],
        ['Disposable Bed Sheets, Caps & Briefs', '25 Sets', 'Sealed individual packs or pre-cut roll', '₹600 – ₹1,100', '[ ]'],
        ['Foot Soak Tub, Oil Bowls & Pump Bottles', '1 Set', 'Easy-to-sanitize ceramic / steel bowls', '₹550 – ₹1,000', '[ ]'],
        ['Aroma Diffuser & Warm Table Lamp (2700K)', '1 + 1', 'Auto shut-off ultrasonic diffuser', '₹1,100 – ₹2,800', '[ ]'],
        ['Sanitizer, Surface Wipes & Antiseptic Wash', '1 Monthly Kit', 'Skin-safe surface disinfectant', '₹500 – ₹800', '[ ]'],
      ],
    },
  },
  {
    number: 3,
    id: 'res-3',
    title: '3. Client Consultation & Health Intake Form',
    category: 'Client Safety Documentation',
    usageNote: 'Have every first-time client complete this form before stepping onto the massage table and store securely.',
    fields: [
      'Client Full Name: ______________________________________   Age: ________   Date: ___/___/202_',
      'Mobile (WhatsApp) Number: _________________________   Emergency Contact (Name & Phone): __________________',
      'Residential Address / Society: ______________________________________________________________________',
      '1. Are you currently pregnant? [ ] Yes (Weeks: ____  Physician NOC attached?)   [ ] No',
      '2. Health Screening (Check [✓] if applicable):  [ ] High/Low BP   [ ] Diabetes   [ ] Heart Condition   [ ] Varicose Veins   [ ] Recent Surgery/Injury (When: ______)   [ ] Skin Allergy/Infection   [ ] Slip Disc/Spine Issue   [ ] Fever/Infection',
      '3. Known allergies to oils, nuts, or fragrances? (e.g., almond, sesame, lavender): __________________________',
      '4. Primary Goal Today: [ ] Stress Relief  [ ] Neck/Shoulder Tension  [ ] Tired Feet/Legs  [ ] Better Sleep',
      '5. Preferred Pressure Level:  [ ] Very Light (1–3)   [ ] Comfortable Medium (4–6)   [ ] Firm (7)',
      '6. Areas to avoid or skip oil (e.g., hair/scalp, face, knee, surgical scar): ________________________________',
    ],
  },
  {
    number: 4,
    id: 'res-4',
    title: '4. Customer Informed Consent Template',
    category: 'Legal & Ethical Protection',
    usageNote: 'Print on the reverse of the Intake Form or as a separate sheet and collect signatures before every first session.',
    fields: [
      'I, _____________________________________ (Client Full Name), confirm and agree that:',
      '1. I have answered all health screening questions above truthfully and have not withheld any medical condition, recent surgery, pregnancy, or skin allergy.',
      '2. I understand that massage and wellness services offered here are strictly for general relaxation, stress reduction, and comfort — not medical diagnosis, physiotherapy, or treatment of any disease.',
      '3. If at any point during the session I feel uncomfortable pressure, room temperature discomfort, or pain, I will inform the therapist immediately to adjust or stop.',
      '4. The draping (modesty sheet coverage) and privacy standards have been explained clearly to me, and I am comfortable proceeding.',
      '5. Where any serious medical condition exists, I have obtained prior guidance or written clearance from my physician.',
      'Client Signature: ___________________________   Date: ___/___/202_   Therapist Signature: ___________________',
    ],
  },
  {
    number: 5,
    id: 'res-5',
    title: '5. Daily Income & Expense Tracker',
    category: 'Daily Bookkeeping',
    usageNote: 'Spend 5 minutes every night logging cash, UPI receipts, and daily consumables so profits never leak.',
    table: {
      caption: 'Weekly / Monthly Daily Ledger Sheet',
      headers: ['Date', 'No. of Clients', 'Cash Revenue (₹)', 'UPI Revenue (₹)', 'Daily Expense Details (₹)', 'Net Daily Surplus (₹)'],
      rows: [
        ['Ex: 01/12', '3 Clients', '₹1,200', '₹2,450', '₹250 (Oil / Laundry wash)', '₹3,400'],
        ['___/___', '________', '________', '________', '________________________', '________'],
        ['___/___', '________', '________', '________', '________________________', '________'],
        ['___/___', '________', '________', '________', '________________________', '________'],
        ['___/___', '________', '________', '________', '________________________', '________'],
        ['___/___', '________', '________', '________', '________________________', '________'],
        ['Weekly Total', '________', '________', '________', '________________________', '________'],
      ],
    },
  },
  {
    number: 6,
    id: 'res-6',
    title: '6. Monthly Profit & Loss (P&L) Calculator Worksheet',
    category: 'Monthly Financial Review',
    usageNote: 'Complete on the last day of each month to calculate real net profit and allocate your 30% upgrade reserve.',
    table: {
      caption: 'Monthly P&L Statement Worksheet',
      headers: ['Code', 'Line Item / Category', 'Calculation Formula', 'Your Amount (₹)'],
      rows: [
        ['A', 'Single-session service revenue', 'Sessions completed × Avg. price', '₹ ____________'],
        ['B', 'Packages & membership collections', 'Packages sold × Package price', '₹ ____________'],
        ['C', 'Retail oil / care product sales (if any)', 'Units sold × Retail price', '₹ ____________'],
        ['1', 'Total Monthly Gross Revenue', 'A + B + C', '₹ ____________'],
        ['D', 'Oils, disposables & consumables', 'Monthly replenishment cost', '₹ ____________'],
        ['E', 'Rent + Electricity + Water + Laundry', 'All fixed utility bills', '₹ ____________'],
        ['F', 'Staff salary / therapist commissions', 'Total team payouts', '₹ ____________'],
        ['G', 'Marketing, printing & miscellaneous', 'Ads + cards + supplies', '₹ ____________'],
        ['2', 'Total Monthly Expenses', 'D + E + F + G', '₹ ____________'],
        ['3', 'Net Monthly Profit', 'Gross Revenue (1) − Expenses (2)', '₹ ____________'],
        ['4', '30% Reinvestment / Upgrade Fund', 'Net Profit × 0.30', '₹ ____________'],
      ],
      highlightLastRow: true,
    },
  },
  {
    number: 7,
    id: 'res-7',
    title: '7. Service Pricing Costing Sheet Template',
    category: 'Pricing Architecture',
    usageNote: 'Customize oil cost, time, overhead, and target margin for your city tier before finalizing your menu.',
    table: {
      caption: 'Customizable Cost-Plus Service Pricing Matrix',
      headers: ['Service Name', 'Duration', 'Direct Supplies (₹)', 'Overhead + Time (₹)', 'Profit Margin (₹)', 'Final Client Price (₹)'],
      rows: [
        ['Head & Scalp Champi', '25m', '₹25', '₹200', '₹225', '₹450'],
        ['Herbal Foot Soak & Reflexology', '25m', '₹35', '₹215', '₹250', '₹500'],
        ['Back, Neck & Shoulder Relief', '35m', '₹45', '₹305', '₹350', '₹700'],
        ['Classic Swedish Full-Body Massage', '60m', '₹110', '₹540', '₹550', '₹1,200'],
        ['Signature Aromatherapy Session', '60m', '₹140', '₹560', '₹700', '₹1,400'],
        ['Royal Body + Head/Foot Combo', '85m', '₹150', '₹750', '₹800', '₹1,700'],
      ],
    },
  },
  {
    number: 8,
    id: 'res-8',
    title: '8. WhatsApp Promotional & Client Care Message Templates',
    category: 'Client Communication',
    usageNote: 'Copy and personalize these 4 polite, professional templates with your brand name and colony details.',
    scripts: [
      {
        title: 'Template A: Soft-Launch Invitation to Known Contacts',
        body: 'Hello [Name] ji! I am excited to share that I have launched a serene, 100% hygienic, Ladies-Only Home Wellness & Relaxation Massage space ([Brand Name]) right here in [Colony/Area]. Using pure cold-pressed oils, fresh sanitized towels, and complete privacy, I am offering a 25% introductory privilege for my first 10 familiar clients. Reply with your preferred day to book your relaxing slot!',
      },
      {
        title: 'Template B: Instant Inquiry Auto-Reply (Menu & Timings)',
        body: 'Namaste! Welcome to [Brand Name] (Exclusively for Women). Our signature relaxation services: (1) Head Champi 25m – ₹450, (2) Foot Reflexology 25m – ₹500, (3) Back & Shoulder Relief 35m – ₹700, (4) Full-Body Swedish/Aroma 60m – ₹1,200/₹1,400. Hours: 10 AM – 7 PM (By Prior Appointment Only). Please share your preferred date and time slot.',
      },
      {
        title: 'Template C: 24-Hour Post-Session Care Check-In',
        body: 'Hello [Name] ji, it was a pleasure hosting your wellness session yesterday! I hope your shoulders feel lighter and you enjoyed restful sleep last night. Whenever you have a moment, please share a one-line feedback note so we can keep making your visits even better. Have a peaceful day ahead!',
      },
      {
        title: 'Template D: Bring-a-Friend Referral & 15-Day Re-Booking Reminder',
        body: 'Hi [Name] ji, it has been 15 days since your last self-care session! If you book your relaxing slot this week and bring along a friend or sister, both of you receive ₹200 off (or a complimentary 15-minute warm oil head massage). Let me know which slot suits you!',
      },
    ],
  },
  {
    number: 9,
    id: 'res-9',
    title: '9. 30-Day Ethical Instagram Content Calendar',
    category: 'Social Media Marketing',
    usageNote: 'Post 3–4 clean Reels or Carousels per week without unrealistic before-after or medical cure claims.',
    table: {
      caption: '4-Week Ready Instagram & WhatsApp Status Content Plan',
      headers: ['Days', 'Format', 'Post / Reel Topic', 'Core Objective'],
      rows: [
        ['Day 1–2', 'Reel / Carousel', 'Tour of our calm, ladies-only home wellness corner', 'Brand launch & trust'],
        ['Day 4–5', 'Educational Reel', '3 gentle neck stretches after laptop/kitchen work', 'Value-first authority'],
        ['Day 7–8', 'Behind the Scenes', 'How we sanitize beds and steam-fresh every towel between clients', 'Visible hygiene proof'],
        ['Day 10–11', 'Carousel Post', 'Choosing cold-pressed sesame vs. sweet almond oil by season', 'Ingredient expertise'],
        ['Day 13–14', 'Story + Poll', 'Poll: Where do you carry the most tiredness — Shoulders or Feet?', 'Audience engagement'],
        ['Day 16–17', 'Reel', 'How a 20-minute herbal foot soak melts away standing fatigue', 'Add-on conversion'],
        ['Day 19–20', 'Testimonial Card', 'Client text review shared with written permission (initials only)', 'Social proof'],
        ['Day 22–24', 'Offer Graphic', 'Mid-Day Calm Offer (Tue–Thu) & 4-Session Wellness Pass details', 'Direct WhatsApp booking'],
        ['Day 26–28', 'Educational Post', 'When should you postpone massage? (Safety & Contraindications)', 'Responsible professionalism'],
        ['Day 29–30', 'Reel', 'Month-end self-care reminder & weekend slot alert', 'Next-month bookings'],
      ],
    },
  },
  {
    number: 10,
    id: 'res-10',
    title: '10. Client Feedback & Review Consent Form',
    category: 'Quality Improvement',
    usageNote: 'Hand over after the session or send via WhatsApp link; always check permission before publishing reviews.',
    fields: [
      'Client Name (Optional): ___________________________   Date: ___/___/202_   Service Taken: ___________________',
      'Please rate your experience from 1 (Needs Improvement) to 5 (Excellent):',
      '1. Room cleanliness, fresh towels & aroma:          [ ] 1   [ ] 2   [ ] 3   [ ] 4   [ ] 5',
      '2. Therapist courtesy, privacy & draping:         [ ] 1   [ ] 2   [ ] 3   [ ] 4   [ ] 5',
      '3. Massage pressure & overall relaxation:         [ ] 1   [ ] 2   [ ] 3   [ ] 4   [ ] 5',
      '4. What did you enjoy most about today\'s session?: ___________________________________________________',
      '5. Any suggestion to help us serve you better?: _______________________________________________________',
      '6. Permission: May we share your review anonymously (initials only) on Instagram/Google? [ ] Yes  [ ] No',
    ],
  },
  {
    number: 11,
    id: 'res-11',
    title: '11. Client Appointment & Verification Register',
    category: 'Daily Operations & Safety',
    usageNote: 'Maintain a complete verification log of every visiting client for safety, punctuality, and municipal compliance.',
    table: {
      caption: 'Appointment & ID Verification Log Sheet',
      headers: ['Date & Time', 'Client Full Name', 'Phone Number', 'Verification (ID/Referral)', 'Service Booked', 'Fee (₹)', 'Payment Mode'],
      rows: [
        ['01/12 11:00 AM', 'Mrs. Meena Gupta', '98XXXXXX12', 'Society Referral', 'Swedish 60m', '₹1,200', 'UPI'],
        ['___/___ _____', '______________', '__________', '______________', '___________', '______', '____'],
        ['___/___ _____', '______________', '__________', '______________', '___________', '______', '____'],
        ['___/___ _____', '______________', '__________', '______________', '___________', '______', '____'],
        ['___/___ _____', '______________', '__________', '______________', '___________', '______', '____'],
      ],
    },
  },
  {
    number: 12,
    id: 'res-12',
    title: '12. Pre-Session & Launch Day Checklist',
    category: 'Opening Readiness',
    usageNote: 'Run through this 8-point inspection 45–60 minutes before your first client arrives.',
    checklist: [
      '[ ] Room temperature set comfortably (24–25°C) with fresh cross-ventilation completed',
      '[ ] Aroma diffuser running gently (subtle lavender/lemongrass — never overpowering)',
      '[ ] Massage table fitted with waterproof oil protector + crisp cotton sheet + disposable sheet',
      '[ ] 2 fresh warm cotton towels, knee bolster pillow, and herbal tea/warm water ready',
      '[ ] Correct 30 ml cold-pressed oil portion in ceramic bowl + tissue box within arm\'s reach',
      '[ ] Mobile phone on silent mode and household notified of Do-Not-Disturb appointment hours',
      '[ ] Therapist nails trimmed smooth, jewelry/watches removed, clean apron/uniform worn',
      '[ ] Printed Intake Form, Consent Form, pen, and UPI QR stand placed neatly on clipboard',
    ],
  },
  {
    number: 13,
    id: 'res-13',
    title: '13. 30-Day Printable Action Planner',
    category: 'Goal Tracking',
    usageNote: 'Review actual client counts and weekly earnings at the end of every 7-day cycle.',
    table: {
      caption: 'Weekly Milestones & Progress Review Sheet',
      headers: ['Week', 'Core Focus', 'Target Bookings', 'Actual Clients', 'Weekly Revenue (₹)', 'Key Lesson / Next Fix'],
      rows: [
        ['Week 1', 'Room setup, forms, soft launch', '3–5 trial clients', '________', '₹________', '_________________________'],
        ['Week 2', 'Google Maps, Reels, first 10 clients', '5–7 paid sessions', '________', '₹________', '_________________________'],
        ['Week 3', 'Parlour/yoga tie-ups, 4-session pass', '7–10 sessions', '________', '₹________', '_________________________'],
        ['Week 4', 'Follow-ups, retention & P&L audit', '10–14 sessions', '________', '₹________', '_________________________'],
      ],
    },
  },
  {
    number: 14,
    id: 'res-14',
    title: '14. Sample Business Service Menu Card',
    category: 'Client Catalog',
    usageNote: 'Replace the bracketed name with your brand and share as a WhatsApp PDF or laminated desk card.',
    table: {
      caption: '[Your Brand Name] — Exclusively for Women Wellness & Massage Menu (By Appointment Only)',
      headers: ['Category', 'Service Name & Description', 'Duration', 'Price (₹)'],
      rows: [
        ['Express Relief', 'Traditional Ayurvedic Champi (Warm almond/brahmi oil scalp & neck)', '25 mins', '₹450'],
        ['Express Relief', 'Herbal Foot Soak & Reflexology (Rock salt soak + plantar fatigue relief)', '25 mins', '₹500'],
        ['Targeted Care', 'Neck, Shoulder & Upper-Back Relief (For desk & homemaker tension)', '35 mins', '₹700'],
        ['Signature Spa', 'Classic Swedish Full-Body Relaxation (Long calming gliding strokes)', '60 mins', '₹1,200'],
        ['Signature Spa', 'Pure Aromatherapy Holistic Massage (Lavender / Lemongrass blend)', '60 mins', '₹1,400'],
        ['Royal Combo', 'Full-Body Swedish + Head Champi + Warm Towel Foot Care', '85 mins', '₹1,700'],
        ['Value Pass', '4-Session Sukoon Pass (90-day validity — any 60m relaxation service)', '4 × 60m', '₹4,200'],
      ],
    },
  },
  {
    number: 15,
    id: 'res-15',
    title: '15. Sample Business Name & Tagline Ideas',
    category: 'Brand Naming',
    usageNote: 'Pick a calming word, pair it with your city or name, and always clearly state "Ladies Wellness".',
    table: {
      caption: '20 Dignified Brand Name Concepts for Women\'s Massage & Wellness',
      headers: ['Theme / Mood', 'Indian / Sanskrit-Inspired Names', 'Modern / Boutique English Names'],
      rows: [
        ['Calm & Serene', 'Sukoon Ladies Wellness, Shanti Sparsh Spa, Vishram Studio', 'Serene Sakhi Spa, Calm Aura Ladies Wellness'],
        ['Nature & Ayurveda', 'Vanshri Wellness Room, Arogya Sakhi Spa, Tulsi Home Spa', 'Sage & Silk Women Spa, Prana Botanical Wellness'],
        ['Grace & Dignity', 'Sakhi Sanjeevani Spa, Aabha Wellness Studio, Noor Ladies Spa', 'The Lotus Retreat (Women Only), Grace Touch Studio'],
        ['Warm & Homely', 'Matrika Home Wellness, Ananya Ladies Care, Saumya Spa', 'Aarna Home Spa, Velvet Leaf Ladies Retreat'],
        ['Tagline Ideas', '"Safe, Hygienic & Calm Wellness Exclusively for Women"', '"Exclusively for Women • Certified Relaxation Care"'],
      ],
    },
  },
];

export const VERIFIED_REFERENCES_EN: ReferenceSource[] = [
  {
    id: 1,
    title: 'Udyam Registration Portal & Revised MSME Composite Criteria (S.O. 1364(E), effective April 1, 2025)',
    organization: 'Ministry of Micro, Small and Medium Enterprises (MSME), Government of India',
    category: 'Government / Regulatory',
    url: 'https://udyamregistration.gov.in',
    verifiedNote: 'Micro Enterprise cap: ₹2.5 Crore equipment investment and ₹10 Crore annual turnover; completely free official online registration portal.',
  },
  {
    id: 2,
    title: 'Goods and Services Tax (GST) Official Portal — Registration Thresholds, SAC 999729 & 5% Service Rate',
    organization: 'Goods and Services Tax Network (GSTN) / CBIC, Government of India',
    category: 'Government / Regulatory',
    url: 'https://www.gst.gov.in',
    verifiedNote: 'Services threshold ₹20 Lakh (₹10 Lakh in specified special-category states); spa/wellness services under SAC 999729 attract 5% GST without ITC.',
  },
  {
    id: 3,
    title: 'Pradhan Mantri Mudra Yojana (PMMY) & JanSamarth Credit-Linked Schemes Portal',
    organization: 'Ministry of Finance / Department of Financial Services, Government of India',
    category: 'Government / Regulatory',
    url: 'https://www.jansamarth.in',
    verifiedNote: 'Collateral-free business loans for women micro-entrepreneurs across Shishu (up to ₹50K), Kishore (₹5L), Tarun (₹10L), and Tarun Plus (₹20L).',
  },
  {
    id: 4,
    title: 'Spa Therapist Qualification Pack (BWS/Q1002 — NSQF Level 4) & Junior Spa Therapist (BWS/Q1001)',
    organization: 'Beauty & Wellness Sector Skill Council (B&WSSC), under MSDE & NCVET',
    category: 'Skill & Training',
    url: 'https://www.bwssc.in',
    verifiedNote: 'National sector body defining accredited spa therapist training, anatomy basics, hygiene protocols, and client safety competencies.',
  },
  {
    id: 5,
    title: 'Skill India Digital Hub (SIDH) — Accredited Vocational Skilling Ecosystem',
    organization: 'Ministry of Skill Development and Entrepreneurship (MSDE) & NSDC',
    category: 'Skill & Training',
    url: 'https://www.skillindiadigital.gov.in',
    verifiedNote: 'Official government platform to locate recognized beauty & wellness training centers and verify NSQF certificates.',
  },
  {
    id: 6,
    title: 'India Spa Market & Luxury/Medical Spa Industry Outlook Reports',
    organization: 'Ken Research, Grand View Research & IMARC Group (synthesized with FICCI-EY historical wellness baselines)',
    category: 'Industry Research',
    url: 'https://www.kenresearch.com',
    verifiedNote: 'India spa market growth estimates (~USD 3.8B scaling toward USD 6.4B+, ~8.8% CAGR) driven by preventive wellness and urban stress relief.',
  },
  {
    id: 7,
    title: 'Municipal Spa/Massage Licensing, Police Verification & Constitutional Privacy Standards (Article 21 / Puttaswamy)',
    organization: 'State Municipal Corporations (e.g., MCD Delhi Guidelines) & Indian High Court Privacy Rulings',
    category: 'Government / Regulatory',
    url: 'https://mcdonline.nic.in',
    verifiedNote: 'Commercial spa mandates prohibiting CCTV inside therapy rooms while requiring reception CCTV, self-closing doors, and client ID logs.',
  },
  {
    id: 8,
    title: 'Indian Consumer Spa Pricing & Portable Equipment Benchmarks (Women Salon/Spa Services & Equipment)',
    organization: 'Urban Company India Service Listings, Flipkart & IndiaMART Marketplaces (Verified Dec 2026)',
    category: 'Market Benchmarks',
    url: 'https://www.urbancompany.com',
    verifiedNote: 'Swedish 60m (~₹1,719–₹1,819), Head/Foot 20m (~₹569–₹669), folding massage tables (₹7,000–₹15,000), cold-pressed oils & towel warmers.',
  },
];
