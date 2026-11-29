import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';

const faqs = [
  {
    question: 'What services does NEYZA offer?',
    answer:
      'We specialize in complete brand identity systems, high-converting website design & development, social media management, Meta & Google Ads performance marketing, video editing, and Google Business Profile optimization.',
  },
  {
    question: 'How long does it take to build a brand or website?',
    answer:
      'A complete brand identity system typically takes 2–3 weeks. Custom high-converting websites are delivered in 3–5 weeks depending on complexity and integrations.',
  },
  {
    question: 'Are there long-term contracts?',
    answer:
      'No. All our monthly growth retainers operate month-to-month with transparent deliverables and full ownership of your brand assets and ad accounts.',
  },
  {
    question: 'Do you work with businesses outside India?',
    answer:
      'Yes! While we are based in India, we partner with ambitious startups, local service brands, and e-commerce companies globally.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Click "Let’s Talk" or message us on WhatsApp to share your goals. We will review your current presence and propose the best growth plan for your stage.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq-section"
      className="relative w-full py-24 lg:py-32 bg-[#FAFAFC] dark:bg-[#050505] border-t border-zinc-200 dark:border-white/5 overflow-hidden transition-colors duration-300"
    >
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#0048ff]/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#c479ff]/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-950 dark:text-white mb-4 tracking-tight">
            Frequently Asked{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0048ff] to-[#9e3dff] dark:from-white dark:to-[#c479ff]">
              Questions
            </span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Everything you need to know about our creative process, timelines, and pricing.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`group border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? 'bg-white dark:bg-white/[0.04] border-zinc-300 dark:border-white/15 shadow-sm'
                    : 'bg-white/80 dark:bg-white/[0.02] border-zinc-200 dark:border-white/[0.06] hover:border-zinc-300 dark:hover:border-white/15'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span
                    className={`text-sm sm:text-base font-semibold tracking-tight transition-colors ${
                      isOpen
                        ? 'text-zinc-950 dark:text-white'
                        : 'text-zinc-800 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white'
                    }`}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#0048ff] dark:bg-[#c479ff] text-white rotate-45'
                        : 'bg-zinc-100 dark:bg-white/5 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-5 pb-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
