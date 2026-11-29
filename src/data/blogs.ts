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
    slug: 'how-great-branding-creates-lasting-first-impressions',
    title: 'How Great Branding Creates Lasting First Impressions',
    category: 'Branding',
    author: {
      name: 'Param Mehta',
      role: 'Founder & Creative Director',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    },
    date: '2025-07-24',
    readingTime: '5 min read',
    coverImage: blogBrandingImg,
    description:
      'Discover how intentional visual identity, typography, and strategic positioning shape customer trust before the first conversation.',
    content: `
      <h2>Why First Impressions Define Brand Value</h2>
      <p>Before a prospect reads your pitch or schedules a call, they judge your credibility within seconds through your website, social feed, and visual consistency.</p>
      <h3>Consistency Builds Authority</h3>
      <p>A cohesive brand identity ensures your color system, typography, and messaging reinforce one another across every touchpoint.</p>
      <h3>Actionable Takeaways</h3>
      <ul>
        <li>Audit your website and social profiles for visual alignment.</li>
        <li>Define clear typography and color rules for every campaign.</li>
        <li>Focus your headline on the specific transformation you deliver.</li>
      </ul>
    `,
    tags: ['Branding', 'Design', 'Strategy'],
    featured: true,
  },
  {
    id: '2',
    slug: '7-social-media-strategies-that-actually-generate-leads',
    title: '7 Social Media Strategies That Actually Generate Leads',
    category: 'Social Media',
    author: {
      name: 'Sneha Sharma',
      role: 'Creative Designer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    },
    date: '2025-06-18',
    readingTime: '6 min read',
    coverImage: blogSocialImg,
    description:
      'Turn Instagram and Facebook attention into qualified business inquiries with structured content pillars and clear calls to action.',
    content: `
      <h2>Moving Beyond Vanity Metrics</h2>
      <p>Likes and impressions are helpful for reach, but real growth comes from content systems designed to start conversations.</p>
      <h3>1. Optimize Your Bio for Conversions</h3>
      <p>Clearly state what you do, who you serve, and provide a single direct link to enquire.</p>
      <h3>2. Answer Buyer Objections Through Carousels &amp; Reels</h3>
      <p>Address pricing, process, and real case studies consistently in your weekly calendar.</p>
      <h3>3. Amplify Winning Content With Meta Ads</h3>
      <p>Take your top organic hooks and scale them to targeted local and regional audiences.</p>
    `,
    tags: ['Social Media', 'Lead Generation', 'Marketing'],
    featured: false,
  },
  {
    id: '3',
    slug: 'how-performance-marketing-turns-clicks-into-customers',
    title: 'How Performance Marketing Turns Clicks Into Customers',
    category: 'Performance Marketing',
    author: {
      name: 'Rohit Verma',
      role: 'Performance Marketer',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    },
    date: '2025-06-10',
    readingTime: '5 min read',
    coverImage: blogAdsImg,
    description:
      'Learn how high-converting ad creatives and dedicated landing pages work together to lower acquisition costs and increase ROAS.',
    content: `
      <h2>Aligning Ad Creative With Landing Page UX</h2>
      <p>Paid campaigns succeed when the promise in your ad continues seamlessly onto a fast, distraction-free landing page.</p>
      <h3>Core Conversion Principles</h3>
      <ul>
        <li>Match headline copy directly to your ad hook.</li>
        <li>Keep enquiry forms simple and mobile-friendly.</li>
        <li>Track real conversions rather than just link clicks.</li>
      </ul>
    `,
    tags: ['Performance Marketing', 'Meta Ads', 'ROAS'],
    featured: false,
  },
];
