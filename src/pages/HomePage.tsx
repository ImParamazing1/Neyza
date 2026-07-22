import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import HeroStats from '../components/HeroStats';
import TrustedBanner from '../components/TrustedBanner';
import BackgroundGlows from '../components/BackgroundGlows';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection';
import ProcessSection from '../components/ProcessSection';
import BlogSection from '../components/BlogSection';
import PricingSection from '../components/PricingSection';
import CtaSection from '../components/CtaSection';
import FooterSection from '../components/FooterSection';
import BackToTop from '../components/BackToTop';
import CursorGlow from '../components/CursorGlow';
import HeroSpinningText from '../components/HeroSpinningText';
import { PrimaryPremiumButton, SecondaryPremiumButton } from '../components/PremiumHeroButtons';

export default function App() {
  const avatars = [
    { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80', alt: 'Jane Doe - Marketing Lead' },
    { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80', alt: 'Alex Smith - Operations Director' },
    { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80', alt: 'Sarah Connor - Brand Strategist' },
    { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80', alt: 'Marcus Aurelius - Technology Officer' },
  ];

  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col font-sans overflow-x-hidden">
      <Helmet>
        <title>Neyza Studio | Premium Strategy, Design & Growth Agency</title>
        <meta name="description" content="From powerful branding to performance marketing, we help businesses stand out, connect deeply, and grow consistently. Partner with Neyza Studio for strategy, design, and growth." />
        <meta property="og:title" content="Neyza Studio | Premium Strategy, Design & Growth Agency" />
        <meta property="og:description" content="From powerful branding to performance marketing, we help businesses stand out, connect deeply, and grow consistently." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Neyza Studio | Premium Strategy, Design & Growth Agency" />
        <meta name="twitter:description" content="From powerful branding to performance marketing, we help businesses stand out, connect deeply, and grow consistently." />
      </Helmet>

      {/* Background neon visual ambient glows */}
      <BackgroundGlows />

      {/* Main header navigation */}
      <Header />

      {/* Hero section content area */}
      <main 
        className="relative flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 pt-24 pb-8 lg:pt-40 lg:pb-20 z-10 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://lh3.googleusercontent.com/d/1sQWKpuSWWlv1CckFd_ox4UF_9v1tRhfF")' 
        }}
      >
        {/* Responsive dark overlay - darker on mobile */}
        <div className="absolute inset-0 bg-black/80 sm:bg-black/60 md:bg-black/50 lg:bg-black/40 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto w-full flex flex-col justify-center relative z-10">
          
          {/* Main Grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
            
            {/* Left Content Column (Hero text, CTA, and social proofs) */}
            <div className="lg:col-span-12 flex flex-col text-left">
              
              {/* Animated Category / Tagline */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-block"
              >
                <span className="text-[11px] sm:text-[13px] font-bold tracking-[0.25em] bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent uppercase select-none">
                  STRATEGY. DESIGN. GROWTH.
                </span>
              </motion.div>

              {/* Main H1 Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 sm:mt-6 font-display text-[42px] sm:text-[56px] lg:text-[72px] font-extrabold tracking-[-0.03em] leading-[1.08] text-white"
              >
                We Build Brands <br />
                That Grow &amp; <br />
                <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] via-[#9e3dff] to-[#c479ff] bg-clip-text animate-aurora-text bg-[length:250%_250%] text-transparent select-none drop-shadow-[0_0_15px_rgba(158,61,255,0.15)]">
                  Create Impact.
                </span>
              </motion.h1>

              {/* Description Paragraph */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mt-3 sm:mt-6 text-zinc-400 text-[15px] sm:text-[17px] leading-relaxed w-[548px] max-w-full font-normal"
              >
                From powerful branding to performance marketing, we help businesses stand out, connect deeply, and grow consistently.
              </motion.p>

              {/* Call to Actions (CTAs) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="mt-6 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-6"
              >
                <PrimaryPremiumButton onClick={() => handleScroll('#services-section')} />
                <SecondaryPremiumButton onClick={() => handleScroll('#projects-section')} />
              </motion.div>

              {/* Premium Hero Stats */}
              <HeroStats />

            </div>

          </div>

          {/* Bottom Banner Row: Trusted Brands logos & highlighting metrics */}
          <TrustedBanner />

          {/* Spinning Text on empty right space */}
          <HeroSpinningText />
        </div>
      </main>

      {/* Ultra-premium About Us section */}
      <AboutSection />

      {/* Premium Services section */}
      <ServicesSection />

      {/* Premium Featured Projects section */}
      <ProjectsSection />

      {/* Premium Process timeline section */}
      <ProcessSection />

      {/* Premium Pricing section */}
      <PricingSection />

      {/* Premium Blog/Insights section */}
      <BlogSection />

      {/* Premium CTA section */}
      <CtaSection />

      {/* Premium Footer section */}
      <FooterSection />

      {/* Back to top floating button */}
      <BackToTop />
      
      {/* Custom Global Follow Cursor Glow */}
      <CursorGlow />
    </div>
  );
}
