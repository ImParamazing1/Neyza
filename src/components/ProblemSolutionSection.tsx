import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Target, Lightbulb, TrendingUp, CheckCircle2 } from 'lucide-react';
import { ServiceData } from '../data/services';

export default function ProblemSolutionSection({ service }: { service: ServiceData }) {
  const pillars = [
    {
      title: 'Audience-First Strategy',
      desc: 'Every creative and campaign begins with deep clarity into what motivates your buyers to act.',
      icon: Target,
    },
    {
      title: 'Cohesive Design Systems',
      desc: 'Visuals, copy, and landing experiences share one unified direction that builds instant authority.',
      icon: Lightbulb,
    },
    {
      title: 'Conversion Engineered',
      desc: 'Built around clear calls to action so attention turns smoothly into qualified calls and enquiries.',
      icon: TrendingUp,
    },
    {
      title: 'Transparent Execution',
      desc: 'Predictable timelines, organized feedback, and full ownership of all creative assets and accounts.',
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="relative py-24 lg:py-32 bg-[#FAFAFC] dark:bg-[#050505] overflow-hidden border-b border-zinc-200/80 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-semibold tracking-wider text-zinc-700 dark:text-zinc-300 uppercase mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#9e3dff] dark:text-[#c479ff]" />
              <span>Why It Matters</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-950 dark:text-white leading-tight mb-6">
              Why great businesses lose{' '}
              <span className="text-zinc-500 font-serif italic font-normal">attention online</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
              Too many ambitious brands rely on disconnected visuals, generic templates, and unaligned messaging that fail to build trust in the first few seconds.
            </p>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Our {service.title.toLowerCase()} framework bridges brand craft with conversion thinking—helping customers recognize your value immediately.
            </p>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="bg-white dark:bg-[#0B0B12] border border-zinc-200 dark:border-white/10 p-6 rounded-2xl shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0048ff] dark:text-[#93C5FD] mb-1.5">
                The Friction
              </div>
              <p className="text-zinc-900 dark:text-white font-semibold">
                Fragmented branding, unclear positioning, and low visitor trust
              </p>
            </div>
            <div className="bg-white dark:bg-[#0B0B12] border border-zinc-200 dark:border-white/10 p-6 rounded-2xl shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#9e3dff] dark:text-[#c479ff] mb-1.5">
                The Neyza Standard
              </div>
              <p className="text-zinc-900 dark:text-white font-semibold">
                Unified design, clear positioning, and high-converting digital touchpoints
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-zinc-950 dark:text-white">
            How Neyza Delivers {service.title}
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
