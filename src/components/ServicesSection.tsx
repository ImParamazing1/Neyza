import React from 'react';
import { motion } from 'motion/react';
import { PenTool, Camera, Target, Monitor, Video, Store, ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEnquiry } from '../context/EnquiryContext';
import { trackEvent } from '../utils/analytics';

export default function ServicesSection() {
  const { openEnquiry } = useEnquiry();

  const services = [
    {
      num: '01',
      slug: 'brand-identity',
      title: 'Brand Identity',
      enquiryValue: 'Brand Identity',
      whoItsFor: 'For new businesses or established teams replacing an inconsistent look.',
      desc: 'Logo systems, visual identity, typography, and brand guidelines designed so your business looks credible everywhere.',
      icon: PenTool,
      color: '#0048ff',
      tag: 'STRATEGY & DESIGN',
      features: ['Logo & Lockup Variations', 'Color & Typography System', 'Brand Guidelines', 'Source Files'],
    },
    {
      num: '02',
      slug: 'social-media-management',
      title: 'Social Media Management',
      enquiryValue: 'Social Media Management',
      whoItsFor: 'For businesses that want steady social output without managing freelancers.',
      desc: 'Monthly content planning, graphic posts, reels, copywriting, and scheduling across Instagram and Facebook.',
      icon: Camera,
      color: '#9e3dff',
      tag: 'ORGANIC PRESENCE',
      features: ['Monthly Content Calendar', 'Graphics & Carousel Posts', 'Captions & Hashtags', 'Monthly Summary'],
    },
    {
      num: '03',
      slug: 'performance-marketing',
      title: 'Performance Marketing',
      enquiryValue: 'Meta Ads / Performance Marketing',
      whoItsFor: 'For businesses ready to run paid campaigns with structured lead tracking.',
      desc: 'Meta Ads and Google Ads setup, ad creative production, and ongoing campaign optimization focused on enquiries.',
      icon: Target,
      color: '#c479ff',
      tag: 'PAID ADVERTISING',
      features: ['Meta & Google Campaign Setup', 'Pixel & Lead Tracking', 'Ad Creative Testing', 'Performance Reporting'],
    },
    {
      num: '04',
      slug: 'website-development',
      title: 'Website Design & Development',
      enquiryValue: 'Website Design & Development',
      whoItsFor: 'For service brands and growing companies whose current site does not convert.',
      desc: 'Custom, mobile-responsive websites and landing pages structured to explain your offer clearly and capture enquiries.',
      icon: Monitor,
      color: '#00D9FF',
      tag: 'WEB & LANDING PAGES',
      features: ['Custom Responsive UI', 'Mobile-First Speed', 'On-Page SEO Basics', 'Lead Form & WhatsApp Setup'],
    },
    {
      num: '05',
      slug: 'video-graphics',
      title: 'Creative Content',
      enquiryValue: 'Creative Content (Reels & Graphics)',
      whoItsFor: 'For teams that need high-retention reels, motion graphics, and ad visuals.',
      desc: 'Short-form video editing, campaign graphics, and static ad creatives tailored for social feeds and paid campaigns.',
      icon: Video,
      color: '#FF2D8D',
      tag: 'VIDEO & GRAPHICS',
      features: ['Reels & Short Video Edits', 'Static Ad Creatives', 'Social Banners & Collateral', 'Platform-Ready Exports'],
    },
    {
      num: '06',
      slug: 'google-business-profile',
      title: 'Google Business Profile',
      enquiryValue: 'Google Business Profile',
      whoItsFor: 'For clinics, showrooms, and local businesses relying on Google Search and Maps.',
      desc: 'Complete Google Business Profile optimization, category alignment, photo updates, and local search structure.',
      icon: Store,
      color: '#3B82F6',
      tag: 'LOCAL VISIBILITY',
      features: ['Category & Service Setup', 'Photo & Profile Optimization', 'Review Response Workflow', 'Monthly Profile Posts'],
    },
  ];

  return (
    <section
      id="services-section"
      className="relative w-full bg-[#FAFAFC] dark:bg-[#050505] text-zinc-950 dark:text-white py-20 lg:py-28 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300"
    >
      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/10 w-[500px] h-[500px] bg-[#0048ff]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/10 w-[500px] h-[500px] bg-[#c479ff]/6 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="flex flex-col items-start max-w-3xl mb-12 lg:mb-16">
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
                OUR SERVICES
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mt-6 font-display text-[36px] sm:text-[48px] lg:text-[56px] font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white"
          >
            Focused services that work{' '}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text text-transparent">
              together.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-4 text-zinc-600 dark:text-zinc-400 text-[15px] sm:text-[17px] leading-relaxed max-w-[660px]"
          >
            Start with one foundational project—like a website or brand identity—or combine ongoing content and paid ads under a monthly growth plan.
          </motion.p>
        </div>

        {/* Clean Responsive Grid (Vertical on mobile, zero hidden text behind hover) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
                className="group relative flex flex-col justify-between rounded-[24px] p-6 sm:p-8 bg-white/95 dark:bg-[#0A0A10] border border-zinc-200 dark:border-white/10 shadow-sm hover:border-zinc-300 dark:hover:border-white/20 hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-all duration-300"
              >
                <div>
                  {/* Card Top */}
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.03]"
                        style={{ color: svc.color }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-mono font-bold tracking-[0.16em] text-zinc-500">
                          {svc.num} · {svc.tag}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Title & Clear Description */}
                  <h3 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-zinc-950 dark:text-white leading-snug">
                    {svc.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {svc.desc}
                  </p>
                  <p className="mt-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-100/80 dark:bg-white/[0.04] border border-zinc-200/70 dark:border-white/5 rounded-xl px-3.5 py-2.5">
                    {svc.whoItsFor}
                  </p>

                  {/* Visible Deliverables List */}
                  <ul className="mt-5 space-y-2 border-t border-zinc-200/70 dark:border-white/10 pt-4">
                    {svc.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                        <Check className="w-3.5 h-3.5 shrink-0" style={{ color: svc.color }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Actions */}
                <div className="mt-6 pt-5 border-t border-zinc-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[#0048ff] dark:hover:text-[#c479ff] transition-colors py-1"
                  >
                    Service Details
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('service_enquiry_click', { service: svc.slug });
                      openEnquiry({ preselectedService: svc.enquiryValue, source: 'services_card' });
                    }}
                    className="px-4 py-2.5 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                  >
                    Discuss Your Project
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 lg:mt-20 flex flex-col items-center justify-center text-center">
          <span className="text-xs font-bold text-[#9e3dff] dark:text-[#c479ff] tracking-widest uppercase">
            NOT SURE WHERE TO START?
          </span>
          <p className="mt-2 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-lg">
            Tell us what you are looking to improve and we will recommend the most practical starting scope.
          </p>
          <button
            type="button"
            onClick={() => {
              trackEvent('cta_click', { location: 'services_footer', label: 'Discuss Your Project' });
              openEnquiry({ source: 'services_section' });
            }}
            className="group mt-6 relative px-7 py-4 rounded-full bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white text-sm sm:text-base font-bold inline-flex items-center gap-2.5 shadow-[0_10px_30px_rgba(0,72,255,0.3)] hover:scale-[1.02] transition-all duration-300 cursor-pointer whitespace-nowrap"
          >
            <span>Discuss Your Project</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
