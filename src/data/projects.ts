import workPropifyShowcase from '../assets/images/work_propify_showcase_1796984218429.jpg';
import workBlymoShowcase from '../assets/images/work_blymo_showcase_1796984218254.jpg';
import serviceWebExperience from '../assets/images/service_web_experience_1796984216787.jpg';
import serviceMetaPerformance from '../assets/images/service_meta_performance_1796984219488.jpg';
import serviceCreativeStudio from '../assets/images/service_creative_studio_1796984222227.jpg';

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
    accentColor: '#8247FF',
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
    accentColor: '#3047FF',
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
    accentColor: '#3047FF',
    isConcept: true,
    labelBadge: 'Studio Concept',
    gallery: ['/images/projects/pro-fitness-gym/cover.webp'],
  },
  {
    id: 'happify',
    year: '',
    services: ['Website Design', 'Visual Storytelling', 'Registration Flow'],
    category: 'Digital Experience',
    eyebrowTag: 'DIGITAL EXPERIENCE · WELLNESS',
    name: 'Happify.me',
    title: 'Happify.me — Wellness Webinar Experience',
    headline: 'Happify.me — Wellness Webinar Experience',
    desc: 'A purpose-driven wellness landing page combining mindful visual storytelling, structured content and a clear webinar registration journey.',
    image: '/images/projects/happify/happify-01-hero.webp',
    coverImage: '/images/projects/happify/happify-01-hero.webp',
    coverPosition: 'object-top',
    overview:
      'Designing a welcoming digital experience that brings ancient wisdom into a modern interface, guiding visitors from curiosity to webinar registration.',
    challenge:
      'Happify.me needed a digital experience that could communicate the value of its wellness webinar while keeping registration simple and approachable.',
    solution:
      'The design combines expressive typography, warm yellow accents, immersive photography and a structured content hierarchy. Visitors can explore the webinar, meet the instructor, discover participant experiences and reach the registration form through one continuous journey.',
    results: [
      { label: 'Industry', value: 'Wellness' },
      { label: 'Experience', value: 'Landing Page' },
      { label: 'Design Focus', value: 'Registration' },
    ],
    technologies: ['Web Design', 'UI Hierarchy', 'Responsive Layout'],
    accentColor: '#3047FF',
    labelBadge: 'Featured Work',
    gallery: ['/images/projects/happify/happify-01-hero.webp'],
  },
  {
    id: 'urbanspace',
    year: '2026',
    services: ['Website Development', 'Editorial UI', 'Lead Capture'],
    category: 'Website Development',
    eyebrowTag: 'CONCEPT PROJECT · WEB',
    name: 'URBANSPACE',
    title: 'Architectural Real Estate Experience',
    headline: 'URBANSPACE — Architectural Real Estate',
    desc: 'Concept exploration of a fast, dark-mode real estate discovery journey paired with streamlined developer enquiry flows.',
    image: serviceWebExperience,
    coverImage: serviceWebExperience,
    overview:
      'An exploratory web architecture study demonstrating how contemporary property developments can balance atmospheric photography with effortless mobile enquiry.',
    challenge:
      'Preserving architectural mood and generous whitespace while keeping floor-plan and specification navigation fast on mobile.',
    solution:
      'Structured asymmetric section pacing, crisp typography scales, and a single-step enquiry pathway.',
    results: [
      { label: 'Exploration Type', value: 'Web UX' },
      { label: 'Status', value: 'Concept' },
      { label: 'Focus', value: 'Conversion' },
    ],
    technologies: ['React', 'Tailwind CSS', 'Editorial Grid'],
    accentColor: '#3047FF',
    isConcept: true,
    labelBadge: 'Concept Project',
    gallery: [serviceWebExperience, workPropifyShowcase],
  },
  {
    id: 'chronix',
    year: '2026',
    services: ['Meta Ads', 'Ad Creative Direction', 'Landing Strategy'],
    category: 'Performance Marketing',
    eyebrowTag: 'STUDIO EXPERIMENT · META ADS',
    name: 'CHRONIX',
    title: 'Editorial Performance Ad System',
    headline: 'CHRONIX — Performance Ad System',
    desc: 'Studio experiment exploring high-contrast campaign framing alongside direct-response Meta advertising storytelling.',
    image: serviceMetaPerformance,
    coverImage: serviceMetaPerformance,
    overview:
      'A creative studio experiment examining how premium product positioning pairs with structured paid-social testing angles.',
    challenge:
      'Preventing high-end brand visuals from losing editorial composure when adapted for direct acquisition.',
    solution:
      'Paired studio-lit chiaroscuro compositions with tight value-driven copy hooks and calibrated landing routes.',
    results: [
      { label: 'Exploration Type', value: 'Meta Ads' },
      { label: 'Status', value: 'Experiment' },
      { label: 'Focus', value: 'Creative Hook' },
    ],
    technologies: ['Creative Strategy', 'Meta Ads Structure', 'Art Direction'],
    accentColor: '#B99CFF',
    isConcept: true,
    labelBadge: 'Studio Experiment',
    gallery: [serviceMetaPerformance, workBlymoShowcase],
  },
];
