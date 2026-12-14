import type { Chapter } from '../../types/ebook';

export const chaptersPart2En: Chapter[] = [
  {
    number: 4,
    id: 'ch-4',
    partNumber: 2,
    title: 'Types of Massage & Wellness Services Explained',
    subtitle: 'Swedish, relaxation, head champi, foot reflexology, back-shoulder, aromatherapy, prenatal safety, and spa add-ons',
    readingMinutes: 16,
    keyTakeaways: [
      'Recommending the right session based on a client\'s fatigue, schedule, and budget defines a skilled wellness practitioner.',
      'Head champi, foot reflexology, and back-shoulder care deliver strong hourly margins in short 20–30 minute slots.',
      'Prenatal massage strictly requires specialized pregnancy massage certification plus written clearance from the client\'s gynecologist.',
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'Every female client walks in with a different need. One wants quick headache relief between office calls, another craves deep uninterrupted sleep after an exhausting week, and a third is preparing for a family wedding. This chapter breaks down the nine core women\'s massage and spa modalities — their benefits, durations, safe pressure levels, and training prerequisites.',
      },
      {
        type: 'diagram',
        id: 'massage-types-matrix',
        title: 'Service Pressure, Duration & Certification Matrix',
        caption: 'Figure 4.1 (Diagram): Comparing pressure depth, typical duration, and training requirements across 6 popular modalities.',
      },
      {
        type: 'subheading',
        text: '4.1 Swedish Massage — The Timeless Global Relaxation Standard',
      },
      {
        type: 'paragraph',
        text: 'Swedish massage forms the foundation of modern relaxation therapy. Using light-to-moderate pressure across five classic movements — led by long gliding strokes (Effleurage) and gentle muscle kneading (Petrissage) — it eases surface muscular tightness, calms stress hormones, and supports healthy circulation. For first-time massage clients, Swedish massage is the safest, most universally appreciated 60–75 minute offering.',
      },
      {
        type: 'subheading',
        text: '4.2 Full-Body Relaxation Massage',
      },
      {
        type: 'paragraph',
        text: 'This is an ultra-gentle, slow-tempo variation of Swedish therapy. Rather than breaking down stubborn knots, the therapist maintains smooth, uninterrupted rhythm to soothe the nervous system. Clients experiencing sleeplessness, mental burnout, or high everyday stress gravitate strongly toward this calming style.',
      },
      {
        type: 'subheading',
        text: '4.3 Traditional Indian Head Massage (Champi)',
      },
      {
        type: 'paragraph',
        text: 'Rooted deeply in Indian wellness heritage, traditional champi is also one of the highest-margin express services you can offer. Using warm sesame, coconut, or almond-brahmi oil, you apply rhythmic, soothing strokes across the scalp, temples, base of the skull, and upper neck. It requires no bulky massage bed — a comfortable upright chair allows a lucrative 20–30 minute session.',
      },
      {
        type: 'subheading',
        text: '4.4 Foot Massage & Foot Reflexology',
      },
      {
        type: 'paragraph',
        text: 'Hours of standing in kitchens or walking in heels leave women with sore arches, swollen ankles, and heavy calves. Begin with a 5-minute warm water herbal foot soak infused with rock salt (sendha namak) and lemon/lavender drops. Follow with firm thumb walks along the plantar arch, heel, and toes. This 20–30 minute treatment sells effortlessly both standalone and as a ₹400–₹700 add-on to full-body sessions.',
      },
      {
        type: 'photo',
        src: '/src/assets/images/head_foot_champi_1797277651364.jpg',
        alt: 'Hammered copper foot soak bowl with rose petals and rock salt beside a brass oil bowl and crisp cotton towels',
        caption: 'Figure 4.1: Traditional Indian champi and herbal foot-soak station — minimal space, low product cost, and high client repeat rate.',
      },
      {
        type: 'subheading',
        text: '4.5 Back, Shoulder & Neck Stress Relief',
      },
      {
        type: 'paragraph',
        text: 'Laptop posture, smartphone use, and household chores concentrate tension in the cervical neck, upper trapezius shoulders, and mid-back. This focused 30–45 minute session targets tight muscle bands while strictly avoiding direct pressure over the bony spinal vertebrae — always work smoothly along the muscles bordering both sides of the spine.',
      },
      {
        type: 'subheading',
        text: '4.6 Aromatherapy Massage',
      },
      {
        type: 'paragraph',
        text: 'Aromatherapy elevates standard massage into a signature luxury offering by blending pure botanical essential oils (lavender for calm, lemongrass for refreshment, rose or sandalwood for comfort) at a safe 1%–2% dilution inside cold-pressed sweet almond or jojoba carrier oil. Combining gentle scent inhalation with slow strokes routinely supports a 20%–30% higher service fee.',
      },
      {
        type: 'diagram',
        id: 'aromatherapy-oil-blending',
        title: 'Safe Essential Oil Dilution Formula (1–2%)',
        caption: 'Figure 4.2 (Diagram): Exact carrier-to-essential oil ratios and patch-test rules to protect sensitive skin.',
      },
      {
        type: 'subheading',
        text: '4.7 Prenatal (Pregnancy) Massage — Strict Training & Medical Clearance Rules',
      },
      {
        type: 'callout',
        tone: 'safety',
        title: 'Mandatory Safety Protocol for Expectant Mothers',
        text: 'Prenatal massage is a specialized high-care service. Never attempt it without dedicated certified prenatal massage training. Generally, massage is avoided during the First Trimester (Weeks 1–12). In the Second and Third Trimesters, require written Medical Clearance (NOC) from the client\'s gynecologist, position her safely side-lying with supportive bolsters (never flat on her stomach), keep pressure feather-light, avoid deep ankle/wrist trigger points, and restrict harsh essential oils.',
      },
      {
        type: 'subheading',
        text: '4.8 Non-Medical Spa Wellness Add-Ons',
      },
      {
        type: 'paragraph',
        text: 'Boost your Average Ticket Size cleanly by pairing massages with non-clinical spa add-ons such as natural herbal body scrubs (besan-sandalwood-almond exfoliation), hot towel back compresses, certified herbal potli warming, or a 15-minute Ayurvedic face relaxation massage.',
      },
      {
        type: 'table',
        data: {
          caption: 'Table 4.1: Quick Reference Matrix Across Core Services',
          headers: ['Service Name', 'Typical Duration', 'Pressure Level', 'Best Suited For', 'Training Requirement'],
          rows: [
            ['Head & Scalp Champi', '20–30 mins', 'Light to Medium', 'Head tension, fatigue, sleep aid', 'Basic technique + hygiene'],
            ['Foot Soak & Reflexology', '20–30 mins', 'Medium', 'Prolonged standing, heavy legs', 'Basic reflexology basics'],
            ['Back, Neck & Shoulder', '30–45 mins', 'Medium', 'Desk workers & homemakers', 'Certified basic anatomy'],
            ['Swedish Full-Body', '60–75 mins', 'Light to Medium', 'Deep rest & first-time clients', 'NSQF / B&WSSC Level 3–4'],
            ['Aromatherapy Massage', '60 mins', 'Light', 'Mental stress, premium pampering', 'Aroma dilution + spa course'],
            ['Prenatal Massage', '45–60 mins', 'Very Light', '2nd/3rd trimester pregnancy', 'Prenatal certification + Doctor NOC'],
          ],
        },
      },
      {
        type: 'table',
        data: {
          caption: 'Table 4.2: Standard 60-Minute Full-Body Relaxation Session Pacing Guide',
          headers: ['Time Window', 'Body Zone', 'Techniques & Comfort Checkpoints'],
          rows: [
            ['00–05 mins', 'Consultation & Settle-In', 'Comfort bolster under ankles, calm breathing cue, temperature check'],
            ['05–20 mins', 'Back, Shoulders & Neck (Prone)', 'Warm oil effleurage, gentle petrissage on trapezius, mild friction'],
            ['20–30 mins', 'Posterior Legs & Calves', 'Smooth upward strokes toward heart; avoid pressure behind knee'],
            ['30–35 mins', 'Draped Turn-Over', 'Raise sheet cleanly like a tent while client turns safely supine'],
            ['35–50 mins', 'Anterior Legs, Feet & Arms', 'Soothing plantar arch work, palm kneading, finger relaxation'],
            ['50–60 mins', 'Neck, Scalp & Closing', 'Slow feather-light scalp finish followed by warm damp towel wipe'],
          ],
        },
      },
    ],
    summary:
      'Chapter 4 Takeaway: Understanding each modality lets you match client goals safely and profitably. Launch with straightforward head, foot, and shoulder relaxation, then expand into Swedish, aromatherapy, and prenatal care as your certifications grow.',
  },
  {
    number: 5,
    id: 'ch-5',
    partNumber: 2,
    title: 'Essential Massage Techniques, Hygiene & Safety Limits',
    subtitle: 'Foundational strokes (Effleurage, Petrissage, Friction, Tapotement), sanitation, contraindications, and boundaries',
    readingMinutes: 17,
    keyTakeaways: [
      'Every safe relaxation massage follows four classic strokes — Effleurage, Petrissage, Friction, and Tapotement — applied in proper sequence.',
      'Short clean nails, fresh single-use linen per client, and thorough bed disinfection are non-negotiable hygiene standards.',
      'Fever, suspected blood clots (DVT), contagious skin rashes, acute fractures, and unapproved severe medical conditions are strict contraindications.',
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'What separates simply rubbing oil on someone\'s back from a soothing, sought-after professional therapy session? The difference comes down to structured stroke sequencing, rhythmic flow, basic anatomical awareness, and strict safety hygiene. Pressing directly onto spinal bones or working blindly over an inflamed vein can cause harm. This chapter introduces the core technical framework taught across India\'s B&WSSC spa therapist standards.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Hands-On Certification Notice',
        text: 'This chapter provides educational orientation — never a substitute for supervised practice. Before offering full-body treatments professionally, complete hands-on training at a B&WSSC (NSQF Level 3 or Level 4) or accredited wellness institute to master muscle landmarks and safe joint protection.',
      },
      {
        type: 'subheading',
        text: '5.1 The Four Foundational Massage Strokes',
      },
      {
        type: 'photo',
        src: '/src/assets/images/massage_strokes_guide_1797277650581.jpg',
        alt: 'Trained female therapist demonstrating calm Swedish effleurage strokes on upper back with neat cotton draping',
        caption: 'Figure 5.1: Safe, dignified draping combined with relaxed posture and long smooth strokes across upper-back muscles.',
      },
      {
        type: 'diagram',
        id: 'effleurage-stroke-diagram',
        title: 'Technique 1: Effleurage (Long Gliding Strokes)',
        caption: 'Figure 5.1 (Diagram): Unbroken, heart-directed gliding strokes flanking either side of the spine.',
      },
      {
        type: 'paragraph',
        text: '1. Effleurage (Long Gliding Touch): Every session opens and closes with effleurage. Keep your whole palm and relaxed fingers contoured softly against the skin, gliding smoothly upward toward the heart to warm tissue and spread oil evenly. Keep downward return strokes feather-light without breaking skin contact, and never press down the central bony spine.',
      },
      {
        type: 'diagram',
        id: 'petrissage-stroke-diagram',
        title: 'Technique 2: Petrissage (Gentle Muscle Kneading)',
        caption: 'Figure 5.2 (Diagram): Alternating hand-over-hand lifting and kneading on fleshy muscle groups only.',
      },
      {
        type: 'paragraph',
        text: '2. Petrissage (Gentle Kneading): Once muscles are warmed by effleurage, use the soft pads of your thumbs and palms to gently lift, compress, and roll large muscle groups (upper trapezius, shoulders, calves, and outer thighs). Always engage deep muscle belly rather than pinching skin, and avoid bony joints completely.',
      },
      {
        type: 'diagram',
        id: 'friction-tapotement-diagram',
        title: 'Techniques 3 & 4: Friction and Tapotement',
        caption: 'Figure 5.3 (Diagram): Localized circular fingertip friction and brisk rhythmic percussion safely placed.',
      },
      {
        type: 'paragraph',
        text: '3. Friction (Focused Circular Rubbing): Over minor shoulder-blade tension spots, apply brief 20–30 second small circular movements using cushioned fingertips or thumb pads to gently warm tight fibers while keeping pressure within client comfort.',
      },
      {
        type: 'paragraph',
        text: '4. Tapotement (Rhythmic Percussion): Brief cupped-hand or light edge-tapping briskness applied over fleshy back or thigh muscles near the end of a morning session to refresh circulation. Strictly avoid the kidney area (below the lower ribs), neck, head, and joints — and always conclude with two slow calming effleurage sweeps.',
      },
      {
        type: 'subheading',
        text: '5.2 Pressure Calibration & Client Comfort (1–10 Scale)',
      },
      {
        type: 'paragraph',
        text: 'Great massage never hurts. Explain a simple 1–10 scale beforehand (1 = feather touch, 10 = intense pain). Wellness relaxation works best between 4 and 6 ("pleasantly firm yet soothing"). Check in gently as you transition to a new muscle area: "Is this pressure comfortable for you, or would you prefer lighter or firmer?"',
      },
      {
        type: 'subheading',
        text: '5.3 Zero-Compromise Hygiene & Sanitation Protocols',
      },
      {
        type: 'list',
        title: 'Non-Negotiable Daily Hygiene Standards',
        ordered: false,
        items: [
          'Therapist Personal Grooming: Keep fingernails trimmed short and smooth; remove rings, bangles, and wristwatches before sessions; tie hair back neatly.',
          'Hand & Forearm Washing: Wash hands and forearms thoroughly with soap and warm water for at least 20 seconds before and after every appointment, followed by sanitizer.',
          'Strict Single-Use Linen Policy: Never reuse a sheet, face-cradle cover, or towel between two clients — even if a quick express session left it "looking clean".',
          'Table & Bowl Disinfection: Wipe down vinyl/PU massage bed surfaces with surface-safe disinfectant wipes after each session, and wash oil bowls thoroughly with warm dish liquid.',
          'Hot Laundry Hygiene: Wash oil-touched linens in hot water (up to 60°C where possible) with mild antiseptic laundry detergent and sun-dry or tumble-dry fully.',
        ],
      },
      {
        type: 'photo',
        src: '/src/assets/images/hygiene_draping_setup_1797277667123.jpg',
        alt: 'Hot UV towel warmer cabinet holding steamed rolled cotton towels, sealed disposable bed cover packs, and sanitizer',
        caption: 'Figure 5.2: Visible sanitation station — sealed disposable covers and fresh steamed towels instantly earn lifelong client trust.',
      },
      {
        type: 'subheading',
        text: '5.4 Contraindications: When You Must Refuse or Postpone Massage',
      },
      {
        type: 'diagram',
        id: 'contraindications-safety-map',
        title: 'Red-Flag Safety Map: Absolute vs. Local Caution Contraindications',
        caption: 'Figure 5.4 (Diagram): Screening red flags that require declining or requiring doctor clearance before touching a client.',
      },
      {
        type: 'paragraph',
        text: 'A responsible practitioner places client safety above any single session fee. If a client reports any condition below on her intake form, politely reschedule or request written physician approval:',
      },
      {
        type: 'table',
        data: {
          caption: 'Table 5.1: Contraindications Decision Guide (When to Decline or Skip Areas)',
          headers: ['Health Condition', 'Potential Risk', 'Required Professional Action'],
          rows: [
            ['High fever, flu, or viral illness', 'Spreading infection and exhausting immunity', 'Absolute Stop — reschedule once fully recovered.'],
            ['Redness, warmth & swelling in calf (DVT sign)', 'Risk of dislodging a dangerous blood clot', 'Absolute Stop — advise immediate medical checkup.'],
            ['Fungal infections, rashes, open wounds', 'Cross-contamination & tissue irritation', 'Decline if contagious; strictly avoid localized cuts/bruises.'],
            ['Recent surgery, fracture, or acute sprain', 'Disrupting healing stitches or tissues', 'Wait 6–8 weeks minimum + obtain written doctor NOC.'],
            ['Bulging varicose veins', 'Fragile vessel wall stress', 'Avoid pressing directly over veins; keep adjacent touch feather-light.'],
            ['Uncontrolled high BP, cancer, heart illness', 'Sudden blood pressure/circulatory shift', 'Proceed ONLY with client\'s physician written clearance.'],
          ],
        },
      },
      {
        type: 'subheading',
        text: '5.5 Professional Boundaries & Informed Consent',
      },
      {
        type: 'paragraph',
        text: 'Long-term respect in women\'s wellness relies on firm ethical boundaries: (1) never promise medical "cures", (2) accept pre-booked approved relaxation appointments only, and (3) collect signed Informed Consent before every first visit confirming the service is strictly non-clinical relaxation and health answers are accurate.',
      },
      {
        type: 'subheading',
        text: '5.6 Therapist Ergonomics: Protecting Your Hands, Wrists & Back',
      },
      {
        type: 'list',
        title: '4 Body-Mechanics Rules for a Pain-Free Career',
        ordered: false,
        items: [
          'Use a Lunging Stance Instead of Bending: Keep knees slightly bent in a Tai Chi stance and transfer smooth body weight rather than straining your lower back or thumbs.',
          'Set Correct Table Height: Standing straight beside the bed, your fingertips should just graze the padded table top (upper-thigh height).',
          'Protect Thumb Joints: Favor the broad heel of your palm, soft fists, or forearms on broad back muscles instead of overusing thumb joints.',
          '2-Minute Recovery Between Clients: Rotate wrists gently, rinse forearms in cool water, and take three calm breaths between bookings.',
        ],
      },
    ],
    summary:
      'Chapter 5 Takeaway: Mastering the four classic strokes, zero-compromise sanitation, red-flag contraindication screening, and safe posture protects both your clients and your own longevity in the wellness industry.',
  },
  {
    number: 6,
    id: 'ch-6',
    partNumber: 2,
    title: 'Essential Equipment & Products — Buying Guide & Prices',
    subtitle: 'Massage tables, linens, cold-pressed oils, disposables, storage, lighting, and Indian price benchmarks',
    readingMinutes: 14,
    keyTakeaways: [
      'Sturdy portable folding massage tables in India range from ₹7,000 to ₹15,000; always verify 180+ kg static load capacity.',
      'Pure cold-pressed sweet almond, white sesame, and coconut oils outperform scented synthetic mineral oils on skin safety and cost.',
      'Warm 2700K–3000K lighting and ultrasonic aroma diffusion transform any clean room into a boutique sanctuary on a tiny budget.',
    ],
    blocks: [
      {
        type: 'photo',
        src: '/src/assets/images/massage_oils_equipment_1797274718084.jpg',
        alt: 'Amber glass bottles of cold-pressed almond and sesame oils, lavender essential oil, cotton waffle towels, and wooden reflexology rollers',
        caption: 'Figure 6.1: Pure cold-pressed carrier oils in amber bottles, absorbent cotton waffle towels, and simple wooden tools.',
      },
      {
        type: 'paragraph',
        text: 'Thoughtful equipment reduces physical fatigue, streamlines room turnover, and builds immediate quality perception. Below are quality checkpoints and realistic Indian retail/wholesale price bands (Amazon India, Flipkart, IndiaMART, and local wholesalers, December 2026 reference).',
      },
      {
        type: 'diagram',
        id: 'equipment-cost-breakdown',
        title: 'Indian Market Equipment Price Ranges',
        caption: 'Figure 6.1 (Diagram): Typical investment ranges across folding tables, towel warmers, linens, oils, and lighting.',
      },
      {
        type: 'subheading',
        text: '6.1 Portable Folding Massage Tables',
      },
      {
        type: 'paragraph',
        text: 'Once you reach the ₹25,000 tier, a proper portable massage bed becomes your centerpiece. Two main options prevail in India: (a) 2-Fold Wooden Frame Beds (₹7,000–₹10,500) — ideal, rock-steady, and warm-looking for dedicated home rooms; (b) 3-Fold Aluminum Frame Beds (₹9,500–₹15,000) — lighter (13–16 kg) with a lifting backrest useful for head, face, and foot rituals. Always check for 2-inch (5 cm) high-density foam, breathable face cradle, side armrests, and 180–200 kg rated capacity.',
      },
      {
        type: 'subheading',
        text: '6.2 Towels, Sheets & Waterproof Protectors',
      },
      {
        type: 'paragraph',
        text: 'Choose 100% cotton (400–500 GSM) medium bath towels and flat bedsheets in beige, cream, or soft sage green — light neutrals look serene while hiding faint oil shadows better than bright white. Keep at least 3 full sets per bed (one in use, one in laundry, one folded fresh) and always layer a washable waterproof/oil-proof mattress protector (₹350–₹600) underneath so oil never seeps into table foam.',
      },
      {
        type: 'subheading',
        text: '6.3 Cold-Pressed Massage Oils & Pure Essential Oils',
      },
      {
        type: 'paragraph',
        text: 'Strictly avoid cheap perfumed liquid paraffin (mineral oil), which clogs pores and triggers skin sensitivity. Pure Indian carrier and botanical options remain very affordable:',
      },
      {
        type: 'list',
        title: 'Recommended Oils & Estimated Indian Retail Rates',
        ordered: false,
        items: [
          'Cold-Pressed White Sesame (Til) Oil: ₹200–₹600 (200–500 ml) — warming, deeply nourishing, ideal for joints and winter.',
          'Cold-Pressed Sweet Almond Oil: ₹350–₹900 (200 ml) — lightweight, non-greasy glide suitable for sensitive skin.',
          'Virgin Coconut Oil: ₹250–₹550 (250 ml) — cooling and preferred for summer sessions and scalp champi.',
          'Pure Steam-Distilled Essential Oils (Lavender, Lemongrass, Eucalyptus — 15 ml): ₹200–₹800/bottle — dilute only 1%–2% into carrier oils.',
        ],
      },
      {
        type: 'subheading',
        text: '6.4 Disposables, Storage & Sanitation Supplies',
      },
      {
        type: 'paragraph',
        text: 'Modern urban clients feel noticeably safer seeing fresh disposables opened for them: non-woven disposable bed sheet rolls (₹15–₹25/client), face-cradle covers, disposable hair caps and undergarments (₹12–₹20), wet wipes, ceramic/brass oil bowls, pump-dispenser bottles, and a closed-lid pedal dustbin.',
      },
      {
        type: 'subheading',
        text: '6.5 Lighting, Sound & Calm Ambience',
      },
      {
        type: 'paragraph',
        text: 'Harsh white ceiling tube-lights destroy relaxation instantly. Switch off bright overhead lights during treatments and rely on a warm-yellow (2700K) bedside or floor lamp (₹450–₹1,200), an ultrasonic aroma diffuser (₹600–₹2,500), and a compact Bluetooth speaker (₹800–₹1,500) playing soft bansuri flute or rain ambience.',
      },
      {
        type: 'table',
        data: {
          caption: 'Table 6.1: Complete Equipment Shopping Checklist & Indian Market Price Guide (Dec 2026)',
          headers: ['No.', 'Equipment / Supply Item', 'Suggested Qty', 'Est. Price Range (₹)', 'Priority Tier'],
          rows: [
            ['1', 'Portable Folding Massage Table (2/3-fold)', '1 Unit', '₹7,000 – ₹15,000', 'Essential at Pro Tier'],
            ['2', 'High-Density Floor Therapy Mat (if ₹5K Tier)', '1 Unit', '₹1,000 – ₹1,800', 'Low-Budget Launch Alt.'],
            ['3', 'Cotton Bath Towels & Sheet Sets', '6 Towels + 3 Sheets', '₹1,800 – ₹3,500', 'Mandatory (Day 1)'],
            ['4', 'Oil-Proof Table Protector + Knee Bolster', '1 Set', '₹700 – ₹1,400', 'Mandatory'],
            ['5', 'Cold-Pressed Oils (Almond, Sesame, Coconut)', '1.5 Litres Total', '₹900 – ₹1,800', 'Mandatory (Day 1)'],
            ['6', 'Pure Essential Oils (Lavender, Lemongrass)', '2 Bottles (15 ml)', '₹450 – ₹1,200', 'Highly Recommended'],
            ['7', 'Disposable Sheets, Caps & Briefs Pack', '25–50 Pack', '₹600 – ₹1,200', 'Mandatory'],
            ['8', 'Pump Bottles, Ceramic Bowls, Foot Soak Tub', '1 Kit', '₹600 – ₹1,200', 'Mandatory (Day 1)'],
            ['9', 'Ultrasonic Aroma Diffuser + Warm Lamp', '1 + 1', '₹1,100 – ₹3,000', 'Ambience Essential'],
            ['10', 'Electric Towel Warmer / UV Cabinet', '1 Compact Unit', '₹4,000 – ₹12,000', 'Phase-2 Upgrade'],
            ['11', 'Handwash, Sanitizer, Surface Disinfectant', 'Monthly Kit', '₹500 – ₹900', 'Mandatory (Day 1)'],
          ],
        },
      },
    ],
    summary:
      'Chapter 6 Takeaway: Smart buying prioritizes skin-safe cold-pressed oils, washable cotton towels, and warm indirect lighting over expensive decor — delivering five-star perceived comfort on a modest Indian budget.',
  },
  {
    number: 7,
    id: 'ch-7',
    partNumber: 2,
    title: 'How to Deliver a Five-Star Client Experience',
    subtitle: 'Pre-session consultation, intake screening, informed consent, draping, privacy, and post-session care',
    readingMinutes: 15,
    keyTakeaways: [
      'The first 10 minutes — warm welcome, health intake, and clear consent — largely determine whether a client re-books.',
      'Proper cotton sheet draping guarantees physical modesty and deep psychological comfort for female clients.',
      'Offering warm herbal tea/water afterward plus a caring 24-hour check-in elevates an ordinary massage into an unforgettable ritual.',
    ],
    blocks: [
      {
        type: 'photo',
        src: '/src/assets/images/therapist_consultation_1797274717916.jpg',
        alt: 'Indian female wellness consultant seated calmly discussing an intake checklist with a smiling female client',
        caption: 'Figure 7.1: A polite 5-minute pre-session consultation and health review establishes instant trust and safety.',
      },
      {
        type: 'paragraph',
        text: 'Technical skill is only half of success; Client Experience completes the rest. Clients rarely return if a therapist presses too hard without asking, enters without knocking, or treats them mechanically. Follow this clean 5-Step Standard Operating Procedure (SOP) with every single booking:',
      },
      {
        type: 'diagram',
        id: 'client-consultation-flow',
        title: '5-Step Professional Client Session Flow (SOP)',
        caption: 'Figure 7.1 (Diagram): Structured service sequence from serene arrival to re-booking check-out.',
      },
      {
        type: 'subheading',
        text: '7.1 Steps 1 & 2: Warm Arrival, Consultation & Health Intake',
      },
      {
        type: 'paragraph',
        text: 'Greet every client with a calm smile and offer room-temperature water or warm tulsi-ginger herbal tea. Spend 5 minutes reviewing the printed Client Intake Form together: ask (a) where she holds tension most, (b) whether to skip her hair or face, (c) whether she has oil allergies, blood pressure concerns, recent surgeries, or pregnancy, and (d) her preferred pressure range (1–10).',
      },
      {
        type: 'subheading',
        text: '7.2 Step 3: Informed Consent & Private Preparation',
      },
      {
        type: 'paragraph',
        text: 'Collect her signature and date on the Informed Consent form. Step outside the therapy room calmly so she can change comfortably into the wrap/gown and settle under the crisp top sheet on the bed, calling or tapping the bell once ready. Keep your mobile phone strictly on silent and set AC/fan airflow comfortably (24–25°C).',
      },
      {
        type: 'subheading',
        text: '7.3 Step 4: Professional Draping & Modesty Rules',
      },
      {
        type: 'diagram',
        id: 'draping-privacy-diagram',
        title: 'Professional Draping & Client Privacy Standard',
        caption: 'Figure 7.2 (Diagram): Uncovering solely the active massage zone while keeping all other areas securely draped.',
      },
      {
        type: 'paragraph',
        text: 'Draping is the cornerstone of women\'s trust. Follow the strict rule: only the body area actively being worked on is uncovered, while the rest of the body remains securely tucked beneath the cotton sheet. When turning a client from face-down to face-up, lift the sheet securely with both hands like a modest canopy ("tenting") so she can turn effortlessly in full privacy.',
      },
      {
        type: 'subheading',
        text: '7.4 Etiquette & Communication During the Session',
      },
      {
        type: 'list',
        title: 'Session Do\'s & Don\'ts',
        ordered: false,
        items: [
          'Check In Once Early: After the first two minutes, quietly confirm, "Are the room temperature and pressure comfortable for you?"',
          'Respect Quiet Rest: Avoid unnecessary small talk or personal probing — clients come for mental quiet. Only respond briefly in a soft voice if she initiates conversation.',
          'Warm Oil in Palms First: Never pour cold oil straight onto a client\'s back; warm it gently between your palms before making contact.',
          'Keep Continuous Grounded Touch: Whenever reaching for extra oil, keep one hand resting softly on her shoulder or ankle so contact never feels abrupt.',
        ],
      },
      {
        type: 'subheading',
        text: '7.5 Step 5: Post-Session Care & Graceful Closure',
      },
      {
        type: 'paragraph',
        text: 'At completion, announce gently: "Your session is complete; please rest peacefully for two minutes and sit up slowly." Hand her a warm damp cotton towel (hot towel) to dab excess oil, then step outside while she dresses. Offer a glass of warm water outside, remind her to stay hydrated over the next 24 hours, issue her receipt, invite brief feedback, and gently suggest her next slot in 15 days.',
      },
      {
        type: 'worksheet',
        data: {
          title: 'Action Exercise 4: Rehearse Your Welcome & Closing Script',
          instructions: 'Write your polite, natural phrasing below and practice saying it aloud three times:',
          prompts: [
            { question: '1. First two welcoming sentences when a client steps inside:' },
            { question: '2. Polite sentence explaining changing privacy and cotton sheet draping:' },
            { question: '3. Gracious sentence at check-out inviting her next visit and friend referrals:' },
          ],
        },
      },
    ],
    summary:
      'Chapter 7 Takeaway: Consistent five-star service comes from calm arrival rituals, honest health screening, respectful cotton draping, quiet presence, and caring aftercare — turning first-time visitors into loyal advocates.',
  },
];
