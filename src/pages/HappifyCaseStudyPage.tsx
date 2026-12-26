import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import Breadcrumbs from '../components/Breadcrumbs';
import BluePeriod from '../components/BluePeriod';
import HappifyWebsitePreview from '../components/HappifyWebsitePreview';
import { getProjectCaseStudyCover, projects } from '../data/projects';

const HAPPIFY_HERO_FALLBACK = '/images/projects/happify/happify-01-hero.webp';

export default function HappifyCaseStudyPage() {
  const happifyProject = projects.find((p) => p.id === 'happify');
  const heroSrc = happifyProject
    ? getProjectCaseStudyCover(happifyProject)
    : HAPPIFY_HERO_FALLBACK;

  const details = [
    { label: 'Services', value: 'Landing Page · Conversion Flow' },
    { label: 'Industry', value: 'Wellness' },
    { label: 'Focus', value: 'Webinar Registration' },
  ];

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#101010] overflow-hidden font-sans">
      <Helmet>
        <title>Happify.me — Wellness Webinar Experience | neyza.</title>
        <meta
          name="description"
          content="A purpose-driven wellness landing page combining mindful visual storytelling, structured content and a clear webinar registration journey."
        />
        <link rel="canonical" href="https://neyza.xyz/work/happify" />
      </Helmet>

      <Header />

      <main className="relative z-10 pt-28 sm:pt-36">
        <section className="relative w-full pb-16 lg:pb-24">
          <div className="neyza-container">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Work', href: '/work' },
                { label: 'Happify.me' },
              ]}
              className="mb-10"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end pb-12 border-b border-[#DEDEDE]">
              <div className="lg:col-span-8">
                <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-4">
                  Digital Experience · Wellness
                </span>
                <h1 className="font-display text-[clamp(44px,6vw,88px)] font-bold tracking-[-0.045em] leading-[0.94] text-[#101010]">
                  <span className="whitespace-nowrap inline-block">
                    Happify.me
                    <BluePeriod />
                  </span>
                </h1>
                <p className="mt-6 text-[18px] sm:text-[20px] text-[#626262] max-w-2xl leading-[1.55]">
                  Designing a welcoming digital experience that brings ancient wisdom into a modern interface, guiding visitors from curiosity to webinar registration.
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

            <div className="w-full mt-12 rounded-[8px] overflow-hidden border border-[#DEDEDE] aspect-[16/9] bg-[#F5F5F3]">
              <img
                src={heroSrc}
                alt="Happify.me — Wellness Webinar Experience Hero Showcase"
                width={1920}
                height={1814}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover object-top"
              />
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
                One continuous journey to registration.
              </h2>
            </div>
            <div className="lg:col-span-8 max-w-[700px] space-y-5 text-[17.5px] sm:text-[19px] text-[#2A2A2A] leading-[1.7]">
              <p>
                Happify.me needed a digital experience that could communicate the value of its wellness webinar while keeping registration simple and approachable.
              </p>
              <p>
                The design combines expressive typography, warm yellow accents, immersive photography and a structured content hierarchy. Visitors can explore the webinar, meet the instructor, discover participant experiences and reach the registration form through one continuous journey.
              </p>
            </div>
          </div>
        </section>

        <HappifyWebsitePreview />

        <Link
          to="/work/propify"
          className="relative block w-full py-24 sm:py-32 group bg-[#080808] text-[#FFFFFF] border-t border-[#292929]"
        >
          <div className="neyza-container flex flex-col sm:flex-row sm:items-end justify-between gap-8">
            <div>
              <span className="block font-mono text-[12px] tracking-[0.2em] uppercase text-[#A6A6A6] mb-3">
                Next Project
              </span>
              <h2 className="font-display text-[clamp(36px,5vw,68px)] font-bold tracking-[-0.04em] leading-none text-[#FFFFFF] group-hover:text-[#244BFF] transition-colors">
                Propify — Real Estate SaaS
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
