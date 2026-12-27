import { Monitor, Target, Video, Store, LucideIcon } from 'lucide-react';
import serviceWebExperience from '../assets/images/service_web_experience_1796984216787.jpg';
import serviceMetaPerformance from '../assets/images/service_meta_performance_1796984219488.jpg';
import serviceCreativeStudio from '../assets/images/service_creative_studio_1796984222227.jpg';
import serviceLocalGrowth from '../assets/images/service_local_growth_1796984216791.jpg';
import workPropifyShowcase from '../assets/images/work_propify_showcase_1796984218429.jpg';
import workBlymoShowcase from '../assets/images/regenerated_image_1798235558566.png';
import {
  ANURAG_MISHRA_META_ADS_CASE_STUDY,
  RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY,
  TAX_SERVICES_META_ADS_CASE_STUDY,
} from './metaAdsCaseStudy';

export interface ServicePortfolioMetaCard {
  client: string;
  yearLabel: string;
  periodBadge?: string;
  primaryValue: string;
  primaryLabel: string;
  secondaryValue: string;
  secondaryLabel: string;
}

export interface ServiceData {
  slug: string;
  number: string;
  title: string;
  editorialTitle: string;
  subtitle: string;
  heroTitle: string;
  description: string;
  category: string;
  icon: LucideIcon;
  heroImage: string;
  overviewImage?: string;
  overview: string;
  benefits: string[];
  deliverables: string[];
  portfolio: {
    title: string;
    image: string;
    category: string;
    route?: string;
    customCover?: 'vi' | 'yummy-bro';
    metaCard?: ServicePortfolioMetaCard;
    overview?: string;
    challenge?: string;
    solution?: string;
    technologies?: string[];
  }[];
  process: { step: string; title: string; description: string }[];
  faq: { question: string; answer: string }[];
  seo: { title: string; description: string };
  color: string;
}

const websiteDevelopment: ServiceData = {
  slug: 'website-development',
  number: '01',
  title: 'Website Development',
  editorialTitle: 'Digital Experience',
  subtitle: 'DIGITAL EXPERIENCE',
  heroTitle: 'Websites Built for Speed, Trust & Conversion',
  description:
    'Custom brand websites, conversion-focused landing pages, responsive layouts, performance optimisation, and clear enquiry journeys.',
  category: 'Digital Experience',
  icon: Monitor,
  color: '#244BFF',
  heroImage: serviceWebExperience,
  overviewImage: workPropifyShowcase,
  overview:
    'Your website is the core anchor of your digital presence. We craft bespoke web experiences that combine editorial visual clarity, fast loading performance, and purposeful user pathways that convert visitors into qualified enquiries.',
  benefits: [
    'Position your business with executive-level visual authority from the first second.',
    'Guide prospective clients smoothly from discovery to WhatsApp or project enquiry.',
    'Deliver responsive clarity across mobile, tablet, and widescreen desktop monitors.',
    'Build on clean, fast semantic foundations engineered for search and accessibility.',
  ],
  deliverables: [
    'Custom Brand Websites & Architectures',
    'Conversion-Focused Campaign Landing Pages',
    'Responsive Multi-Viewport Engineering',
    'Performance & Core Speed Optimisation',
    'Direct Lead Capture & WhatsApp Pathways',
  ],
  portfolio: [
    {
      title: 'Propify — Real Estate SaaS',
      image: workPropifyShowcase,
      category: 'Digital Experience',
      route: '/work/propify',
      overview:
        'SaaS marketing platform and interactive UI architecture crafted to communicate complex workflows with clarity.',
      challenge:
        'Presenting dense property CRM workflows without overwhelming prospective enterprise buyers.',
      solution:
        'Structured modular product storytelling paired with crisp visual hierarchy and low-friction enquiry routing.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    },
    {
      title: 'VI by neyza.',
      image: '',
      customCover: 'vi',
      category: 'Editorial Website · Studio Concept',
      route: '/work/vi',
      overview:
        'An editorial website for an independent design studio, bringing tactile imagery, expressive typography and interactive project discovery into one cohesive digital experience.',
      technologies: ['Creative Direction', 'Editorial UI', 'Interactive Development'],
    },
    {
      title: 'Yummy Bro',
      image: '',
      customCover: 'yummy-bro',
      category: 'Restaurant Website · Studio Concept',
      route: '/work/yummy-bro',
      overview:
        'An interactive pizza ordering experience built around bold Indian flavours, customisable crusts, combo deals and responsive menu discovery.',
      technologies: ['Website Design', 'Interactive Menu UI', 'Responsive Development'],
    },
  ],
  process: [
    {
      step: '01',
      title: 'Architecture & Positioning',
      description: 'Clarifying user pathways, key messaging hierarchy, and core conversion actions.',
    },
    {
      step: '02',
      title: 'Editorial UI Direction',
      description: 'Designing typographic systems, bespoke layouts, and disciplined visual spacing.',
    },
    {
      step: '03',
      title: 'Frontend Engineering',
      description: 'Writing responsive, fast, accessible interfaces with purposeful micro-interactions.',
    },
    {
      step: '04',
      title: 'Verification & Launch',
      description: 'Auditing performance, responsiveness, metadata, and enquiry tracking prior to release.',
    },
  ],
  faq: [
    {
      question: 'How long does website development take?',
      answer:
        'Focused campaign landing pages typically take 1 to 2 weeks, while full multi-page brand websites generally take 3 to 5 weeks depending on content readiness and scope.',
    },
    {
      question: 'Do you build custom designs instead of generic templates?',
      answer:
        'Yes. Every website layout, visual hierarchy, and interaction system is crafted specifically around your positioning and buyer journey.',
    },
  ],
  seo: {
    title: 'Website Development — Digital Experience | neyza.',
    description:
      'Custom brand websites, conversion-focused landing pages, responsive engineering, and clear enquiry journeys by Neyza.',
  },
};

const performanceMarketing: ServiceData = {
  slug: 'performance-marketing',
  number: '02',
  title: 'Meta Ads',
  editorialTitle: 'Performance Marketing',
  subtitle: 'PERFORMANCE MARKETING',
  heroTitle: 'Meta Advertising Built Around Creative Quality & Intent',
  description:
    'Audience strategy, campaign setup, lead generation campaigns, conversion focus, ad creative testing, and optimisation.',
  category: 'Performance Marketing',
  icon: Target,
  color: '#244BFF',
  heroImage: serviceMetaPerformance,
  overviewImage: serviceMetaPerformance,
  overview:
    'Effective Meta advertising depends equally on disciplined account structure and compelling creative communication. We align audience research, ad production, conversion tracking, and landing destinations to turn attention into steady business demand.',
  benefits: [
    'Attract relevant prospects via structured Facebook and Instagram targeting.',
    'Lower wasted budget through systematic creative and messaging testing.',
    'Connect ad clicks directly to calibrated landing pages or WhatsApp enquiry flows.',
    'Keep complete ownership of your Meta Business Manager, ad account, and audience pixels.',
  ],
  deliverables: [
    'Audience Research & Funnel Strategy',
    'Campaign Architecture & Pixel Setup',
    'Lead Generation & Conversion Campaigns',
    'Creative Angle & Hook Testing',
    'Ongoing Budget & Performance Optimisation',
  ],
  portfolio: [
    {
      title: TAX_SERVICES_META_ADS_CASE_STUDY.cardTitle,
      image: serviceMetaPerformance,
      category: 'Meta Ads · Campaign Execution',
      route: TAX_SERVICES_META_ADS_CASE_STUDY.route,
      overview: TAX_SERVICES_META_ADS_CASE_STUDY.cardSummary,
      metaCard: {
        client: TAX_SERVICES_META_ADS_CASE_STUDY.brandDisplayName,
        yearLabel: '2025–2026',
        primaryValue: TAX_SERVICES_META_ADS_CASE_STUDY.primaryMetric.value,
        primaryLabel: TAX_SERVICES_META_ADS_CASE_STUDY.primaryMetric.label,
        secondaryValue: TAX_SERVICES_META_ADS_CASE_STUDY.secondaryMetrics[0].value,
        secondaryLabel: TAX_SERVICES_META_ADS_CASE_STUDY.secondaryMetrics[0].label,
      },
    },
    {
      title: ANURAG_MISHRA_META_ADS_CASE_STUDY.cardTitle,
      image: serviceMetaPerformance,
      category: 'Meta Ads · Messaging Campaign',
      route: ANURAG_MISHRA_META_ADS_CASE_STUDY.route,
      overview: ANURAG_MISHRA_META_ADS_CASE_STUDY.cardSummary,
      metaCard: {
        client: ANURAG_MISHRA_META_ADS_CASE_STUDY.client,
        yearLabel: ANURAG_MISHRA_META_ADS_CASE_STUDY.year,
        primaryValue: ANURAG_MISHRA_META_ADS_CASE_STUDY.primaryMetric.value,
        primaryLabel: ANURAG_MISHRA_META_ADS_CASE_STUDY.primaryMetric.label,
        secondaryValue: ANURAG_MISHRA_META_ADS_CASE_STUDY.cardSecondaryMetric.value,
        secondaryLabel: ANURAG_MISHRA_META_ADS_CASE_STUDY.cardSecondaryMetric.label,
      },
    },
    {
      title: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.cardTitle,
      image: serviceMetaPerformance,
      category: 'Meta Ads · Lead Generation',
      route: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.route,
      overview: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.cardSummary,
      metaCard: {
        client: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.client,
        yearLabel: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.year,
        periodBadge: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.periodBadge,
        primaryValue: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.primaryMetric.value,
        primaryLabel: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.primaryMetric.label,
        secondaryValue: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.cardSecondaryMetric.value,
        secondaryLabel: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.cardSecondaryMetric.label,
      },
    },
  ],
  process: [
    {
      step: '01',
      title: 'Offer & Audience Mapping',
      description: 'Reviewing your buyer profile, regional focus, and core acquisition offer.',
    },
    {
      step: '02',
      title: 'Creative & Tracking Build',
      description: 'Installing pixel/event tracking and producing targeted ad variations.',
    },
    {
      step: '03',
      title: 'Controlled Launch & Testing',
      description: 'Testing creative concepts and copy angles to identify strongest engagement.',
    },
    {
      step: '04',
      title: 'Optimise & Refine',
      description: 'Shifting budget toward top-performing ads and refreshing creative before fatigue.',
    },
  ],
  faq: [
    {
      question: 'Is the Meta Ads budget included in your monthly plan?',
      answer:
        'No. Ad spend is paid directly to Meta from your own ad account so your billing stays completely transparent. Our fee covers campaign strategy, management, and optimisation.',
    },
    {
      question: 'Who retains ownership of the ad account and pixel?',
      answer:
        'You always retain 100% ownership of your Business Manager, ad accounts, pixels, and campaign data.',
    },
  ],
  seo: {
    title: 'Meta Ads — Performance Marketing | neyza.',
    description:
      'Structured Meta advertising combining audience strategy, creative testing, and conversion optimisation by Neyza.',
  },
};

const creativeContent: ServiceData = {
  slug: 'creative-content',
  number: '03',
  title: 'Creative Content',
  editorialTitle: 'Creative Studio',
  subtitle: 'CREATIVE STUDIO',
  heroTitle: 'Distinctive Brand Storytelling & Scroll-Stopping Production',
  description:
    'Reels & short-form video, social media creatives, ad visuals, brand storytelling, and motion design.',
  category: 'Creative Studio',
  icon: Video,
  color: '#101010',
  heroImage: serviceCreativeStudio,
  overviewImage: workBlymoShowcase,
  overview:
    'Attention in digital feeds is earned in the first two seconds. Our creative studio develops cohesive social content, short-form reels, ad visuals, and brand presentation storytelling built to make your business unmistakable.',
  benefits: [
    'Communicate brand value clearly through intentional visual craft and pacing.',
    'Keep organic social feeds and paid ad campaigns visually consistent.',
    'Turn raw footage or product photography into sharp, publish-ready reels and carousels.',
    'Elevate investor, partner, and buyer perception with bespoke visual storytelling.',
  ],
  deliverables: [
    'Reels & Short-Form Video Production',
    'Social Media Content & Carousel Systems',
    'High-Contrast Paid Ad Visuals',
    'Brand Storytelling & Pitch Decks',
    'Motion Design & Multi-Ratio Exports',
  ],
  portfolio: [
    {
      title: 'BLYMO Brand Presentation',
      image: workBlymoShowcase,
      category: 'Creative Studio',
      overview:
        'Executive presentation architecture and custom 3D brand direction crafted for a Web3 consultancy expanding across Asia.',
      challenge:
        'Translating technical advisory capabilities into a crisp, memorable visual narrative.',
      solution:
        'Designed a structured 10-slide presentation system anchored by bold editorial typography and dark sculptural art direction.',
      technologies: ['Art Direction', 'Presentation Design', 'Motion Graphics'],
    },
  ],
  process: [
    {
      step: '01',
      title: 'Concept & Narrative',
      description: 'Defining hooks, messaging angles, and visual tone aligned with your audience.',
    },
    {
      step: '02',
      title: 'Art Direction & Design',
      description: 'Establishing layout grids, typography systems, and motion pacing.',
    },
    {
      step: '03',
      title: 'Production & Editing',
      description: 'Cutting short-form reels, designing carousels, and refining color & sound.',
    },
    {
      step: '04',
      title: 'Multi-Channel Delivery',
      description: 'Exporting calibrated assets for organic feeds, Meta Ads, and web storytelling.',
    },
  ],
  faq: [
    {
      question: 'Can you produce content if we shoot raw clips ourselves?',
      answer:
        'Yes. We provide framing and lighting guidance, then transform raw clips into edited reels with motion typography, pacing, and sound design.',
    },
    {
      question: 'Are creative assets formatted for both Instagram and Meta Ads?',
      answer:
        'Yes, assets are delivered in clean 9:16, 4:5, and 16:9 formats ready for organic publishing and paid campaigns.',
    },
  ],
  seo: {
    title: 'Creative Content — Creative Studio | neyza.',
    description:
      'Reels, short-form video, ad visuals, motion design, and brand storytelling crafted by Neyza.',
  },
};

const googleBusinessProfile: ServiceData = {
  slug: 'google-business-profile',
  number: '04',
  title: 'Google Business Profile',
  editorialTitle: 'Local Growth',
  subtitle: 'LOCAL GROWTH',
  heroTitle: 'Be Found When Nearby Customers Search Ready to Act',
  description:
    'Profile optimisation, local search visibility, category & keyword alignment, photo & update management, and review strategy.',
  category: 'Local Growth',
  icon: Store,
  color: '#244BFF',
  heroImage: serviceLocalGrowth,
  overviewImage: serviceLocalGrowth,
  overview:
    'When local buyers search on Google Search or Maps, your Google Business Profile shapes whether they call you or scroll past. We structure your categories, service catalogues, updates, imagery, and review workflows to improve local discovery and trust.',
  benefits: [
    'Strengthen visibility across local Google Maps and high-intent regional searches.',
    'Ensure categories, business hours, and service offerings remain clear and verified.',
    'Present a cohesive, curated gallery and regular profile updates that signal reliability.',
    'Encourage genuine customer reviews with calm, professional response standards.',
  ],
  deliverables: [
    'Complete Profile Audit & Cleanup',
    'Primary & Secondary Category Alignment',
    'Service Catalogue & Keyword Structuring',
    'Curated Photo & Weekly Google Post Updates',
    'Review Workflow & Local Insights Summary',
  ],
  portfolio: [
    {
      title: 'Local Visibility Architecture',
      image: serviceLocalGrowth,
      category: 'Concept Framework',
      overview:
        'Structured local search optimisation system unifying accurate categories, fresh updates, and review trust signals.',
      challenge:
        'Service businesses losing high-intent calls due to incomplete listings and outdated profile information.',
      solution:
        'Implemented systematic category alignment, weekly local updates, and structured photo presentation.',
      technologies: ['Google Business Profile', 'Local Search', 'Trust Signals'],
    },
  ],
  process: [
    {
      step: '01',
      title: 'Listing Audit',
      description: 'Inspecting categories, service areas, NAP consistency, and local competitor signals.',
    },
    {
      step: '02',
      title: 'Profile Restructuring',
      description: 'Refining descriptions, services, attributes, and visual showcase assets.',
    },
    {
      step: '03',
      title: 'Consistent Activity',
      description: 'Publishing timely updates, responding to reviews, and keeping profile signals active.',
    },
    {
      step: '04',
      title: 'Discovery Tracking',
      description: 'Reviewing search queries, profile views, direction requests, and enquiry calls.',
    },
  ],
  faq: [
    {
      question: 'Why does Google Business Profile matter alongside a website?',
      answer:
        'For local and regional customers, Google Search and Maps listings often appear above websites. An optimised profile captures immediate intent and sends qualified traffic directly to your site or phone.',
    },
    {
      question: 'Can we start with Google Business Profile as a standalone focus?',
      answer:
        'Yes. You can engage us for Google Business Profile alone or pair it with a conversion-ready website and Meta Ads.',
    },
  ],
  seo: {
    title: 'Google Business Profile — Local Growth | neyza.',
    description:
      'Google Business Profile optimisation, local search visibility, updates, and review strategy by Neyza.',
  },
};

export const CORE_SERVICE_SLUGS = [
  'website-development',
  'performance-marketing',
  'creative-content',
  'google-business-profile',
] as const;

export const servicesData: Record<string, ServiceData> = {
  'website-development': websiteDevelopment,
  'performance-marketing': performanceMarketing,
  'creative-content': creativeContent,
  'video-graphics': { ...creativeContent, slug: 'video-graphics' },
  'google-business-profile': googleBusinessProfile,
  'brand-identity': websiteDevelopment,
  'social-media-management': creativeContent,
};
