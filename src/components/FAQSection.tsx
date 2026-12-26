import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import BluePeriod from './BluePeriod';

const FAQS = [
  {
    question: 'What does Neyza do?',
    answer:
      'Neyza is a creative growth agency connecting Website Development, Meta Ads, Creative Content, and Google Business Profile management into one cohesive system so businesses look credible, earn trust, and generate consistent enquiries.',
  },
  {
    question: 'Who does Neyza work with?',
    answer:
      'We partner with ambitious founders, service businesses, SaaS teams, retail & lifestyle brands, and growing companies looking for thoughtful positioning and stronger digital conversion.',
  },
  {
    question: 'Can I choose individual services?',
    answer:
      'Yes. You can start with a dedicated focus—such as building your website, launching Meta Ads, producing creative content, or optimising your Google Business Profile—or combine multiple capabilities under a single growth plan.',
  },
  {
    question: 'How long does website development take?',
    answer:
      'A focused campaign landing page usually launches within 1 to 2 weeks, while a custom multi-page brand website typically takes 3 to 5 weeks from scoping to verified launch.',
  },
  {
    question: 'Is the Meta Ads budget included?',
    answer:
      'No. Advertising budgets are paid directly to Meta from your own ad account so spend remains 100% transparent. Our monthly fee covers strategy, campaign setup, creative alignment, and ongoing optimisation.',
  },
  {
    question: 'How do you measure performance?',
    answer:
      'We focus on business-meaningful indicators—such as enquiry volume, lead relevance, landing page engagement, Google Business Profile discovery actions, and cost efficiency across creative variations.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Submit the project enquiry form below or message us directly on WhatsApp. We review your current website and channels first, then arrange a clear, no-pressure strategy conversation.',
  },
] as const;

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq-section"
      className="relative w-full py-24 sm:py-32 lg:py-36 bg-[#FFFFFF] text-[#101010] border-t border-[#DEDEDE]"
    >
      <div className="neyza-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <span className="block font-mono text-[12px] font-medium uppercase tracking-[0.2em] text-[#244BFF] mb-4">
            FAQ
          </span>
          <h2 className="font-display text-[clamp(44px,5vw,76px)] font-bold tracking-[-0.045em] leading-[0.96] text-[#101010] mb-5">
            Frequently asked
            <br />
            <span className="whitespace-nowrap inline-block">
              questions
              <BluePeriod />
            </span>
          </h2>
          <p className="text-[17px] leading-[1.6] text-[#626262] max-w-md">
            Straightforward answers about how we structure engagements, timelines, and working together.
          </p>
        </motion.div>

        {/* Minimal Hairline Accordion */}
        <div className="lg:col-span-7 border-t border-[#DEDEDE]">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="border-b border-[#DEDEDE]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer focus-visible:outline-none focus-visible:text-[#244BFF]"
                >
                  <span className="font-display text-lg sm:text-[22px] font-semibold tracking-[-0.02em] text-[#101010] group-hover:text-[#244BFF] transition-colors">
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
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pr-8 text-[16px] sm:text-[17px] leading-[1.65] text-[#626262]">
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
