import serviceWebExperience from '../assets/images/service_web_experience_1796984216787.jpg';
import serviceMetaPerformance from '../assets/images/service_meta_performance_1796984219488.jpg';
import serviceLocalGrowth from '../assets/images/service_local_growth_1796984216791.jpg';
import workPropifyShowcase from '../assets/images/work_propify_showcase_1796984218429.jpg';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readingTime: string;
  coverImage: string;
  description: string;
  content: string;
  tags: string[];
  featured: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'more-than-an-instagram-page',
    title: 'Why your business needs more than an Instagram page',
    category: 'Digital Strategy',
    author: {
      name: 'Neyza Editorial',
      role: 'Growth & Digital Strategy',
      avatar: '/assets/neyza-hero-bg.png',
    },
    date: '2026-08-12',
    readingTime: '5 min read',
    coverImage: serviceWebExperience,
    description:
      'Social feeds earn initial attention, but relying solely on rented social algorithms limits buyer trust, search discovery, and conversion control.',
    content: `
      <h2>Attention Is Rented. Credibility Needs a Home.</h2>
      <p>Instagram and short-form video remain remarkable channels for initial discovery. Yet when an ambitious buyer is seriously comparing options—or deciding whether to book a consultation—an Instagram grid rarely provides enough depth or structure to close the decision.</p>
      <h3>1. Prospects Validate Serious Businesses Through Search &amp; Web</h3>
      <p>When someone hears about your company or clicks an ad, their next instinct is often searching your brand name on Google. Without a fast, clear website and a structured Google Business Profile, you leave that validation moment incomplete.</p>
      <h3>2. Feeds Are Built for Discovery, Websites Are Built for Conversion</h3>
      <p>Social platforms optimize for scrolling, not structured decision-making. A dedicated website organizes your value proposition, service scope, visual portfolio, answers common questions, and guides visitors directly to WhatsApp or an enquiry form without competing distractions.</p>
      <h3>Connecting the System</h3>
      <ul>
        <li>Use social content and Reels to spark initial curiosity.</li>
        <li>Keep your Google Business Profile aligned so searchers find reliable local proof immediately.</li>
        <li>Route high-intent clicks to focused web pages built for clarity and action.</li>
      </ul>
    `,
    tags: ['Strategy', 'Website Development', 'Growth System'],
    featured: true,
  },
  {
    id: '2',
    slug: 'what-makes-a-website-convert',
    title: 'What makes a website convert?',
    category: 'Website Development',
    author: {
      name: 'Neyza Editorial',
      role: 'Digital Experience Team',
      avatar: '/assets/neyza-hero-bg.png',
    },
    date: '2026-07-28',
    readingTime: '4 min read',
    coverImage: workPropifyShowcase,
    description:
      'Great websites balance visual composure with unmistakable clarity—removing hesitation so interested visitors turn into real conversations.',
    content: `
      <h2>Clarity Beats Visual Noise</h2>
      <p>A website does not convert visitors simply because it moves smoothly or looks dramatic. High-performing studio and service websites pair strong aesthetic positioning with an effortless reading rhythm.</p>
      <h3>Three Foundations of Conversion-Ready Design</h3>
      <ul>
        <li><strong>Immediate Positioning Above the Fold:</strong> Within three seconds, visitors should understand who you serve, what you build, and what to click next.</li>
        <li><strong>Disciplined Visual Proof:</strong> Organized portfolio pieces, process clarity, and transparent scope communicate competence far louder than generic slogans.</li>
        <li><strong>Frictionless Mobile Enquiry Paths:</strong> On smartphones, clear hierarchy and direct WhatsApp or compact project forms turn passive readers into inbound enquiries.</li>
      </ul>
    `,
    tags: ['Web Design', 'UI/UX', 'Conversion'],
    featured: false,
  },
  {
    id: '3',
    slug: 'local-businesses-google-visibility',
    title: 'How local businesses can improve their Google visibility',
    category: 'Local Growth',
    author: {
      name: 'Neyza Editorial',
      role: 'Local Search Strategy',
      avatar: '/assets/neyza-hero-bg.png',
    },
    date: '2026-07-14',
    readingTime: '5 min read',
    coverImage: serviceLocalGrowth,
    description:
      'Practical fundamentals for strengthening your Google Business Profile so nearby buyers searching with immediate intent discover and choose you first.',
    content: `
      <h2>Capturing High-Intent Local Searches</h2>
      <p>People searching on Google Maps or regional Search queries already know what they need. An accurate, regularly maintained Google Business Profile positions your business directly in front of them.</p>
      <h3>Essential Profile Habits</h3>
      <ul>
        <li>Select precise primary and secondary business categories aligned with core services.</li>
        <li>Structure complete service descriptions rather than leaving sections blank.</li>
        <li>Maintain clean, authentic photography and post consistent updates.</li>
        <li>Build a steady habit of asking happy clients for genuine reviews—and respond thoughtfully to every one.</li>
      </ul>
    `,
    tags: ['Google Business Profile', 'Local Growth', 'Discovery'],
    featured: false,
  },
  {
    id: '4',
    slug: 'creative-quality-meta-ads',
    title: 'Why creative quality matters in Meta Ads',
    category: 'Performance Marketing',
    author: {
      name: 'Neyza Editorial',
      role: 'Performance Creative',
      avatar: '/assets/neyza-hero-bg.png',
    },
    date: '2026-06-30',
    readingTime: '4 min read',
    coverImage: serviceMetaPerformance,
    description:
      'Targeting mechanics have automated over time—making creative clarity, visual contrast, and relevant hooks the decisive lever in Meta Ads performance.',
    content: `
      <h2>Creative Is the Primary Targeting Lever</h2>
      <p>Modern Meta ad delivery relies heavily on how real viewers pause, watch, and respond to your visual creative. When creative looks generic or rushed, acquisition costs rise regardless of campaign structure.</p>
      <h3>What High-Intent Ad Creatives Do Well</h3>
      <ul>
        <li>Establish an unmistakable visual contrast in the opening frame.</li>
        <li>Speak directly to a concrete business pain point or aspiration.</li>
        <li>Match the tone and promise of the landing page the visitor reaches after clicking.</li>
      </ul>
    `,
    tags: ['Meta Ads', 'Creative Content', 'Performance'],
    featured: false,
  },
];
