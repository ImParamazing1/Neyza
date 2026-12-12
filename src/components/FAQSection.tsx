import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';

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
      className="relative w-full py-24 sm:py-32 lg:py-36 bg-[#FAFAFC] dark:bg-[#070709] text-[#0B0B11] dark:text-[#F7F7FA] border-t border-zinc-200 dark:border-white/[0.06] transition-colors duration-300"
    >
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Sticky Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <span className="block text-[11px] font-mono font-medium uppercase tracking-[0.22em] text-[#3047FF] dark:text-[#B99CFF] mb-4">
            FAQ
          </span>
          <h2 className="font-display text-[38px] sm:text-[50px] lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.06] text-[#0B0B11] dark:text-[#F7F7FA] mb-5">
            Frequently asked{' '}
            <span className="neyza-accent-serif font-normal">questions.</span>
          </h2>
          <p className="text-[15.5px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0] max-w-md">
            Straightforward answers about how we structure engagements, timelines, and working together.
          </p>
        </motion.div>

        {/* Minimal Hairline Accordion */}
        <div className="lg:col-span-7 border-t border-zinc-200 dark:border-white/10">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="border-b border-zinc-200 dark:border-white/10"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer focus:outline-none"
                >
                  <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] group-hover:text-[#3047FF] dark:group-hover:text-[#B99CFF] transition-colors">
                    {faq.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full border border-zinc-300 dark:border-white/15 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-45 border-[#3047FF] text-[#3047FF] dark:border-[#B99CFF] dark:text-[#B99CFF]' : 'text-zinc-500 dark:text-[#B2B2C0]'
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
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-[15px] sm:text-[16px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0]">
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
