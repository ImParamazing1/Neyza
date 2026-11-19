import React from 'react';
import { motion } from 'motion/react';
import { ServiceData } from '../data/services';

export default function ProcessTimeline({ service }: { service: ServiceData }) {
  return (
    <section className="py-20 lg:py-24 bg-[#FAFAFC] dark:bg-[#0A0A0A] border-t border-zinc-200/80 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-zinc-950 dark:text-white">
            How Delivery Works
          </h2>
        </div>

        {/* Mobile Vertical Stack */}
        <div className="md:hidden space-y-4">
          {service.process.map((step, idx) => (
            <div
              key={idx}
              className="flex flex-col bg-white/95 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl p-6 shadow-sm dark:shadow-none"
            >
              <div className="w-9 h-9 rounded-full border border-[#c479ff]/40 bg-white dark:bg-black text-[#9e3dff] dark:text-[#c479ff] font-bold flex items-center justify-center mb-3">
                {step.step}
              </div>
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white mb-1.5">{step.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Desktop Vertical Timeline */}
        <div className="hidden md:block space-y-8 relative before:absolute before:inset-0 md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-300 dark:before:via-white/20 before:to-transparent">
          {service.process.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-zinc-300 dark:border-white/20 bg-white dark:bg-black text-[#9e3dff] dark:text-[#c479ff] font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                {step.step}
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/95 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl p-6 shadow-sm dark:shadow-none">
                <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-2">{step.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
