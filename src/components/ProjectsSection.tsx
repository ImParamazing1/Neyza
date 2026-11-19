import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Layers } from 'lucide-react';
import { projects } from '../data/projects';

export default function ProjectsSection() {
  return (
    <section
      id="projects-section"
      className="relative w-full bg-zinc-50 dark:bg-[#030303] text-zinc-950 dark:text-white py-20 lg:py-28 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300"
    >
      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#0048ff]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#c479ff]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header */}
        <div className="flex flex-col items-start mb-12 lg:mb-16 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md">
              <span className="text-xs font-semibold tracking-wider text-[#9e3dff] dark:text-[#c479ff]">✦</span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-300 uppercase">
                SELECTED WORK
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mt-6 font-display text-[36px] sm:text-[48px] lg:text-[56px] font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white text-left"
          >
            Work built around{' '}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text text-transparent">
              clarity and enquiries.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-4 text-zinc-600 dark:text-zinc-400 text-[15px] sm:text-[17px] leading-relaxed max-w-[640px]"
          >
            A mix of client engagements and in-house concept showcases demonstrating how we structure brand identity, content systems, ad creative, and conversion-focused websites.
          </motion.p>
        </div>

        {/* Clean Responsive Grid (Vertical stacking on mobile, 2 columns on tablet/desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((proj, idx) => {
            const previewImg = proj.coverImage || proj.image;
            return (
              <motion.article
                key={proj.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: (idx % 2) * 0.08 }}
                className="group relative flex flex-col rounded-[28px] bg-white dark:bg-[#0B0B11] border border-zinc-200 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-[0_20px_50px_rgba(15,23,42,0.1)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.7)] hover:border-zinc-300 dark:hover:border-white/20 transition-all duration-300"
              >
                <Link
                  to={`/work/${proj.id}`}
                  aria-label={`View ${proj.projectType.toLowerCase()}: ${proj.title}`}
                  className="flex flex-col h-full focus-visible:outline-none"
                >
                  {/* Thumbnail Area */}
                  <div className="relative w-full aspect-[16/10] bg-zinc-950 overflow-hidden">
                    {previewImg ? (
                      <>
                        <img
                          src={previewImg}
                          alt={proj.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30" />
                      </>
                    ) : (
                      /* Clean typographic showcase preview when no screenshot exists yet */
                      <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-br from-[#070B18] via-[#0A0A12] to-[#120A1E] text-white relative">
                        <div
                          className="absolute inset-0 opacity-30 pointer-events-none"
                          style={{
                            backgroundImage:
                              'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
                            backgroundSize: '28px 28px',
                          }}
                        />
                        <div className="relative z-10 flex items-center gap-2 text-xs font-mono text-zinc-400">
                          <Layers className="w-4 h-4 text-[#60A5FA]" />
                          <span>SAAS LANDING &amp; CRM ARCHITECTURE</span>
                        </div>
                        <div className="relative z-10">
                          <div className="text-2xl sm:text-3xl font-display font-bold text-white">
                            {proj.name}
                          </div>
                          <p className="text-xs sm:text-sm text-zinc-300 mt-1 max-w-sm">
                            Explore the UX architecture, conversion structure, and design breakdown.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Top Metadata Pills */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide backdrop-blur-md border ${
                          proj.projectType === 'Client Work'
                            ? 'bg-emerald-500/20 text-emerald-100 border-emerald-400/30'
                            : 'bg-white/15 text-white border-white/25'
                        }`}
                      >
                        {proj.projectType}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 font-mono text-[11px] text-zinc-200">
                        {proj.year}
                      </span>
                    </div>
                  </div>

                  {/* Card Body — Always Visible & Readable */}
                  <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between gap-5">
                    <div>
                      <div className="text-xs font-bold tracking-[0.14em] uppercase text-[#0048ff] dark:text-[#93C5FD] mb-2">
                        {proj.category}
                      </div>
                      <h3 className="font-display text-2xl sm:text-[26px] font-extrabold text-zinc-950 dark:text-white tracking-tight leading-snug group-hover:text-[#0048ff] dark:group-hover:text-[#c479ff] transition-colors">
                        {proj.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {proj.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-zinc-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {proj.services.slice(0, 3).map((service) => (
                          <span
                            key={service}
                            className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-[11px] font-medium text-zinc-700 dark:text-zinc-300"
                          >
                            {service}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-zinc-950 dark:text-white whitespace-nowrap">
                        View Case Study
                        <ArrowUpRight className="w-4 h-4 text-[#0048ff] dark:text-[#c479ff] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
