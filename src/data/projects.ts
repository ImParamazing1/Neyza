import workPropifyShowcase from '../assets/images/work_propify_showcase_1796984218429.jpg';
import workBlymoShowcase from '../assets/images/regenerated_image_1798235558566.png';
import serviceWebExperience from '../assets/images/service_web_experience_1796984216787.jpg';
import proFitnessHeroCover from '../assets/images/regenerated_image_1798316713807.jpg';
import proFitnessCaseStudyCover from '../assets/images/regenerated_image_1798329616470.jpg';

export interface ProjectSlide {
  src: string;
  slideNumber: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  year: string;
  services: string[];
  category: string;
  eyebrowTag: string;
  name: string;
  title: string;
  headline: string;
  desc: string;
  image: string;
  coverImage?: string;
  heroCover?: string;
  portfolioCover?: string;
  mobileCover?: string;
  caseStudyCover?: string;
  galleryImages?: string[];
  coverPosition?: string;
  overview: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
  technologies: string[];
  clientFeedback?: string;
  accentColor: string;
  isConcept?: boolean;
  labelBadge?: string;
  gallery: string[];
  slides?: ProjectSlide[];
}

export function getProjectHeroCover(project: ProjectItem): string {
  return project.heroCover || project.coverImage || project.image;
}

export function getProjectPortfolioCover(project: ProjectItem): string {
  return project.portfolioCover || project.coverImage || project.image;
}

export function getProjectCaseStudyCover(project: ProjectItem): string {
  return project.caseStudyCover || project.coverImage || project.image;
}

export function getProjectGallery(project: ProjectItem): string[] {
  if (project.galleryImages && project.galleryImages.length > 0) {
    return project.galleryImages;
  }
  return project.gallery;
}

export const BLYMO_DECK_SLIDES: ProjectSlide[] = [
  {
    src: '/images/projects/blymo/Demo_3dcd9b01.webp',
    slideNumber: 'Cover',
    title: 'Discover Diverse Markets & Untapped Opportunities',
    description: "Opening title slide — Let's Truly Decentralize, Together.",
  },
  {
    src: '/images/projects/blymo/Demo-1_8031b640.webp',
    slideNumber: '01',
    title: 'What we do?',
    description:
      'Introducing BLYMO growth consultancy: tailored marketing strategies and regional growth solutions for Web3 businesses.',
  },
  {
    src: '/images/projects/blymo/Demo-6_36356620.webp',
    slideNumber: '02',
    title: 'Why Blymo?',
    description:
      '7+ years of individual and Tier-1 experience, 80+ direct KOL relationships, and 100+ founder connections worldwide.',
  },
  {
    src: '/images/projects/blymo/Demo-5_91efd613.webp',
    slideNumber: '03',
    title: 'Our Services',
    description:
      'Focused Tier-1 influencer marketing, international and regional PR, side events, crisis management, thought leadership, and SEO.',
  },
  {
    src: '/images/projects/blymo/Demo-7_ac4a8d98.webp',
    slideNumber: '04',
    title: "Helping Layer 1's expand in Asia",
    description:
      'Ecosystem track record spanning Polkadot, Cardano, Blockchain Center, Alephium, Algorand, and university crash courses.',
  },
  {
    src: '/images/projects/blymo/Demo-2_ca8fdcb3.webp',
    slideNumber: '05',
    title: 'Why Asia?',
    description:
      'Regional blockchain developer data highlighted with custom dotted geographic mapping across Asia.',
  },
  {
    src: '/images/projects/blymo/Demo-8_8c8ddd1f.webp',
    slideNumber: '06',
    title: 'How we do it?',
    description:
      'Specialized Layer 1 growth execution: developer communities, mainnet/testnet engagement, dApp onboarding, and devshop partnerships.',
  },
  {
    src: '/images/projects/blymo/Demo-3_b05652f6.webp',
    slideNumber: '07',
    title: 'Meet the Founders',
    description:
      'Leadership profiles highlighting early-stage crypto investor Sai Poorna and blockchain consultant Harman Puri.',
  },
  {
    src: '/images/projects/blymo/Demo-9_611f2b10.webp',
    slideNumber: '08',
    title: 'Our Strong Hold in the Asian Market',
    description:
      'Market-share capture breakdown across India, Turkey, Thailand, Japan, and China.',
  },
  {
    src: '/images/projects/blymo/Demo-4_1da2ba4c.webp',
    slideNumber: '09',
    title: 'Our Partners',
    description:
      'Dedicated partner alignment showcase connecting regional Web3 ecosystems.',
  },
  {
    src: '/images/projects/blymo/Demo-10_b85d0380.webp',
    slideNumber: '10',
    title: 'Why Wait! Go Global Now!',
    description:
      'Closing call to action inviting Web3 teams to book a strategy call.',
  },
];

export const VI_LIVE_URL = 'https://vi-by-neyza.ai.studio/';
export const VI_COVER_PATH = '/assets/aistudio/VI_4ab332d4.jpg';
export const VI_MOBILE_COVER_PATH = '';
/** Set true once real VI cover artwork is configured */
export const VI_ASSETS_SUPPLIED = true;

export const YUMMY_BRO_LIVE_URL = 'https://yummy-bro-by-neyza.ai.studio/';
export const YUMMY_BRO_COVER_PATH = '/assets/aistudio/image_82e00c95.png';
export const YUMMY_BRO_MOBILE_COVER_PATH = '';
/** Set true once real Yummy Bro cover artwork is configured */
export const YUMMY_BRO_ASSETS_SUPPLIED = true;

export const projects: ProjectItem[] = [
  {
    id: 'blymo',
    year: '2024',
    services: ['Creative Content', 'Deck Architecture', 'Brand Direction'],
    category: 'Creative Studio',
    eyebrowTag: 'CREATIVE STUDIO · PRESENTATION',
    name: 'BLYMO',
    title: 'Web3 Consultancy Pitch Deck',
    headline: 'BLYMO — Web3 Consultancy Pitch Deck',
    desc: 'Structured executive presentation deck crafted for a Web3 consultancy scaling across Asian markets.',
    image: workBlymoShowcase,
    coverImage: workBlymoShowcase,
    heroCover: '/assets/aistudio/Blymo_0a42bdd7.webp',
    portfolioCover: '/assets/aistudio/Blymo_2_c724c089.jpg',
    caseStudyCover: '/assets/aistudio/Blymo_0a42bdd7.webp',
    overview:
      'Blymo needed a unified presentation language to articulate its advisory services, ecosystem capabilities, and partner value clearly during executive discussions.',
    challenge:
      'Distilling nuanced Web3 advisory capabilities into concise slides that resonate quickly with institutional partners and founders.',
    solution:
      'Engineered an editorial 11-slide presentation framework uniting high-contrast light and dark layouts, structured data maps, and crisp storytelling flow.',
    results: [
      { label: 'Deliverable', value: '11 Slides' },
      { label: 'Format', value: 'Pitch System' },
      { label: 'Turnaround', value: '14 Days' },
    ],
    technologies: ['Creative Direction', 'Presentation Design', 'Typography System'],
    accentColor: '#244BFF',
    labelBadge: 'Featured Work',
    gallery: BLYMO_DECK_SLIDES.map((slide) => slide.src),
    slides: BLYMO_DECK_SLIDES,
  },
  {
    id: 'propify',
    year: '2026',
    services: ['Website Development', 'UI/UX Architecture', 'Conversion Strategy'],
    category: 'Digital Experience',
    eyebrowTag: 'DIGITAL EXPERIENCE · SAAS',
    name: 'PROPIFY',
    title: 'Real Estate SaaS Platform',
    headline: 'PROPIFY — Real Estate SaaS Platform',
    desc: 'Modern SaaS landing architecture and interactive product showcase built for clarity, credibility, and demo enquiries.',
    image: workPropifyShowcase,
    coverImage: workPropifyShowcase,
    heroCover: '/assets/aistudio/Propify_54dc05c1.webp',
    portfolioCover: '/assets/aistudio/Propify_2_52ca343d.jpg',
    caseStudyCover: '/images/projects/propify/Propify-grid.webp',
    overview:
      'Propify required a focused SaaS marketing presence capable of translating complex property CRM tools into a calm, immediately understandable product story.',
    challenge:
      'Real estate platforms often overwhelm visitors with cluttered screenshots and dense technical copy, slowing down demo enquiries.',
    solution:
      'We crafted a streamlined landing architecture with scannable feature modules, responsive UI showcases, and frictionless lead capture.',
    results: [
      { label: 'Core Focus', value: 'SaaS UI' },
      { label: 'Architecture', value: 'Modular' },
      { label: 'Device Support', value: 'Responsive' },
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
    accentColor: '#244BFF',
    labelBadge: 'Featured Work',
    gallery: [workPropifyShowcase, serviceWebExperience],
  },
  {
    id: 'pro-fitness-gym',
    year: '2026',
    services: [
      'UI/UX Design',
      'Website Development',
      'Interaction Design',
      'Motion Design',
      'Responsive Development',
    ],
    category: 'Interactive Web Experience',
    eyebrowTag: 'WEB DEVELOPMENT · FITNESS',
    name: 'Pro Fitness Gym',
    title: 'Pro Fitness Gym — Interactive Fitness Experience',
    headline: 'PRO FITNESS — Interactive Gym Experience',
    desc: 'An immersive fitness website combining cinematic club exploration, personalised training discovery and membership enquiries through an interactive digital experience.',
    image: '/images/projects/pro-fitness-gym/cover.webp',
    coverImage: '/images/projects/pro-fitness-gym/cover.webp',
    heroCover: proFitnessHeroCover,
    portfolioCover: '/assets/aistudio/Gym_2_df9c959b.jpg',
    caseStudyCover: proFitnessCaseStudyCover,
    overview:
      'Bringing the gym experience beyond its walls through cinematic storytelling, interactive exploration and a membership journey designed around the visitor.',
    challenge:
      'Choosing a gym often begins with questions about the space, equipment, coaching and membership experience.',
    solution:
      'The experience combines warm architectural imagery, bold athletic typography and an interactive club walkthrough. Visitors can explore training spaces, discover suitable programmes, compare memberships and request their first visit through one connected digital journey.',
    results: [
      { label: 'Industry', value: 'Fitness' },
      { label: 'Experience', value: 'Immersive' },
      { label: 'Web Development', value: 'Interactive' },
    ],
    technologies: ['React', 'TypeScript', 'Motion Design', 'Interactive UI'],
    accentColor: '#244BFF',
    isConcept: true,
    labelBadge: 'Studio Concept',
    gallery: ['/images/projects/pro-fitness-gym/cover.webp'],
  },
  {
    id: 'vi',
    year: '2026',
    services: [
      'Creative Direction',
      'Website Design',
      'UI/UX Design',
      'Interactive Development',
      'Motion Design',
      'Responsive Development',
    ],
    category: 'Editorial Website Experience',
    eyebrowTag: 'STUDIO CONCEPT · EDITORIAL EXPERIENCE',
    name: 'VI by neyza.',
    title: 'VI — Independent Design Studio',
    headline: 'VI by neyza. — Editorial Website Experience',
    desc: 'An editorial website for an independent design studio, bringing tactile imagery, expressive typography and interactive project discovery into one cohesive digital experience.',
    image: VI_ASSETS_SUPPLIED ? VI_COVER_PATH : '',
    coverImage: VI_ASSETS_SUPPLIED ? VI_COVER_PATH : undefined,
    portfolioCover: '/assets/aistudio/VI_2_1a57f9bb.jpg',
    mobileCover: VI_MOBILE_COVER_PATH || undefined,
    overview:
      'An independent design studio concept exploring how typography, material and movement can shape the way people experience creative work online.',
    challenge:
      'A creative studio website must communicate taste, perspective and attention to detail before a visitor even opens a single project.',
    solution:
      'We paired expressive typography with sculptural imagery and a restrained architectural palette. Visitors can switch between visual gallery and structured archive views, explore individual brand concepts and follow the five-stage creative process.',
    results: [
      { label: 'Industry', value: 'Design Studio' },
      { label: 'Experience', value: 'Editorial' },
      { label: 'Status', value: 'Studio Concept' },
    ],
    technologies: ['React', 'TypeScript', 'Editorial UI', 'Interactive Motion'],
    accentColor: '#244BFF',
    isConcept: true,
    labelBadge: 'Studio Concept',
    gallery: VI_ASSETS_SUPPLIED ? [VI_COVER_PATH] : [],
  },
  {
    id: 'yummy-bro',
    year: '2026',
    services: [
      'Website Design',
      'Website Development',
      'UI/UX Design',
      'Interactive Menu Experience',
      'Responsive Development',
    ],
    category: 'Website Development',
    eyebrowTag: 'STUDIO CONCEPT · DIGITAL EXPERIENCE',
    name: 'Yummy Bro',
    title: 'Yummy Bro — Restaurant Website Experience',
    headline: 'Yummy Bro — Restaurant Website Experience',
    desc: 'An interactive pizza ordering experience built around bold Indian flavours, playful branding and the simple joy of discovering your next favourite pizza.',
    image: YUMMY_BRO_ASSETS_SUPPLIED ? YUMMY_BRO_COVER_PATH : '',
    coverImage: YUMMY_BRO_ASSETS_SUPPLIED ? YUMMY_BRO_COVER_PATH : undefined,
    mobileCover: YUMMY_BRO_MOBILE_COVER_PATH || undefined,
    overview:
      'Yummy Bro is a restaurant website concept exploring how a quick-service food brand can bring its personality into the digital ordering experience. From discovering signature pizzas to customising crusts and exploring group deals, the website brings menu discovery, product selection and brand storytelling together in one cohesive experience.',
    challenge:
      'Choosing a pizza can start with a favourite flavour, a group of friends or an irresistible deal—the digital experience needs to connect each starting point naturally.',
    solution:
      'We brought together a category-based menu, crust and size customisation, Veg Only filtering, combo deals, an interactive cart drawer and brand story sections inside one expressive, responsive interface.',
    results: [
      { label: 'Industry', value: 'Food & Beverage' },
      { label: 'Experience', value: 'Ordering UI' },
      { label: 'Status', value: 'Studio Concept' },
    ],
    technologies: ['React', 'TypeScript', 'Interactive Menu UI', 'Responsive Design'],
    accentColor: '#244BFF',
    isConcept: true,
    labelBadge: 'Studio Concept',
    gallery: YUMMY_BRO_ASSETS_SUPPLIED ? [YUMMY_BRO_COVER_PATH] : [],
  },
];
