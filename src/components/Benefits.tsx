import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { ServiceData } from '../data/services';
import { MobileHorizontalScroller } from './MobileHorizontalScroller';

export default function Benefits({ service }: { service: ServiceData }) {
  return (
    <section className="py-20 sm:py-24 bg-[#FFFFFF] border-t border-[#DEDEDE]">
      <div className="neyza-container">
        <div className="mb-12">
          <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-3">
            Outcomes
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-[-0.035em] text-[#101010]">
            Key Benefits
          </h2>
        </div>

        <MobileHorizontalScroller className="md:grid md:grid-cols-2 md:gap-6" mobileGap="gap-4" mobileItemWidth="w-[84vw] sm:w-[46vw]">
          {service.benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="bg-[#F5F5F3] border border-[#DEDEDE] rounded-[8px] p-6 sm:p-8 flex items-start gap-4 h-full"
            >
              <div className="w-9 h-9 rounded-[6px] bg-[#244BFF] text-[#FFFFFF] flex items-center justify-center shrink-0">
                <Check className="w-4 h-4" strokeWidth={2.5} />
              </div>
              <p className="text-[16px] sm:text-[17px] text-[#101010] pt-1 leading-[1.6]">{benefit}</p>
            </motion.div>
          ))}
        </MobileHorizontalScroller>
      </div>
    </section>
  );
}
