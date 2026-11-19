import React from 'react';
import { motion } from 'motion/react';
import { ServiceData } from '../data/services';
import { MagicBentoGrid } from './MagicBento';

export default function Deliverables({ service }: { service: ServiceData }) {
  return (
    <section className="py-24 bg-[#FAFAFC] dark:bg-[#030303] relative border-t border-zinc-200/80 dark:border-white/5 overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.04] dark:opacity-[0.03] blur-[100px] dark:mix-blend-screen pointer-events-none" style={{ backgroundColor: '#9e3dff' }} />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-semibold tracking-wider text-zinc-700 dark:text-zinc-300 uppercase mb-4">
              Premium Assets
            </span>
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-zinc-950 dark:text-white mb-4">
              What You Get
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Everything you need to launch and scale. Our comprehensive deliverables ensure you have every asset required for success.
            </p>
          </motion.div>
        </div>
        
        <MagicBentoGrid items={service.deliverables} color="#9e3dff" />
      </div>
    </section>
  );
}
