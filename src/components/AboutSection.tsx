import { motion } from 'motion/react';
import OurVisionGlassCard from './OurVisionGlassCard';
import OurMissionGlassCard from './OurMissionGlassCard';
import OurApproachGlassCard from './OurApproachGlassCard';
import OurValuesGlassCard from './OurValuesGlassCard';

export default function AboutSection() {
  return (
    <section
      id="about-section"
      className="relative w-full bg-zinc-50 dark:bg-[#030303] text-zinc-950 dark:text-white py-24 lg:py-32 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300"
    >
      {/* Background grid & ambient glows */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/10 w-[500px] h-[500px] bg-[#9e3dff]/6 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/10 w-[500px] h-[500px] bg-[#0048ff]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading Block */}
        <div className="flex flex-col items-start mb-14 max-w-3xl">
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
                ABOUT US
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-[36px] sm:text-[48px] lg:text-[56px] font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white text-left"
          >
            More Than Just
            <br className="hidden lg:block" />{' '}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent">
              An Agency.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-zinc-600 dark:text-[#A8A8B3] text-[15px] sm:text-[17px] leading-relaxed max-w-[620px] font-normal"
          >
            We partner with ambitious founders and businesses to craft distinct brand identities, digital experiences, and marketing systems built for measurable growth.
          </motion.p>
        </div>

        {/* 4 Glass Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <OurVisionGlassCard />
          <OurMissionGlassCard />
          <OurApproachGlassCard />
          <OurValuesGlassCard />
        </div>
      </div>
    </section>
  );
}
