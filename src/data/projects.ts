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

export interface ProjectDeliverable {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  year: string;
  projectType: 'Client Work' | 'Concept Showcase';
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
  deliverables: ProjectDeliverable[];
  technologies: string[];
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  gallery: string[];
}

export const projects: ProjectItem[] = [
  {
    id: "blymo",
    year: "2024",
    projectType: "Client Work",
    services: ["Pitch Deck Design", "Visual System", "Creative Direction"],
    category: "Deck Design",
    name: "BLYMO",
    title: "Blymo — Investor & Growth Deck",
    desc: "Structured pitch deck and visual presentation system for a Web3 consultancy communicating its regional strategy.",
    image: blymoBg,
    coverImage: blymoSlide1,
    overview: "Blymo needed a clear, credible presentation deck to introduce its Web3 market-entry and growth consulting services across Asian markets without dense, cluttered slides.",
    challenge: "Web3 service offerings and regional market context often feel fragmented when explained across long documents. Founders needed an executive deck that communicated capabilities in one structured read.",
    solution: "We organized the narrative into ten focused slides covering positioning, regional context, service scope, partner ecosystem, and onboarding next steps with consistent hierarchy and typography.",
    deliverables: [
      { label: "Presentation Deck", value: "10 Slides" },
      { label: "Visual System", value: "Typography & Grid" },
      { label: "Format", value: "Client Showcase" }
    ],
    technologies: ["Figma", "Illustrator", "Creative Direction", "Deck Architecture"],
    accentColor: "#c479ff",
    badgeBg: "rgba(196,121,255, 0.1)",
    badgeText: "text-[#c479ff]",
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
      blymoSlide10
    ]
  },
  {
    id: "luxora",
    year: "2026",
    projectType: "Concept Showcase",
    services: ["Brand Identity", "Packaging Direction", "Brand Guidelines"],
    category: "Brand Identity",
    name: "LUXORA",
    title: "Luxora — Brand Identity Concept",
    desc: "Concept visual identity, logotype system, and packaging direction built for clarity across print and digital touchpoints.",
    image: luxoraBrandPreview,
    coverImage: luxoraBrandPreview,
    overview: "This concept brand system explores how a modern lifestyle business can establish a recognizable visual language through restrained typography, clean packaging mockups, and repeatable layout rules.",
    challenge: "Many emerging retail brands rely on inconsistent templates across packaging, social posts, and web banners, diluting recognition.",
    solution: "We created a unified logo lockup, structured color hierarchy, typography pairing, and packaging specification ready for rollout across social and store assets.",
    deliverables: [
      { label: "Identity Core", value: "Logo & Lockups" },
      { label: "Documentation", value: "Brand Guidelines" },
      { label: "Scope Type", value: "Concept Showcase" }
    ],
    technologies: ["Figma", "Illustrator", "Brand System", "Art Direction"],
    accentColor: "#0048ff",
    badgeBg: "rgba(0,72,255, 0.1)",
    badgeText: "text-[#0048ff]",
    gallery: [luxoraBrandPreview]
  },
  {
    id: "urbanspace",
    year: "2025",
    projectType: "Concept Showcase",
    services: ["Website Design", "Information Architecture", "UI System"],
    category: "Website Design",
    name: "URBANSPACE",
    title: "UrbanSpace — Real Estate Web Concept",
    desc: "Responsive property showcase website concept structured around scannable listings and direct enquiry capture.",
    image: urbanspaceWebPreview,
    coverImage: urbanspaceWebPreview,
    overview: "A conversion-focused real estate website concept built to help prospective property buyers browse developments quickly and submit an enquiry without navigating complex menus.",
    challenge: "Property sites often hide key specifications behind heavy carousels or confusing multi-page forms that slow down mobile visitors.",
    solution: "We designed a structured homepage layout featuring clear property highlights, specification cards, responsive grids, and direct enquiry CTAs.",
    deliverables: [
      { label: "UX Layout", value: "Responsive Web UI" },
      { label: "Lead Flow", value: "Direct Enquiry CTA" },
      { label: "Scope Type", value: "Concept Showcase" }
    ],
    technologies: ["React", "Tailwind CSS", "Figma", "Responsive UI"],
    accentColor: "#c479ff",
    badgeBg: "rgba(196,121,255, 0.1)",
    badgeText: "text-[#c479ff]",
    gallery: [urbanspaceWebPreview]
  },
  {
    id: "chronix",
    year: "2025",
    projectType: "Concept Showcase",
    services: ["Ad Creatives", "Landing Page Direction", "Campaign Structure"],
    category: "Campaign & Web",
    name: "CHRONIX",
    title: "Chronix — Paid Ads & Showroom Concept",
    desc: "Concept campaign creatives and product showroom layout connecting paid social traffic to a focused product page.",
    image: chronixAdsPreview,
    coverImage: chronixAdsPreview,
    overview: "Chronix is a concept creative and landing experience showing how paid social ad formats connect seamlessly to a distraction-free product showcase and enquiry flow.",
    challenge: "Running paid ads to generic homepages often creates a visual disconnect that lowers visitor confidence before they read the offer.",
    solution: "We paired bold, high-contrast ad creative concepts with a focused showroom layout that carries the same headline promise, visuals, and call to action.",
    deliverables: [
      { label: "Campaign Kit", value: "Ad Creative Direction" },
      { label: "Destination", value: "Showroom Landing UI" },
      { label: "Scope Type", value: "Concept Showcase" }
    ],
    technologies: ["Figma", "Meta Ads Structure", "Creative Direction", "UI Design"],
    accentColor: "#FF2D8D",
    badgeBg: "rgba(255,45,141, 0.1)",
    badgeText: "text-[#FF2D8D]",
    gallery: [chronixAdsPreview]
  },
  {
    id: "fitfuel",
    year: "2025",
    projectType: "Concept Showcase",
    services: ["Social Media Design", "Content Templates", "Visual Direction"],
    category: "Social Content",
    name: "FITFUEL",
    title: "FitFuel — Social Content System",
    desc: "Repeatable social post and reel cover system designed to keep fitness and consumer brands consistent every week.",
    image: fitfuelSocialPreview,
    coverImage: fitfuelSocialPreview,
    overview: "A modular social media content system concept demonstrating how consumer brands can publish consistent educational, product, and offer posts without starting every graphic from scratch.",
    challenge: "Many growing businesses struggle to maintain weekly publishing consistency when every social graphic uses different fonts and colors.",
    solution: "We designed reusable grid layouts, bold typographic hierarchy, and clean visual framing tailored for Instagram feeds and short-form video covers.",
    deliverables: [
      { label: "Social Kit", value: "Modular Grid Templates" },
      { label: "Content Format", value: "Feed & Reel Covers" },
      { label: "Scope Type", value: "Concept Showcase" }
    ],
    technologies: ["Figma", "Content Strategy", "Graphic Design"],
    accentColor: "#00D9FF",
    badgeBg: "rgba(0,217,255, 0.1)",
    badgeText: "text-[#00D9FF]",
    gallery: [fitfuelSocialPreview]
  },
  {
    id: "propify",
    year: "2026",
    projectType: "Concept Showcase",
    services: ["UI Design", "UX Structure", "Landing Page Architecture"],
    category: "SaaS Architecture",
    name: "PROPIFY",
    title: "Propify — Real Estate SaaS Concept",
    desc: "UX architecture and product messaging study for a real estate CRM landing page focused on clarity and demo enquiries.",
    image: "",
    coverImage: "",
    overview: "Propify explores how a modern real estate CRM product can explain its workflow in plain language—moving visitors from unclear feature lists to a single demo enquiry flow.",
    challenge: "Real estate software buyers often leave landing pages within seconds when headlines rely on vague jargon instead of showing how leads and follow-ups are organized.",
    solution: "We mapped a structured page hierarchy pairing an explicit above-the-fold value proposition, scannable workflow blocks, and a streamlined demo request flow.",
    deliverables: [
      { label: "Page Structure", value: "Wireframe & Copy Map" },
      { label: "Lead Capture", value: "Demo Request Flow" },
      { label: "Scope Type", value: "Concept Case Study" }
    ],
    technologies: ["React", "Tailwind CSS", "UX Architecture", "Conversion Copy"],
    accentColor: "#0048ff",
    badgeBg: "rgba(0,72,255, 0.1)",
    badgeText: "text-[#0048ff]",
    gallery: []
  }
];
