import React from 'react';
import { motion } from 'motion/react';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Business-first thinking',
    body: 'Every website, campaign, and visual direction begins with clarity on how your business earns trust and generates enquiries.',
  },
  {
    number: '02',
    title: 'Creativity with purpose',
    body: 'Design and storytelling engineered to elevate positioning and distinguish your brand—never noise for its own sake.',
  },
  {
    number: '03',
    title: 'Growth that matters',
    body: 'Connected systems built for measurable commercial momentum, stronger local discovery, and higher-intent client conversations.',
  },
] as const;

export default function AboutSection() {
  return (
    <section
      id="about-section"
      className="relative w-full py-24 sm:py-32 lg:py-40 bg-[#F5F6FA] dark:bg-[#0D0D12] text-[#0B0B11] dark:text-[#F7F7FA] overflow-hidden border-t border-zinc-200 dark:border-white/[0.06] transition-colors duration-300"
    >
      {/* Controlled atmospheric accent */}
      <div className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#3047FF]/10 blur-[140px] opacity-60 dark:opacity-75" />

      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Top Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            <span className="text-[11px] font-mono font-medium uppercase tracking-[0.22em] text-[#3047FF] dark:text-[#B99CFF] mb-5">
              WHO WE ARE
            </span>

            <h2 className="font-display text-[40px] sm:text-[54px] lg:text-[66px] xl:text-[74px] font-bold tracking-[-0.03em] leading-[1.03] text-[#0B0B11] dark:text-[#F7F7FA] mb-7">
              We&apos;re more than
              <br />
              <span className="neyza-accent-serif font-normal">an agency.</span>
            </h2>

            <p className="sm:hidden text-[16px] leading-[1.65] text-[#0B0B11] dark:text-[#F7F7FA] max-w-xl mb-4">
              Websites, Meta Ads and Google profiles, built as one system that gets you found, remembered and chosen.
            </p>

            <p className="text-[17px] sm:text-[19px] leading-[1.68] text-[#4E4E5E] dark:text-[#B2B2C0] max-w-xl">
              Great businesses deserve more than visibility. They deserve to be understood, trusted and chosen. Neyza brings creativity, technology and marketing together to make that happen.
            </p>
          </motion.div>

          {/* Right Stage Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-[#070709] shadow-[0_28px_80px_rgba(0,0,0,0.22)] dark:shadow-[0_32px_90px_rgba(0,0,0,0.65)] aspect-[16/10]">
              <img
                src="/assets/aistudio/image_adf6e10e.png"
                alt="Neyza creative growth studio stage visual"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-[#3047FF]/10" />
              <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs font-mono tracking-wider uppercase text-[#F7F7FA]/85">
                <span>Creativity × Technology × Marketing</span>
                <span className="hidden sm:inline text-[#B99CFF]">New Delhi</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Wide 3-Column Editorial Strip */}
        <div className="mt-16 sm:mt-24 pt-12 sm:pt-14 border-t border-zinc-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="flex flex-col items-start text-left"
            >
              <div className="flex items-center gap-3 mb-3.5">
                <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#3047FF] dark:text-[#B99CFF]">
                  {item.number}
                </span>
                <span className="w-6 h-px bg-zinc-300 dark:bg-white/20" />
              </div>
              <h3 className="font-display text-xl sm:text-[22px] font-semibold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] mb-2.5">
                {item.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0]">
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
