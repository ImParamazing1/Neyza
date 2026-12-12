import React from 'react';
import { motion } from 'motion/react';
import serviceWebExperience from '../assets/images/service_web_experience_1796984216787.jpg';

const disciplines = [
  {
    name: 'Digital Experience',
    role: 'Website Architecture & UI Engineering',
    image: serviceWebExperience,
  },
];

export default function TeamSection() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-[#FAFAFC] dark:bg-[#070709] transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#3047FF] dark:text-[#B99CFF] mb-3">
              Creative Studio
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0B0B11] dark:text-[#F7F7FA]">
              Multidisciplinary execution from New Delhi.
            </h2>
          </div>
          {disciplines.map((item) => (
            <div key={item.name} className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10">
              <img src={item.image} alt={item.role} className="w-full h-56 object-cover" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
