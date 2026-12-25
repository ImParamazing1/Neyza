import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import Breadcrumbs from '../components/Breadcrumbs';
import HappifyWebsitePreview from '../components/HappifyWebsitePreview';

const HAPPIFY_HERO_IMAGE = '/images/projects/happify/happify-01-hero.webp';

export default function HappifyCaseStudyPage() {
  const stats = [
    { label: 'Industry', value: 'Wellness' },
    { label: 'Experience', value: 'Landing Page' },
    { label: 'Design Focus', value: 'Registration' },
  ];

  return (
    <div className="bg-[#FAFAFC] dark:bg-[#070709] min-h-screen text-[#0B0B11] dark:text-[#F7F7FA] overflow-hidden font-sans transition-colors duration-300">
      <Helmet>
        <title>Happify.me — Wellness Webinar Experience | neyza.</title>
        <meta
          name="description"
          content="A purpose-driven wellness landing page combining mindful visual storytelling, structured content and a clear webinar registration journey."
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
                { label: 'Happify.me' },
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
                DIGITAL EXPERIENCE · WELLNESS
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-[1.03] text-[#0B0B11] dark:text-[#F7F7FA]">
              Happify.me — Wellness Webinar Experience
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-[#4E4E5E] dark:text-[#B2B2C0] max-w-3xl leading-relaxed">
              Designing a welcoming digital experience that brings ancient wisdom into a modern interface, guiding visitors from curiosity to webinar registration.
            </p>

            <div className="w-full mt-12 rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 shadow-xl aspect-[16/9] bg-[#0D0D12]">
              <img
                src={HAPPIFY_HERO_IMAGE}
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

        <section className="relative w-full py-16 lg:py-24 border-t border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0D0D12]">
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-zinc-50 dark:bg-[#14141D] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 text-center"
                >
                  <div className="text-2xl sm:text-2xl md:text-3xl lg:text-[34px] font-display font-extrabold text-[#3047FF] dark:text-[#B99CFF] mb-2 leading-tight">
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
                Happify.me needed a digital experience that could communicate the value of its wellness webinar while keeping registration simple and approachable.
              </p>
              <p className="mt-4 text-base sm:text-lg text-[#4E4E5E] dark:text-[#B2B2C0] leading-relaxed">
                The design combines expressive typography, warm yellow accents, immersive photography and a structured content hierarchy. Visitors can explore the webinar, meet the instructor, discover participant experiences and reach the registration form through one continuous journey.
              </p>
            </div>
          </div>
        </section>

        <HappifyWebsitePreview />

        <Link
          to="/work/propify"
          className="relative block w-full h-[42vh] min-h-[300px] overflow-hidden group bg-[#070709] text-white"
        >
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center p-6">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#B2B2C0] mb-3">
              Next Project
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6">
              Propify — Real Estate SaaS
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
