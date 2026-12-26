import React from 'react';
import { motion } from 'motion/react';
import { ServiceData } from '../data/services';

export default function Deliverables({ service }: { service: ServiceData }) {
  return (
    <section className="py-20 sm:py-24 bg-[#101010] text-[#FFFFFF] border-t border-[#292929]">
      <div className="neyza-container">
        <div className="mb-14 max-w-2xl">
          <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#A6A6A6] mb-3">
            Deliverables
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-[-0.035em] text-[#FFFFFF] mb-4">
            What you get
          </h2>
          <p className="text-[#B8B8B8] text-[17px] leading-relaxed">
            Everything required to launch and grow with clarity. Every deliverable is built as part of one cohesive system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#292929] border border-[#292929]">
          {service.deliverables.map((item, idx) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="bg-[#101010] p-7 sm:p-8 flex flex-col gap-3"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#244BFF]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#FFFFFF]">
                {item}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
