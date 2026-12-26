import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import Breadcrumbs from '../components/Breadcrumbs';
import BluePeriod from '../components/BluePeriod';
import PropifyWebsitePreview from '../components/PropifyWebsitePreview';
import propifyShowcase from '../assets/images/work_propify_showcase_1796984218429.jpg';
import { getProjectCaseStudyCover, projects } from '../data/projects';

export default function PropifyCaseStudyPage() {
  const propifyProject = projects.find((p) => p.id === 'propify');
  const heroSrc = propifyProject ? getProjectCaseStudyCover(propifyProject) : propifyShowcase;
  const mobileSrc = propifyProject?.mobileCover;

  const details = [
    { label: 'Services', value: 'SaaS UI · Web Architecture' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'Selected Client Work' },
  ];

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#101010] overflow-hidden font-sans">
      <Helmet>
        <title>Propify — Real Estate SaaS Case Study | neyza.</title>
        <meta
          name="description"
          content="Propify SaaS marketing architecture, UI system, and real estate CRM web experience crafted by Neyza."
        />
        <link rel="canonical" href="https://neyza.xyz/work/propify" />
      </Helmet>

      <Header />

      <main className="relative z-10 pt-28 sm:pt-36">
        {/* Two-column Swiss editorial intro */}
        <section className="relative w-full pb-16 lg:pb-24">
          <div className="neyza-container">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Work', href: '/work' },
                { label: 'Propify' },
              ]}
              className="mb-10"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end pb-12 border-b border-[#DEDEDE]">
              <div className="lg:col-span-8">
                <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-4">
                  Digital Experience · Real Estate SaaS
                </span>
                <h1 className="font-display text-[clamp(44px,6vw,88px)] font-bold tracking-[-0.045em] leading-[0.94] text-[#101010]">
                  <span className="whitespace-nowrap inline-block">
                    Propify
                    <BluePeriod />
                  </span>
                </h1>
                <p className="mt-6 text-[18px] sm:text-[20px] text-[#626262] max-w-2xl leading-[1.55]">
                  Designing a modern marketing website architecture and interactive product presentation for a real estate CRM platform.
                </p>
              </div>

              <dl className="lg:col-span-4 grid grid-cols-1 gap-5 lg:pl-8 lg:border-l border-[#DEDEDE]">
                {details.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#626262] mb-1">
                      {item.label}
                    </dt>
                    <dd className="text-[15.5px] font-semibold text-[#101010]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="w-full mt-12 rounded-[8px] overflow-hidden border border-[#DEDEDE] aspect-[16/10] sm:aspect-[16/9] bg-[#F4F3EE]">
              <picture className="block w-full h-full">
                {mobileSrc && (
                  <source media="(max-width: 639px)" srcSet={mobileSrc} />
                )}
                <img
                  src={heroSrc}
                  alt="Propify — real estate SaaS platform cover artwork"
                  className="block w-full h-full object-cover object-center"
                />
              </picture>
            </div>
          </div>
        </section>

        <section className="relative w-full py-16 lg:py-24 border-t border-[#DEDEDE] bg-[#F5F5F3]">
          <div className="neyza-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-3">
                Design Focus
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#101010]">
                Clarity over crowded feature lists.
              </h2>
            </div>
            <div className="lg:col-span-8 max-w-[700px]">
              <p className="text-[17.5px] sm:text-[19px] text-[#2A2A2A] leading-[1.7]">
                Real estate software often loses prospective buyers inside crowded feature lists. We structured modular interface previews, scannable capability blocks, and direct demo request touchpoints so decision-makers understand Propify&apos;s workflow immediately.
              </p>
              <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-[#DEDEDE]">
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#101010]">SaaS UI</div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#626262] mt-1">Product Focus</div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#101010]">Modular</div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#626262] mt-1">Architecture</div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#101010]">Responsive</div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#626262] mt-1">Experience</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <PropifyWebsitePreview />

        <Link
          to="/work/blymo"
          className="relative block w-full py-24 sm:py-32 group bg-[#080808] text-[#FFFFFF] border-t border-[#292929]"
        >
          <div className="neyza-container flex flex-col sm:flex-row sm:items-end justify-between gap-8">
            <div>
              <span className="block font-mono text-[12px] tracking-[0.2em] uppercase text-[#A6A6A6] mb-3">
                Next Project
              </span>
              <h2 className="font-display text-[clamp(36px,5vw,68px)] font-bold tracking-[-0.04em] leading-none text-[#FFFFFF] group-hover:text-[#244BFF] transition-colors">
                Web3 Consultancy Pitch Deck
              </h2>
            </div>
            <div className="w-12 h-12 rounded-[6px] border border-[#292929] flex items-center justify-center text-[#FFFFFF] group-hover:bg-[#244BFF] group-hover:border-[#244BFF] transition-colors shrink-0">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
        </Link>
      </main>

      <FooterSection />
    </div>
  );
}
