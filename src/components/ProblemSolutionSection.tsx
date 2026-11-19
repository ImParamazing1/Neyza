import React from 'react';
import { motion } from 'motion/react';
import { Target, Lightbulb, TrendingUp, CheckCircle2 } from 'lucide-react';
import { ServiceData } from '../data/services';

export default function ProblemSolutionSection({ service }: { service: ServiceData }) {
  const pillars = [
    {
      title: 'Clear Positioning',
      desc: 'We align your messaging around what customers actually care about instead of generic agency buzzwords.',
      icon: Target,
    },
    {
      title: 'Consistent Execution',
      desc: 'Design, copy, and layout share one visual direction so your business looks reliable across every touchpoint.',
      icon: Lightbulb,
    },
    {
      title: 'Built Around Enquiries',
      desc: 'Every page and campaign is structured with straightforward calls to action via enquiry forms and WhatsApp.',
      icon: TrendingUp,
    },
    {
      title: 'Transparent Delivery',
      desc: 'Clear scope, practical turnaround schedules, and full ownership of your creative files and accounts.',
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="relative py-20 lg:py-28 bg-[#FAFAFC] dark:bg-[#050505] overflow-hidden border-b border-zinc-200/80 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Part 1: Why businesses lose enquiries */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-20 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-950 dark:text-white leading-tight mb-5">
              Why good businesses often{' '}
              <span className="text-zinc-500 font-serif italic font-normal">lose attention online</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
              Many capable businesses rely on inconsistent visuals, unclear service descriptions, or social profiles and ads that send visitors to confusing pages without a clear next step.
            </p>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              With focused {service.title.toLowerCase()}, prospects understand what you offer faster and reach out with higher confidence.
            </p>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="bg-white dark:bg-[#0B0B12] border border-zinc-200 dark:border-white/10 p-6 rounded-2xl shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0048ff] dark:text-[#93C5FD] mb-1.5">
                Common Gap
              </div>
              <p className="text-zinc-900 dark:text-white font-semibold">
                Unclear offer or fragmented visual identity across platforms
              </p>
            </div>
            <div className="bg-white dark:bg-[#0B0B12] border border-zinc-200 dark:border-white/10 p-6 rounded-2xl shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#9e3dff] dark:text-[#c479ff] mb-1.5">
                Practical Fix
              </div>
              <p className="text-zinc-900 dark:text-white font-semibold">
                Consistent messaging, clean design, and a direct enquiry flow
              </p>
            </div>
          </div>
        </div>

        {/* Part 2: How NEYZA approaches it */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-zinc-950 dark:text-white">
            How NEYZA approaches {service.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-white/95 dark:bg-white/[0.02] border border-zinc-200 dark:border-white/10 rounded-[24px] p-6 sm:p-7 shadow-sm dark:shadow-none"
            >
              <div className="w-11 h-11 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 flex items-center justify-center mb-5 text-[#9e3dff] dark:text-[#c479ff]">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white mb-2.5">{item.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
