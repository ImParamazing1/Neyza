import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Mail, Phone, Clock, MapPin } from 'lucide-react';
import Lottie from 'lottie-react';
import whatsappAnimation from '../assets/whatsapp-animation.json';
import { useEnquiry } from '../context/EnquiryContext';
import { trackEvent } from '../utils/analytics';

export default function CtaSection() {
  const { openEnquiry } = useEnquiry();

  return (
    <section
      id="cta-section"
      className="relative w-full bg-zinc-50 dark:bg-[#030303] text-zinc-950 dark:text-white py-20 lg:py-28 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300"
    >
      {/* Subtle grid & ambient lighting */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none z-0" />
      <div className="absolute top-[20%] left-[25%] w-[400px] h-[400px] bg-[#c479ff]/5 rounded-full blur-[140px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Heading */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md">
              <span className="text-xs font-semibold tracking-wider text-[#9e3dff] dark:text-[#c479ff]">✦</span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-300 uppercase">
                START A CONVERSATION
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-7 font-display text-[40px] sm:text-[60px] lg:text-[72px] font-extrabold tracking-tight leading-[1.04] text-zinc-950 dark:text-white max-w-4xl"
          >
            Ready to strengthen your{' '}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text text-transparent">
              brand and enquiries?
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-5 text-zinc-600 dark:text-zinc-400 text-[15px] sm:text-[17px] leading-relaxed max-w-[600px]"
          >
            Share a few details about what you need—branding, social content, Meta ads, or a website—and we will respond with clear next steps.
          </motion.p>
        </div>

        {/* 2-Card Action Row */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Primary Enquiry Card */}
          <div className="lg:col-span-7 rounded-[28px] bg-white dark:bg-[#0B0B14] border border-zinc-200 dark:border-white/10 p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight text-zinc-950 dark:text-white">
                Send a short project brief
              </h3>
              <p className="mt-2.5 text-zinc-600 dark:text-zinc-400 text-sm sm:text-[15px] leading-relaxed max-w-md">
                Only your name and email or phone number are required. Pick your service or plan and tell us what you want to achieve.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { location: 'cta_section', label: 'Discuss Your Project' });
                openEnquiry({ source: 'cta_section' });
              }}
              className="group shrink-0 inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white text-sm sm:text-base font-bold shadow-[0_10px_28px_rgba(0,72,255,0.28)] hover:opacity-95 transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Discuss Your Project</span>
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-zinc-950 transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>

          {/* Direct WhatsApp Card */}
          <div className="lg:col-span-5 flex">
            <a
              href="https://wa.me/917857990713?text=Hi%20NEYZA%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20discuss%20my%20project."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'cta_section' })}
              className="group w-full relative rounded-[28px] bg-white dark:bg-[#0B0B14] border border-zinc-200 dark:border-white/10 p-6 sm:p-8 flex items-center justify-between gap-4 hover:border-[#25D366]/60 shadow-sm transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center overflow-hidden shrink-0">
                  <Lottie animationData={whatsappAnimation} loop={true} className="w-10 h-10" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">
                    PREFER WHATSAPP?
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-zinc-950 dark:text-white mt-0.5">
                    Message NEYZA on WhatsApp
                  </span>
                  <span className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                    +91 78579 90713 · Direct chat
                  </span>
                </div>
              </div>

              <div className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-300 group-hover:bg-[#25D366] group-hover:text-white group-hover:border-[#25D366] transition-all shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>
          </div>
        </div>

        {/* Grounded Direct Contact Details Bar (No Unverified SLA/Claims) */}
        <div className="mt-10 w-full rounded-[24px] border border-zinc-200 dark:border-white/10 bg-white/85 dark:bg-[#0B0B14]/80 p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <a href="mailto:contact@neyza.xyz" className="flex items-start gap-3.5 group">
              <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 flex items-center justify-center text-[#9e3dff] dark:text-[#c479ff] shrink-0">
                <Mail className="w-4.5 h-4.5" />
              </div>
              <div className="text-left min-w-0">
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500">Email</div>
                <div className="text-sm font-semibold text-zinc-950 dark:text-white mt-0.5 truncate group-hover:underline">
                  contact@neyza.xyz
                </div>
              </div>
            </a>

            <a href="tel:+917857990713" className="flex items-start gap-3.5 group">
              <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 flex items-center justify-center text-[#0048ff] shrink-0">
                <Phone className="w-4.5 h-4.5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500">Phone</div>
                <div className="text-sm font-semibold text-zinc-950 dark:text-white mt-0.5 group-hover:underline">
                  +91 78579 90713
                </div>
              </div>
            </a>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 flex items-center justify-center text-[#9e3dff] dark:text-[#c479ff] shrink-0">
                <Clock className="w-4.5 h-4.5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500">Business Hours</div>
                <div className="text-sm font-semibold text-zinc-950 dark:text-white mt-0.5">
                  Mon–Sat: 10 AM – 7 PM IST
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 flex items-center justify-center text-[#0048ff] shrink-0">
                <MapPin className="w-4.5 h-4.5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500">Location</div>
                <div className="text-sm font-semibold text-zinc-950 dark:text-white mt-0.5">
                  Hazaribagh, Jharkhand, India
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
