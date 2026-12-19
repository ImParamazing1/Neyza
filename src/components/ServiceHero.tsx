import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ServiceData } from '../data/services';
import Breadcrumbs from './Breadcrumbs';
import ContactModal from './ContactModal';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

export default function ServiceHero({ service }: { service: ServiceData }) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const { scrollToTarget } = useSmoothScroll();

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 flex flex-col justify-center overflow-hidden border-b border-zinc-200/80 dark:border-white/5 bg-[#FAFAFC] dark:bg-[#070709] transition-colors duration-300">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:44px_44px] opacity-30 dark:opacity-20" />
        <div className="absolute top-0 right-0 w-full lg:w-[55%] h-full bg-gradient-to-l from-[#3047FF]/12 to-transparent blur-[120px] opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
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
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md border border-zinc-200 dark:border-white/10 bg-white/85 dark:bg-[#14141D] mb-6 w-fit"
            >
              <service.icon className="w-4 h-4" style={{ color: service.color }} />
              <span className="text-[11px] font-mono font-medium tracking-[0.2em] text-zinc-700 dark:text-[#B2B2C0] uppercase">
                {service.number} · {service.subtitle}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold font-display tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] leading-[1.05] mb-6"
            >
              {service.heroTitle}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              className="text-[16px] sm:text-[18px] text-[#4E4E5E] dark:text-[#B2B2C0] max-w-xl leading-relaxed mb-8"
            >
              {service.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="h-[52px] px-7 rounded-full inline-flex items-center justify-center gap-3 text-white font-display text-[15px] font-semibold bg-[#3047FF] hover:bg-[#1914CC] shadow-[0_12px_30px_rgba(48,71,255,0.3)] transition-colors cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {service.portfolio.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    scrollToTarget('#portfolio-section');
                  }}
                  className="h-[52px] px-7 rounded-full inline-flex items-center justify-center gap-2 text-[#0B0B11] dark:text-white font-display text-[15px] font-medium bg-white dark:bg-[#14141D] border border-zinc-200 dark:border-white/15 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>View Related Work</span>
                </button>
              )}
            </motion.div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="relative w-full max-w-md aspect-[4/4.3] rounded-3xl overflow-hidden shadow-xl border border-zinc-200 dark:border-white/10 bg-[#070709]"
            >
              <img
                src={service.heroImage}
                alt={service.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-[#070709]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#B2B2C0]">
                  {service.editorialTitle}
                </div>
                <div className="text-lg font-display font-bold mt-1">
                  {service.title}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </section>
  );
}
