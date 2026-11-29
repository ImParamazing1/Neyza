import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, Quote } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import Breadcrumbs from '../components/Breadcrumbs';
import urbanspacePreview from '../assets/images/urbanspace_web_preview_1782672134107.jpg';

export default function PropifyCaseStudyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const stats = [
    { label: 'UI Components', value: '18+' },
    { label: 'Lighthouse Performance', value: '100%' },
    { label: 'Interaction Speed', value: '0.1s' },
  ];

  return (
    <div className="bg-[#FAFAFC] dark:bg-[#030303] min-h-screen text-zinc-950 dark:text-white overflow-hidden font-sans transition-colors duration-300">
      <Helmet>
        <title>Propify — Real Estate SaaS Case Study | neyza.</title>
        <meta
          name="description"
          content="Propify SaaS marketing architecture, UI system, and high-converting real estate CRM web experience by Neyza."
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
                { label: 'Projects', href: '/#projects-section' },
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
              <span className="px-3.5 py-1.5 rounded-full border border-[#0048ff]/30 bg-[#0048ff]/10 text-xs font-semibold tracking-wider uppercase text-[#0048ff] dark:text-[#93C5FD]">
                SaaS &amp; Landing UX
              </span>
              <span className="font-mono text-sm text-zinc-500">2026</span>
            </motion.div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-[1.03] text-zinc-950 dark:text-white">
              Propify — Real Estate SaaS
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
              Designing a modern, high-converting marketing site and interactive product showcase for a real estate CRM platform.
            </p>

            <div className="w-full mt-12 rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 shadow-xl aspect-[16/9] bg-zinc-900">
              <img src={urbanspacePreview} alt="Propify SaaS Dashboard Showcase" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>

        <section className="relative w-full py-16 lg:py-24 border-t border-zinc-200 dark:border-white/5 bg-white dark:bg-black/40">
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-zinc-50 dark:bg-white/[0.02] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 text-center"
                >
                  <div className="text-4xl sm:text-5xl font-display font-extrabold text-[#0048ff] dark:text-[#c479ff] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold tracking-widest uppercase text-zinc-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-zinc-50 dark:bg-white/[0.02] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 sm:p-12 text-center">
              <Quote className="w-8 h-8 mx-auto mb-5 text-[#9e3dff] opacity-50" />
              <p className="text-xl sm:text-2xl font-display font-medium text-zinc-900 dark:text-white leading-relaxed max-w-3xl mx-auto">
                &ldquo;Propify&apos;s new landing architecture gave our product immediate credibility with enterprise real estate teams.&rdquo;
              </p>
              <div className="mt-5 text-xs font-bold tracking-widest uppercase text-zinc-500">
                — PROPIFY PRODUCT TEAM
              </div>
            </div>
          </div>
        </section>

        <Link
          to="/work/blymo"
          className="relative block w-full h-[42vh] min-h-[300px] overflow-hidden group bg-[#060914] text-white"
        >
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center p-6">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-zinc-400 mb-3">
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
