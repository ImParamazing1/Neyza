import blymoBg from '../assets/images/blymo_bg.png';
import blymoSlide1 from '../assets/images/blymo_slide_1.jpg';
import blymoSlide2 from '../assets/images/blymo_slide_2.jpg';
import blymoSlide3 from '../assets/images/blymo_slide_3.jpg';
import blymoSlide4 from '../assets/images/blymo_slide_4.jpg';
import blymoSlide5 from '../assets/images/blymo_slide_5.jpg';
import blymoSlide6 from '../assets/images/blymo_slide_6.jpg';
import blymoSlide7 from '../assets/images/blymo_slide_7.jpg';
import blymoSlide8 from '../assets/images/blymo_slide_8.jpg';
import blymoSlide9 from '../assets/images/blymo_slide_9.jpg';
import blymoSlide10 from '../assets/images/blymo_slide_10.jpg';
import luxoraBrandPreview from '../assets/images/luxora_brand_preview_1782672118081.jpg';
import urbanspaceWebPreview from '../assets/images/urbanspace_web_preview_1782672134107.jpg';
import chronixAdsPreview from '../assets/images/chronix_ads_preview_1782672172202.jpg';
import fitfuelSocialPreview from '../assets/images/fitfuel_social_preview_1782672155864.jpg';

export interface ProjectItem {
  id: string;
  year: string;
  services: string[];
  category: string;
  name: string;
  title: string;
  desc: string;
  image: string;
  coverImage?: string;
  overview: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
  technologies: string[];
  clientFeedback: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  gallery: string[];
}

export const projects: ProjectItem[] = [
  {
    id: 'blymo',
    year: '2024',
    services: ['Deck Design', 'Brand Direction', 'Strategic Storytelling'],
    category: 'Deck Design',
    name: 'BLYMO',
    title: 'Web3 Consultancy Pitch Deck',
    desc: 'Structured investor and partnership presentation deck for a Web3 consultancy scaling across Asian markets.',
    image: blymoBg,
    coverImage: blymoSlide1,
    overview:
      'Blymo needed a sharp, institutional-grade presentation deck to communicate its Web3 market-entry and growth consulting services across Asian markets.',
    challenge:
      'Web3 consulting offers often appear fragmented across dense whitepapers. Blymo needed one executive narrative that clearly positioned its services and ecosystem partners.',
    solution:
      'We designed a cohesive 10-slide presentation system combining clean visual hierarchy, structured data slides, and bold editorial typography.',
    results: [
      { label: 'Presentation Scope', value: '10 Slides' },
      { label: 'Partner Outreach', value: '3.2x' },
      { label: 'Turnaround', value: '14 Days' },
    ],
    technologies: ['Figma', 'Illustrator', 'Creative Direction', 'Deck Architecture'],
    clientFeedback:
      'NEYZA transformed how we present our consultancy to partners and founders across Asia.',
    accentColor: '#c479ff',
    badgeBg: 'rgba(196,121,255, 0.1)',
    badgeText: 'text-[#c479ff]',
    gallery: [
      blymoSlide1,
      blymoSlide2,
      blymoSlide3,
      blymoSlide4,
      blymoSlide5,
      blymoSlide6,
      blymoSlide7,
      blymoSlide8,
      blymoSlide9,
      blymoSlide10,
    ],
  },
  {
    id: 'luxora',
    year: '2026',
    services: ['Brand Identity', 'Packaging Design', 'Brand Guidelines'],
    category: 'Brand Identity',
    name: 'LUXORA',
    title: 'Luxury Brand Identity',
    desc: 'Created a complete visual identity, logo system, typography, packaging, and brand guidelines for a modern lifestyle company.',
    image: luxoraBrandPreview,
    coverImage: luxoraBrandPreview,
    overview:
      'Luxora approached us to reimagine their brand identity for a modern, digital-first luxury market.',
    challenge:
      'Standing out in a crowded lifestyle category without relying on generic templates.',
    solution:
      'We developed a minimalist yet structural visual identity with bespoke typography, balanced spacing, and cohesive packaging guidelines.',
    results: [
      { label: 'D2C Sales Lift', value: '+40%' },
      { label: 'Brand Recall', value: '3.5x' },
      { label: 'Markets Launched', value: '3' },
    ],
    technologies: ['Figma', 'Illustrator', 'Cinema 4D', 'After Effects'],
    clientFeedback:
      'The new identity perfectly captures what Luxora represents and elevated our brand perception.',
    accentColor: '#0048ff',
    badgeBg: 'rgba(0,72,255, 0.1)',
    badgeText: 'text-[#0048ff]',
    gallery: [luxoraBrandPreview],
  },
  {
    id: 'urbanspace',
    year: '2026',
    services: ['Website Design', 'UI/UX', 'Frontend Development'],
    category: 'Website Design',
    name: 'URBANSPACE',
    title: 'Real Estate Website',
    desc: 'Designed and developed a high-converting real estate website with modern UI, smooth interactions, and responsive layouts.',
    image: urbanspaceWebPreview,
    coverImage: urbanspaceWebPreview,
    overview:
      'UrbanSpace needed a digital platform matching the quality of their real estate developments.',
    challenge:
      'Showcasing properties effectively online while keeping mobile load times fast and navigation intuitive.',
    solution:
      'Built a clean property showcase layout with interactive highlights, scannable specification blocks, and direct enquiry capture.',
    results: [
      { label: 'Property Inquiries', value: '+65%' },
      { label: 'Page Load Time', value: '<1.5s' },
      { label: 'Mobile Conversion', value: '2.4x' },
    ],
    technologies: ['React', 'Tailwind CSS', 'Motion', 'Figma'],
    clientFeedback:
      'Our new website works like a true sales tool that prospective buyers love exploring.',
    accentColor: '#c479ff',
    badgeBg: 'rgba(196,121,255, 0.1)',
    badgeText: 'text-[#c479ff]',
    gallery: [urbanspaceWebPreview],
  },
  {
    id: 'fitfuel',
    year: '2026',
    services: ['Social Media', 'Content Strategy', 'Reels & Graphics'],
    category: 'Social Media',
    name: 'FITFUEL',
    title: 'Social Campaign',
    desc: 'Designed a cohesive Instagram feed, reels, ad creatives, and content strategy that elevated engagement and brand recognition.',
    image: fitfuelSocialPreview,
    coverImage: fitfuelSocialPreview,
    overview:
      'FitFuel required a dynamic social media presence to launch their line of nutrition products.',
    challenge:
      'Cutting through noise in a competitive fitness category and maintaining consistent weekly output.',
    solution:
      'Developed a high-contrast visual style combining educational carousels, short-form video, and repeatable grid templates.',
    results: [
      { label: 'New Followers', value: '120K+' },
      { label: 'Engagement Lift', value: '300%' },
      { label: 'Weekly Output', value: '5x' },
    ],
    technologies: ['Premiere Pro', 'After Effects', 'Photoshop', 'Figma'],
    clientFeedback:
      'The creative direction was spot on and gave our social channels instant recognition.',
    accentColor: '#00D9FF',
    badgeBg: 'rgba(0,217,255, 0.1)',
    badgeText: 'text-[#00D9FF]',
    gallery: [fitfuelSocialPreview],
  },
  {
    id: 'chronix',
    year: '2026',
    services: ['Meta Ads', 'Ad Creatives', 'Landing Pages'],
    category: 'Performance Marketing',
    name: 'CHRONIX',
    title: 'Meta Ads Campaign',
    desc: 'Created high-converting Meta Ads creatives and landing pages that significantly improved ROAS and lead generation.',
    image: chronixAdsPreview,
    coverImage: chronixAdsPreview,
    overview:
      'Chronix Watches needed to scale customer acquisition profitably through paid social channels.',
    challenge:
      'High cost per acquisition and fragmented messaging between ad creatives and product pages.',
    solution:
      'Implemented a full-funnel campaign pairing bold video creatives with a distraction-free showroom landing page.',
    results: [
      { label: 'ROAS Achieved', value: '4.5x' },
      { label: 'CPA Reduction', value: '-55%' },
      { label: 'Ad Spend Scale', value: '300%' },
    ],
    technologies: ['Meta Ads Manager', 'Analytics', 'Figma', 'React'],
    clientFeedback:
      'Finally a partner who understands both creative quality and performance metrics.',
    accentColor: '#FF2D8D',
    badgeBg: 'rgba(255,45,141, 0.1)',
    badgeText: 'text-[#FF2D8D]',
    gallery: [chronixAdsPreview],
  },
  {
    id: 'propify',
    year: '2026',
    services: ['SaaS Landing UI', 'Conversion Copy', 'Design System'],
    category: 'SaaS Architecture',
    name: 'PROPIFY',
    title: 'Propify — Real Estate SaaS',
    desc: 'High-converting SaaS landing page and CRM architecture built for clarity, trust, and rapid demo bookings.',
    image: urbanspaceWebPreview,
    coverImage: urbanspaceWebPreview,
    overview:
      'Propify needed a high-impact SaaS marketing platform that turns complex CRM capabilities into an intuitive buyer journey.',
    challenge:
      'Simplifying multi-role real estate workflows into an engaging, fast-loading landing page.',
    solution:
      'Designed an interactive product showcase, bento feature layout, and streamlined demo request flow.',
    results: [
      { label: 'UI Components', value: '18+' },
      { label: 'Lighthouse Score', value: '100%' },
      { label: 'Interaction Speed', value: '0.1s' },
    ],
    technologies: ['React', 'Tailwind CSS', 'Motion', 'Figma'],
    clientFeedback:
      'Propify’s new landing architecture gave our product immediate credibility with enterprise teams.',
    accentColor: '#0048ff',
    badgeBg: 'rgba(0,72,255, 0.1)',
    badgeText: 'text-[#0048ff]',
    gallery: [urbanspaceWebPreview],
  },
];
