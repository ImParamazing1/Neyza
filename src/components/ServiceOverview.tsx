import React from 'react';
import { motion } from 'motion/react';
import { ServiceData } from '../data/services';

export default function ServiceOverview({ service }: { service: ServiceData }) {
  return (
    <section className="py-24 bg-[#FAFAFC] dark:bg-[#050505] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-zinc-950 dark:text-white mb-6">
              Overview
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {service.overview}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 relative shadow-lg dark:shadow-none"
          >
            <img src={service.overviewImage || service.heroImage} alt="Overview" className="w-full h-[400px] object-cover opacity-90 dark:opacity-80" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 dark:from-black/60 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
