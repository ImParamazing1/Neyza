import React from 'react';
import { motion } from 'motion/react';

const DISCIPLINES = [
  'Strategy',
  'Design',
  'Development',
  'Storytelling',
  'Performance',
  'Growth',
];

function OrbitSeparator() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="text-[#3047FF] dark:text-[#8247FF] shrink-0"
    >
      <path
        d="M12 2V22M3.34 7L20.66 17M20.66 7L3.34 17"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function TrustedBanner() {
  const repeated = [...DISCIPLINES, ...DISCIPLINES, ...DISCIPLINES];

  return (
    <section
      aria-label="Core disciplines"
      className="relative w-full py-5 sm:py-6 border-y border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0D12] overflow-hidden transition-colors duration-300"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white dark:from-[#0D0D12] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white dark:from-[#0D0D12] to-transparent z-10" />

      <motion.div
        className="flex w-max flex-nowrap will-change-transform"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 32,
            ease: 'linear',
          },
        }}
      >
        {[0, 1].map((trackIdx) => (
          <div key={trackIdx} className="flex items-center shrink-0">
            {repeated.map((label, idx) => {
              const isCursiveAccent = idx % 2 === 1;
              return (
                <div key={`${trackIdx}-${idx}`} className="flex items-center gap-7 sm:gap-10 pr-7 sm:pr-10">
                  <span
                    className={
                      isCursiveAccent
                        ? 'neyza-accent-serif font-normal normal-case text-[22px] sm:text-[26px] md:text-[30px] leading-none tracking-[-0.01em] pr-0.5'
                        : 'font-display text-sm sm:text-base md:text-[17px] font-semibold tracking-[0.08em] uppercase text-[#0B0B11] dark:text-[#F7F7FA]'
                    }
                  >
                    {label}
                  </span>
                  <OrbitSeparator />
                </div>
              );
            })}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
