import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import Header from '../components/Header';
import TrustedBanner from '../components/TrustedBanner';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection';
import ProcessSection from '../components/ProcessSection';
import DifferentiationSection from '../components/DifferentiationSection';
import PricingSection from '../components/PricingSection';
import BlogSection from '../components/BlogSection';
import FAQSection from '../components/FAQSection';
import CtaSection from '../components/CtaSection';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import PremiumHeroButtons from '../components/PremiumHeroButtons';

const SCHEMA_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'neyza.',
  alternateName: 'Neyza Creative Growth Agency',
  url: 'https://neyza.xyz/',
  email: 'contact@neyza.xyz',
  telephone: '+91-78579-90713',
  description:
    'Creative Growth Agency uniting Website Development, Meta Ads, Creative Content, and Google Business Profile management.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Hauz Khas, New Delhi',
    addressRegion: 'Delhi',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.instagram.com/neyza.xyz/',
    'https://www.linkedin.com/company/neyza/',
  ],
};

export default function HomePage() {
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: nx * 18, y: ny * 14 });
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#070709] text-[#0B0B11] dark:text-[#F7F7FA] selection:bg-[#3047FF]/25 relative transition-colors duration-300">
      <Helmet>
        <title>neyza. | Creative Growth Agency — Creativity × Technology × Marketing</title>
        <meta
          name="description"
          content="Be discovered. Be remembered. Be chosen. We connect creativity, technology and performance to build digital experiences that turn attention into opportunity."
        />
        <script type="application/ld+json">
          {JSON.stringify(SCHEMA_JSON_LD).replace(/</g, '\\u003c')}
        </script>
      </Helmet>

      <CursorGlow />
      <Header />

      {/* Cinematic Permanent-Dark Hero */}
      <main
        id="home-hero"
        onMouseMove={handleMouseMove}
        className="relative min-h-[100svh] w-full flex flex-col justify-center overflow-hidden bg-[#070709] text-[#F7F7FA]"
      >
        {/* Atmospheric Hero Portrait + 3D Orbit Artwork */}
        <div
          className="absolute inset-0 z-0 pointer-events-none transition-transform duration-500 ease-out"
          style={{
            transform: prefersReducedMotion
              ? undefined
              : `translate3d(${-pointerOffset.x * 0.45}px, ${-pointerOffset.y * 0.45}px, 0) scale(1.03)`,
          }}
        >
          <img
            src="/assets/neyza-hero-bg.png"
            alt="Neyza creative studio art direction"
            className="w-full h-full object-cover object-[72%_center] lg:object-right opacity-90"
          />
          {/* Scrim + directional atmospheric depth so editorial typography stays razor crisp */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/85 to-[#070709]/25 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-[#070709]/55" />
          <div className="absolute -bottom-24 left-12 w-[520px] h-[520px] rounded-full bg-[#3047FF]/16 blur-[140px]" />
          <div className="absolute top-16 right-[22%] w-[360px] h-[360px] rounded-full bg-[#8247FF]/14 blur-[120px]" />
          <div className="absolute inset-0 neyza-grain opacity-45" />
        </div>

        {/* Hero Typography & Actions */}
        <div className="relative z-10 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-20 sm:pt-32 sm:pb-24">
          <div className="max-w-[740px] flex flex-col items-start text-left">
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-[-0.035em] leading-[1.01] text-[#F7F7FA] text-[clamp(2.75rem,6.5vw,6.25rem)] mb-7"
            >
              Everyone is online.
              <br />
              <span className="neyza-accent-serif font-normal text-[1.06em]">Few get noticed.</span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="text-[16.5px] sm:text-[18.5px] leading-[1.65] text-[#B2B2C0] max-w-[560px] mb-9"
            >
              <span className="hidden sm:inline">
                Websites, Meta Ads and Google profiles, built as one system that gets you found, remembered and chosen.{' '}
              </span>
              <Link
                to="/work/tax-services-meta-ads"
                className="text-[#B2B2C0] underline decoration-white/25 underline-offset-4 hover:text-[#F7F7FA] hover:decoration-[#73B3FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#73B3FF] rounded-sm transition-colors tabular-nums"
              >
                One ad started 17,079 messaging conversations at ₹10.62 each.
              </Link>
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
            >
              <PremiumHeroButtons />
            </motion.div>
          </div>
        </div>
      </main>

      <TrustedBanner />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ProcessSection />
      <DifferentiationSection />
      <PricingSection />
      <BlogSection />
      <FAQSection />
      <CtaSection />
      <FooterSection />
    </div>
  );
}
