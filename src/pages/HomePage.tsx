import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import BackgroundGlows from '../components/BackgroundGlows';
import TrustedBanner from '../components/TrustedBanner';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection';
import ProcessSection from '../components/ProcessSection';
import PricingSection from '../components/PricingSection';
import BlogSection from '../components/BlogSection';
import FAQSection from '../components/FAQSection';
import CtaSection from '../components/CtaSection';
import FooterSection from '../components/FooterSection';
import HeroStats from '../components/HeroStats';
import StatsColumn from '../components/StatsColumn';
import HeroSpinningText from '../components/HeroSpinningText';
import CursorGlow from '../components/CursorGlow';
import { PrimaryPremiumButton, SecondaryPremiumButton } from '../components/PremiumHeroButtons';
import heroBgImg from '../assets/images/hero_bg_character_1782655606742.jpg';

export default function HomePage() {
  const handleScrollToServices = () => {
    const element = document.querySelector('#services-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollToWork = () => {
    const element = document.querySelector('#projects-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAFAFC] dark:bg-black text-zinc-950 dark:text-white flex flex-col font-sans overflow-x-hidden transition-colors duration-300">
      <Helmet>
        <title>Neyza - Creative Growth Agency</title>
        <meta
          name="description"
          content="High performance creative agency for branding, social media management, Meta ads, and web development."
        />
      </Helmet>

      {/* Ambient background grid & soft lighting */}
      <BackgroundGlows />

      {/* Main header navigation */}
      <Header />

      {/* Hero Section — intentionally dark in both light and dark modes */}
      <main
        style={{ colorScheme: 'dark' }}
        className="dark relative min-h-[100svh] flex flex-col justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 z-10 bg-[#050508] text-white overflow-hidden"
      >
        {/* Background Portrait & Dark Overlays */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <img
            src={heroBgImg}
            alt="Neyza Creative Direction"
            className="w-full h-full object-cover object-top opacity-35 sm:opacity-45 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050508] via-[#050508]/85 to-[#050508]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/70" />
          <div className="absolute -top-24 -left-24 w-[520px] h-[520px] bg-[#0048ff]/15 rounded-full blur-[140px]" />
          <div className="absolute -bottom-24 right-0 w-[520px] h-[520px] bg-[#9e3dff]/15 rounded-full blur-[140px]" />
        </div>

        <HeroSpinningText />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-8 flex flex-col text-left">
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md"
              >
                <span className="text-xs font-semibold tracking-wider text-[#c479ff]">✦</span>
                <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-300 uppercase">
                  CREATIVE GROWTH AGENCY
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 font-display text-[42px] sm:text-[62px] lg:text-[78px] font-extrabold tracking-tight leading-[1.03] text-white"
              >
                We Build Brands
                <br />
                <span className="bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent">
                  That Stand Out.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-6 text-zinc-300 text-[16px] sm:text-[18px] leading-relaxed max-w-[560px] font-normal"
              >
                We combine brand identity, high-converting websites, social media systems, and performance marketing to help ambitious businesses scale faster.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <PrimaryPremiumButton label="Let's Grow Together" onClick={handleScrollToServices} />
                <SecondaryPremiumButton label="Explore Our Work" onClick={handleScrollToWork} />
              </motion.div>

              <HeroStats />
            </div>

            {/* Right Stats Card Column */}
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <StatsColumn />
            </div>
          </div>

          <TrustedBanner />
        </div>
      </main>

      {/* Sections in original order */}
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ProcessSection />
      <PricingSection />
      <BlogSection />
      <FAQSection />
      <CtaSection />
      <FooterSection />

      <CursorGlow />
    </div>
  );
}
