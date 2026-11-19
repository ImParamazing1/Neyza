import React from 'react';
import { motion } from 'motion/react';
import { Search, Compass, PenTool, LineChart } from 'lucide-react';

export default function ProcessSection() {
  const steps = [
    {
      num: '01',
      title: 'Discovery & Scope',
      desc: 'We review your business offer, current website or social channels, and enquiry goals, then confirm clear deliverables and pricing before work starts.',
      color: '#0048ff',
      icon: Search,
    },
    {
      num: '02',
      title: 'Strategy & Direction',
      desc: 'We structure your brand messaging, content angles, ad funnel, or site architecture so every channel points prospects toward one clear next step.',
      color: '#9e3dff',
      icon: Compass,
    },
    {
      num: '03',
      title: 'Design, Content & Build',
      desc: 'Our team produces your brand assets, social posts, ad creatives, or responsive website pages with scheduled review checkpoints.',
      color: '#00D9FF',
      icon: PenTool,
    },
    {
      num: '04',
      title: 'Launch & Monthly Review',
      desc: 'Once live, we track enquiries, refine campaigns and creative based on real performance, and keep monthly reporting clear.',
      color: '#c479ff',
      icon: LineChart,
    },
  ];

  return (
    <section
      id="process-section"
      className="relative w-full bg-[#FAFAFC] dark:bg-[#050505] text-zinc-950 dark:text-white py-20 lg:py-28 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header */}
        <div className="flex flex-col items-start mb-12 lg:mb-14 max-w-3xl">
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
                HOW WE WORK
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
            From enquiry to{' '}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text text-transparent">
              launch.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-4 text-zinc-600 dark:text-zinc-400 text-[15px] sm:text-[17px] leading-relaxed max-w-[620px]"
          >
            A structured four-step workflow so you always know what is being produced, when reviews happen, and what comes next.
          </motion.p>
        </div>

        {/* Responsive 4-Card Grid — Vertical stack on mobile, no horizontal swipe traps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative rounded-[24px] p-6 sm:p-7 bg-white/95 dark:bg-[#0A0A10] border border-zinc-200 dark:border-white/10 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10"
                      style={{ color: step.color }}
                    >
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <span className="font-mono text-xs font-bold tracking-widest text-zinc-500 dark:text-zinc-400">
                      STEP {step.num}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold font-display text-zinc-950 dark:text-white tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
