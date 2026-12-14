import type { DiagramId } from '../../types/ebook';

export const diagramsPartAEn: Partial<Record<DiagramId, () => string>> = {
  'india-wellness-growth': () => `
    <svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Growth of India's Spa and Wellness Market">
      <rect width="760" height="320" rx="12" fill="#FBF9F5" stroke="#D6CEBE" stroke-width="1.2"/>
      <text x="32" y="36" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">India's Spa &amp; Wellness Market: Key Projections (Ken Research &amp; IMARC)</text>
      <text x="32" y="56" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#57534E">Note: Macro market estimates from industry research reports (Dec 2026 baseline)</text>
      <!-- Left Card -->
      <rect x="32" y="80" width="336" height="205" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="52" y="108" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13.5" font-weight="700" fill="#3D5A47">1. India Dedicated Spa Market</text>
      <rect x="65" y="175" width="76" height="70" rx="6" fill="#B89146"/>
      <text x="103" y="165" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#1C1917">$3.8B</text>
      <text x="103" y="264" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">Current Baseline</text>
      <rect x="195" y="130" width="76" height="115" rx="6" fill="#3D5A47"/>
      <text x="233" y="120" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#1C1917">$6.4B+</text>
      <text x="233" y="264" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">Projected Scale</text>
      <path d="M148 180 L188 150" stroke="#3D5A47" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arrowGEn)"/>
      <rect x="282" y="152" width="74" height="36" rx="6" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="319" y="174" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#3D5A47">~8.8% CAGR</text>

      <!-- Right Card -->
      <rect x="392" y="80" width="336" height="205" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="412" y="108" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13.5" font-weight="700" fill="#3D5A47">2. Key Demand Drivers (Women)</text>
      <rect x="412" y="126" width="296" height="32" rx="6" fill="#FFFFFF" stroke="#D6CEBE"/>
      <text x="424" y="146" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Preventive wellness &amp; urban stress relief</text>
      <rect x="412" y="166" width="296" height="32" rx="6" fill="#FFFFFF" stroke="#D6CEBE"/>
      <text x="424" y="186" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Preference for safe Ladies-Only home spas</text>
      <rect x="412" y="206" width="296" height="32" rx="6" fill="#FFFFFF" stroke="#D6CEBE"/>
      <text x="424" y="226" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Rising disposable income in Tier 1–3 cities</text>
      <rect x="412" y="246" width="296" height="28" rx="6" fill="#F7EEDB" stroke="#B89146"/>
      <text x="424" y="264" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#78350F">Luxury Spa (~10.8% CAGR) &amp; Wellness Expansion</text>
      <defs>
        <marker id="arrowGEn" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#3D5A47"/>
        </marker>
      </defs>
    </svg>
  `,

  'business-models-comparison': () => `
    <svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of 3 Ladies Massage Business Models">
      <rect width="760" height="310" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="36" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">3 Core Ladies Massage Business Models — Structural Comparison</text>
      <!-- Col 1 -->
      <rect x="32" y="58" width="218" height="226" rx="10" fill="#E3EBE5" stroke="#3D5A47" stroke-width="1.2"/>
      <text x="141" y="86" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13.5" font-weight="700" fill="#3D5A47">Model A: Home Room</text>
      <text x="141" y="105" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">(1 Spare Room Wellness Zone)</text>
      <line x1="50" y1="118" x2="232" y2="118" stroke="#3D5A47" stroke-opacity="0.3"/>
      <text x="46" y="142" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Capital: ₹5,000 – ₹25,000</text>
      <text x="46" y="166" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Monthly Rent: Zero (₹0)</text>
      <text x="46" y="190" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Net Margin: 75% – 85%</text>
      <text x="46" y="214" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Safety: Pre-vetted locals</text>
      <rect x="48" y="236" width="186" height="30" rx="6" fill="#3D5A47"/>
      <text x="141" y="255" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF">Best for Lean Launch</text>
      <!-- Col 2 -->
      <rect x="271" y="58" width="218" height="226" rx="10" fill="#F7EEDB" stroke="#B89146" stroke-width="1.2"/>
      <text x="380" y="86" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13.5" font-weight="700" fill="#78350F">Model B: Home-Visit</text>
      <text x="380" y="105" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">(Mobile Service at Client Home)</text>
      <line x1="289" y1="118" x2="471" y2="118" stroke="#B89146" stroke-opacity="0.35"/>
      <text x="285" y="142" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Capital: ₹10,000 – ₹22,000</text>
      <text x="285" y="166" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Folding Bed: 13–16 kg gear</text>
      <text x="285" y="190" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Net Margin: 65% – 75%</text>
      <text x="285" y="214" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Care: Travel &amp; ID KYC rules</text>
      <rect x="287" y="236" width="186" height="30" rx="6" fill="#B89146"/>
      <text x="380" y="255" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF">No Spare Room Needed</text>
      <!-- Col 3 -->
      <rect x="510" y="58" width="218" height="226" rx="10" fill="#F3EFE7" stroke="#57534E" stroke-width="1.2"/>
      <text x="619" y="86" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13.5" font-weight="700" fill="#1C1917">Model C: Studio</text>
      <text x="619" y="105" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">(Dedicated Boutique Center)</text>
      <line x1="528" y1="118" x2="710" y2="118" stroke="#57534E" stroke-opacity="0.3"/>
      <text x="524" y="142" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Capital: ₹50K – ₹1,50,000+</text>
      <text x="524" y="166" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Permits: Trade, Shops Act</text>
      <text x="524" y="190" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Capacity: 2–4 rooms + team</text>
      <text x="524" y="214" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Scale: Clubs &amp; corporate</text>
      <rect x="526" y="236" width="186" height="30" rx="6" fill="#1C1917"/>
      <text x="619" y="255" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF">Built for Brand Scaling</text>
    </svg>
  `,

  '48-hour-timeline': () => `
    <svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="48-Hour Business Launch Roadmap">
      <rect width="760" height="300" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="36" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Practical 48-Hour Launch Roadmap (Basic Non-Medical Services Only)</text>
      <rect x="32" y="56" width="340" height="218" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <rect x="32" y="56" width="340" height="38" rx="10" fill="#3D5A47"/>
      <text x="202" y="80" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF">DAY 1: Plan, Research &amp; Shop</text>
      <text x="48" y="118" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#3D5A47">09:00 – 12:00 | Local Market Research</text>
      <text x="48" y="136" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">Audit 5 nearby parlour/spa menus &amp; city rates</text>
      <text x="48" y="164" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#3D5A47">12:00 – 15:00 | Pick 3 Safe Starter Services</text>
      <text x="48" y="182" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">Head champi, foot soak/reflexology, shoulder relief</text>
      <text x="48" y="210" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#3D5A47">16:00 – 20:00 | Buy Core Starter Kit</text>
      <text x="48" y="228" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">Cold-pressed oils, 4 cotton towels, sheets, sanitizer</text>
      <text x="48" y="256" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" font-weight="700" fill="#9A3412">*Full-body massage strictly requires prior certification</text>

      <rect x="388" y="56" width="340" height="218" rx="10" fill="#F7EEDB" stroke="#B89146"/>
      <rect x="388" y="56" width="340" height="38" rx="10" fill="#B89146"/>
      <text x="558" y="80" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF">DAY 2: Setup, Brand &amp; First Clients</text>
      <text x="404" y="118" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#78350F">09:00 – 12:00 | Room Hygiene &amp; Ambience</text>
      <text x="404" y="136" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">Warm lamp, double drapes, diffuser &amp; intake forms</text>
      <text x="404" y="164" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#78350F">12:00 – 15:00 | WhatsApp Business &amp; Menu</text>
      <text x="404" y="182" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">Catalog setup, Google Profile &amp; free Udyam reg.</text>
      <text x="404" y="210" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#78350F">16:00 – 19:00 | Soft Launch &amp; Launch Offer</text>
      <text x="404" y="228" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">Invite 20 trusted women contacts with 25% trial perk</text>
      <text x="404" y="256" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" font-weight="700" fill="#3D5A47">Goal: Complete 2–3 feedback sessions within 48 hrs</text>
    </svg>
  `,

  'training-vs-launch-boundary': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="48-Hour Launch vs Certified Training Boundary">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15" font-weight="700" fill="#1C1917">Safety Boundary: Day-1 Launch vs. Mandatory Certified Training</text>
      <rect x="32" y="54" width="340" height="202" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="48" y="82" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#3D5A47">✓ Safe From Day 1 (Basic Relaxation)</text>
      <text x="48" y="110" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">1. Traditional Head &amp; Scalp Champi (20–30 min)</text>
      <text x="48" y="134" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">2. Gentle Herbal Foot Soak &amp; Foot Care</text>
      <text x="48" y="158" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">3. Light Hand, Palm &amp; Upper Shoulder Relief</text>
      <text x="48" y="182" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">4. Aroma Diffusion &amp; Calming Face Care</text>
      <text x="48" y="218" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" font-weight="700" fill="#3D5A47">Note: Consent form &amp; allergy check still mandatory.</text>

      <rect x="388" y="54" width="340" height="202" rx="10" fill="#FDEEE8" stroke="#9A3412"/>
      <text x="404" y="82" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#9A3412">! Strictly After Certified Training (B&amp;WSSC)</text>
      <text x="404" y="110" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">1. Prenatal (Pregnancy) &amp; Postnatal + Doctor NOC</text>
      <text x="404" y="134" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">2. Deep Tissue, Sports or High-Pressure Back</text>
      <text x="404" y="158" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">3. Lymphatic Drainage or Hot Stone Therapy</text>
      <text x="404" y="182" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">4. Any Injury, Nerve Pain or Disease Therapy</text>
      <text x="404" y="218" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" font-weight="700" fill="#9A3412">Mandatory: Complete NSQF Level 4 (BWS/Q1002).</text>
    </svg>
  `,

  'budget-5k-10k-25k-allocation': () => `
    <svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Low-Budget Setup Allocation Chart">
      <rect width="760" height="320" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="36" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Smart Startup Budget Allocation: ₹5,000 vs. ₹10,000 vs. ₹25,000</text>
      <rect x="32" y="54" width="14" height="14" rx="3" fill="#3D5A47"/><text x="52" y="65" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">Bed / Seating</text>
      <rect x="155" y="54" width="14" height="14" rx="3" fill="#B89146"/><text x="175" y="65" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">Oils &amp; Supplies</text>
      <rect x="295" y="54" width="14" height="14" rx="3" fill="#7D9B84"/><text x="315" y="65" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">Linens &amp; Hygiene</text>
      <rect x="445" y="54" width="14" height="14" rx="3" fill="#57534E"/><text x="465" y="65" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">Marketing &amp; Ambience</text>

      <text x="32" y="112" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#1C1917">₹5,000 Micro Starter</text>
      <text x="32" y="129" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#57534E">(Floor Mat + Head/Foot Kit)</text>
      <rect x="220" y="96" width="130" height="36" rx="4" fill="#3D5A47"/><text x="285" y="118" text-anchor="middle" font-size="10.5" fill="#FFF">₹1,300 (26%)</text>
      <rect x="352" y="96" width="160" height="36" rx="4" fill="#B89146"/><text x="432" y="118" text-anchor="middle" font-size="10.5" fill="#FFF">₹1,600 (32%)</text>
      <rect x="514" y="96" width="130" height="36" rx="4" fill="#7D9B84"/><text x="579" y="118" text-anchor="middle" font-size="10.5" fill="#FFF">₹1,300 (26%)</text>
      <rect x="646" y="96" width="80" height="36" rx="4" fill="#57534E"/><text x="686" y="118" text-anchor="middle" font-size="10.5" fill="#FFF">₹800</text>

      <text x="32" y="182" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#1C1917">₹10,000 Home Starter</text>
      <text x="32" y="199" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#57534E">(Recliner/Bench + Aroma)</text>
      <rect x="220" y="166" width="205" height="36" rx="4" fill="#3D5A47"/><text x="322" y="188" text-anchor="middle" font-size="10.5" fill="#FFF">₹4,000 (40%)</text>
      <rect x="427" y="166" width="125" height="36" rx="4" fill="#B89146"/><text x="489" y="188" text-anchor="middle" font-size="10.5" fill="#FFF">₹2,500 (25%)</text>
      <rect x="554" y="166" width="100" height="36" rx="4" fill="#7D9B84"/><text x="604" y="188" text-anchor="middle" font-size="10.5" fill="#FFF">₹2,000 (20%)</text>
      <rect x="656" y="166" width="70" height="36" rx="4" fill="#57534E"/><text x="691" y="188" text-anchor="middle" font-size="10.5" fill="#FFF">₹1,500</text>

      <text x="32" y="252" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#1C1917">₹25,000 Pro Home Setup</text>
      <text x="32" y="269" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#57534E">(Folding Table + Bolsters)</text>
      <rect x="220" y="236" width="235" height="36" rx="4" fill="#3D5A47"/><text x="337" y="258" text-anchor="middle" font-size="10.5" fill="#FFF">₹11,500 (46%)</text>
      <rect x="457" y="236" width="102" height="36" rx="4" fill="#B89146"/><text x="508" y="258" text-anchor="middle" font-size="10.5" fill="#FFF">₹5,000 (20%)</text>
      <rect x="561" y="236" width="92" height="36" rx="4" fill="#7D9B84"/><text x="607" y="258" text-anchor="middle" font-size="10.5" fill="#FFF">₹4,500 (18%)</text>
      <rect x="655" y="236" width="71" height="36" rx="4" fill="#57534E"/><text x="690" y="258" text-anchor="middle" font-size="10.5" fill="#FFF">₹4,000</text>
    </svg>
  `,

  'massage-types-matrix': () => `
    <svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Massage Types Pressure and Duration Matrix">
      <rect width="760" height="310" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Core Massage Modalities: Pressure vs. Duration &amp; Training Rules</text>
      <line x1="80" y1="255" x2="710" y2="255" stroke="#57534E" stroke-width="1.5"/>
      <line x1="80" y1="65" x2="80" y2="255" stroke="#57534E" stroke-width="1.5"/>
      <text x="395" y="285" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#57534E">Session Duration (20 mins → 90 mins)</text>
      <text x="32" y="160" text-anchor="middle" transform="rotate(-90 32 160)" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#57534E">Pressure Depth (Light → Medium)</text>

      <circle cx="165" cy="205" r="36" fill="#E3EBE5" stroke="#3D5A47" stroke-width="1.5"/>
      <text x="165" y="201" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#3D5A47">Head</text>
      <text x="165" y="216" text-anchor="middle" font-size="9.5" fill="#57534E">20–30m</text>

      <circle cx="242" cy="145" r="38" fill="#E3EBE5" stroke="#3D5A47" stroke-width="1.5"/>
      <text x="242" y="141" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#3D5A47">Foot Care</text>
      <text x="242" y="156" text-anchor="middle" font-size="9.5" fill="#57534E">20–30m</text>

      <circle cx="352" cy="135" r="42" fill="#F7EEDB" stroke="#B89146" stroke-width="1.5"/>
      <text x="352" y="131" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#78350F">Back &amp; Neck</text>
      <text x="352" y="147" text-anchor="middle" font-size="9.5" fill="#57534E">30–45m</text>

      <circle cx="482" cy="185" r="46" fill="#E3EBE5" stroke="#3D5A47" stroke-width="2"/>
      <text x="482" y="180" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#3D5A47">Aroma Spa</text>
      <text x="482" y="196" text-anchor="middle" font-size="9.5" fill="#57534E">60m (Light)</text>

      <circle cx="540" cy="108" r="46" fill="#F7EEDB" stroke="#B89146" stroke-width="2"/>
      <text x="540" y="103" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#78350F">Swedish</text>
      <text x="540" y="119" text-anchor="middle" font-size="9.5" fill="#57534E">60–75m (Med)</text>

      <circle cx="656" cy="192" r="46" fill="#FDEEE8" stroke="#9A3412" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="656" y="185" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#9A3412">Prenatal</text>
      <text x="656" y="201" text-anchor="middle" font-size="9" fill="#9A3412">Cert. + MD NOC</text>
    </svg>
  `,

  'aromatherapy-oil-blending': () => `
    <svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Safe Aromatherapy Dilution Formula">
      <rect width="760" height="270" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Safe Aromatherapy Blending Guide (1%–2% Standard Dilution)</text>
      <rect x="32" y="56" width="215" height="186" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="140" y="84" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#3D5A47">1. Carrier Base Oil (98%)</text>
      <text x="46" y="114" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Cold-pressed Sweet Almond</text>
      <text x="46" y="138" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Pure White Sesame (Til)</text>
      <text x="46" y="162" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Virgin Coconut / Jojoba</text>
      <text x="46" y="204" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#57534E">Dose: 30 ml per full session</text>

      <text x="262" y="155" text-anchor="middle" font-size="24" font-weight="700" fill="#B89146">+</text>

      <rect x="278" y="56" width="215" height="186" rx="10" fill="#F7EEDB" stroke="#B89146"/>
      <text x="385" y="84" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#78350F">2. Essential Oil (1–2%)</text>
      <text x="292" y="114" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Lavender: Deep sleep &amp; calm</text>
      <text x="292" y="138" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Lemongrass: Fresh uplift</text>
      <text x="292" y="162" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Rose / Sandalwood glow</text>
      <text x="292" y="204" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#9A3412">Limit: 6–10 drops per 30 ml</text>

      <text x="508" y="155" text-anchor="middle" font-size="24" font-weight="700" fill="#3D5A47">=</text>

      <rect x="524" y="56" width="204" height="186" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="626" y="84" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#3D5A47">3. Patch Test &amp; Safety</text>
      <text x="538" y="114" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Inner-wrist patch check</text>
      <text x="538" y="140" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Avoid harsh essential</text>
      <text x="538" y="158" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">  oils during pregnancy</text>
      <text x="538" y="186" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Always store blends in</text>
      <text x="538" y="204" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">  dark amber glass bottles</text>
    </svg>
  `,

  'effleurage-stroke-diagram': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Effleurage Gliding Stroke Direction Diagram">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Stroke 1: Effleurage — Continuous Gliding Direction Toward the Heart</text>
      <rect x="42" y="58" width="290" height="196" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <path d="M135 86 Q187 72 239 86 L252 135 Q240 190 225 232 L149 232 Q134 190 122 135 Z" fill="#FFFFFF" stroke="#3D5A47" stroke-width="2"/>
      <line x1="187" y1="84" x2="187" y2="230" stroke="#D6CEBE" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M168 220 C165 180 160 140 150 100" fill="none" stroke="#3D5A47" stroke-width="3" marker-end="url(#arrowEEn)"/>
      <path d="M206 220 C209 180 214 140 224 100" fill="none" stroke="#3D5A47" stroke-width="3" marker-end="url(#arrowEEn)"/>
      <path d="M150 100 C138 96 130 112 136 135" fill="none" stroke="#B89146" stroke-width="2" stroke-dasharray="3 3"/>
      <path d="M224 100 C236 96 244 112 238 135" fill="none" stroke="#B89146" stroke-width="2" stroke-dasharray="3 3"/>
      <text x="187" y="248" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#57534E">Never press the spine — glide along muscles</text>

      <rect x="355" y="58" width="373" height="196" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="373" y="86" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#3D5A47">4 Golden Rules of Effleurage:</text>
      <text x="373" y="114" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">1. Direction: Sweep upward from waist toward heart.</text>
      <text x="373" y="140" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">2. Return Sweep: Keep downward glide feather-light.</text>
      <text x="373" y="166" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">3. Hand Contact: Mold full palm &amp; fingers smoothly.</text>
      <text x="373" y="192" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">4. Timing: Opens, spreads warm oil &amp; closes session.</text>
      <text x="373" y="228" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#78350F">Pressure: Light to Comfortable Medium</text>
      <defs>
        <marker id="arrowEEn" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#3D5A47"/>
        </marker>
      </defs>
    </svg>
  `,

  'petrissage-stroke-diagram': () => `
    <svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Petrissage Kneading Technique Diagram">
      <rect width="760" height="270" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Stroke 2: Petrissage — Rhythmic Muscle Lifting &amp; Kneading</text>
      <rect x="32" y="56" width="220" height="186" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <circle cx="102" cy="145" r="38" fill="#E3EBE5" stroke="#3D5A47" stroke-width="2"/>
      <circle cx="182" cy="145" r="38" fill="#F7EEDB" stroke="#B89146" stroke-width="2"/>
      <path d="M84 125 A22 22 0 1 1 82 162" fill="none" stroke="#3D5A47" stroke-width="2.5" marker-end="url(#arrowPEn)"/>
      <path d="M200 165 A22 22 0 1 1 202 128" fill="none" stroke="#B89146" stroke-width="2.5" marker-end="url(#arrowP2En)"/>
      <text x="102" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#3D5A47">Left Hand (Lift)</text>
      <text x="182" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#78350F">Right Hand (Press)</text>

      <rect x="272" y="56" width="456" height="186" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="292" y="84" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#1C1917">Where &amp; How to Apply Safely:</text>
      <text x="292" y="112" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Target Zones: Upper shoulders, calves, upper arms &amp; back sides.</text>
      <text x="292" y="138" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Method: Gently lift muscle belly between palm pads in slow waves.</text>
      <text x="292" y="164" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Caution: Never pinch surface skin; use cushioned whole hands.</text>
      <text x="292" y="190" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Benefit: Relieves tightness and boosts local blood circulation.</text>
      <text x="292" y="220" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#9A3412">Strictly avoid bony joints, knees &amp; spinal vertebrae.</text>
      <defs>
        <marker id="arrowPEn" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#3D5A47"/></marker>
        <marker id="arrowP2En" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#B89146"/></marker>
      </defs>
    </svg>
  `,

  'friction-tapotement-diagram': () => `
    <svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Friction and Tapotement Techniques">
      <rect width="760" height="270" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Strokes 3 &amp; 4: Precision Friction &amp; Rhythmic Tapotement</text>
      <rect x="32" y="56" width="340" height="186" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="50" y="84" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#3D5A47">Friction (Focused Circular Warmth)</text>
      <circle cx="102" cy="142" r="24" fill="none" stroke="#3D5A47" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="102" cy="142" r="12" fill="none" stroke="#B89146" stroke-width="2"/>
      <circle cx="102" cy="142" r="4" fill="#3D5A47"/>
      <text x="142" y="122" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Small circular thumb/finger</text>
      <text x="142" y="140" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">  moves around tight knots.</text>
      <text x="142" y="164" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Brief 20–30 sec warmth on</text>
      <text x="142" y="182" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">  upper-back muscle bands.</text>
      <text x="50" y="220" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#3D5A47">Always check: "Is this pressure comfortable?"</text>

      <rect x="388" y="56" width="340" height="186" rx="10" fill="#F7EEDB" stroke="#B89146"/>
      <text x="406" y="84" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#78350F">Tapotement (Light Percussion)</text>
      <rect x="410" y="114" width="15" height="50" rx="6" fill="#B89146"/>
      <rect x="433" y="124" width="15" height="40" rx="6" fill="#B89146" fill-opacity="0.7"/>
      <rect x="456" y="114" width="15" height="50" rx="6" fill="#B89146"/>
      <text x="490" y="122" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Gentle cupping or soft</text>
      <text x="490" y="140" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">  hacking to wake tissue.</text>
      <text x="490" y="164" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Apply 15–30 sec over fleshy</text>
      <text x="490" y="182" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">  back/thighs; end gently.</text>
      <text x="406" y="220" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#9A3412">Never strike kidneys, neck, head, or spine.</text>
    </svg>
  `,

  'contraindications-safety-map': () => `
    <svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Contraindications Safety Map">
      <rect width="760" height="310" rx="12" fill="#FBF9F5" stroke="#9A3412" stroke-width="1.4"/>
      <rect x="0" y="0" width="760" height="44" rx="12" fill="#9A3412"/>
      <text x="32" y="28" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15" font-weight="700" fill="#FFFFFF">Red-Flag Safety Guide: When NOT to Massage (Contraindications)</text>

      <rect x="28" y="62" width="342" height="226" rx="10" fill="#FDEEE8" stroke="#9A3412"/>
      <text x="44" y="88" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#9A3412">Absolute Stop (Decline / Postpone Session)</text>
      <text x="44" y="116" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• High fever, flu, or contagious viral illness</text>
      <text x="44" y="140" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Deep Vein Thrombosis (calf redness/swelling)</text>
      <text x="44" y="164" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Contagious fungal rash, open wounds, burns</text>
      <text x="44" y="188" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Recent surgery, fracture, or acute injury</text>
      <text x="44" y="212" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Uncontrolled high BP, heart attack risk</text>
      <text x="44" y="248" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#9A3412">Rule: Kindly advise client to consult her physician.</text>

      <rect x="390" y="62" width="342" height="226" rx="10" fill="#F7EEDB" stroke="#B89146"/>
      <text x="406" y="88" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#78350F">Local Caution &amp; Doctor NOC Mandatory</text>
      <text x="406" y="116" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Pregnancy (skip 1st trim.; require MD NOC)</text>
      <text x="406" y="140" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Varicose veins (never press directly over)</text>
      <text x="406" y="164" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Diabetes (check foot sensation; feather touch)</text>
      <text x="406" y="188" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Slip disc / sciatica / cancer (MD approval)</text>
      <text x="406" y="212" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Menstruation Days 1–2 (per client comfort)</text>
      <text x="406" y="248" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#78350F">Remember: Wellness care never replaces medicine.</text>
    </svg>
  `,

  'equipment-cost-breakdown': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Indian Market Equipment Price Ranges">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Equipment Price Guide (Indian E-Commerce &amp; Wholesale Estimates)</text>
      <text x="32" y="76" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" fill="#1C1917">Folding Massage Bed (2/3-Section)</text>
      <rect x="275" y="60" width="380" height="22" rx="4" fill="#E3EBE5"/><rect x="275" y="60" width="260" height="22" rx="4" fill="#3D5A47"/>
      <text x="548" y="76" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">₹7,000 – ₹15,000</text>

      <text x="32" y="114" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" fill="#1C1917">Hot Towel Warmer / UV Cabinet</text>
      <rect x="275" y="98" width="380" height="22" rx="4" fill="#E3EBE5"/><rect x="275" y="98" width="210" height="22" rx="4" fill="#B89146"/>
      <text x="498" y="114" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">₹4,000 – ₹12,000</text>

      <text x="32" y="152" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" fill="#1C1917">Cotton Towels &amp; Sheets (6 Sets)</text>
      <rect x="275" y="136" width="380" height="22" rx="4" fill="#E3EBE5"/><rect x="275" y="136" width="120" height="22" rx="4" fill="#3D5A47"/>
      <text x="408" y="152" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">₹1,800 – ₹3,500</text>

      <text x="32" y="190" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" fill="#1C1917">Cold-Pressed &amp; Essential Oils</text>
      <rect x="275" y="174" width="380" height="22" rx="4" fill="#E3EBE5"/><rect x="275" y="174" width="95" height="22" rx="4" fill="#B89146"/>
      <text x="382" y="190" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">₹1,200 – ₹2,500</text>

      <text x="32" y="228" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12" fill="#1C1917">Aroma Diffuser &amp; Warm Lamp</text>
      <rect x="275" y="212" width="380" height="22" rx="4" fill="#E3EBE5"/><rect x="275" y="212" width="85" height="22" rx="4" fill="#57534E"/>
      <text x="372" y="228" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">₹600 – ₹2,500</text>

      <text x="32" y="260" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">*Benchmarks: Flipkart, Amazon India &amp; IndiaMART (Verified December 2026 ranges)</text>
    </svg>
  `,

  'draping-privacy-diagram': () => `
    <svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Client Privacy and Professional Draping Standard">
      <rect width="760" height="270" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Professional Cotton Draping &amp; Modesty Standard</text>
      <rect x="42" y="64" width="300" height="170" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <rect x="64" y="96" width="256" height="90" rx="12" fill="#FFFFFF" stroke="#3D5A47" stroke-width="2"/>
      <rect x="132" y="98" width="186" height="86" rx="10" fill="#E3EBE5" stroke="#3D5A47" stroke-dasharray="4 3"/>
      <rect x="74" y="114" width="54" height="54" rx="8" fill="#F7EEDB" stroke="#B89146"/>
      <text x="101" y="138" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10" font-weight="700" fill="#78350F">Active</text>
      <text x="101" y="152" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10" font-weight="700" fill="#78350F">Zone Only</text>
      <text x="225" y="145" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#3D5A47">Rest of Body Securely Draped</text>
      <text x="192" y="216" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#57534E">Tuck cotton sheet edge snugly around limbs</text>

      <rect x="364" y="64" width="364" height="170" rx="10" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="382" y="92" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#3D5A47">4 Mandatory Draping Rules:</text>
      <text x="382" y="120" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">1. Step outside while client changes into wrap.</text>
      <text x="382" y="144" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">2. Uncover solely the limb/back area in focus.</text>
      <text x="382" y="168" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">3. Offer disposable briefs or personal garment.</text>
      <text x="382" y="192" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">4. Place knee bolster pillow for lumbar ease.</text>
      <text x="382" y="218" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#78350F">Dignified modesty builds lifelong female trust.</text>
    </svg>
  `,

  'client-consultation-flow': () => `
    <svg viewBox="0 0 760 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="5-Step Professional Client Session SOP">
      <rect width="760" height="230" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Professional Client Session Flow — 5 Standard Steps (SOP)</text>
      ${[
        ['1. Welcome', 'Herbal tea/water,', 'serene greeting', '#E3EBE5', '#3D5A47'],
        ['2. Intake Form', 'Health screen &amp;', 'pressure rating', '#F7EEDB', '#B89146'],
        ['3. Consent', 'Signed Informed', 'Consent &amp; rules', '#E3EBE5', '#3D5A47'],
        ['4. Session', 'Draping, warm oil', '&amp; comfort checks', '#F7EEDB', '#B89146'],
        ['5. Aftercare', 'Water, feedback &amp;', 're-booking invite', '#E3EBE5', '#3D5A47'],
      ]
        .map(
          ([t, l1, l2, bg, st], idx) => `
        <rect x="${28 + idx * 144}" y="62" width="126" height="134" rx="10" fill="${bg}" stroke="${st}"/>
        <text x="${91 + idx * 144}" y="94" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="12.5" font-weight="700" fill="#1C1917">${t}</text>
        <line x1="${44 + idx * 144}" y1="106" x2="${138 + idx * 144}" y2="106" stroke="${st}" stroke-opacity="0.35"/>
        <text x="${91 + idx * 144}" y="132" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">${l1}</text>
        <text x="${91 + idx * 144}" y="152" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#1C1917">${l2}</text>
        <text x="${91 + idx * 144}" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="${st}">STEP 0${idx + 1}</text>
      `
        )
        .join('')}
    </svg>
  `,

  'home-room-blueprint': () => `
    <svg viewBox="0 0 760 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="10x10 ft Home Massage Room Floor Plan">
      <rect width="760" height="290" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Home Massage Room Blueprint (Ideal 10 × 10 ft Ergonomic Layout)</text>
      <rect x="42" y="54" width="330" height="210" fill="#FFFFFF" stroke="#1C1917" stroke-width="3"/>
      <path d="M42 214 L82 214 A40 40 0 0 1 42 254" fill="none" stroke="#B89146" stroke-width="2"/>
      <text x="72" y="252" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10" fill="#78350F">Entry Door (Curtain)</text>
      <line x1="140" y1="54" x2="270" y2="54" stroke="#3D5A47" stroke-width="6"/>
      <text x="205" y="72" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="9.5" fill="#3D5A47">Window (Sheer + Blackout)</text>
      <rect x="135" y="106" width="144" height="72" rx="6" fill="#E3EBE5" stroke="#3D5A47" stroke-width="2"/>
      <text x="207" y="140" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#3D5A47">Massage Bed / Mat</text>
      <text x="207" y="158" text-anchor="middle" font-size="9.5" fill="#57534E">(2.5 ft clearance all around)</text>
      <rect x="305" y="114" width="52" height="56" rx="4" fill="#F7EEDB" stroke="#B89146"/>
      <text x="331" y="140" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="9.5" font-weight="700" fill="#78350F">Oils &amp;</text>
      <text x="331" y="154" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="9.5" font-weight="700" fill="#78350F">Trolley</text>
      <rect x="54" y="68" width="58" height="44" rx="4" fill="#F3EFE7" stroke="#57534E"/>
      <text x="83" y="94" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="9.5" fill="#1C1917">Chair / Rack</text>
      <rect x="284" y="212" width="76" height="40" rx="4" fill="#F3EFE7" stroke="#57534E"/>
      <text x="322" y="236" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="9.5" fill="#1C1917">Towel Cabinet</text>

      <rect x="396" y="54" width="332" height="210" rx="10" fill="#F3EFE7" stroke="#D6CEBE"/>
      <text x="414" y="82" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#3D5A47">5 Golden Home Room Criteria:</text>
      <text x="414" y="110" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Located near front door to protect family privacy.</text>
      <text x="414" y="136" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Attached or adjacent spotless client washroom.</text>
      <text x="414" y="162" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• 2.5–3 ft walking space on all sides of table.</text>
      <text x="414" y="188" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Quiet corner away from kitchen aromas &amp; TV.</text>
      <text x="414" y="214" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">• Warm 2700K lamp &amp; fresh air ventilation.</text>
      <text x="414" y="246" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" font-weight="700" fill="#9A3412">Safety: Admit pre-registered female clients only.</text>
    </svg>
  `,

  'studio-floor-plan': () => `
    <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="400 Sq Ft Commercial Studio Floor Plan">
      <rect width="760" height="280" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Boutique Commercial Studio Layout (400 – 500 Sq. Ft. Plan)</text>
      <rect x="32" y="54" width="696" height="196" fill="#FFFFFF" stroke="#1C1917" stroke-width="2.5"/>
      <rect x="32" y="54" width="210" height="196" fill="#F7EEDB" stroke="#B89146"/>
      <text x="137" y="94" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#78350F">Reception &amp; Lounge</text>
      <text x="137" y="116" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#1C1917">(120 Sq. Ft.)</text>
      <rect x="52" y="138" width="170" height="36" rx="5" fill="#FFFFFF" stroke="#B89146"/>
      <text x="137" y="160" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#1C1917">CCTV Mandatory Here Only</text>
      <text x="137" y="218" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#57534E">Consultation Desk &amp; Billing</text>

      <rect x="242" y="54" width="180" height="196" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="332" y="94" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#3D5A47">Therapy Room 1</text>
      <text x="332" y="116" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#1C1917">(100 Sq. Ft.)</text>
      <rect x="272" y="136" width="120" height="54" rx="6" fill="#FFFFFF" stroke="#3D5A47"/>
      <text x="332" y="167" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#3D5A47">Bed + Call Bell</text>
      <text x="332" y="218" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10" fill="#9A3412">NO Inside Lock / NO CCTV</text>

      <rect x="422" y="54" width="180" height="196" fill="#E3EBE5" stroke="#3D5A47"/>
      <text x="512" y="94" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="13" font-weight="700" fill="#3D5A47">Therapy Room 2</text>
      <text x="512" y="116" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#1C1917">(100 Sq. Ft.)</text>
      <rect x="452" y="136" width="120" height="54" rx="6" fill="#FFFFFF" stroke="#3D5A47"/>
      <text x="512" y="167" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10.5" fill="#3D5A47">Bed + Aroma Gear</text>
      <text x="512" y="218" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="10" fill="#9A3412">Self-Closing Door</text>

      <rect x="602" y="54" width="126" height="98" fill="#F3EFE7" stroke="#57534E"/>
      <text x="665" y="98" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">Washroom &amp; Shower</text>
      <text x="665" y="118" text-anchor="middle" font-size="10" fill="#57534E">(45 Sq. Ft.)</text>

      <rect x="602" y="152" width="126" height="98" fill="#F3EFE7" stroke="#57534E"/>
      <text x="665" y="196" text-anchor="middle" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">Laundry &amp; Stock</text>
      <text x="665" y="216" text-anchor="middle" font-size="10" fill="#57534E">(35 Sq. Ft.)</text>
    </svg>
  `,

  'studio-monthly-cost-chart': () => `
    <svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Small Studio Monthly Operating Cost Chart">
      <rect width="760" height="270" rx="12" fill="#FBF9F5" stroke="#D6CEBE"/>
      <text x="32" y="34" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="15.5" font-weight="700" fill="#1C1917">Estimated Monthly Studio Operating Expenses (Tier-2 Example: ₹48,000/mo)</text>
      ${[
        ['Commercial Room / Shop Rent', '₹18,000 (37.5%)', 300, '#3D5A47'],
        ['1 Certified Female Therapist Pay', '₹15,000 (31.3%)', 250, '#B89146'],
        ['Oils, Sheets &amp; Disposables', '₹6,000 (12.5%)', 100, '#7D9B84'],
        ['Electricity, AC, Water &amp; Laundry', '₹4,500 (9.4%)', 75, '#57534E'],
        ['Digital Ads &amp; Miscellaneous', '₹4,500 (9.4%)', 75, '#9A3412'],
      ]
        .map(
          ([label, val, w, color], i) => `
        <text x="32" y="${78 + i * 36}" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" fill="#1C1917">${label}</text>
        <rect x="275" y="${62 + i * 36}" width="320" height="22" rx="4" fill="#F3EFE7"/>
        <rect x="275" y="${62 + i * 36}" width="${w}" height="22" rx="4" fill="${color}"/>
        <text x="608" y="${78 + i * 36}" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1C1917">${val}</text>
      `
        )
        .join('')}
      <text x="32" y="252" font-family="Plus Jakarta Sans, Noto Sans, sans-serif" font-size="11" fill="#57534E">*Illustrative baseline: Metro Tier-1 commercial rents &amp; staff salaries run higher by neighborhood.</text>
    </svg>
  `,
};
