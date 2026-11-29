import { PenTool, Camera, Target, Monitor, Video, Store, LucideIcon } from 'lucide-react';
import luxoraBrandPreview from '../assets/images/luxora_brand_preview_1782672118081.jpg';
import urbanspaceWebPreview from '../assets/images/urbanspace_web_preview_1782672134107.jpg';
import fitfuelSocialPreview from '../assets/images/fitfuel_social_preview_1782672155864.jpg';
import chronixAdsPreview from '../assets/images/chronix_ads_preview_1782672172202.jpg';
import blogBrandingImg from '../assets/images/blog_branding_review_1782675414390.jpg';
import blogSocialImg from '../assets/images/blog_social_calendar_1782675430832.jpg';
import blogAdsImg from '../assets/images/blog_ads_analytics_1782675445298.jpg';
import blymoSlide1 from '../assets/images/blymo_slide_1.jpg';

export interface ServiceData {
  slug: string;
  title: string;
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

export const servicesData: Record<string, ServiceData> = {
  'brand-identity': {
    slug: 'brand-identity',
    title: 'Brand Identity',
    subtitle: 'STRATEGY & DESIGN',
    heroTitle: 'Craft an Identity That Commands Authority',
    description:
      'Memorable logos, cohesive visual identities, and comprehensive brand guidelines engineered to position your business at the top of your market.',
    category: 'Branding',
    icon: PenTool,
    color: '#0048ff',
    heroImage: luxoraBrandPreview,
    overviewImage: blogBrandingImg,
    overview:
      'Your brand is more than a logo—it is the total perception of your business. We craft cohesive visual identity systems, typography rules, color palettes, and brand books that build instant trust across digital and physical touchpoints.',
    benefits: [
      'Establish instant authority and premium positioning in your niche.',
      'Ensure visual consistency across web, social media, and print.',
      'Equip your team with clear design rules and scalable assets.',
      'Accelerate future campaign production with ready-to-use templates.',
    ],
    deliverables: [
      'Primary Logo & Responsive Mark Variations',
      'Curated Color Palette & Typography System',
      'Comprehensive Brand Guidelines Book',
      'Social Media Profile & Post Kit',
      'Print-Ready & Vector Source Files',
    ],
    portfolio: [
      {
        title: 'Luxora Identity System',
        image: luxoraBrandPreview,
        category: 'Luxury Branding',
        overview:
          'Complete luxury visual identity and packaging direction exploring refined typography and high-contrast layout geometry.',
        challenge:
          'Creating an elevated aesthetic that translates seamlessly from embossed packaging to digital storefronts.',
        solution:
          'Engineered modular logo lockups, strict spacing systems, and bespoke gold-and-obsidian color pairings.',
        technologies: ['Figma', 'Illustrator', 'Brand Guidelines'],
      },
      {
        title: 'Blymo Executive Deck',
        image: blymoSlide1,
        category: 'Brand Presentation',
        overview:
          'Custom 10-slide interactive presentation and identity framework crafted for an enterprise Web3 consultancy.',
        challenge:
          'Translating complex blockchain infrastructure into a crisp, investor-ready visual narrative.',
        solution:
          'Built bespoke slide grids, custom visual metaphors, and cohesive brand typography.',
        technologies: ['Figma', 'Deck Architecture', 'Visual Direction'],
      },
    ],
    process: [
      {
        step: '01',
        title: 'Brand Discovery',
        description: 'Deep dive into your market positioning, target audience, and brand personality.',
      },
      {
        step: '02',
        title: 'Concept Exploration',
        description: 'Developing distinct visual directions, logo concepts, and typography pairings.',
      },
      {
        step: '03',
        title: 'System Refinement',
        description: 'Polishing the chosen identity across mockups, color scales, and real-world layouts.',
      },
      {
        step: '04',
        title: 'Brand Book & Handoff',
        description: 'Delivering all vector files, web exports, and comprehensive usage documentation.',
      },
    ],
    faq: [
      {
        question: 'What file formats are included in the final handoff?',
        answer:
          'You receive editable vector source files (AI, EPS, SVG) alongside high-resolution PNG, PDF, and web-optimized assets.',
      },
      {
        question: 'How long does a complete brand identity project take?',
        answer:
          'Most brand identity systems are completed within 2 to 3 weeks depending on feedback cycles and scope.',
      },
    ],
    seo: {
      title: 'Brand Identity & Logo Design | neyza.',
      description:
        'Crafting memorable logos, visual identities, and comprehensive brand guidelines that command authority.',
    },
  },
  'social-media-management': {
    slug: 'social-media-management',
    title: 'Social Media Management',
    subtitle: 'ORGANIC GROWTH',
    heroTitle: 'Turn Social Feeds Into High-Trust Growth Engines',
    description:
      'End-to-end content planning, bespoke graphic design, short-form reels, and consistent publishing designed to grow your audience and enquiries.',
    category: 'Social Media',
    icon: Camera,
    color: '#9e3dff',
    heroImage: fitfuelSocialPreview,
    overviewImage: blogSocialImg,
    overview:
      'Your social presence is often the first handshake with a prospective buyer. We manage your monthly content calendar, custom carousel designs, short-form video edits, and analytics so your brand stays visible and compelling.',
    benefits: [
      'Save hours every week with done-for-you strategy, design, and publishing.',
      'Build a visually cohesive feed that reinforces brand trust.',
      'Capture organic reach through scroll-stopping carousels and reels.',
      'Track growth and engagement with clear monthly performance reporting.',
    ],
    deliverables: [
      'Monthly Strategic Content Calendar',
      'Custom Static Posts & High-Retention Carousels',
      'Short-Form Reels Editing & Cover Art',
      'Copywriting, Hooks & Hashtag Strategy',
      'Account Publishing & Monthly Analytics',
    ],
    portfolio: [
      {
        title: 'FitFuel Social System',
        image: fitfuelSocialPreview,
        category: 'Social Growth',
        overview:
          'Modular social content system and high-energy visual templates built for consistent weekly publishing.',
        challenge:
          'Standing out in a crowded fitness and nutrition feed while keeping production fast and consistent.',
        solution:
          'Designed bold kinetic typography layouts paired with structured carousel storytelling.',
        technologies: ['Figma', 'Content Strategy', 'Reels Production'],
      },
    ],
    process: [
      {
        step: '01',
        title: 'Channel & Audience Audit',
        description: 'Evaluating your existing profiles, competitors, and highest-performing content pillars.',
      },
      {
        step: '02',
        title: 'Content Roadmap',
        description: 'Mapping out monthly hooks, post formats, and campaign themes for your approval.',
      },
      {
        step: '03',
        title: 'Creative Production',
        description: 'Designing cohesive graphics, carousels, and engaging short-form videos.',
      },
      {
        step: '04',
        title: 'Publish & Optimize',
        description: 'Scheduling content consistently and refining formats based on monthly insights.',
      },
    ],
    faq: [
      {
        question: 'Which social platforms do you manage?',
        answer:
          'We primarily manage Instagram, Facebook, and LinkedIn, adapting formats to fit each platform natively.',
      },
      {
        question: 'Do I get to review content before it is published?',
        answer:
          'Yes, every monthly calendar and creative batch is shared for your review and sign-off prior to scheduling.',
      },
    ],
    seo: {
      title: 'Social Media Management | neyza.',
      description:
        'End-to-end content planning, design, scheduling, and audience growth across platforms.',
    },
  },
  'performance-marketing': {
    slug: 'performance-marketing',
    title: 'Meta Ads & Performance',
    subtitle: 'PAID ACQUISITION',
    heroTitle: 'Performance Campaigns Built to Convert Attention Into Revenue',
    description:
      'Data-driven Meta and Google Ad campaigns engineered with high-converting creatives, laser-focused targeting, and disciplined optimization.',
    category: 'Performance Marketing',
    icon: Target,
    color: '#c479ff',
    heroImage: chronixAdsPreview,
    overviewImage: blogAdsImg,
    overview:
      'Scaling paid acquisition requires more than boosting posts. We architect full-funnel Meta and Google ad campaigns combining thumb-stopping creative variations, conversion tracking, and continuous A/B optimization.',
    benefits: [
      'Reach high-intent audiences actively looking for your products or services.',
      'Improve return on ad spend through structured creative and audience testing.',
      'Route traffic seamlessly to WhatsApp, instant lead forms, or landing pages.',
      'Retain 100% ownership of your Business Manager, ad account, and pixel data.',
    ],
    deliverables: [
      'Full-Funnel Campaign Architecture',
      'High-Converting Ad Copy & Visual Creatives',
      'Pixel & Conversion API Tracking Setup',
      'Retargeting & Lookalike Audience Scaling',
      'Bi-Weekly Optimization & Monthly Reporting',
    ],
    portfolio: [
      {
        title: 'Chronix Launch Campaign',
        image: chronixAdsPreview,
        category: 'Paid Acquisition',
        overview:
          'Performance creative suite and conversion-focused product showcase built for luxury timepiece acquisition.',
        challenge:
          'Maintaining luxury brand perception while driving direct, measurable product enquiries via paid social.',
        solution:
          'Paired editorial studio visuals with direct-response hooks and a frictionless showcase destination.',
        technologies: ['Meta Ads Manager', 'Creative Testing', 'Conversion Tracking'],
      },
    ],
    process: [
      {
        step: '01',
        title: 'Funnel & Offer Audit',
        description: 'Aligning campaign objectives, unit economics, and audience segmentation.',
      },
      {
        step: '02',
        title: 'Tracking & Creative Build',
        description: 'Installing conversion tracking and producing multi-angle static and video ads.',
      },
      {
        step: '03',
        title: 'Launch & Test',
        description: 'Deploying structured test campaigns to identify winning hooks and audiences.',
      },
      {
        step: '04',
        title: 'Scale Winners',
        description: 'Reallocating budget toward highest-ROAS creatives while refreshing ad fatigue.',
      },
    ],
    faq: [
      {
        question: 'Is ad spend included in the monthly service fee?',
        answer:
          'No. Ad spend is billed directly by Meta or Google to your own ad account; our fee covers strategy, creatives, and campaign management.',
      },
      {
        question: 'Who owns the ad account and audience data?',
        answer:
          'You retain complete ownership of your Meta Business Manager, pixels, and campaign history at all times.',
      },
    ],
    seo: {
      title: 'Meta Ads & Performance Marketing | neyza.',
      description:
        'Data-driven Meta & Google Ad campaigns engineered to convert attention into revenue.',
    },
  },
  'website-development': {
    slug: 'website-development',
    title: 'Website Design & Dev',
    subtitle: 'DIGITAL EXPERIENCE',
    heroTitle: 'Websites Built for Speed, Clarity & Conversion',
    description:
      'Lightning-fast, conversion-first websites and landing pages engineered with clean architecture, modern UI, and responsive precision.',
    category: 'Web Development',
    icon: Monitor,
    color: '#00D9FF',
    heroImage: urbanspaceWebPreview,
    overviewImage: urbanspaceWebPreview,
    overview:
      'Your website is your highest-leverage salesperson working 24/7. We design and develop custom responsive websites and high-converting landing pages built for instant load times, clear storytelling, and seamless lead capture.',
    benefits: [
      'Deliver an unforgettable first impression with custom UI/UX tailored to your brand.',
      'Maximize mobile conversions with responsive layouts engineered for thumb navigation.',
      'Boost search visibility with clean semantic code and technical SEO foundations.',
      'Connect effortlessly with enquiry forms, CRM tools, and analytics tracking.',
    ],
    deliverables: [
      'Custom UI/UX Design in Figma',
      'High-Speed Responsive Frontend Build',
      'Interactive Animations & Micro-Interactions',
      'Lead Capture Forms & WhatsApp Integration',
      'Technical On-Page SEO & Launch Setup',
    ],
    portfolio: [
      {
        title: 'UrbanSpace Property Platform',
        image: urbanspaceWebPreview,
        category: 'Web Design & Dev',
        overview:
          'Modern real estate discovery platform engineered for instant property browsing and direct developer enquiries.',
        challenge:
          'Presenting rich property specifications and high-resolution imagery without sacrificing mobile load speed.',
        solution:
          'Built a streamlined grid architecture with instant enquiry drawers and crisp visual hierarchy.',
        technologies: ['React', 'Tailwind CSS', 'Motion UI'],
      },
    ],
    process: [
      {
        step: '01',
        title: 'Wireframing & UX Flow',
        description: 'Structuring user journeys and copy hierarchy around your core conversion goals.',
      },
      {
        step: '02',
        title: 'Visual UI Design',
        description: 'Crafting bespoke layouts, interactive components, and responsive breakpoints.',
      },
      {
        step: '03',
        title: 'Frontend Engineering',
        description: 'Building clean, fast, accessible code with smooth animations and form integrations.',
      },
      {
        step: '04',
        title: 'QA & Launch',
        description: 'Testing across browsers and mobile devices, optimizing speed, and deploying live.',
      },
    ],
    faq: [
      {
        question: 'Do you build both multi-page websites and single landing pages?',
        answer:
          'Yes. We build full agency/company websites as well as dedicated high-converting landing pages for ad campaigns.',
      },
      {
        question: 'Are all websites mobile-optimized?',
        answer:
          'Absolutely. Every site is designed and tested across mobile, tablet, and desktop viewports for smooth usability.',
      },
    ],
    seo: {
      title: 'Website Design & Development | neyza.',
      description:
        'Lightning-fast, conversion-first websites built with clean architecture and modern UI.',
    },
  },
  'video-graphics': {
    slug: 'video-graphics',
    title: 'Creative Content',
    subtitle: 'VIDEO & MOTION',
    heroTitle: 'Scroll-Stopping Video & Visuals Built to Stand Out',
    description:
      'High-retention reels, kinetic motion graphics, ad creatives, and pitch decks crafted to capture attention in seconds.',
    category: 'Creative Production',
    icon: Video,
    color: '#FF2D8D',
    heroImage: fitfuelSocialPreview,
    overviewImage: blymoSlide1,
    overview:
      'In modern feeds, creative quality determines whether prospects stop scrolling or swipe past. Our production team turns raw footage, product shots, and brand concepts into crisp short-form videos, motion graphics, and ad creatives.',
    benefits: [
      'Capture viewer attention within the critical first 3 seconds with kinetic hooks.',
      'Elevate raw smartphone or studio footage into polished brand stories.',
      'Fuel your paid ads with fresh visual variations ready for testing.',
      'Maintain cohesive visual standards across decks, social reels, and campaigns.',
    ],
    deliverables: [
      'Reels & Short-Form Video Editing',
      'Motion Graphics & Animated Titles',
      'Static & Carousel Ad Creative Packs',
      'Investor & Sales Pitch Deck Design',
      'Multi-Ratio Exports (9:16, 4:5, 16:9)',
    ],
    portfolio: [
      {
        title: 'FitFuel Motion & Reels Suite',
        image: fitfuelSocialPreview,
        category: 'Video & Motion',
        overview:
          'Fast-paced social reel packaging and motion graphics system built for high audience retention.',
        challenge:
          'Keeping weekly short-form content visually dynamic without reinventing the brand style every shoot.',
        solution:
          'Created reusable animated title treatments, pacing templates, and bold typographic overlays.',
        technologies: ['Motion Graphics', 'Short-Form Editing', 'Figma'],
      },
    ],
    process: [
      {
        step: '01',
        title: 'Creative Scripting',
        description: 'Defining the opening hook, narrative pacing, and visual references.',
      },
      {
        step: '02',
        title: 'Asset Assembly',
        description: 'Organizing footage, brand typography, sound design, and motion templates.',
      },
      {
        step: '03',
        title: 'Edit & Motion Design',
        description: 'Cutting tight edits with dynamic captions, color grading, and motion callouts.',
      },
      {
        step: '04',
        title: 'Final Delivery',
        description: 'Exporting crisp, platform-optimized formats ready for organic and paid distribution.',
      },
    ],
    faq: [
      {
        question: 'Can you work with footage we shoot on our phone?',
        answer:
          'Yes! We guide you on simple framing and lighting, then handle editing, sound, captions, and motion graphics.',
      },
      {
        question: 'What aspect ratios do you deliver?',
        answer:
          'We deliver 9:16 vertical for Reels/Shorts, 4:5 for feed ads, and 16:9 widescreen where required.',
      },
    ],
    seo: {
      title: 'Creative Content — Video & Graphics | neyza.',
      description:
        'Scroll-stopping reels, motion graphics, and ad creatives built to capture attention.',
    },
  },
  'google-business-profile': {
    slug: 'google-business-profile',
    title: 'Google Business Profile',
    subtitle: 'LOCAL VISIBILITY',
    heroTitle: 'Dominate Local Search & Google Maps Enquiries',
    description:
      'Complete Google Business Profile optimization, local SEO signals, regular updates, and review strategies to win high-intent local buyers.',
    category: 'Local SEO',
    icon: Store,
    color: '#3B82F6',
    heroImage: blogAdsImg,
    overviewImage: blogSocialImg,
    overview:
      'When nearby customers search for your services on Google Maps or Search, your Business Profile decides who gets the call. We optimize your categories, service listings, imagery, posting cadence, and review workflows to drive consistent local leads.',
    benefits: [
      'Rank higher in local Google Maps packs for high-intent local searches.',
      'Ensure business details, categories, and service menus are accurate and complete.',
      'Build instant local credibility with structured review generation and replies.',
      'Track phone calls, direction clicks, and website visits each month.',
    ],
    deliverables: [
      'Full Profile Audit & Category Optimization',
      'Keyword-Rich Service & Product Listings',
      'Branded Cover & Gallery Photo Updates',
      'Weekly Google Posts & Offer Updates',
      'Review Management & Monthly Local Insights',
    ],
    portfolio: [
      {
        title: 'Local Search Visibility System',
        image: blogAdsImg,
        category: 'Local SEO',
        overview:
          'End-to-end Google Business Profile growth framework built to capture high-intent local search traffic.',
        challenge:
          'Unoptimized profiles with missing attributes and stale activity lose calls to lower-quality competitors.',
        solution:
          'Implemented structured category mapping, weekly geo-tagged posts, and proactive review workflows.',
        technologies: ['Google Business Profile', 'Local SEO', 'Analytics'],
      },
    ],
    process: [
      {
        step: '01',
        title: 'Profile & Citation Audit',
        description: 'Reviewing primary/secondary categories, NAP consistency, and local competitor gaps.',
      },
      {
        step: '02',
        title: 'Listing Optimization',
        description: 'Updating descriptions, service catalogs, attributes, and branded photography.',
      },
      {
        step: '03',
        title: 'Ongoing Activity',
        description: 'Publishing weekly updates, offers, Q&A seeding, and timely review responses.',
      },
      {
        step: '04',
        title: 'Monthly Insights',
        description: 'Reporting on discovery searches, profile views, direction requests, and calls.',
      },
    ],
    faq: [
      {
        question: 'How soon can we see improvements in local Maps visibility?',
        answer:
          'Profile cleanup and category optimization create immediate clarity, while steady weekly updates and reviews build stronger ranking momentum over 4 to 8 weeks.',
      },
      {
        question: 'Is Google Business Profile included in monthly retainers?',
        answer:
          'Yes, full Google Business Profile management is included in both our Growth and Premium monthly plans.',
      },
    ],
    seo: {
      title: 'Google Business Profile & Local SEO | neyza.',
      description:
        'Local SEO optimization, profile management, and review strategies to win local search.',
    },
  },
};
