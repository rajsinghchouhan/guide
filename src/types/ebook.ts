export type Language = 'hi' | 'en';

export interface TableData {
  caption?: string;
  headers: string[];
  rows: (string | number)[][];
  highlightLastRow?: boolean;
}

export interface CaseStudyData {
  id: string;
  label: string; // Always clearly marked as "काल्पनिक केस स्टडी (Hypothetical Example)"
  title: string;
  profile: string;
  cityType: string;
  startingInvestment: string;
  servicesOffered: string[];
  pricingStrategy: string;
  marketingStrategy: string;
  monthlyRevenue: string;
  monthlyExpenses: string;
  netProfit: string;
  challenges: string[];
  lessonsLearned: string[];
}

export interface WorksheetData {
  title: string;
  instructions: string;
  prompts: {
    question: string;
    placeholderLines?: number;
    hint?: string;
  }[];
}

export type DiagramId =
  | 'india-wellness-growth'
  | 'business-models-comparison'
  | '48-hour-timeline'
  | 'training-vs-launch-boundary'
  | 'budget-5k-10k-25k-allocation'
  | 'massage-types-matrix'
  | 'aromatherapy-oil-blending'
  | 'effleurage-stroke-diagram'
  | 'petrissage-stroke-diagram'
  | 'friction-tapotement-diagram'
  | 'contraindications-safety-map'
  | 'equipment-cost-breakdown'
  | 'draping-privacy-diagram'
  | 'client-consultation-flow'
  | 'home-room-blueprint'
  | 'studio-floor-plan'
  | 'studio-monthly-cost-chart'
  | 'legal-compliance-roadmap'
  | 'gst-threshold-decision'
  | 'pricing-pyramid'
  | 'hourly-cost-formula'
  | 'daily-5000-scenarios'
  | 'monthly-profit-waterfall'
  | 'breakeven-roi-curves'
  | 'first-10-clients-wheel'
  | 'google-whatsapp-funnel'
  | 'social-media-content-pillars'
  | 'instagram-reels-structure'
  | 'brand-identity-board'
  | 'customer-journey-touchpoints'
  | 'client-retention-flywheel'
  | 'membership-ltv-comparison'
  | 'case-study-income-comparison'
  | '30-day-roadmap-calendar'
  | 'common-mistakes-risk-matrix'
  | 'scaling-org-chart'
  | 'corporate-wellness-model';

export type ContentBlock =
  | { type: 'subheading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; title?: string; ordered?: boolean; items: string[] }
  | { type: 'table'; data: TableData }
  | { type: 'callout'; tone: 'tip' | 'warning' | 'fact' | 'safety'; title: string; text: string }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'photo'; src: string; alt: string; caption: string }
  | { type: 'diagram'; id: DiagramId; title: string; caption: string }
  | { type: 'worksheet'; data: WorksheetData }
  | { type: 'caseStudy'; data: CaseStudyData };

export interface Chapter {
  number: number;
  id: string;
  partNumber: number;
  title: string;
  subtitle: string;
  readingMinutes: number;
  keyTakeaways: string[];
  blocks: ContentBlock[];
  summary: string;
}

export interface BookPart {
  partNumber: number;
  id: string;
  titleHindi: string;
  titleEnglish: string;
  description: string;
  chapterNumbers: number[];
}

export interface TemplateResource {
  number: number;
  id: string;
  title: string;
  category: string;
  usageNote: string;
  fields?: string[];
  table?: TableData;
  checklist?: string[];
  scripts?: { title: string; body: string }[];
}

export interface ReferenceSource {
  id: number;
  title: string;
  organization: string;
  category: 'Government / Regulatory' | 'Skill & Training' | 'Industry Research' | 'Market Benchmarks';
  url: string;
  verifiedNote: string;
}
