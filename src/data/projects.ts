import workPropifyShowcase from '../assets/images/work_propify_showcase_1796984218429.jpg';
import workBlymoShowcase from '../assets/images/work_blymo_showcase_1796984218254.jpg';
import serviceWebExperience from '../assets/images/service_web_experience_1796984216787.jpg';
import serviceMetaPerformance from '../assets/images/service_meta_performance_1796984219488.jpg';
import serviceCreativeStudio from '../assets/images/service_creative_studio_1796984222227.jpg';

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
}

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
      'Engineered a dark editorial 10-slide presentation framework uniting deliberate typographic contrast, structured visual anchors, and crisp storytelling flow.',
    results: [
      { label: 'Deliverable', value: '10 Slides' },
      { label: 'Format', value: 'Pitch System' },
      { label: 'Turnaround', value: '14 Days' },
    ],
    technologies: ['Creative Direction', 'Presentation Design', 'Typography System'],
    accentColor: '#8247FF',
    labelBadge: 'Featured Work',
    gallery: [workBlymoShowcase, serviceCreativeStudio],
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
