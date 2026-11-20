import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import BackgroundGlows from '../components/BackgroundGlows';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection';
import ProcessSection from '../components/ProcessSection';
import PricingSection from '../components/PricingSection';
import FAQSection from '../components/FAQSection';
import CtaSection from '../components/CtaSection';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import { PrimaryPremiumButton, SecondaryPremiumButton } from '../components/PremiumHeroButtons';
import { useEnquiry } from '../context/EnquiryContext';
import { trackEvent } from '../utils/analytics';
import heroPortraitImg from '../assets/images/hero_bg_character_1782655606742.jpg';

export default function HomePage() {
  const { openEnquiry } = useEnquiry();

  const handleScrollToWork = () => {
    trackEvent('cta_click', { location: 'hero', target: 'projects-section' });
    const element = document.querySelector('#projects-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAFAFC] dark:bg-black text-zinc-950 dark:text-white flex flex-col font-sans overflow-x-hidden transition-colors duration-300">
      <Helmet>
        <title>NEYZA Creative Growth Agency | Branding, Social Media, Meta Ads &amp; Websites</title>
        <meta
          name="description"
          content="Branding, social media, Meta ads, and websites for businesses that want a clearer presence and more customer enquiries."
        />
        <link rel="canonical" href="https://neyza.xyz/" />
        <meta property="og:title" content="NEYZA Creative Growth Agency | Branding, Social Media, Meta Ads & Websites" />
        <meta
          property="og:description"
          content="Branding, social media, Meta ads, and websites for businesses that want a clearer presence and more customer enquiries."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://neyza.xyz/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="NEYZA Creative Growth Agency | Branding, Social Media, Meta Ads & Websites" />
        <meta
          name="twitter:description"
          content="Branding, social media, Meta ads, and websites for businesses that want a clearer presence and more customer enquiries."
        />
      </Helmet>

      {/* Ambient background grid & soft lighting */}
      <BackgroundGlows />

      {/* Main header navigation */}
      <Header />

      {/* Hero stays intentionally dark across light and dark modes */}
      <main
        id="main-content"
        style={{ colorScheme: 'dark' }}
        className="dark relative flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 z-10 bg-[#050508] dark:bg-[#050508] text-white dark:text-white border-b border-white/10 overflow-hidden"
      >
        {/* Subtle dark radial ambience */}
        <div className="absolute -top-24 -left-24 w-[520px] h-[520px] bg-[#0048ff]/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-[520px] h-[520px] bg-[#9e3dff]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Conversion Column */}
            <div className="lg:col-span-7 flex flex-col text-left">
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-block"
              >
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#A5B4FC] uppercase select-none">
                  BRANDING · SOCIAL CONTENT · META ADS · WEBSITES
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 sm:mt-5 font-display text-[36px] sm:text-[52px] lg:text-[64px] font-extrabold tracking-[-0.03em] leading-[1.08] text-white"
              >
                Build a stronger brand.
                <br />
                <span className="bg-gradient-to-r from-[#93C5FD] via-[#C4B5FD] to-[#E9D5FF] bg-clip-text text-transparent">
                  Turn attention into enquiries.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16 }}
                className="mt-5 text-[#D4D4D8] text-[16px] sm:text-[18px] leading-relaxed max-w-[560px] font-normal"
              >
                Branding, social media, Meta ads, and websites for businesses that want a clearer presence and more customer enquiries.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24 }}
                className="mt-8 sm:mt-9 flex flex-wrap items-center gap-4"
              >
                <PrimaryPremiumButton
                  label="Discuss Your Project"
                  onClick={() => {
                    trackEvent('cta_click', { location: 'hero', label: 'Discuss Your Project' });
                    openEnquiry({ source: 'hero' });
                  }}
                />
                <SecondaryPremiumButton
                  label="See Our Work"
                  onClick={handleScrollToWork}
                />
              </motion.div>

              <p className="mt-5 text-xs sm:text-sm text-zinc-400">
                Based in Hazaribagh, India · Working with businesses across India
              </p>
            </div>

            {/* Right Editorial Visual Column — cleanly separated so text stays readable on every screen */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.75, delay: 0.15 }}
                className="relative w-full max-w-[380px] lg:max-w-[440px] aspect-[4/3] sm:aspect-[4/4.4] rounded-[28px] overflow-hidden border border-white/10 bg-zinc-900/80 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
              >
                <img
                  src={heroPortraitImg}
                  alt="NEYZA Creative Growth Agency creative direction visual"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/20 pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#0B0B14]/85 backdrop-blur-md border border-white/10">
                  <div className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#C4B5FD]">
                    Structured Creative Retainers &amp; Web Builds
                  </div>
                  <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                    Clear monthly deliverables or project-based builds, scoped upfront before kickoff.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* 1. Selected Work */}
      <ProjectsSection />

      {/* 2. Services */}
      <ServicesSection />

      {/* 3. Pricing */}
      <PricingSection />

      {/* 4. Short Process */}
      <ProcessSection />

      {/* 5. Concise About */}
      <AboutSection />

      {/* 6. Buyer FAQs */}
      <FAQSection />

      {/* 7. Direct Enquiry */}
      <CtaSection />

      {/* 8. Footer */}
      <FooterSection />

      <CursorGlow />
    </div>
  );
}
