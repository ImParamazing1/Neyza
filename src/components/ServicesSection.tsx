import React from 'react';
import { motion } from 'motion/react';
import { PenTool, Camera, Target, Monitor, Video, Store, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MobileHorizontalScroller } from './MobileHorizontalScroller';
import LineSidebar from './LineSidebar';

export default function ServicesSection() {
  const navigate = useNavigate();

  const services = [
    {
      num: '01',
      slug: 'brand-identity',
      title: 'Brand Identity',
      desc: 'Crafting memorable logos, visual identities, and brand guidelines that command authority.',
      icon: PenTool,
      color: '#0048ff',
      tag: 'STRATEGY & DESIGN',
      isFeatured: false,
      features: [
        'Logo Systems',
        'Visual Identity',
        'Brand Guidelines',
        'Packaging & Print',
      ],
    },
    {
      num: '02',
      slug: 'social-media-management',
      title: 'Social Media Management',
      desc: 'End-to-end content planning, design, scheduling, and audience growth across platforms.',
      icon: Camera,
      color: '#9e3dff',
      tag: 'ORGANIC GROWTH',
      isFeatured: true,
      features: [
        'Content Calendar',
        'Graphics & Carousels',
        'Reels & Copywriting',
        'Monthly Analytics',
      ],
    },
    {
      num: '03',
      slug: 'performance-marketing',
      title: 'Meta Ads & Performance',
      desc: 'Data-driven Meta & Google Ad campaigns engineered to convert attention into revenue.',
      icon: Target,
      color: '#c479ff',
      tag: 'PAID ACQUISITION',
      isFeatured: false,
      features: [
        'Meta & Google Ads',
        'Conversion Tracking',
        'A/B Creative Testing',
        'ROAS Optimization',
      ],
    },
    {
      num: '04',
      slug: 'website-development',
      title: 'Website Design & Dev',
      desc: 'Lightning-fast, conversion-first websites built with clean architecture and modern UI.',
      icon: Monitor,
      color: '#00D9FF',
      tag: 'DIGITAL EXPERIENCE',
      isFeatured: true,
      features: [
        'Custom UI/UX',
        'High-Speed Frontend',
        'Mobile Optimization',
        'SEO Foundations',
      ],
    },
    {
      num: '05',
      slug: 'video-graphics',
      title: 'Creative Content',
      desc: 'Scroll-stopping reels, motion graphics, and ad creatives built to capture attention.',
      icon: Video,
      color: '#FF2D8D',
      tag: 'VIDEO & MOTION',
      isFeatured: false,
      features: [
        'Reels & Short Video',
        'Motion Graphics',
        'Ad Creatives',
        'Pitch Decks',
      ],
    },
    {
      num: '06',
      slug: 'google-business-profile',
      title: 'Google Business Profile',
      desc: 'Local SEO optimization, profile management, and review strategies to win local search.',
      icon: Store,
      color: '#3B82F6',
      tag: 'LOCAL VISIBILITY',
      isFeatured: false,
      features: [
        'Profile Optimization',
        'Local Citations',
        'Review Strategy',
        'Maps Visibility',
      ],
    },
  ];

  return (
    <section
      id="services-section"
      className="relative w-full bg-[#FAFAFC] dark:bg-[#050505] text-zinc-950 dark:text-white py-24 lg:py-32 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300"
    >
      {/* Background grid & ambient glows */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/10 w-[500px] h-[500px] bg-[#0048ff]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/10 w-[500px] h-[500px] bg-[#c479ff]/6 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="flex flex-col items-start max-w-3xl mb-14">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md">
              <span className="text-xs font-semibold tracking-wider text-[#9e3dff] dark:text-[#c479ff]">✦</span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-300 uppercase">
                OUR SERVICES
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-[36px] sm:text-[48px] lg:text-[56px] font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white"
          >
            Everything You Need{' '}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent">
              To Scale.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-zinc-600 dark:text-[#A8A8B3] text-[15px] sm:text-[17px] leading-relaxed max-w-[640px]"
          >
            Full-spectrum creative and performance capabilities designed to turn attention into measurable business growth.
          </motion.p>
        </div>

        {/* Interactive Glow Cards Grid with MobileHorizontalScroller */}
        <MobileHorizontalScroller className="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8" mobileGap="gap-6" mobileItemWidth="w-[85vw] sm:w-[60vw]">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
                onClick={() => {
                  navigate(`/services/${svc.slug}`);
                  window.scrollTo(0, 0);
                }}
                className="group relative h-[380px] cursor-pointer"
              >
                <div
                  className="w-full h-full relative rounded-[28px] flex flex-col p-8 sm:p-10 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 bg-white dark:bg-[#07070F]/80 backdrop-blur-2xl border border-zinc-200 dark:border-white/[0.06] shadow-[0_12px_35px_rgba(15,23,42,0.06)] dark:shadow-none overflow-hidden"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
                  }}
                >
                  {/* Ambient Corner Glow */}
                  <div
                    className="absolute -bottom-20 -right-20 w-72 h-72 opacity-15 dark:opacity-25 group-hover:opacity-35 transition-opacity duration-700 blur-[90px] rounded-full pointer-events-none"
                    style={{ backgroundColor: svc.color }}
                  />

                  {/* Mouse-following Radial Glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{
                      background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), ${svc.color}18, transparent 45%)`,
                    }}
                  />

                  {/* Top Header Row */}
                  <div className="flex justify-between items-start relative z-10 mb-auto">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-[14px] flex items-center justify-center relative overflow-hidden transition-all duration-500 group-hover:scale-105 bg-zinc-100 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.06]">
                        <Icon className="w-5 h-5 relative z-10 text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors duration-500" style={{ color: svc.color }} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-mono font-extrabold tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-500">
                          {svc.isFeatured ? 'POPULAR' : 'SERVICE'}
                        </span>
                        <span className="text-[11px] font-bold tracking-[0.05em] text-zinc-700 dark:text-zinc-300 uppercase mt-0.5">
                          {svc.tag}
                        </span>
                      </div>
                    </div>

                    <div className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.02] flex items-center justify-center text-zinc-500 transition-all duration-500 group-hover:bg-zinc-950 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-black group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Content (Title & Desc) */}
                  <div className="relative z-10 mt-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-0 group-hover:blur-md group-hover:-translate-y-4">
                    <div className="text-[10px] font-mono font-bold tracking-[0.15em] mb-3 text-zinc-400 dark:text-white/30">
                      {svc.num} <span className="mx-1.5 opacity-40">//</span> SERVICE
                    </div>
                    <h3 className="text-[24px] sm:text-[26px] font-bold font-display tracking-tight text-zinc-950 dark:text-white leading-[1.15] mb-3">
                      {svc.title}
                    </h3>
                    <p className="text-zinc-600 dark:text-[#888896] text-[14px] leading-[1.6] font-normal line-clamp-2">
                      {svc.desc}
                    </p>
                  </div>

                  {/* Hidden Features List that reveals on hover */}
                  <div className="absolute top-[100px] left-8 right-8 sm:left-10 sm:right-10 bottom-8 sm:bottom-10 z-10 opacity-0 translate-y-8 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none group-hover:pointer-events-auto flex flex-col justify-end">
                    <div className="text-[12px] font-bold font-display tracking-widest mb-3 text-zinc-900 dark:text-white/90 uppercase">
                      What&apos;s Included
                    </div>
                    <div className="pointer-events-auto">
                      <LineSidebar
                        items={svc.features}
                        accentColor={svc.color}
                        showIndex={false}
                        markerLength={20}
                        markerGap={12}
                        maxShift={8}
                        itemGap={12}
                        fontSize={0.875}
                        className="!m-0"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </MobileHorizontalScroller>
      </div>
    </section>
  );
}
