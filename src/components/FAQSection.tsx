import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';

const faqs = [
  {
    question: "What services do you provide?",
    answer: "We offer a comprehensive suite of digital services including UI/UX design, custom web development, brand identity creation, 3D animations, and strategic growth consulting. Our goal is to provide end-to-end solutions that elevate your brand and drive measurable results."
  },
  {
    question: "How do you approach a new project?",
    answer: "Our process begins with a deep dive into your brand's vision and goals. We move through structured phases: Discovery & Strategy, Design & Prototyping, Development, and finally, Testing & Launch. This ensures alignment and quality at every step."
  },
  {
    question: "What is the typical timeline for a project?",
    answer: "Project timelines vary depending on scope and complexity. A standard website redesign might take 4-6 weeks, while a full-scale web application or comprehensive branding project can take 8-12 weeks. We establish clear milestones during the discovery phase."
  },
  {
    question: "Do you work with clients internationally?",
    answer: "Absolutely. We are a digital-first agency and have successfully collaborated with clients across the globe. Our communication and project management processes are optimized for asynchronous work and varying time zones."
  },
  {
    question: "What is your pricing structure?",
    answer: "We offer customized pricing based on the specific needs and scope of your project. We typically work on a project-based fee, but also offer retainer agreements for ongoing support, marketing, and continuous development."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full py-24 lg:py-32 bg-zinc-50 dark:bg-[#030303] border-t border-zinc-200 dark:border-white/5 overflow-hidden transition-colors duration-300">
      {/* Background subtleties & Premium Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#0048ff]/10 rounded-full blur-[150px] pointer-events-none dark:mix-blend-screen" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#c479ff]/10 rounded-full blur-[150px] pointer-events-none dark:mix-blend-screen" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] bg-[radial-gradient(ellipse_at_center,rgba(0,72,255,0.03)_0%,rgba(0,0,0,0)_80%)] pointer-events-none" />
      
      <div className="max-w-3xl mx-auto px-6 sm:px-12 relative z-10">
        <div className="text-center mb-16 lg:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-display font-bold text-zinc-950 dark:text-white mb-4 tracking-tight"
          >
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-950 to-[#9e3dff] dark:from-white dark:to-[#c479ff]">Questions</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-600 dark:text-zinc-400 font-light text-sm lg:text-base max-w-xl mx-auto"
          >
            Everything you need to know about our process, services, and how we work with our partners.
          </motion.p>
        </div>

        <div className="flex flex-col gap-2">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`group border rounded-2xl overflow-hidden transition-all duration-500 backdrop-blur-md ${
                  isOpen 
                    ? "bg-white dark:bg-white/[0.04] border-zinc-300 dark:border-white/10 shadow-[0_8px_30px_rgba(15,23,42,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)]" 
                    : "bg-white/70 dark:bg-white/[0.01] border-zinc-200/80 dark:border-white/[0.03] hover:border-zinc-300 dark:hover:border-white/10 hover:bg-white dark:hover:bg-white/[0.02]"
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className={`text-sm lg:text-[15px] font-semibold tracking-tight transition-colors duration-300 ${isOpen ? "text-zinc-950 dark:text-white" : "text-zinc-700 group-hover:text-zinc-950 dark:text-zinc-400 dark:group-hover:text-white"}`}>
                    {faq.question}
                  </span>
                  <div className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-500 ${isOpen ? "bg-[#9e3dff] dark:bg-[#c479ff] text-white rotate-45" : "bg-zinc-100 dark:bg-white/5 text-zinc-500 group-hover:bg-zinc-200 group-hover:text-zinc-950 dark:group-hover:bg-white/10 dark:group-hover:text-white"}`}>
                    <Plus className="w-3.5 h-3.5" />
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-5 pb-5 text-[13px] lg:text-sm font-light leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-2xl">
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
