import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Lottie from 'lottie-react';
import whatsappAnimation from '../assets/whatsapp-animation.json';
import ContactModal from './ContactModal';

export default function CtaSection() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <section
      id="cta-section"
      className="relative w-full bg-zinc-50 dark:bg-[#030303] text-zinc-950 dark:text-white py-24 lg:py-32 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none z-0" />
      <div className="absolute top-[20%] left-[25%] w-[400px] h-[400px] bg-[#c479ff]/5 rounded-full blur-[140px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md">
              <span className="text-xs font-semibold tracking-wider text-[#9e3dff] dark:text-[#c479ff]">✦</span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-300 uppercase">
                READY TO GROW?
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-7 font-display text-[40px] sm:text-[60px] lg:text-[72px] font-extrabold tracking-tight leading-[1.04] text-zinc-950 dark:text-white max-w-4xl"
          >
            Let&apos;s Build Something{' '}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent">
              Extraordinary.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 text-zinc-600 dark:text-[#A8A8B3] text-[15px] sm:text-[17px] leading-relaxed max-w-[600px]"
          >
            Partner with NEYZA to elevate your brand identity, launch high-converting websites, and scale with data-driven Meta Ads.
          </motion.p>
        </div>

        <div className="mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-[28px] bg-white dark:bg-[#0B0B14] border border-zinc-200 dark:border-white/10 p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight text-zinc-950 dark:text-white">
                Start Your Project
              </h3>
              <p className="mt-2.5 text-zinc-600 dark:text-zinc-400 text-sm sm:text-[15px] leading-relaxed max-w-md">
                Share your goals and we will map out a clear strategy, timeline, and custom growth proposal.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsContactOpen(true)}
              className="group shrink-0 inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white text-sm sm:text-base font-bold shadow-[0_10px_28px_rgba(0,72,255,0.28)] hover:opacity-95 transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Book a Free Call</span>
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-zinc-950 transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>

          <div className="lg:col-span-5 flex">
            <a
              href="https://wa.me/917857990713?text=Hi%20NEYZA%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full relative rounded-[28px] bg-white dark:bg-[#0B0B14] border border-zinc-200 dark:border-white/10 p-6 sm:p-8 flex items-center justify-between gap-4 hover:border-[#25D366]/60 shadow-sm transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center overflow-hidden shrink-0">
                  <Lottie animationData={whatsappAnimation} loop={true} className="w-10 h-10" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">
                    INSTANT WHATSAPP CHAT
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-zinc-950 dark:text-white mt-0.5">
                    Chat on WhatsApp
                  </span>
                  <span className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                    +91 78579 90713
                  </span>
                </div>
              </div>

              <div className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-300 group-hover:bg-[#25D366] group-hover:text-white group-hover:border-[#25D366] transition-all shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>
          </div>
        </div>
      </div>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </section>
  );
}
