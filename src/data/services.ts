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
  whoItsFor: string;
  category: string;
  icon: LucideIcon;
  heroImage: string;
  overviewImage?: string;
  overview: string;
  benefits: string[];
  deliverables: string[];
  portfolio: { title: string; image: string; category: string; overview?: string; challenge?: string; solution?: string; technologies?: string[] }[];
  process: { step: string; title: string; description: string }[];
  faq: { question: string; answer: string }[];
  seo: { title: string; description: string };
  color: string;
}

export const servicesData: Record<string, ServiceData> = {
  'brand-identity': {
    slug: 'brand-identity',
    title: 'Brand Identity',
    subtitle: 'BRAND & IDENTITY',
    heroTitle: 'Build a Clear, Recognizable Brand',
    description: 'Logo systems, visual identity, color and typography rules, and practical brand guidelines for growing businesses.',
    whoItsFor: 'Businesses launching a new offer or refreshing an inconsistent visual presence.',
    category: 'Branding',
    icon: PenTool,
    color: '#0048ff',
    heroImage: luxoraBrandPreview,
    overviewImage: blogBrandingImg,
    overview: 'A reliable brand identity is more than a standalone logo. We create practical visual systems—colors, typography, social templates, and usage rules—so your business looks consistent across your website, social channels, and print materials.',
    benefits: [
      'Present a consistent, trustworthy look across every customer touchpoint.',
      'Give your team or designers clear rules instead of guessing fonts and colors.',
      'Stand apart from competitors using generic templates.',
      'Speed up future marketing, ad, and web production.'
    ],
    deliverables: [
      'Primary Logo & Responsive Variations',
      'Color Palette & Typography System',
      'Practical Brand Guidelines Document',
      'Social Media Profile & Post Kit',
      'Source Vector & Web-Ready Files'
    ],
    portfolio: [
      {
        title: "Luxora Identity Concept",
        image: luxoraBrandPreview,
        category: "Concept Showcase",
        overview: "Visual identity and packaging direction exploring minimal typography and high-contrast layout rules.",
        challenge: "Creating a cohesive system that translates cleanly across packaging and digital screens.",
        solution: "Built modular logo lockups, defined spacing rules, and clean color pairings.",
        technologies: ["Figma", "Illustrator", "Brand Guidelines"]
      },
      {
        title: "Blymo Presentation System",
        image: blymoSlide1,
        category: "Client Work",
        overview: "Structured 10-slide presentation system designed for a Web3 consultancy.",
        challenge: "Organizing technical consulting services into a scannable executive deck.",
        solution: "Created custom slide grids and visual hierarchy tailored for investor and partner conversations.",
        technologies: ["Figma", "Deck Architecture", "Visual Direction"]
      }
    ],
    process: [
      { step: '01', title: 'Discovery & Positioning', description: 'Understanding your offer, customers, and how your business should be perceived.' },
      { step: '02', title: 'Visual Direction', description: 'Developing initial logo directions, color systems, and typography pairings.' },
      { step: '03', title: 'Refinement', description: 'Reviewing selected concepts together and tightening spacing, contrast, and usability.' },
      { step: '04', title: 'Guidelines & Handoff', description: 'Packaging final vector files, web exports, and brand rules for your team.' }
    ],
    faq: [
      { question: 'What files do we receive at handoff?', answer: 'You receive editable source files and export-ready formats (SVG, PNG, PDF) along with a brand usage guide.' },
      { question: 'Is brand identity included in monthly plans or scoped separately?', answer: 'Basic brand guidelines are included in Starter, advanced branding in Growth, and complete brand identity in Premium—or it can be scoped as a dedicated one-time project.' }
    ],
    seo: { title: 'Brand Identity Services | NEYZA', description: 'Logo systems, visual identity, and practical brand guidelines by NEYZA Creative Growth Agency.' }
  },
  'social-media-management': {
    slug: 'social-media-management',
    title: 'Social Media & Content',
    subtitle: 'SOCIAL & CONTENT',
    heroTitle: 'Consistent Social Content That Builds Trust',
    description: 'Monthly content planning, graphic design, captions, short-form reels, and account management for Instagram and Facebook.',
    whoItsFor: 'Businesses that want an active, credible social presence without spending hours creating posts themselves.',
    category: 'Social Media',
    icon: Camera,
    color: '#9e3dff',
    heroImage: fitfuelSocialPreview,
    overviewImage: blogSocialImg,
    overview: 'Your social profiles are often the first place prospective customers check before messaging you. We handle monthly planning, visual design, copywriting, and publishing so your channels stay active and aligned with what you sell.',
    benefits: [
      'Maintain a steady publishing rhythm every month without internal bottlenecks.',
      'Align posts, reels, and captions directly with your offers and enquiries.',
      'Keep your feed visually cohesive with your brand colors and typography.',
      'Review monthly insights to see which topics resonate with your audience.'
    ],
    deliverables: [
      'Monthly Content Calendar & Topic Plan',
      'Custom Static Graphics & Carousel Posts',
      'Captions & Hashtag Structure',
      'Instagram & Facebook Account Management',
      'Monthly Progress Summary'
    ],
    portfolio: [
      {
        title: "FitFuel Content System",
        image: fitfuelSocialPreview,
        category: "Concept Showcase",
        overview: "Repeatable social post and reel cover templates built for consistent weekly publishing.",
        challenge: "Maintaining recognizable visual structure across educational, product, and offer posts.",
        solution: "Created a modular template system with clear typography and focused calls to action.",
        technologies: ["Figma", "Content Planning", "Social Templates"]
      }
    ],
    process: [
      { step: '01', title: 'Profile & Content Audit', description: 'Reviewing your current profiles, offers, and audience questions.' },
      { step: '02', title: 'Monthly Calendar', description: 'Planning post themes, hooks, captions, and offers for approval.' },
      { step: '03', title: 'Design & Production', description: 'Designing graphics, carousels, and short-form video edits.' },
      { step: '04', title: 'Publishing & Review', description: 'Scheduling posts consistently and reviewing monthly insights.' }
    ],
    faq: [
      { question: 'Which platforms do you manage?', answer: 'Our core monthly plans focus on Instagram and Facebook, with content adaptable for LinkedIn where needed.' },
      { question: 'Do we approve posts before they go live?', answer: 'Yes. We share the content plan and creatives for your review before publishing.' }
    ],
    seo: { title: 'Social Media & Content Services | NEYZA', description: 'Monthly social media planning, graphic design, reels, and account management by NEYZA.' }
  },
  'performance-marketing': {
    slug: 'performance-marketing',
    title: 'Paid Advertising',
    subtitle: 'META ADS & PAID GROWTH',
    heroTitle: 'Turn Attention Into Qualified Enquiries',
    description: 'Targeted Meta (Instagram & Facebook) ad campaigns, creative testing, and conversion tracking built to generate enquiries.',
    whoItsFor: 'Businesses with a validated product or service ready to reach local or regional buyers with paid ads.',
    category: 'Advertising',
    icon: Target,
    color: '#c479ff',
    heroImage: chronixAdsPreview,
    overviewImage: blogAdsImg,
    overview: 'Running boosted posts rarely turns into reliable enquiries. We structure Meta ad campaigns with clear audience targeting, custom ad creatives, lead forms or landing page routing, and regular performance reviews.',
    benefits: [
      'Reach buyers actively matching your location, interests, and offer.',
      'Connect ad creatives directly to WhatsApp, lead forms, or a landing page.',
      'Replace guesswork with structured creative and copy testing.',
      'Keep full ownership of your Meta Business & Ad accounts.'
    ],
    deliverables: [
      'Campaign Architecture & Audience Setup',
      'Ad Copy & Custom Visual Creatives',
      'Lead Form or Landing Page Tracking',
      'Retargeting Setup & Ongoing Optimization',
      'Monthly Analytics Summary'
    ],
    portfolio: [
      {
        title: "Chronix Ad & Showroom Concept",
        image: chronixAdsPreview,
        category: "Concept Showcase",
        overview: "Campaign creative direction paired with a dedicated product landing layout.",
        challenge: "Keeping visual consistency between paid social ads and the destination page.",
        solution: "Aligned ad hooks, product visuals, and enquiry CTAs into one clear path.",
        technologies: ["Meta Ads Manager", "Ad Creatives", "Landing UI"]
      }
    ],
    process: [
      { step: '01', title: 'Offer & Audience Review', description: 'Defining who you want to reach and the action you want them to take.' },
      { step: '02', title: 'Tracking & Creative Build', description: 'Configuring pixel/lead tracking and designing initial ad variations.' },
      { step: '03', title: 'Launch & Monitor', description: 'Deploying campaigns and tracking enquiry cost and lead quality.' },
      { step: '04', title: 'Refine & Scale', description: 'Pausing weak variations and shifting budget toward top-performing creatives.' }
    ],
    faq: [
      { question: 'Is ad spend included in the monthly retainer?', answer: 'No. Ad spend is paid directly to Meta from your own ad account; our plan covers strategy, creatives, setup, and management.' },
      { question: 'Do I keep access to my ad account and data?', answer: 'Yes. Campaigns run in your own Business Manager so you retain full ownership of your account, pixels, and audience data.' }
    ],
    seo: { title: 'Paid Advertising & Meta Ads | NEYZA', description: 'Structured Meta Ads management, creatives, and conversion tracking by NEYZA.' }
  },
  'website-development': {
    slug: 'website-development',
    title: 'Websites & Landing Pages',
    subtitle: 'WEB DESIGN & DEVELOPMENT',
    heroTitle: 'Fast, Clear Websites Built for Enquiries',
    description: 'Responsive websites and campaign landing pages designed to explain your offer clearly and turn visitors into leads.',
    whoItsFor: 'Businesses that need a modern website or dedicated landing page that converts mobile and desktop visitors.',
    category: 'Websites',
    icon: Monitor,
    color: '#00D9FF',
    heroImage: urbanspaceWebPreview,
    overviewImage: urbanspaceWebPreview,
    overview: 'Your website should make it obvious what you do, who you help, and how to contact you within seconds. We design and build responsive websites and landing pages structured around speed, mobile readability, and straightforward enquiry paths.',
    benefits: [
      'Give prospective clients clear answers instead of buried information.',
      'Provide a clean, fast experience on mobile devices where most visitors browse.',
      'Connect landing pages directly to your Meta ads and enquiry forms.',
      'Launch with clean on-page SEO headings, metadata, and accessible navigation.'
    ],
    deliverables: [
      'Custom Responsive UI/UX Design',
      'Frontend & Enquiry Form Implementation',
      'Mobile Layout Optimization',
      'On-Page SEO Titles & Structure',
      'Launch & Deployment Support'
    ],
    portfolio: [
      {
        title: "UrbanSpace Property Web Concept",
        image: urbanspaceWebPreview,
        category: "Concept Showcase",
        overview: "Responsive real estate showcase layout designed for fast browsing and direct property enquiries.",
        challenge: "Making multi-listing property pages simple to scan on mobile screens.",
        solution: "Built structured layout blocks with immediate enquiry actions and clear specifications.",
        technologies: ["React", "Tailwind CSS", "Responsive UI"]
      }
    ],
    process: [
      { step: '01', title: 'Structure & Copy Map', description: 'Organizing page sections around buyer questions and enquiry goals.' },
      { step: '02', title: 'UI Design', description: 'Designing clean, readable desktop and mobile page layouts.' },
      { step: '03', title: 'Build & Connect Forms', description: 'Developing responsive pages with working forms and tracking.' },
      { step: '04', title: 'QA & Launch', description: 'Testing cross-device behavior, links, contrast, and speed before going live.' }
    ],
    faq: [
      { question: 'Can you build a single landing page instead of a full multi-page site?', answer: 'Yes. Dedicated landing pages are ideal for ad campaigns and are included as an option alongside full company websites.' },
      { question: 'Are mobile layouts designed separately?', answer: 'Every page is built mobile-first so text, forms, and buttons remain easy to use on small screens.' }
    ],
    seo: { title: 'Websites & Landing Pages | NEYZA', description: 'Responsive websites and conversion-focused landing pages by NEYZA Creative Growth Agency.' }
  },
  'video-graphics': {
    slug: 'video-graphics',
    title: 'Creative Content',
    subtitle: 'REELS, VIDEO & GRAPHICS',
    heroTitle: 'Scroll-Stopping Visuals & Short-Form Video',
    description: 'Edited reels, motion graphics, ad creatives, and campaign visuals tailored for social feeds and paid ads.',
    whoItsFor: 'Brands that need polished graphics and edited short-form videos to support organic social and paid campaigns.',
    category: 'Creative',
    icon: Video,
    color: '#FF2D8D',
    heroImage: fitfuelSocialPreview,
    overviewImage: blymoSlide1,
    overview: 'Good campaigns fail when the visuals look rushed or generic. We produce short-form video edits, motion graphics, pitch decks, and static ad creatives aligned with your brand standards.',
    benefits: [
      'Keep your social and ad creatives sharp without hiring a full in-house studio.',
      'Turn raw phone clips or product shots into structured reels and promos.',
      'Test multiple visual hooks across paid campaigns.',
      'Maintain one visual standard across decks, feeds, and ads.'
    ],
    deliverables: [
      'Reels & Short-Form Video Editing',
      'Static & Carousel Ad Creatives',
      'Motion Graphics & Title Treatments',
      'Presentation & Pitch Deck Layouts',
      'Social Cover & Campaign Graphics'
    ],
    portfolio: [
      {
        title: "FitFuel Feed & Reel Covers",
        image: fitfuelSocialPreview,
        category: "Concept Showcase",
        overview: "Modular creative templates built for fast turnaround on weekly reels and product features.",
        challenge: "Keeping visual consistency across frequent promotional and educational content.",
        solution: "Defined repeatable headline framing and brand-matched accent treatments.",
        technologies: ["Motion Graphics", "Figma", "Short-Form Editing"]
      }
    ],
    process: [
      { step: '01', title: 'Creative Brief', description: 'Confirming key message, format, aspect ratios, and offer focus.' },
      { step: '02', title: 'Outline & Hooks', description: 'Structuring opening visual hooks and concise on-screen text.' },
      { step: '03', title: 'Edit & Design', description: 'Cutting video, designing graphics, and adding clear captions.' },
      { step: '04', title: 'Final Exports', description: 'Delivering platform-ready formats for Instagram, Facebook, and ads.' }
    ],
    faq: [
      { question: 'Can you edit footage we record ourselves?', answer: 'Yes. Most clients send raw clips recorded on their phone or camera, and we handle editing, pacing, captions, and cover graphics.' },
      { question: 'Are reels included in the monthly plans?', answer: 'Reels and video editing are included in both the Growth and Premium monthly plans.' }
    ],
    seo: { title: 'Creative Content — Video & Graphics | NEYZA', description: 'Short-form video editing, ad creatives, and brand graphics by NEYZA.' }
  },
  'google-business-profile': {
    slug: 'google-business-profile',
    title: 'Google Business Profile',
    subtitle: 'LOCAL VISIBILITY',
    heroTitle: 'Show Up Clearly When Local Customers Search',
    description: 'Complete Google Business Profile setup, category optimization, regular updates, and review response support.',
    whoItsFor: 'Local businesses, clinics, studios, and service providers relying on Google Search and Maps enquiries.',
    category: 'Local SEO',
    icon: Store,
    color: '#3B82F6',
    heroImage: blogAdsImg,
    overviewImage: blogSocialImg,
    overview: 'When local customers search for services near them, your Google Business Profile often decides whether they call you or a competitor. We organize your categories, service descriptions, photos, updates, and review workflows so your listing stays accurate and active.',
    benefits: [
      'Ensure business hours, categories, and contact links are accurate on Maps and Search.',
      'Keep your listing active with structured service descriptions and regular updates.',
      'Build customer confidence with consistent, timely review replies.',
      'Track profile calls, direction requests, and website clicks.'
    ],
    deliverables: [
      'Profile Setup & Category Audit',
      'Service List & Description Optimization',
      'Photo & Brand Cover Updates',
      'Weekly Profile Post Updates',
      'Review Reply Support & Monthly Insights'
    ],
    portfolio: [
      {
        title: "Local Search Presence Framework",
        image: blogAdsImg,
        category: "Local SEO Scope",
        overview: "Structured profile optimization workflow built for service businesses looking to improve Maps visibility.",
        challenge: "Incomplete listings with wrong categories or outdated photos lose local calls.",
        solution: "Standardized category audits, service listings, and regular post updates.",
        technologies: ["Google Business Profile", "Local SEO", "Analytics"]
      }
    ],
    process: [
      { step: '01', title: 'Listing Audit', description: 'Checking category accuracy, NAP consistency, and missing fields.' },
      { step: '02', title: 'Profile Optimization', description: 'Updating services, descriptions, attributes, and visuals.' },
      { step: '03', title: 'Ongoing Updates', description: 'Publishing regular updates and helping manage customer reviews.' },
      { step: '04', title: 'Insights Check', description: 'Reviewing calls, clicks, and search visibility each month.' }
    ],
    faq: [
      { question: 'Is Google Business Profile management included in monthly plans?', answer: 'Yes. Google Business Profile management is included in both our Growth (₹9,999/month) and Premium (₹24,999/month) plans.' },
      { question: 'Can you guarantee removing legitimate negative reviews?', answer: 'No agency can remove legitimate reviews. We help flag policy-violating spam and build clear response and review-generation habits.' }
    ],
    seo: { title: 'Google Business Profile Management | NEYZA', description: 'Local visibility and Google Business Profile optimization services by NEYZA.' }
  }
};
