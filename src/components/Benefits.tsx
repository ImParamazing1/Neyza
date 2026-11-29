import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { ServiceData } from '../data/services';
import { MobileHorizontalScroller } from './MobileHorizontalScroller';

export default function Benefits({ service }: { service: ServiceData }) {
  return (
    <section className="py-24 bg-[#FAFAFC] dark:bg-[#0A0A0A] border-t border-zinc-200/80 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-zinc-950 dark:text-white">
            Key Benefits
          </h2>
        </div>

        <MobileHorizontalScroller className="md:grid md:grid-cols-2 md:gap-8" mobileGap="gap-4" mobileItemWidth="w-[82vw] sm:w-[45vw]">
          {service.benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white/95 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl p-6 sm:p-8 flex items-start gap-4 h-full shadow-sm dark:shadow-none"
            >
              <div className="w-10 h-10 rounded-full bg-[#9e3dff]/15 dark:bg-[#9e3dff]/20 border border-[#9e3dff]/30 flex items-center justify-center shrink-0">
                <Check className="w-5 h-5 text-[#9e3dff] dark:text-[#c479ff]" />
              </div>
              <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 pt-1 leading-relaxed">{benefit}</p>
            </motion.div>
          ))}
        </MobileHorizontalScroller>
      </div>
    </section>
  );
}
