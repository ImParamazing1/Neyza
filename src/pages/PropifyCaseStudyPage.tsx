import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import Breadcrumbs from '../components/Breadcrumbs';
import { useEnquiry } from '../context/EnquiryContext';
import { trackEvent } from '../utils/analytics';

export default function PropifyCaseStudyPage() {
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const deliverables = [
    { label: 'Landing Architecture', value: 'Full Wireframe & UI' },
    { label: 'Lead Capture', value: 'Enquiry Funnel Flow' },
    { label: 'System Output', value: 'Responsive Layout' },
  ];

  return (
    <div className="bg-[#FAFAFC] dark:bg-[#030303] min-h-screen text-zinc-950 dark:text-white overflow-hidden font-sans transition-colors duration-300">
      <Helmet>
        <title>Propify — Real Estate SaaS Website Concept | NEYZA</title>
        <meta
          name="description"
          content="Concept showcase for Propify, structured around clear property-management positioning, dashboard storytelling, and conversion-focused lead capture."
        />
        <meta property="og:title" content="Propify — Real Estate SaaS Website Concept | NEYZA" />
        <meta
          property="og:description"
          content="Concept showcase for Propify, structured around clear property-management positioning, dashboard storytelling, and conversion-focused lead capture."
        />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://neyza.xyz/work/propify" />
        <link rel="canonical" href="https://neyza.xyz/work/propify" />
      </Helmet>

      <CursorGlow />
      <Header />

      <main id="main-content" className="relative z-10 pt-28 lg:pt-36">
        {/* Hero */}
        <section className="relative w-full pb-16 lg:pb-24 px-4 sm:px-6 lg:px-12">
          <div className="max-w-5xl mx-auto flex flex-col items-start text-left">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Work', href: '/#projects-section' },
                { label: 'Propify' },
              ]}
              className="mb-8"
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap items-center gap-3 mb-5"
            >
              <span className="px-3.5 py-1.5 rounded-full border border-zinc-300 dark:border-white/15 bg-white dark:bg-white/[0.06] text-xs font-bold tracking-wider uppercase text-zinc-900 dark:text-white">
                Concept Showcase
              </span>
              <span className="px-3.5 py-1.5 rounded-full border border-[#0048ff]/30 bg-[#0048ff]/10 text-xs font-semibold tracking-wider uppercase text-[#0048ff] dark:text-[#93C5FD]">
                SaaS &amp; Landing UX
              </span>
              <span className="font-mono text-sm text-zinc-500">2025</span>
            </motion.div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-[1.03] text-zinc-950 dark:text-white">
              Propify — Real Estate SaaS Concept
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
              An in-house web and product-marketing concept showing how real estate CRM teams can simplify a technical feature set into a clear, enquiry-ready landing page.
            </p>

            {/* Clean Architectural Wireframe Card — replaces broken external image hotlink */}
            <div className="w-full mt-12 rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-[#090B12] text-white shadow-xl">
              <div className="h-10 bg-white/[0.04] border-b border-white/10 flex items-center px-4 gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                <span className="ml-3 text-[11px] font-mono text-zinc-400">
                  Propify UX Concept · Page Architecture Overview
                </span>
              </div>

              <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
                  <div className="text-xs font-mono text-[#93C5FD] uppercase tracking-wider mb-2">
                    01 · Above the Fold
                  </div>
                  <h2 className="text-base font-bold text-white mb-2">Immediate Value Framing</h2>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Clear single-sentence explanation of who the CRM serves, paired with a direct demo enquiry button without distracting UI clutter.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
                  <div className="text-xs font-mono text-[#c479ff] uppercase tracking-wider mb-2">
                    02 · Workflow Clarity
                  </div>
                  <h2 className="text-base font-bold text-white mb-2">Modular Pipeline Preview</h2>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Breaks down lead intake, follow-up reminders, and property availability into three scannable feature blocks instead of dense spreadsheets.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
                  <div className="text-xs font-mono text-[#00D9FF] uppercase tracking-wider mb-2">
                    03 · Conversion Path
                  </div>
                  <h2 className="text-base font-bold text-white mb-2">Short Demo Request Flow</h2>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Direct lead form collecting only name, team size, and contact method to reduce drop-off on mobile.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Overview & Details */}
        <section className="relative w-full py-16 lg:py-24 border-t border-zinc-200 dark:border-white/5 bg-white dark:bg-black/40">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl font-display font-bold text-zinc-950 dark:text-white">
                Concept Scope &amp; Design Decisions
              </h2>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Many SaaS tools overwhelm prospective buyers with feature lists and jargon before explaining what problem they solve day-to-day. For the Propify concept, we focused on clear hierarchy, calm spacing, and explicit CTA placement on desktop and mobile.
              </p>
              <div className="pt-2 space-y-3">
                {[
                  'Above-the-fold positioning tailored for real estate brokers and agencies.',
                  'Simplified workflow cards explaining lead capture, reminders, and handoff.',
                  'Responsive two-field demo request pattern to minimize mobile friction.',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
                    <CheckCircle2 className="w-5 h-5 text-[#0048ff] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div>
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 mb-3">
                  Services Demonstrated
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['UI Design', 'Landing Page Architecture', 'Responsive Layout'].map((service) => (
                    <span
                      key={service}
                      className="px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 mb-3">
                  Concept Deliverables
                </h3>
                <div className="space-y-3">
                  {deliverables.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between p-4 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10"
                    >
                      <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">
                        {item.label}
                      </span>
                      <span className="text-sm font-bold text-zinc-950 dark:text-white">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Direct Enquiry CTA */}
        <section className="relative w-full py-16 lg:py-20 border-t border-zinc-200 dark:border-white/5">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-zinc-950 dark:text-white">
              Planning a website or product landing page?
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400 text-base sm:text-lg">
              Tell us what your product or service does and we will outline a conversion-ready page structure.
            </p>
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { location: 'case_study_propify' });
                openEnquiry({ preselectedService: 'Website Design & Development', source: 'case_study_propify' });
              }}
              className="mt-7 inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white font-bold text-sm sm:text-base shadow-[0_10px_28px_rgba(0,72,255,0.28)] hover:opacity-95 transition-opacity cursor-pointer"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Next Project — Fixed Route to /work/chronix */}
        <Link
          to="/work/chronix"
          className="relative block w-full h-[42vh] min-h-[300px] overflow-hidden group bg-[#060914] text-white"
        >
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center p-6">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-3">
              Next Project · Concept Showcase
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6">
              Chronix — Paid Ads &amp; Showroom Concept
            </h2>
            <div className="w-12 h-12 rounded-full border border-white/25 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </div>
        </Link>
      </main>

      <FooterSection />
    </div>
  );
}
