import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import Header from '../components/Header';
import HeroBrandFilm from '../components/HeroBrandFilm';
import HomeAgencyIntro from '../components/HomeAgencyIntro';
import HomeSelectedWork from '../components/HomeSelectedWork';
import HomeServicesOverview from '../components/HomeServicesOverview';
import BrandStatementSection from '../components/BrandStatementSection';
import CtaSection from '../components/CtaSection';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import PremiumHeroButtons from '../components/PremiumHeroButtons';
import PageTransition from '../components/PageTransition';

const SCHEMA_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'neyza.',
  alternateName: 'Neyza Creative Growth Agency',
  url: 'https://neyza.xyz/',
  email: 'contact@neyza.xyz',
  telephone: '+91-78579-90713',
  description:
    'Independent creative growth agency in New Delhi uniting Website Development, Meta Ads, Creative Content, and Google Business Profile management.',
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

const LEGACY_HASH_REDIRECTS: Record<string, string> = {
  '#projects-section': '/work',
  '#services-section': '/services',
  '#about-section': '/about',
  '#blog-section': '/insights',
  '#pricing-section': '/services#pricing-section',
  '#faq-section': '/services#faq-section',
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const target = LEGACY_HASH_REDIRECTS[location.hash];
    if (target) {
      navigate(target, { replace: true });
    }
  }, [location.hash, navigate]);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#101010] selection:bg-[#244BFF]/15 selection:text-[#101010] relative">
      <Helmet>
        <title>neyza. | Creative Growth Agency — New Delhi</title>
        <meta
          name="description"
          content="We design websites, create content and run campaigns that help businesses get discovered and chosen."
        />
        <link rel="canonical" href="https://neyza.xyz/" />
        <link
          rel="preload"
          as="image"
          href="/assets/neyza-film-poster.webp"
          fetchPriority="high"
        />
        <link rel="preconnect" href="https://media.neyza.xyz" />
        <link rel="dns-prefetch" href="https://media.neyza.xyz" />
        <meta property="og:title" content="neyza. | Creative Growth Agency" />
        <meta
          property="og:description"
          content="We design websites, create content and run campaigns that help businesses get discovered and chosen."
        />
        <meta property="og:url" content="https://neyza.xyz/" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify(SCHEMA_JSON_LD).replace(/</g, '\\u003c')}
        </script>
      </Helmet>

      <CursorGlow />
      <Header />

      <PageTransition>
        {/* 1. Predominantly White Swiss Editorial Hero */}
        <main
          id="home-hero"
          className="relative w-full bg-[#FFFFFF] text-[#101010] pt-[92px] sm:pt-[114px] lg:pt-[124px] pb-12 sm:pb-18 lg:pb-24"
        >
          <div className="neyza-container">
            {/* Restrained Top Editorial Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pb-5 sm:pb-8 border-b border-[#DEDEDE] text-[13px] text-[#626262]">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-2 rounded-full bg-[#244BFF] shrink-0"
                />
                <span className="font-medium text-[#101010]">
                  Independent creative growth agency
                </span>
              </div>
              <span className="font-mono text-[12px] tracking-[0.04em] text-[#626262]">
                New Delhi, India
              </span>
            </div>

            {/* Oversized Display Headline */}
            <h1 className="mt-6 sm:mt-9 font-display font-semibold tracking-[-0.055em] leading-[0.98] sm:leading-[0.96] text-[#101010] text-[clamp(2.85rem,8.4vw,8.6rem)]">
              <span className="neyza-line-mask">
                <motion.span
                  initial={{ y: '100%', opacity: 0.25 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.72, ease: EASE }}
                  className="block"
                >
                  Everyone is online.
                </motion.span>
              </span>
              <span className="neyza-line-mask">
                <motion.span
                  initial={{ y: '100%', opacity: 0.25 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.78, delay: 0.08, ease: EASE }}
                  className="block"
                >
                  Few get{' '}
                  <span className="whitespace-nowrap inline-block">
                    noticed
                    {'\u2060'}
                    <span
                      aria-hidden="true"
                      className="inline-block w-[0.17em] h-[0.17em] ml-[0.04em] rounded-full bg-[#244BFF] align-baseline"
                    />
                    <span className="sr-only">.</span>
                  </span>
                </motion.span>
              </span>
            </h1>

            {/* Structured Two-Column Supporting Row */}
            <div className="mt-6 sm:mt-9 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
              <p className="lg:col-span-6 text-[16px] sm:text-[19px] leading-[1.55] text-[#626262] max-w-[540px]">
                We design websites, create content and run campaigns that help businesses get
                discovered and chosen.
              </p>

              <div className="lg:col-span-6 flex lg:justify-end">
                <PremiumHeroButtons />
              </div>
            </div>
          </div>

          {/* Original 46-second agency brand film ("Hide the logo.") */}
          <HeroBrandFilm />
        </main>

        {/* 2. Spacious White Editorial Agency Statement */}
        <HomeAgencyIntro />

        {/* 3. Selected Work Gallery (Paper White + Electric Blue Campaign Poster) */}
        <HomeSelectedWork />

        {/* 4. Dramatic Black Services Overview */}
        <HomeServicesOverview />

        {/* 5. Signature Electric-Blue Brand Moment */}
        <BrandStatementSection />

        {/* 6. Deep Black Contact & Enquiry Section */}
        <CtaSection />

        {/* 7. Footer */}
        <FooterSection />
      </PageTransition>
    </div>
  );
}
