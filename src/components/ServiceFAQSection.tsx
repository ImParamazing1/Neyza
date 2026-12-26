import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import { ServiceData } from '../data/services';
import BluePeriod from './BluePeriod';

export default function ServiceFAQSection({ service }: { service: ServiceData }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!service.faq.length) return null;

  return (
    <section className="py-20 sm:py-24 bg-[#FFFFFF] border-t border-[#DEDEDE]">
      <div className="neyza-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-4">
            FAQ
          </span>
          <h2 className="font-display text-[clamp(38px,4.5vw,60px)] font-bold tracking-[-0.04em] leading-[0.98] text-[#101010]">
            Frequently asked{' '}
            <span className="whitespace-nowrap inline-block">
              questions
              <BluePeriod />
            </span>
          </h2>
        </div>

        <div className="lg:col-span-7 border-t border-[#DEDEDE]">
          {service.faq.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `service-faq-panel-${idx}`;
            return (
              <div key={idx} className="border-b border-[#DEDEDE]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full py-6 text-left flex items-center justify-between gap-6 group cursor-pointer focus-visible:outline-none"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span className="font-display text-lg sm:text-[21px] font-semibold tracking-[-0.02em] text-[#101010] group-hover:text-[#244BFF] transition-colors">
                    {faq.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-[4px] border flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'rotate-45 border-[#244BFF] bg-[#244BFF] text-[#FFFFFF]'
                        : 'border-[#DEDEDE] text-[#626262] group-hover:border-[#101010] group-hover:text-[#101010]'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-8 text-[16px] text-[#626262] leading-[1.65]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
