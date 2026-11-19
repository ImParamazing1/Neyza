import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';

const faqs = [
  {
    question: 'What types of businesses does NEYZA work with?',
    answer:
      'We work with local service businesses, clinics, retail showrooms, startups, and growing companies across India that need practical branding, social media consistency, Meta Ads management, Google Business Profile optimization, or a conversion-focused website.',
  },
  {
    question: 'Are your plans monthly retainers or one-time projects?',
    answer:
      'Both options are available. Our ₹4,999, ₹9,999, and ₹24,999 monthly plans cover ongoing content, social management, and campaign optimization with clearly separated kickoff deliverables. If you only need a one-time website build or brand identity package, we provide a fixed project quote.',
  },
  {
    question: 'Is paid ad spend included in the monthly pricing?',
    answer:
      'No. Monthly plan pricing covers strategy, ad creative production, campaign setup, and ongoing management. Your Meta or Google ad budget is paid directly through your own ad account.',
  },
  {
    question: 'What happens after I submit an enquiry?',
    answer:
      'We review your business details and goals, reply via WhatsApp or email during business hours (Mon–Sat, 10 AM–7 PM IST), and share a clear recommendation on scope, timeline, and pricing before you commit to anything.',
  },
  {
    question: 'Who owns the brand files, website, and ad accounts?',
    answer:
      'You do. Every client retains full ownership of their domain, website files, Meta/Google ad accounts, and final editable design assets.',
  },
  {
    question: 'Can we start with just one service before choosing a monthly plan?',
    answer:
      'Yes. Many businesses start with a website, brand identity refresh, or Google Business Profile setup, and then add monthly social media or Meta Ads once the foundation is live.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq-section"
      className="relative w-full py-20 lg:py-28 bg-[#FAFAFC] dark:bg-[#050505] border-t border-zinc-200 dark:border-white/5 overflow-hidden transition-colors duration-300"
    >
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#0048ff]/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#c479ff]/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-950 dark:text-white mb-4 tracking-tight">
            Frequently Asked{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0048ff] to-[#9e3dff] dark:from-white dark:to-[#c479ff]">
              Questions
            </span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Clear answers on scope, pricing, ad budgets, ownership, and how projects start.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `home-faq-panel-${index}`;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className={`group border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? 'bg-white dark:bg-white/[0.04] border-zinc-300 dark:border-white/15 shadow-sm'
                    : 'bg-white/80 dark:bg-white/[0.02] border-zinc-200 dark:border-white/[0.06] hover:border-zinc-300 dark:hover:border-white/15'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-[#0048ff] cursor-pointer"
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
                      id={panelId}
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
