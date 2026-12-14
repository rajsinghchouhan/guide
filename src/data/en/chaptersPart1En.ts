import type { Chapter } from '../../types/ebook';

export const chaptersPart1En: Chapter[] = [
  {
    number: 1,
    id: 'ch-1',
    partNumber: 1,
    title: 'What Is a Ladies Massage Business?',
    subtitle: 'Understanding India\'s women\'s wellness industry, business models, and target clientele',
    readingMinutes: 12,
    keyTakeaways: [
      'Spa and wellness services in India have evolved from occasional luxury into a regular preventive health and stress-relief need.',
      'Demand for safe, dignified, strictly ladies-only massage services is growing rapidly across Tier-1, Tier-2, and Tier-3 cities.',
      'You can launch under three flexible models: a Home-Based Room, Home-Visit (Mobile Service), or a Boutique Studio.',
      'With certified training, spotless hygiene, and professional boundaries, even a homemaker can build a respected wellness enterprise.',
    ],
    blocks: [
      {
        type: 'photo',
        src: '/src/assets/images/indian_therapist_portrait_1797274715526.jpg',
        alt: 'Indian female wellness therapist in a neat sage-green uniform preparing aromatherapy oils and fresh towels',
        caption: 'Figure 1.1: A trained Indian female wellness therapist — cleanliness, poise, and professional trust form the true capital of this business.',
      },
      {
        type: 'subheading',
        text: '1.1 Introduction to the Massage & Wellness Industry',
      },
      {
        type: 'paragraph',
        text: 'Modern Indian women juggle multiple demanding responsibilities every day. Working professionals spend hours hunched over laptops, commuting through traffic, and managing households — leading to chronic neck stiffness, shoulder tension, lower-back fatigue, and mental exhaustion. Homemakers face equally relentless physical strain from standing in the kitchen, lifting chores, and caring for children and elders. As a result, massage and body relaxation are no longer seen merely as a "luxury spa" indulgence; they are increasingly valued as preventive wellness for better sleep, physical recovery, and mental calm.',
      },
      {
        type: 'paragraph',
        text: 'In simple terms, a Ladies Massage Business is a specialized wellness service where a trained female therapist provides relaxation massage, traditional head massage (champi), foot reflexology, aromatherapy, and spa care exclusively to female clients in a clean, private, and welcoming environment. Crucially, this operates strictly within the non-medical wellness category — focused on relaxation, muscular comfort, and stress relief rather than medical diagnosis or treatment.',
      },
      {
        type: 'callout',
        tone: 'fact',
        title: 'Verified Industry Context (December 2026)',
        text: 'Industry research estimates (including Ken Research and IMARC Group projections) place India\'s dedicated spa market around USD 3.8 billion and expanding at roughly 8.8% CAGR toward USD 6.4 billion+. Historical FICCI–EY wellness studies similarly highlight preventive health and organized personal wellness services as primary growth engines. (Note: These reflect macro market estimates, not guaranteed revenue for an individual studio.)',
      },
      {
        type: 'diagram',
        id: 'india-wellness-growth',
        title: 'Growth of India\'s Spa & Women\'s Wellness Market',
        caption: 'Figure 1.1 (Diagram): Key market projections and demand drivers expanding ladies-only wellness services across India.',
      },
      {
        type: 'subheading',
        text: '1.2 Why This Presents an Exceptional Opportunity for Women in India',
      },
      {
        type: 'paragraph',
        text: 'Given India\'s social and cultural preferences, a vast majority of women hesitate to visit unfamiliar unisex spas or roadside parlours. They actively look for a service that guarantees four things: (a) women-only therapists and women-only clients, (b) home-grade hygiene they can trust, (c) flexible daytime or weekend scheduling, and (d) sensible pricing between ₹600 and ₹1,800 rather than ₹5,000 hotel spa tariffs. That "trust gap" is precisely what allows a dedicated homemaker or certified beautician to build loyal neighbourhood demand.',
      },
      {
        type: 'list',
        title: '5 Core Advantages Making This Ideal for Women Entrepreneurs',
        ordered: false,
        items: [
          'Flexible Scheduling: You can operate 4–5 focused hours during school or mid-day slots while managing family responsibilities smoothly.',
          'Low Capital Requirement (Low CapEx): Unlike retail shops, you do not need lakhs of rupees locked in slow-moving shelf inventory or heavy machines.',
          'High Operating Margins: Because your primary value is skilled care and ₹90–₹130 of cold-pressed oil/linen per session, home-based setups routinely retain 70%–85% operating margins.',
          'Strong Repeat Frequency: Satisfied female clients typically re-book every 15–30 days and refer sisters, neighbours, and colleagues.',
          'Respected Local Standing: Operating with recognized certification (such as B&WSSC), clean uniforms, and written consent forms positions you as a credible wellness professional.',
        ],
      },
      {
        type: 'subheading',
        text: '1.3 Choosing Your Ladies Massage Business Model',
      },
      {
        type: 'paragraph',
        text: 'Depending on your available startup capital, spare room, and daily hours, you can start with one of three proven operating models. Beginning lean at home and upgrading gradually using profits is always the lowest-risk path.',
      },
      {
        type: 'diagram',
        id: 'business-models-comparison',
        title: 'Comparison of the 3 Core Business Models',
        caption: 'Figure 1.2 (Diagram): Structural comparison of Home-Based Room, Home-Visit Mobile, and Commercial Studio models.',
      },
      {
        type: 'table',
        data: {
          caption: 'Table 1.1: Detailed Comparison — Home-Based Room vs. Home-Visit vs. Commercial Studio',
          headers: ['Parameter', 'Home-Based Room Model', 'Home-Visit (Mobile)', 'Commercial Studio Model'],
          rows: [
            ['Startup Investment', '₹5,000 – ₹25,000', '₹10,000 – ₹22,000', '₹50,000 – ₹1,50,000+'],
            ['Monthly Rent', '₹0 (Spare room at home)', '₹0 (Service at client home)', '₹12,000 – ₹35,000/month'],
            ['Daily Capacity (Solo)', '4–5 clients/day', '3–4 clients/day (with travel)', '8–15 clients/day (with staff)'],
            ['Physical Fatigue', 'Minimal', 'Higher (13–16 kg portable bed)', 'Low (fixed workplace)'],
            ['Privacy & Safety', 'Controlled (Appointment-only)', 'ID KYC + family location sharing', 'Reception CCTV + staff verification'],
            ['Est. Net Margin', '75% – 85%', '65% – 75% (after travel cost)', '40% – 55% (after rent & payroll)'],
          ],
        },
      },
      {
        type: 'subheading',
        text: '1.4 Identifying Your Target Audience',
      },
      {
        type: 'paragraph',
        text: 'Different women visit wellness centers for very different reasons. Tailoring your menu to each local segment makes selling effortless:',
      },
      {
        type: 'list',
        title: 'Key Female Client Segments & Service Preferences',
        ordered: false,
        items: [
          'Corporate & IT Professionals (Ages 24–42): Prefer 45–60 minute upper-back, neck, and aromatherapy stress-relief sessions after work or on weekends.',
          'Homemakers & Mothers (Ages 28–55): Deal with leg heaviness from prolonged standing and household strain — love herbal foot soaks, head champi, and full-body relaxation.',
          'New Mothers (Postnatal — With Doctor Approval): High demand 6–8 weeks postpartum (or after written clearance following C-section) for gentle restorative massage.',
          'Senior Women (55+ Years): Seek gentle warm-oil comfort around stiff joints and calm foot/scalp sessions with very light pressure.',
          'Brides & Wedding Families: Book 3–5 session pre-bridal relaxation and spa body-polish bundles ahead of ceremonies.',
        ],
      },
      {
        type: 'worksheet',
        data: {
          title: 'Action Exercise 1: Map Your Local Neighbourhood Opportunity',
          instructions: 'Write your answers below to clarify your starting model and local customer pool:',
          prompts: [
            { question: '1. Which starting model fits your home and budget best (Home Room / Home-Visit / Studio) and why?' },
            { question: '2. How many gated apartments, ladies parlours, or yoga studios exist within 3 km of your home?' },
            { question: '3. What price range per 60-minute session feels realistic and affordable for women in your locality?' },
          ],
        },
      },
    ],
    summary:
      'Chapter 1 Takeaway: A ladies massage business is one of India\'s most resilient, high-margin, and women-friendly wellness ventures. Starting cleanly from a peaceful room at home lets you validate local demand before committing to commercial leases.',
  },
  {
    number: 2,
    id: 'ch-2',
    partNumber: 1,
    title: 'How to Start in Just 1–2 Days',
    subtitle: 'Your step-by-step 48-hour launch plan and honest training boundaries',
    readingMinutes: 14,
    keyTakeaways: [
      'Within 48 hours, you can realistically prepare basic non-medical relaxation offerings (head champi, foot relaxation, light hand/shoulder comfort) and launch softly.',
      'Never offer deep-tissue, prenatal, or pain-rehabilitation therapy without formal hands-on certification.',
      'Day 1 focuses on competitor pricing, menu selection, and essential kit shopping; Day 2 covers room setup, Udyam registration, digital profile, and first invitations.',
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'Many aspiring founders delay starting for months waiting for a "perfect commercial shop" or expensive imported furniture. In reality, launching a lean service business takes 48 hours of focused execution. However, as an ethical business guide, we must draw an honest line between what can safely launch in 48 hours and what strictly requires formal hands-on certification first.',
      },
      {
        type: 'diagram',
        id: 'training-vs-launch-boundary',
        title: 'Safety Boundary: 48-Hour Safe Launch vs. Certified Training Required',
        caption: 'Figure 2.1 (Diagram): Clear separation between Day-1 safe relaxation services and B&WSSC-certified therapies.',
      },
      {
        type: 'callout',
        tone: 'safety',
        title: 'Essential Health & Training Clarification',
        text: 'If you already hold a recognized diploma from the Beauty & Wellness Sector Skill Council (B&WSSC) or an accredited spa institute, you can launch a full-body massage menu within 48 hours. If you are a complete beginner, limit your initial 48-hour launch strictly to gentle head champi, herbal foot soaks, foot relaxation, and light hand/shoulder comfort while enrolling concurrently in a certified hands-on anatomy & spa therapy course.',
      },
      {
        type: 'diagram',
        id: '48-hour-timeline',
        title: 'Practical 48-Hour Launch Roadmap',
        caption: 'Figure 2.2 (Diagram): Hour-by-hour execution plan across Day 1 and Day 2.',
      },
      {
        type: 'subheading',
        text: '2.1 Day 1: Planning, Local Research, Service Selection & Procurement',
      },
      {
        type: 'paragraph',
        text: 'Your Day 1 mission is building clarity on pricing, picking 3 safe starter services, and buying only high-priority supplies between 9 AM and 8 PM:',
      },
      {
        type: 'table',
        data: {
          caption: 'Table 2.1: Detailed Day 1 Action Schedule (Morning to Evening)',
          headers: ['Time Slot', 'Phase', 'Specific Action Items', 'Expected Output'],
          rows: [
            ['9:00 AM – 11:30 AM', 'Local Market Research', 'Check service menus & Google reviews of 5 nearby ladies parlours/spas and benchmark Urban Company city rates.', 'Realistic price anchor (₹500–₹1,800) for your neighbourhood.'],
            ['11:30 AM – 1:30 PM', 'Starter Menu Selection', 'Select 3 simple, high-demand services (e.g., Head Champi, Herbal Foot Relaxation, Shoulder-Back Relief).', 'Clean 1-page menu with exact durations (25/35/60m).'],
            ['2:30 PM – 5:30 PM', 'Essential Kit Shopping', 'Purchase cold-pressed almond & sesame oil, 1–2 essential oils, 4–6 cotton towels, 2 light sheets, sanitizer, wipes.', 'Clean low-budget starter kit (₹5,000–₹10,000).'],
            ['6:30 PM – 8:00 PM', 'Forms & Printing Prep', 'Print 20 copies each of the Client Intake Form, Informed Consent Form, and Receipt Log from the Appendix.', 'Professional safety & record-keeping system ready.'],
          ],
        },
      },
      {
        type: 'subheading',
        text: '2.2 Day 2: Room Setup, Pricing, Branding & First Client Outreach',
      },
      {
        type: 'paragraph',
        text: 'On Day 2, create an atmosphere that immediately puts visiting women at ease, publish your basic digital presence, and invite your first trial clients:',
      },
      {
        type: 'list',
        title: '6 Mandatory Day 2 Launch Steps',
        ordered: true,
        items: [
          'Room Cleaning & Ambience Setup (9:00–11:00 AM): Clear household clutter from your chosen room. Spread crisp cream/white linen, place a warm yellow table lamp, and switch on a mild lemongrass or lavender aroma diffuser.',
          'Pricing & Soft-Launch Offer (11:00–12:00 PM): Announce a 15%–20% introductory offer limited to your first 10 familiar clients (e.g., ₹600 Head + Foot combo at ₹450) to earn early trust and honest reviews.',
          'WhatsApp Business Setup (12:00–1:30 PM): Install WhatsApp Business, configure a polite greeting auto-reply, list your 3–4 starter services in the Catalog tab, and state "Ladies-Only · By Appointment".',
          'Free Udyam MSME Registration (1:30–2:30 PM): Register your micro enterprise free of cost in 15 minutes via Aadhaar OTP at udyamregistration.gov.in.',
          'Google Business Profile Setup (3:00–4:30 PM): List your wellness practice on Google Maps clearly marked "Ladies-Only" (if operating from home, list colony/sector + appointment-only instructions instead of broadcasting an exact flat number publicly).',
          'Personal Outreach to First Contacts (5:00–7:30 PM): Send warm, individualized WhatsApp messages to 20–25 trusted women friends, neighbours, and society contacts inviting them for a soft-launch trial slot.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'The Golden Rule of Your First 48 Hours',
        text: 'Your Day-2 goal is not an expensive designer studio — it is giving your first 3 to 5 clients an unexpectedly calm, spotless, and respectful experience so they enthusiastically recommend you inside local ladies groups.',
      },
      {
        type: 'worksheet',
        data: {
          title: 'Action Exercise 2: Your 48-Hour Launch Commitment Card',
          instructions: 'Write your exact dates and initial targets before taking Day-1 action:',
          prompts: [
            { question: 'My Day 1 launch date and maximum starter shopping budget (₹):' },
            { question: 'My 3 initial services, session durations (mins), and launch prices (₹):' },
            { question: 'Names of the first 10 trusted women I will message on Day 2 evening:' },
          ],
        },
      },
    ],
    summary:
      'Chapter 2 Takeaway: With structured planning, basic non-medical wellness services can launch cleanly within 48 hours — Day 1 for research and supplies, Day 2 for setup, Udyam registration, digital catalog, and soft-launch outreach — while keeping certified training on your immediate roadmap.',
  },
  {
    number: 3,
    id: 'ch-3',
    partNumber: 1,
    title: 'How to Start Without Heavy Investment',
    subtitle: 'Low-budget startup models, essential gear priorities, budgeting, and avoiding wasteful spending',
    readingMinutes: 13,
    keyTakeaways: [
      'You can launch cleanly on ₹5,000 to ₹15,000 without renting a commercial shop or importing luxury spa furniture.',
      'Your budget should prioritize crisp cotton towels, pure cold-pressed oils, and privacy — never flashy chandeliers.',
      'Use the 30% Profit Reinvestment Rule during Months 1–3 to upgrade into a folding massage table and towel warmer debt-free.',
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'Most women hesitate to start because they assume a spa needs ₹2–₹5 lakhs in interiors, central AC, and reception desks. In service businesses, bootstrapping is far smarter: start with minimal fixed overhead, validate real cash flow with paying clients, and upgrade equipment strictly out of earned profits.',
      },
      {
        type: 'photo',
        src: '/src/assets/images/portable_kit_launch_1797277651576.jpg',
        alt: 'Compact low-budget starter kit with high-density mat, cold-pressed massage oils, disposable sheets, towels, and intake clipboard',
        caption: 'Figure 3.1: A spotless, organized starter kit built under ₹5,000–₹10,000 — everything genuinely needed to deliver a serene first session.',
      },
      {
        type: 'diagram',
        id: 'budget-5k-10k-25k-allocation',
        title: 'Smart Capital Allocation Across Three Low-Budget Tiers',
        caption: 'Figure 3.1 (Diagram): Percentage allocation across equipment, oils, linens, and ambience for ₹5K, ₹10K, and ₹25K setups.',
      },
      {
        type: 'subheading',
        text: '3.1 Three Practical Low-Budget Startup Tiers',
      },
      {
        type: 'list',
        title: 'Choose the Tier That Matches Your Current Savings',
        ordered: false,
        items: [
          'Tier 1 — ₹5,000 Zero-Risk Floor & Chair Model: Replaces a bulky massage bed with a thick 8–10 mm therapy mat/padded mattress and a sturdy chair — ideal for head champi, foot reflexology, and seated neck/shoulder relaxation.',
          'Tier 2 — ₹10,000 Home Comfort Setup: Adds a reclining chair or basic padded treatment bench, 6 sets of neutral cotton towels, ultrasonic aroma diffuser, foot soak tub, and a wider cold-pressed oil assortment.',
          'Tier 3 — ₹25,000 Professional Portable Setup: Includes a proper 2-fold or 3-fold portable massage table (₹8,500–₹11,500), bolsters, waterproof oil protector, disposable linen stock, and printed menu branding.',
        ],
      },
      {
        type: 'table',
        data: {
          caption: 'Table 3.1: Exact Shopping Breakdown — ₹5,000 vs. ₹10,000 Starter Setups (Indian Market Estimates)',
          headers: ['Item Description', '₹5,000 Tier (Est.)', '₹10,000 Tier (Est.)', 'Suggested Sourcing'],
          rows: [
            ['Floor Mat / Basic Treatment Seating', '₹1,300 (Thick mat + cushions)', '₹4,000 (Recliner / padded bench)', 'Local furniture / Amazon'],
            ['Cream/Beige Cotton Towels & Sheets', '₹1,300 (4 towels + 2 sheets)', '₹2,000 (6 towels + 3 sheet sets)', 'Wholesale linen / D-Mart'],
            ['Cold-Pressed & Essential Oils', '₹1,100 (10–12 session starter)', '₹1,800 (25 sessions + 3 essentials)', 'Ayurvedic wholesaler / online'],
            ['Sanitizer, Foot Tub & Disposables', '₹500 (Wash, tub, wipes)', '₹700 (Sanitizer, disposable sheets/caps)', 'Medical supply / wholesale'],
            ['Ambience & Printing (Lamp, Forms, Cards)', '₹800 (Warm lamp + printed forms)', '₹1,500 (Diffuser + visiting cards)', 'Local print shop'],
            ['Total Estimated Investment', '₹5,000', '₹10,000', '100% Debt-Free Launch'],
          ],
          highlightLastRow: true,
        },
      },
      {
        type: 'subheading',
        text: '3.2 Six Wasteful Early Expenses to Strictly Avoid',
      },
      {
        type: 'paragraph',
        text: 'First-time entrepreneurs frequently burn capital before winning regular clients. Avoid these six traps during your first 90 days:',
      },
      {
        type: 'list',
        title: 'Expenses to Postpone Until Profitable',
        ordered: true,
        items: [
          'Do not lease a commercial shop on Day 1: ₹15,000–₹25,000 monthly rent plus ₹50,000 security deposit creates unnecessary financial pressure before you have 20 regular clients.',
          'Skip custom websites or paid mobile apps: WhatsApp Business, Google Business Profile, and Instagram handle bookings cleanly at ₹0.',
          'Do not buy 20 exotic oil varieties upfront: 3 base oils (sweet almond, white sesame, virgin coconut) and 2 essential oils (lavender, lemongrass) cover 95% of demand without expiry waste.',
          'Avoid expensive glossy brochures and outdoor hoardings: Create a crisp digital PDF menu in Canva for free instant sharing on WhatsApp.',
          'Skip cheap handheld electric massagers: Clients pay for warm, attentive human touch — not noisy plastic vibration.',
          'Hold off on fancy reception furniture: In your first 3 months, spotless white sheets, soft lamp lighting, and fresh eucalyptus scent deliver far better luxury perception.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'The 30% Profit Reinvestment Rule',
        text: 'During your first 3 months, transfer 30% of every net profit rupee into a separate "Upgrade Jar". Once it reaches ₹12,000, buy your professional aluminum folding massage table; at the next ₹6,000, add a hot towel cabinet. Your business funds its own expansion debt-free.',
      },
      {
        type: 'table',
        data: {
          caption: 'Table 3.2: Profit-Funded Phased Equipment Upgrade Roadmap',
          headers: ['Growth Stage', 'Completed Sessions', '30% Upgrade Reserve', 'Next Smart Upgrade'],
          rows: [
            ['Phase 1 (Weeks 1–2)', 'First 10 sessions', '₹1,800 – ₹2,500', '4 extra cotton towels + ultrasonic diffuser'],
            ['Phase 2 (Months 1–2)', '25–30 sessions', '₹9,000 – ₹12,000', '2/3-fold portable massage bed + bolster'],
            ['Phase 3 (Months 3–4)', '50+ sessions', '₹6,000 – ₹8,500', 'Electric hot towel warmer / UV cabinet'],
            ['Phase 4 (Months 5–6)', '80+ sessions', '₹10,000+', 'Advanced B&WSSC certification or room makeover'],
          ],
        },
      },
      {
        type: 'worksheet',
        data: {
          title: 'Action Exercise 3: Design Your Zero-Waste Starter Budget',
          instructions: 'Audit items you already own at home (chair, crisp cotton sheets, warm lamp) to slash startup cost:',
          prompts: [
            { question: '1. Usable items already available at home (₹0 cash outlay):' },
            { question: '2. Only the 5 essential items you must buy now and their budgeted cost (₹):' },
            { question: '3. Which Phase-2 equipment upgrade will you fund from your first 10 paid sessions?' },
          ],
        },
      },
    ],
    summary:
      'Chapter 3 Takeaway: Low capital is an advantage, not a limitation. With ₹5,000–₹10,000 disciplined spending, zero rent overhead, and profit-led upgrades, you can recover your entire initial capital within your very first active month.',
  },
];
