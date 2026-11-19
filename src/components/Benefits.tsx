import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { ServiceData } from '../data/services';

export default function Benefits({ service }: { service: ServiceData }) {
  return (
    <section className="py-20 lg:py-24 bg-[#FAFAFC] dark:bg-[#0A0A0A] border-t border-zinc-200/80 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-zinc-950 dark:text-white">
            Key Benefits
          </h2>
        </div>

        {/* Clean Responsive Grid — Stacks vertically on mobile without horizontal swipe */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {service.benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="bg-white/95 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl p-6 flex items-start gap-4 shadow-sm dark:shadow-none"
            >
              <div className="w-9 h-9 rounded-full bg-brand-purple/15 dark:bg-brand-purple/20 border border-brand-purple/30 flex items-center justify-center shrink-0">
                <Check className="w-4.5 h-4.5 text-[#9e3dff] dark:text-[#c479ff]" />
              </div>
              <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 pt-0.5 leading-relaxed">
                {benefit}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
