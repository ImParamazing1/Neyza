import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import neyzaLogo3d from '../assets/images/neyza_3d_glass_logo_1782672800013.jpg';
import { useEnquiry } from '../context/EnquiryContext';
import { trackEvent } from '../utils/analytics';

export default function AboutSection() {
  const { openEnquiry } = useEnquiry();

  const commitments = [
    {
      title: 'Clear scope before kickoff',
      desc: 'Every monthly retainer or one-time build lists deliverables, timelines, and ad spend responsibilities upfront.',
    },
    {
      title: 'Connected brand, ads & web',
      desc: 'Instead of treating your logo, reels, Meta ads, and landing page as separate silos, we keep the message consistent across all four.',
    },
    {
      title: 'You keep full ownership',
      desc: 'Your ad accounts, domain, website assets, and source design files always belong to your business.',
    },
  ];

  return (
    <section
      id="about-section"
      className="relative w-full bg-zinc-50 dark:bg-[#030303] text-zinc-950 dark:text-white py-20 lg:py-28 overflow-hidden z-20 border-t border-zinc-200 dark:border-white/5 transition-colors duration-300"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/10 w-[500px] h-[500px] bg-[#9e3dff]/6 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/10 w-[500px] h-[500px] bg-[#0048ff]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 flex flex-col text-left">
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
                  ABOUT NEYZA
                </span>
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-6 font-display text-[36px] sm:text-[48px] lg:text-[54px] font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white text-left"
            >
              One creative partner for{' '}
              <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text text-transparent">
                brand and enquiry growth.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="mt-4 text-zinc-600 dark:text-zinc-400 text-[15px] sm:text-[17px] leading-relaxed max-w-[600px]"
            >
              NEYZA is a creative growth agency based in Hazaribagh, Jharkhand. We help local and growing Indian businesses present themselves clearly online through practical branding, consistent social content, targeted Meta Ads, and conversion-focused websites.
            </motion.p>

            {/* Practical Principles List */}
            <div className="mt-8 space-y-4">
              {commitments.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/90 dark:bg-[#0A0A10] border border-zinc-200 dark:border-white/10"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0048ff] dark:text-[#93C5FD] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-zinc-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', { location: 'about', label: 'Discuss Your Project' });
                  openEnquiry({ source: 'about' });
                }}
                className="group px-7 py-3.5 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-sm font-bold inline-flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                <MapPin className="w-4 h-4 text-[#9e3dff] dark:text-[#c479ff]" />
                Hazaribagh, Jharkhand · Remote across India
              </span>
            </div>
          </div>

          {/* Right Brand Visual Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-[440px] aspect-[4/4.2] rounded-[28px] overflow-hidden border border-zinc-200 dark:border-white/10 bg-zinc-950 shadow-xl"
            >
              <img
                src={neyzaLogo3d}
                alt="NEYZA Creative Growth Agency brand mark"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C4B5FD]">
                  NEYZA CREATIVE GROWTH AGENCY
                </span>
                <p className="mt-1 text-sm text-zinc-200 leading-relaxed">
                  Branding · Social Media · Meta Ads · Websites · Google Business Profile
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
