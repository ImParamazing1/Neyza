import { motion } from 'motion/react';

const LINES = ['Be discovered.', 'Be remembered.', 'Be chosen.'];
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Full-width electric-blue signature brand moment inspired by the neyza. blue period.
 */
export default function BrandStatementSection() {
  return (
    <section
      aria-label="Neyza brand statement"
      className="relative w-full bg-[#244BFF] text-[#FFFFFF] overflow-hidden py-24 sm:py-32 lg:py-40"
    >
      {/* Abstract monochromatic circular geometry inspired by the neyza. period */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 800"
        fill="none"
        className="pointer-events-none absolute -right-40 sm:-right-28 top-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] lg:w-[820px] lg:h-[820px] animate-spin-slow"
      >
        <circle cx="400" cy="400" r="360" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.5" />
        <circle cx="400" cy="400" r="272" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="8 14" />
        <circle cx="400" cy="400" r="184" fill="#FFFFFF" fillOpacity="0.08" />
        <circle cx="400" cy="400" r="78" fill="#FFFFFF" fillOpacity="0.92" />
      </svg>

      <div className="neyza-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9">
            <h2 className="font-display font-semibold tracking-[-0.055em] leading-[0.95] text-[clamp(3.25rem,7.8vw,7.5rem)]">
              {LINES.map((line, idx) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    initial={{ y: '100%', opacity: 0.2 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{
                      duration: 0.72,
                      delay: idx * 0.09,
                      ease: EASE,
                    }}
                    className={`block ${idx === 2 ? 'text-[#FFFFFF]' : 'text-[#FFFFFF]/92'}`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
            className="lg:col-span-3 lg:pb-3"
          >
            <p className="text-[15px] sm:text-[16px] leading-[1.6] text-white/85 max-w-[260px]">
              Design, engineering and paid acquisition aligned toward real business enquiries.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
