import React from 'react';
import { motion } from 'motion/react';
import { Target, Lightbulb, TrendingUp, CheckCircle2 } from 'lucide-react';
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
    <section className="relative py-20 lg:py-28 bg-[#F5F5F3] border-y border-[#DEDEDE]">
      <div className="neyza-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16 pb-16 border-b border-[#DEDEDE]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-4">
              Why It Matters
            </span>

            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-[-0.035em] text-[#101010] leading-[1.02] mb-6">
              Why great businesses lose{' '}
              <span className="neyza-accent-serif font-normal text-[#101010]">attention</span> online
            </h2>
            <p className="text-[17px] text-[#626262] leading-[1.65] mb-4 max-w-2xl">
              Too many ambitious brands rely on disconnected visuals, generic templates, and unaligned messaging that fail to build trust in the first few seconds.
            </p>
            <p className="text-[17px] text-[#626262] leading-[1.65] max-w-2xl">
              Our {service.title.toLowerCase()} framework bridges brand craft with conversion thinking—helping customers recognize your value immediately.
            </p>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="bg-[#FFFFFF] border border-[#DEDEDE] p-6 rounded-[8px]">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#626262] mb-2">
                The Friction
              </div>
              <p className="text-[#101010] font-semibold text-[16px] leading-snug">
                Fragmented branding, unclear positioning, and low visitor trust
              </p>
            </div>
            <div className="bg-[#101010] border border-[#101010] p-6 rounded-[8px]">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#244BFF] mb-2">
                The Neyza Standard
              </div>
              <p className="text-[#FFFFFF] font-semibold text-[16px] leading-snug">
                Unified design, clear positioning, and high-converting digital touchpoints
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-2xl sm:text-4xl font-display font-bold tracking-[-0.03em] text-[#101010] mb-10">
          How Neyza Delivers {service.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="bg-[#FFFFFF] border border-[#DEDEDE] rounded-[8px] p-6 sm:p-7"
            >
              <div className="w-10 h-10 rounded-[6px] bg-[#EDF1FF] flex items-center justify-center mb-5 text-[#244BFF]">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-[#101010] mb-2">{item.title}</h3>
              <p className="text-[#626262] text-[15px] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
