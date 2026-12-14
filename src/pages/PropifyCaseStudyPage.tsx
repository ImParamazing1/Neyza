import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import Breadcrumbs from '../components/Breadcrumbs';
import PropifyWebsitePreview from '../components/PropifyWebsitePreview';
import propifyShowcase from '../assets/images/work_propify_showcase_1796984218429.jpg';

export default function PropifyCaseStudyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const stats = [
    { label: 'Product Focus', value: 'SaaS UI' },
    { label: 'Architecture', value: 'Modular' },
    { label: 'Experience', value: 'Responsive' },
  ];

  return (
    <div className="bg-[#FAFAFC] dark:bg-[#070709] min-h-screen text-[#0B0B11] dark:text-[#F7F7FA] overflow-hidden font-sans transition-colors duration-300">
      <Helmet>
        <title>Propify — Real Estate SaaS Case Study | neyza.</title>
        <meta
          name="description"
          content="Propify SaaS marketing architecture, UI system, and real estate CRM web experience crafted by Neyza."
        />
      </Helmet>

      <CursorGlow />
      <Header />

      <main className="relative z-10 pt-28 lg:pt-36">
        <section className="relative w-full pb-16 lg:pb-24 px-6 lg:px-12">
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
              <span className="px-3.5 py-1.5 rounded-full border border-[#3047FF]/30 bg-[#3047FF]/10 text-xs font-semibold tracking-wider uppercase text-[#3047FF] dark:text-[#B99CFF]">
                Selected Client Work · Digital Experience
              </span>
              <span className="font-mono text-sm text-zinc-500">2026</span>
            </motion.div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-[1.03] text-[#0B0B11] dark:text-[#F7F7FA]">
              Propify — Real Estate SaaS
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-[#4E4E5E] dark:text-[#B2B2C0] max-w-3xl leading-relaxed">
              Designing a modern marketing website architecture and interactive product presentation for a real estate CRM platform.
            </p>

            <div className="w-full mt-12 rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 shadow-xl aspect-[16/9] bg-[#0D0D12]">
              <img src={propifyShowcase} alt="Propify SaaS Digital Experience Showcase" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>

        <section className="relative w-full py-16 lg:py-24 border-t border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0D0D12]">
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-zinc-50 dark:bg-[#14141D] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 text-center"
                >
                  <div className="text-3xl sm:text-4xl font-display font-extrabold text-[#3047FF] dark:text-[#B99CFF] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold tracking-widest uppercase text-zinc-500 dark:text-[#B2B2C0]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-zinc-50 dark:bg-[#14141D] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 sm:p-12">
              <h2 className="text-2xl font-display font-bold mb-4 text-[#0B0B11] dark:text-[#F7F7FA]">
                Design Focus
              </h2>
              <p className="text-base sm:text-lg text-[#4E4E5E] dark:text-[#B2B2C0] leading-relaxed">
                Real estate software often loses prospective buyers inside crowded feature lists. We structured modular interface previews, scannable capability blocks, and direct demo request touchpoints so decision-makers understand Propify&apos;s workflow immediately.
              </p>
            </div>
          </div>
        </section>

        <PropifyWebsitePreview />

        <Link
          to="/work/blymo"
          className="relative block w-full h-[42vh] min-h-[300px] overflow-hidden group bg-[#070709] text-white"
        >
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center p-6">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#B2B2C0] mb-3">
              Next Project
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6">
              Web3 Consultancy Pitch Deck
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
