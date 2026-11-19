import blogBrandingImg from '../assets/images/blog_branding_review_1782675414390.jpg';
import blogSocialImg from '../assets/images/blog_social_calendar_1782675430832.jpg';
import blogAdsImg from '../assets/images/blog_ads_analytics_1782675445298.jpg';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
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
    id: "1",
    slug: "how-great-branding-creates-lasting-first-impressions",
    title: "How Clear Branding Builds Trust Before the First Call",
    category: "Branding",
    author: {
      name: "NEYZA Editorial",
      role: "Brand & Creative Team",
    },
    date: "2025-07-24",
    readingTime: "5 min read",
    coverImage: blogBrandingImg,
    description: "Why consistent colors, typography, and plain-spoken positioning make it easier for prospective clients to choose you.",
    content: `
      <h2>Why First Impressions Decide Who Enquires</h2>
      <p>Before a prospect ever fills out a form or sends a WhatsApp message, they glance at your website, your Instagram grid, or your Google listing. In a few seconds, they decide whether your business looks clear, reliable, and worth contacting.</p>
      
      <h3>Consistency Signals Reliability</h3>
      <p>A strong brand is rarely about complicated graphics. It comes from using the same color system, typography, image style, and message across every touchpoint. When your website, social feed, and ad creatives match, visitors feel confident they are dealing with an organized team.</p>

      <h3>Clarity Over Decoration</h3>
      <p>Buyers want to know three things fast: what you do, who it is for, and how to get started. Good visual identity clears away clutter so your offer stands out cleanly.</p>

      <h3>Practical Steps You Can Take Today</h3>
      <ul>
        <li><strong>Audit your public touchpoints:</strong> Compare your website header, Instagram bio, and Google Business Profile to make sure they tell the same story.</li>
        <li><strong>Standardize fonts and colors:</strong> Stick to one primary accent and clear readable text weights rather than mixing styles on every post.</li>
        <li><strong>Lead with your core offer:</strong> Replace vague slogans with specific outcomes and services clients actually ask for.</li>
      </ul>
      
      <p>Consistent branding lowers friction across every marketing channel you invest in next.</p>
    `,
    tags: ["Branding", "Design", "Strategy"],
    featured: true,
  },
  {
    id: "2",
    slug: "7-social-media-strategies-that-actually-generate-leads",
    title: "7 Practical Social Media Habits That Turn Attention Into Enquiries",
    category: "Social Media",
    author: {
      name: "NEYZA Editorial",
      role: "Content & Social Team",
    },
    date: "2025-06-18",
    readingTime: "6 min read",
    coverImage: blogSocialImg,
    description: "Practical ways to turn Instagram and Facebook content into consistent customer conversations instead of vanity likes.",
    content: `
      <h2>Moving Beyond Vanity Metrics</h2>
      <p>Likes and views help awareness, but businesses stay healthy on enquiries. If your social channels look active yet rarely bring leads, a few structural changes can make each post work harder.</p>
      
      <h3>1. Make Your Profile Bio Specific</h3>
      <p>State what you offer, who you help, your location or service area, and give visitors one direct link to enquire or message you.</p>

      <h3>2. Answer Real Buyer Questions</h3>
      <p>Turn the questions clients ask during sales calls—pricing ranges, timelines, deliverables, and common mistakes—into carousels and short reels.</p>

      <h3>3. Pair Organic Content With Targeted Meta Ads</h3>
      <p>When a post or reel explains your offer well organically, structured Meta ad campaigns can put that message in front of local or regional buyers ready to act.</p>

      <h3>4. Keep Your Weekly Grid Consistent</h3>
      <p>Use clean, repeatable templates for educational posts, project highlights, and offers so visitors recognize your brand immediately.</p>
      
      <h3>5. Follow Up Promptly on DMs</h3>
      <p>Social enquiries cool down quickly. Keep a clear response process ready so warm prospects move cleanly to a discovery chat or proposal.</p>

      <h3>6. Show Real Process and Work</h3>
      <p>Walkthroughs, before-and-after structure explanations, and deliverable breakdowns earn far more confidence than generic quotes.</p>

      <h3>7. Connect Every Campaign to One Next Step</h3>
      <p>Avoid giving viewers five competing instructions in one caption. Point to one clear action: send an enquiry or message directly.</p>
    `,
    tags: ["Social Media", "Lead Generation", "Marketing"],
    featured: false,
  },
  {
    id: "3",
    slug: "how-performance-marketing-turns-clicks-into-customers",
    title: "Connecting Meta Ads and Landing Pages Into One Enquiry System",
    category: "Performance Marketing",
    author: {
      name: "NEYZA Editorial",
      role: "Performance Marketing Team",
    },
    date: "2025-06-10",
    readingTime: "5 min read",
    coverImage: blogAdsImg,
    description: "Why ad performance depends as much on landing page clarity and tracking as on targeting inside Ads Manager.",
    content: `
      <h2>Why Ads Alone Rarely Fix a Leaky Website</h2>
      <p>Running Meta Ads brings targeted people to your door, but what happens after the click determines whether your budget turns into real enquiries.</p>
      
      <h3>Match the Ad Promise to the Page Headline</h3>
      <p>If your ad promotes a specific service or package, send clicks to a page that continues that exact conversation—not a cluttered general homepage.</p>

      <h3>Keep Forms Short and Honest</h3>
      <ul>
        <li><strong>Ask only for essentials:</strong> Name, a preferred way to reply (email or phone), and a brief note on what they need.</li>
        <li><strong>Keep mobile loading fast:</strong> Heavy unoptimized scripts and broken visuals cost paid clicks before the visitor reads a line.</li>
        <li><strong>Track real outcomes:</strong> Measure form submissions and direct enquiries rather than just link clicks.</li>
      </ul>

      <h3>Test Creatives Methodically</h3>
      <p>Instead of changing everything at once, test clear hooks, straightforward offer copy, and different visual formats systematically each month.</p>
      
      <p>When ad creative, landing page copy, and enquiry follow-up align, every rupee of ad spend works more predictably.</p>
    `,
    tags: ["Performance Marketing", "Meta Ads", "Landing Pages"],
    featured: false,
  },
];
