import React from 'react';
import { motion } from 'motion/react';

const PILLARS = [
  {
    number: '01',
    title: 'Creativity with purpose',
    description:
      'Every headline, interface, and creative frame is shaped to make your brand distinctive and immediately credible.',
  },
  {
    number: '02',
    title: 'Connected digital solutions',
    description:
      'Websites, Meta Ads, creative content, and Google Business Profile engineered as one coordinated system.',
  },
  {
    number: '03',
    title: 'Transparent communication',
    description:
      'Clear scopes, direct conversations, full ownership of accounts, and honest reporting without jargon.',
  },
  {
    number: '04',
    title: 'Measurable business outcomes',
    description:
      'Decisions anchored in qualified enquiries, local visibility, and genuine customer trust rather than vanity numbers.',
  },
] as const;

export default function DifferentiationSection() {
  return (
    <section className="relative w-full py-24 sm:py-32 lg:py-40 bg-[#F5F6FA] dark:bg-[#0D0D12] text-[#0B0B11] dark:text-[#F7F7FA] overflow-hidden border-t border-zinc-200 dark:border-white/[0.06] transition-colors duration-300">
      {/* Subtle architectural rim glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[#8247FF]/10 blur-[150px] opacity-60" />

      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mb-14 sm:mb-18"
        >
          <span className="block text-[11px] font-mono font-medium uppercase tracking-[0.22em] text-[#3047FF] dark:text-[#B99CFF] mb-4">
            WHY NEYZA
          </span>

          <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[46px] xl:text-[50px] font-semibold tracking-[-0.025em] leading-[1.18] text-[#0B0B11] dark:text-[#F7F7FA]">
            <span className="font-normal text-[#4E4E5E] dark:text-[#9E9EB0]">
              We don&apos;t just make businesses look better.
            </span>
            <br className="hidden sm:block" />{' '}
            We help them become better positioned for{' '}
            <span className="neyza-accent-serif inline-block font-normal text-[1.08em] leading-[1.2] -mb-[0.24em]">growth.</span>
          </h2>
        </motion.div>

        {/* Four Supporting Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-zinc-200 dark:border-white/10">
          {PILLARS.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className={`pt-8 pb-6 sm:pr-7 flex flex-col items-start ${
                idx < PILLARS.length - 1
                  ? 'border-b sm:border-b-0 lg:border-r border-zinc-200 dark:border-white/10 lg:pr-8'
                  : ''
              } ${idx > 0 ? 'lg:pl-8' : ''}`}
            >
              <span className="font-mono text-xs tracking-[0.18em] text-[#3047FF] dark:text-[#B99CFF] mb-4">
                {item.number}
              </span>
              <h3 className="font-display text-xl font-semibold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] mb-2.5">
                {item.title}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
