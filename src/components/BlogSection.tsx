import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MobileHorizontalScroller } from './MobileHorizontalScroller';
import { blogPosts } from '../data/blogs';

export default function BlogSection() {
  return (
    <section id="blog-section" className="relative w-full bg-[#FAFAFC] dark:bg-[#050505] text-zinc-950 dark:text-white py-24 lg:py-32 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300">
      {/* 1. Thin low-opacity square grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      {/* 2. Soft luxury ambient glows */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-[#0048ff]/3 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[650px] h-[650px] bg-[#c479ff]/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= TOP HEADER BAR ================= */}
        <div className="flex flex-col items-start mb-12 max-w-3xl">
          
          {/* Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md shadow-[0_4px_20px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
              <span className="text-xs font-semibold tracking-wider text-[#9e3dff] dark:text-[#c479ff]">✦</span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-300 uppercase">
                INSIGHTS & BLOG
              </span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-[40px] sm:text-[54px] lg:text-[62px] font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white text-left"
          >
            Latest{" "}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent select-none drop-shadow-[0_0_20px_rgba(158,61,255,0.25)]">
              Growth Insights.
            </span>
          </motion.h2>

          {/* Description Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-3 text-zinc-600 dark:text-[#A8A8B3] text-[15px] sm:text-[16px] leading-relaxed max-w-[620px] font-normal"
          >
            Stay ahead with expert insights on branding, design, marketing, websites, AI, and business growth to help ambitious brands scale faster.
          </motion.p>
        </div>

        {/* ================= BLOG ARTICLES GRID ================= */}
        <MobileHorizontalScroller className="md:grid md:grid-cols-3 md:gap-10" mobileGap="gap-6" mobileItemWidth="w-[85vw] sm:w-[60vw]">
          {blogPosts.map((article, index) => (
            <Link key={article.id} to={`/blog/${article.slug}`} className="block" aria-label={`Read article: ${article.title}`}>
              <motion.article
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative flex flex-col rounded-[28px] bg-white dark:bg-[#0B0B14]/70 border border-zinc-200 dark:border-white/8 overflow-hidden hover:border-zinc-300 dark:hover:border-white/18 data-[active=true]:border-white/18 hover:bg-white dark:hover:bg-[#0B0B14] data-[active=true]:bg-[#0B0B14]/85 shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:shadow-none hover:shadow-[0_22px_50px_rgba(15,23,42,0.12)] dark:hover:shadow-[0_22px_50px_rgba(0,0,0,0.6)] data-[active=true]:shadow-[0_22px_50px_rgba(0,0,0,0.6)] transition-all duration-500 h-full"
              >
                {/* Overlap Glow */}
                <div className="absolute -inset-px rounded-[28px] bg-gradient-to-br from-white/40 dark:from-white/[0.03] to-transparent pointer-events-none" />

                {/* Floating Date Badge (Top Left, overlapping image boundary) */}
                <div className="absolute left-6 top-6 z-20">
                  <div className="w-16 h-16 rounded-full border border-[#c479ff]/30 bg-white/95 dark:bg-[#0B0B14]/90 backdrop-blur-md flex flex-col items-center justify-center shadow-[0_8px_25px_rgba(196,121,255,0.25)] select-none">
                    <span className="text-xl font-display font-extrabold text-zinc-950 dark:text-white leading-none">
                      {new Date(article.date).getDate()}
                    </span>
                    <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mt-1">
                      {new Date(article.date).toLocaleString('default', { month: 'short' })}
                    </span>
                  </div>
                </div>

                {/* Card Image Cover */}
                <div className="w-full aspect-[4/3] bg-zinc-200 dark:bg-zinc-950 overflow-hidden relative">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-data-[active=true]:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Visual shadow overlay inside the image bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white/30 dark:from-[#0B0B14]/80 to-transparent" />
                </div>

                {/* Card Text & Meta Footer */}
                <div className="p-6 sm:p-8 flex flex-col flex-grow bg-white/95 dark:bg-[#0B0B14]/80 backdrop-blur-md relative z-10">
                  {/* Category label */}
                  <span className="text-xs font-semibold tracking-wider text-[#9e3dff] dark:text-[#c479ff] uppercase">
                    {article.category}
                  </span>

                  {/* Article Title */}
                  <h3 className="mt-3.5 text-lg sm:text-xl font-extrabold font-display tracking-tight text-zinc-950 dark:text-white leading-snug flex-grow group-hover:text-transparent group-data-[active=true]:text-transparent group-hover:bg-clip-text group-hover:animate-aurora-text group-hover:bg-[length:250%_250%] group-data-[active=true]:bg-clip-text group-data-[active=true]:animate-aurora-text group-data-[active=true]:bg-[length:250%_250%] group-hover:bg-gradient-to-r group-data-[active=true]:bg-gradient-to-r group-hover:from-zinc-950 dark:group-hover:from-white group-data-[active=true]:from-zinc-950 dark:group-data-[active=true]:from-white group-hover:to-zinc-600 dark:group-hover:to-zinc-300 group-data-[active=true]:to-zinc-600 dark:group-data-[active=true]:to-zinc-300 transition-colors duration-300">
                    {article.title}
                  </h3>

                  {/* CTA Action Link */}
                  <div className="mt-6 pt-4 border-t border-zinc-200/80 dark:border-white/5 flex items-center gap-2">
                    <span className="text-sm font-bold text-[#9e3dff] dark:text-[#c479ff] group-hover:text-[#7e22ce] dark:group-hover:text-[#9333EA] group-data-[active=true]:text-[#9333EA] transition-colors duration-300">
                      Read Article
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#9e3dff] dark:text-[#c479ff] transform group-hover:translate-x-1 group-data-[active=true]:translate-x-1.5 transition-transform duration-300" />
                  </div>
                </div>
              </motion.article>
            </Link>
          ))}
        </MobileHorizontalScroller>

        {/* ================= BOTTOM CTA BUTTON ================= */}
        <div className="mt-16 sm:mt-20 flex justify-center">
          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B14]/90 backdrop-blur-md flex items-center gap-3.5 shadow-[0_15px_35px_rgba(15,23,42,0.08)] dark:shadow-[0_15px_35px_rgba(0,0,0,0.5)] overflow-hidden hover:shadow-[0_20px_40px_rgba(158,61,255,0.18)] dark:hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] data-[active=true]:shadow-[0_0_30px_rgba(255,255,255,0.15)] cursor-pointer"
          >
            {/* Ambient hover glowing backdrop */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0048ff]/10 via-[#c479ff]/10 to-transparent opacity-0 group-hover:opacity-100 group-data-[active=true]:opacity-100 transition-opacity duration-500" />
            
            <span className="relative z-10 text-sm font-extrabold text-zinc-950 dark:text-white tracking-wider uppercase whitespace-nowrap">
              View All Articles
            </span>
            <ArrowRight className="relative z-10 w-4 h-4 text-[#9e3dff] dark:text-[#c479ff] transform group-hover:translate-x-1 group-data-[active=true]:translate-x-1 transition-transform duration-300" />

            {/* Glowing borders */}
            <div className="absolute -inset-px rounded-full border border-transparent group-hover:border-[#c479ff]/30 group-data-[active=true]:border-[#c479ff]/30 transition-all duration-500" />
          </motion.button>
        </div>

      </div>
    </section>
  );
}
