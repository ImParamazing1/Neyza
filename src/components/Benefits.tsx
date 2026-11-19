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
        {/* Mobile Swipeable Benefits */}
        <div className="md:hidden">
          <MobileHorizontalScroller mobileItemWidth="w-[85vw] sm:w-[60vw]" mobileGap="gap-4">
            {service.benefits.map((benefit, idx) => (
              <div key={idx} className="flex flex-col items-start gap-4 bg-white/95 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl p-6 min-h-[160px] shadow-sm dark:shadow-none">
                <div className="w-10 h-10 rounded-full bg-[#c479ff]/15 dark:bg-[#c479ff]/20 border border-[#c479ff]/30 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-[#9e3dff] dark:text-[#c479ff]" />
                </div>
                <p className="text-zinc-700 dark:text-zinc-300 pt-1 leading-relaxed">{benefit}</p>
              </div>
            ))}
          </MobileHorizontalScroller>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-8">
          {service.benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white/95 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl p-6 flex items-start gap-4 hover:bg-zinc-50 dark:hover:bg-white/10 data-[active=true]:bg-zinc-50 dark:data-[active=true]:bg-white/10 transition-colors shadow-sm dark:shadow-none"
            >
              <div className="w-10 h-10 rounded-full bg-brand-purple/15 dark:bg-brand-purple/20 border border-brand-purple/30 flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5 text-brand-purple" />
              </div>
              <p className="text-lg text-zinc-700 dark:text-zinc-300 pt-1">{benefit}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
