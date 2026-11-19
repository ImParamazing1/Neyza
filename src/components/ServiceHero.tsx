import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ServiceData } from '../data/services';
import Breadcrumbs from './Breadcrumbs';
import { useEnquiry } from '../context/EnquiryContext';
import { trackEvent } from '../utils/analytics';

export default function ServiceHero({ service }: { service: ServiceData }) {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 flex flex-col justify-center overflow-hidden border-b border-zinc-200/80 dark:border-white/5 bg-[#FAFAFC] dark:bg-[#030303] transition-colors duration-300">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30 dark:opacity-20" />
        <div className="absolute top-0 right-0 w-full lg:w-[55%] h-full bg-gradient-to-l from-brand-purple/10 to-transparent blur-[120px] opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side Copy */}
          <div className="lg:col-span-7 flex flex-col text-left">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/#services-section' },
                { label: service.title },
              ]}
              className="mb-6"
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md mb-6 w-fit shadow-sm dark:shadow-none"
            >
              <service.icon className="w-4 h-4 text-[#9e3dff] dark:text-[#c479ff]" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-zinc-700 dark:text-zinc-300 uppercase">
                {service.subtitle}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold font-display tracking-tight text-zinc-950 dark:text-white leading-[1.06] mb-5"
            >
              {service.heroTitle}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              className="text-[16px] sm:text-[18px] text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed mb-4"
            >
              {service.description}
            </motion.p>

            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-8 max-w-xl">
              Best fit: {service.whoItsFor}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', { location: `service_hero_${service.slug}`, label: 'Discuss Your Project' });
                  openEnquiry({ preselectedService: service.title, source: `service_hero_${service.slug}` });
                }}
                className="h-[54px] px-7 rounded-full inline-flex items-center justify-center gap-3 text-white font-sans text-[15px] font-bold bg-gradient-to-r from-[#0048ff] to-[#9e3dff] shadow-[0_10px_28px_rgba(0,72,255,0.28)] hover:opacity-95 transition-opacity cursor-pointer"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {service.portfolio.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('portfolio-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="h-[54px] px-7 rounded-full inline-flex items-center justify-center gap-2 text-zinc-900 dark:text-white font-sans text-[15px] font-semibold bg-white/90 dark:bg-white/5 border border-zinc-200 dark:border-white/15 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>View Work Samples</span>
                </button>
              )}
            </motion.div>
          </div>

          {/* Right Side Clean Preview */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="relative w-full max-w-md aspect-[4/4.3] rounded-3xl overflow-hidden shadow-xl border border-zinc-200 dark:border-white/10 bg-zinc-900"
            >
              <img
                src={service.heroImage}
                alt={service.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-300">
                  {service.category}
                </div>
                <div className="text-lg font-display font-bold mt-1">
                  {service.title}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
