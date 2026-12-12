import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { blogPosts } from '../data/blogs';

export default function BlogSection() {
  const featuredPost = blogPosts[0];
  const secondaryPosts = blogPosts.slice(1);

  return (
    <section
      id="blog-section"
      className="relative w-full py-24 sm:py-32 lg:py-40 bg-[#F5F6FA] dark:bg-[#0D0D12] text-[#0B0B11] dark:text-[#F7F7FA] overflow-hidden border-t border-zinc-200 dark:border-white/[0.06] transition-colors duration-300"
    >
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Heading Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-18">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <span className="block text-[11px] font-mono font-medium uppercase tracking-[0.22em] text-[#3047FF] dark:text-[#B99CFF] mb-4">
              IDEAS &amp; PERSPECTIVES
            </span>
            <h2 className="font-display text-[40px] sm:text-[56px] lg:text-[68px] font-bold tracking-[-0.03em] leading-[1.03] text-[#0B0B11] dark:text-[#F7F7FA]">
              Latest growth
              <br />
              <span className="neyza-accent-serif font-normal">insights.</span>
            </h2>
          </motion.div>

          <p className="lg:col-span-5 text-[16px] sm:text-[18px] leading-[1.65] text-[#4E4E5E] dark:text-[#B2B2C0] lg:pb-2">
            Clear perspectives on digital credibility, websites that convert, Meta Ads creative quality, and local search visibility.
          </p>
        </div>

        {/* Editorial Magazine Layout: 1 Featured + 3 Supporting Articles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Featured Article (7 cols) */}
          {featuredPost && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-7"
            >
              <Link
                to={`/blog/${featuredPost.slug}`}
                className="group flex flex-col h-full rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#14141D] hover:border-[#3047FF]/45 dark:hover:border-white/25 transition-all duration-300 shadow-sm dark:shadow-none"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070709]">
                  <img
                    src={featuredPost.coverImage}
                    alt={featuredPost.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/65 via-transparent to-transparent" />
                </div>

                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.16em] text-[#3047FF] dark:text-[#B99CFF] mb-4">
                      <span>{featuredPost.category}</span>
                      <span className="text-zinc-400">·</span>
                      <span className="text-zinc-500 dark:text-[#B2B2C0]">{featuredPost.readingTime}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] leading-snug mb-4 group-hover:text-[#3047FF] dark:group-hover:text-[#B99CFF] transition-colors">
                      {featuredPost.title}
                    </h3>

                    <p className="text-[15.5px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0] mb-6">
                      {featuredPost.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B11] dark:text-[#F7F7FA]">
                    <span>Read Insight</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Supporting Editorial Stack (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            {secondaryPosts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="flex-1"
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="group h-full flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-5 p-5 sm:p-6 rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#14141D] hover:border-[#3047FF]/45 dark:hover:border-white/25 transition-all duration-300"
                >
                  <div className="w-full sm:w-32 lg:w-full xl:w-36 aspect-[16/10] sm:aspect-square lg:aspect-[16/9] xl:aspect-square rounded-xl overflow-hidden bg-[#070709] shrink-0">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#3047FF] dark:text-[#B99CFF] mb-2">
                        <span>{post.category}</span>
                        <span className="text-zinc-400">·</span>
                        <span className="text-zinc-500 dark:text-[#B2B2C0]">{post.readingTime}</span>
                      </div>

                      <h3 className="font-display text-lg sm:text-[19px] font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] leading-snug mb-2 group-hover:text-[#3047FF] dark:group-hover:text-[#B99CFF] transition-colors">
                        {post.title}
                      </h3>

                      <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0] line-clamp-2">
                        {post.description}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B0B11] dark:text-[#F7F7FA] mt-3">
                      <span>Read Article</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
