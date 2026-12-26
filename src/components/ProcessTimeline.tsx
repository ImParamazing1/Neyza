import React from 'react';
import { motion } from 'motion/react';
import { ServiceData } from '../data/services';

export default function ProcessTimeline({ service }: { service: ServiceData }) {
  return (
    <section className="py-20 sm:py-24 bg-[#F5F5F3] border-t border-[#DEDEDE]">
      <div className="neyza-container">
        <div className="mb-14">
          <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-3">
            Workflow
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-[-0.035em] text-[#101010]">
            Our Process
          </h2>
        </div>

        <div className="border-t border-[#DEDEDE]">
          {service.process.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 border-b border-[#DEDEDE] items-baseline"
            >
              <span className="md:col-span-2 font-mono text-sm font-semibold text-[#244BFF] tracking-[0.14em]">
                {String(step.step).padStart(2, '0')}
              </span>
              <h3 className="md:col-span-4 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#101010]">
                {step.title}
              </h3>
              <p className="md:col-span-6 text-[16px] text-[#626262] leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
