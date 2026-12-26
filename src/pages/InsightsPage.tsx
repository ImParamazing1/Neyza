import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import PageTransition from '../components/PageTransition';
import SectionEnquiryCTA from '../components/SectionEnquiryCTA';
import BluePeriod from '../components/BluePeriod';
import InsightCoverVisual from '../components/InsightCoverVisual';
import { blogPosts } from '../data/blogs';

function formatEditorialDate(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function InsightsPage() {
  const featuredPost = blogPosts.find((p) => p.featured) || blogPosts[0];
  const remainingPosts = blogPosts.filter((p) => p.id !== featuredPost?.id);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#101010] selection:bg-[#244BFF]/15 relative">
      <Helmet>
        <title>Insights | neyza. — Websites, Meta Ads &amp; Local Growth Thinking</title>
        <meta
          name="description"
          content="Practical thinking on websites, advertising, creative direction and getting discovered online from neyza. in New Delhi."
        />
        <link rel="canonical" href="https://neyza.xyz/insights" />
        <meta property="og:title" content="Insights | neyza." />
        <meta
          property="og:description"
          content="Practical thinking on websites, advertising, creativity and getting discovered online."
        />
        <meta property="og:url" content="https://neyza.xyz/insights" />
        <meta property="og:type" content="website" />
      </Helmet>

      <CursorGlow />
      <Header />

      <PageTransition>
        <main className="pt-[108px] sm:pt-[124px] lg:pt-[136px] pb-20 sm:pb-28">
          <div className="neyza-container">
            {/* Publication Opening */}
            <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end pb-12 sm:pb-16 border-b border-[#DEDEDE] mb-12 sm:mb-16">
              <div className="lg:col-span-7">
                <h1 className="font-display font-semibold tracking-[-0.055em] leading-[0.94] text-[#101010] text-[clamp(3.25rem,8vw,8rem)]">
                  <span className="whitespace-nowrap inline-block">
                    Insights
                    <BluePeriod />
                  </span>
                </h1>
              </div>
              <div className="lg:col-span-5 lg:pb-2">
                <p className="text-[17px] sm:text-[19px] leading-[1.55] text-[#626262] max-w-md">
                  Practical thinking on websites, advertising, creativity and getting discovered
                  online.
                </p>
              </div>
            </header>

            {/* Featured Editorial Spread */}
            {featuredPost && (
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EASE }}
                className="pb-16 sm:pb-20 mb-14 sm:mb-16 border-b border-[#DEDEDE]"
              >
                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-4 rounded-[8px]"
                >
                  <div className="lg:col-span-7 aspect-[16/10] overflow-hidden rounded-[8px] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]">
                    <InsightCoverVisual slug={featuredPost.slug} featured />
                  </div>

                  <div className="lg:col-span-5 flex flex-col">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12px] text-[#626262]">
                      <span className="text-[#244BFF]">{featuredPost.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredPost.readingTime}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatEditorialDate(featuredPost.date)}</span>
                    </div>

                    <h2 className="mt-4 font-display text-[30px] sm:text-[38px] lg:text-[42px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#101010] group-hover:underline decoration-[#244BFF] decoration-2 underline-offset-4 [text-wrap:balance]">
                      {featuredPost.title}
                    </h2>

                    <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-[#626262]">
                      {featuredPost.description}
                    </p>

                    <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-[#101010] group-hover:text-[#244BFF] transition-colors">
                      <span className="border-b-[1.5px] border-[#101010] group-hover:border-[#244BFF] pb-0.5">
                        Read article
                      </span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            )}

            {/* Horizontal Editorial Article Rows */}
            {remainingPosts.length > 0 && (
              <div className="divide-y divide-[#DEDEDE]">
                {remainingPosts.map((post, idx) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.6, delay: idx * 0.04, ease: EASE }}
                    className="py-10 sm:py-12"
                  >
                    <Link
                      to={`/blog/${post.slug}`}
                      className="group grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-4 rounded-[8px]"
                    >
                      <div className="md:col-span-4 aspect-[16/10] overflow-hidden rounded-[8px] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
                        <InsightCoverVisual slug={post.slug} />
                      </div>

                      <div className="md:col-span-7">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12px] text-[#626262]">
                          <span className="text-[#244BFF]">{post.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{post.readingTime}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{formatEditorialDate(post.date)}</span>
                        </div>

                        <h3 className="mt-2.5 font-display text-[24px] sm:text-[28px] lg:text-[32px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#101010] group-hover:underline decoration-[#244BFF] decoration-2 underline-offset-4">
                          {post.title}
                        </h3>

                        <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#626262] max-w-2xl">
                          {post.description}
                        </p>
                      </div>

                      <div className="hidden md:flex md:col-span-1 justify-end">
                        <ArrowUpRight className="w-5 h-5 text-[#626262] group-hover:text-[#244BFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </main>

        <SectionEnquiryCTA
          label="Work together"
          heading="Turn clarity into real enquiries"
        />
        <FooterSection />
      </PageTransition>
    </div>
  );
}
