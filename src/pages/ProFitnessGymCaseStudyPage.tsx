import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import Breadcrumbs from '../components/Breadcrumbs';
import ContactModal from '../components/ContactModal';
import ProFitnessWebsitePreview, {
  PRO_FITNESS_COVER_IMAGE,
  PRO_FITNESS_LIVE_URL,
} from '../components/ProFitnessWebsitePreview';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

const EXPERIENCE_FEATURES = [
  {
    number: '01',
    title: 'Interactive Club Walkthrough',
    description:
      'A five-stage, scroll-driven exploration that allows potential members to experience different areas of the gym before visiting.',
  },
  {
    number: '02',
    title: 'Personalised Programme Discovery',
    description:
      'An interactive three-question experience that connects fitness preferences with relevant training programmes and membership options.',
  },
  {
    number: '03',
    title: 'Membership Comparison',
    description:
      'An intuitive comparison of Core, Pro and Elite membership tiers, with different membership durations and contextual pricing enquiries.',
  },
  {
    number: '04',
    title: 'Training & Coach Discovery',
    description:
      'A structured presentation of training disciplines, facilities and coaching profiles to help visitors explore their options.',
  },
  {
    number: '05',
    title: 'Interactive Class Schedule',
    description:
      'A filterable weekly schedule that allows visitors to explore representative sessions by day, time and training category.',
  },
  {
    number: '06',
    title: 'Trial Enquiry Experience',
    description:
      'A streamlined trial request journey supported by WhatsApp enquiries, contact information and location directions.',
  },
] as const;

const GYM_ENQUIRY_MESSAGE =
  'Hi Neyza, I would like to discuss a gym website similar to the Pro Fitness experience.';
const GYM_INITIAL_SERVICES = ['Website Development'];

export default function ProFitnessGymCaseStudyPage() {
  const { scrollToTarget } = useSmoothScroll();
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState<string>(GYM_ENQUIRY_MESSAGE);

  const highlights = [
    { label: 'Industry', value: 'Fitness' },
    { label: 'Experience', value: 'Immersive' },
    { label: 'Web Development', value: 'Interactive' },
  ];

  const openGymEnquiry = (prefillMessage: string) => {
    setModalMessage(prefillMessage);
    setIsContactOpen(true);
  };

  return (
    <div className="bg-[#FAFAFC] dark:bg-[#070709] min-h-screen text-[#0B0B11] dark:text-[#F7F7FA] overflow-hidden font-sans transition-colors duration-300">
      <Helmet>
        <title>Pro Fitness Gym — Interactive Gym Website | neyza.</title>
        <meta
          name="description"
          content="Explore Neyza's fitness website concept featuring an immersive gym walkthrough, interactive membership comparison, personalised programme discovery and trial enquiries."
        />
        <link rel="canonical" href="https://neyza.xyz/work/pro-fitness-gym" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://neyza.xyz/work/pro-fitness-gym" />
        <meta property="og:site_name" content="neyza." />
        <meta property="og:title" content="Pro Fitness Gym — Interactive Gym Website | neyza." />
        <meta
          property="og:description"
          content="Explore Neyza's fitness website concept featuring an immersive gym walkthrough, interactive membership comparison, personalised programme discovery and trial enquiries."
        />
        <meta
          property="og:image"
          content="https://neyza.xyz/images/projects/pro-fitness-gym/cover.webp"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pro Fitness Gym — Interactive Gym Website | neyza." />
        <meta
          name="twitter:description"
          content="Explore Neyza's fitness website concept featuring an immersive gym walkthrough, interactive membership comparison, personalised programme discovery and trial enquiries."
        />
        <meta
          name="twitter:image"
          content="https://neyza.xyz/images/projects/pro-fitness-gym/cover.webp"
        />
      </Helmet>

      <CursorGlow />
      <Header />

      <main className="relative z-10 pt-28 lg:pt-36">
        {/* Hero Header */}
        <section className="relative w-full pb-16 lg:pb-24 px-6 lg:px-12">
          <div className="max-w-5xl mx-auto flex flex-col items-start text-left">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Work', href: '/#projects-section' },
                { label: 'Pro Fitness Gym' },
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
                STUDIO CONCEPT · DIGITAL EXPERIENCE
              </span>
              <span className="font-mono text-sm text-zinc-500">2026</span>
            </motion.div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-[1.03] text-[#0B0B11] dark:text-[#F7F7FA]">
              Pro Fitness Gym —
              <br />
              Interactive Fitness Experience
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-[#4E4E5E] dark:text-[#B2B2C0] max-w-3xl leading-relaxed">
              Bringing the gym experience beyond its walls through cinematic storytelling, interactive exploration and a membership journey designed around the visitor.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PRO_FITNESS_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#3047FF] hover:bg-[#1914CC] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(48,71,255,0.3)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] focus-visible:ring-offset-2"
              >
                <span>Experience Live Website</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => scrollToTarget('#project-details')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#14141D] hover:border-[#3047FF] dark:hover:border-[#B99CFF] px-6 py-3 text-sm font-semibold text-[#0B0B11] dark:text-[#F7F7FA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF]"
              >
                <span>Explore Project</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Featured Project Visual */}
            <a
              href={PRO_FITNESS_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Pro Fitness Gym live website in a new tab"
              className="group relative block w-full mt-12 rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 shadow-xl aspect-[16/9] bg-[#090908] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF]"
            >
              <img
                src={PRO_FITNESS_COVER_IMAGE}
                alt="Pro Fitness Gym architectural interior hero visual"
                width={2688}
                height={1520}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />
              <div className="pointer-events-none absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/65 backdrop-blur-md px-4 py-2 text-xs font-semibold text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <span>View Live Website</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </a>
          </div>
        </section>

        {/* Project Highlights & Design Focus */}
        <section
          id="project-details"
          className="relative w-full py-16 lg:py-24 border-t border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0D0D12]"
        >
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
              {highlights.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-zinc-50 dark:bg-[#14141D] border border-zinc-200 dark:border-white/10 rounded-3xl p-8 text-center"
                >
                  <div className="text-3xl sm:text-3xl lg:text-4xl font-display font-extrabold text-[#3047FF] dark:text-[#B99CFF] mb-2">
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
                Choosing a gym often begins with questions about the space, equipment, coaching and membership experience.
              </p>
              <p className="mt-4 text-base sm:text-lg text-[#4E4E5E] dark:text-[#B2B2C0] leading-relaxed">
                For Pro Fitness, we explored how a website could answer those questions before someone walks through the door.
              </p>
              <p className="mt-4 text-base sm:text-lg text-[#4E4E5E] dark:text-[#B2B2C0] leading-relaxed">
                The experience combines warm architectural imagery, bold athletic typography and an interactive club walkthrough. Visitors can explore training spaces, discover suitable programmes, compare memberships and request their first visit through one connected digital journey.
              </p>
            </div>

            {/* Interactive Experience Features — clean editorial list with subtle dividers */}
            <div className="mt-16 lg:mt-20">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-zinc-200 dark:border-white/10">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#3047FF] dark:text-[#B99CFF] mb-2">
                    Interactive Experience Features
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA]">
                    Built around how members explore a gym
                  </h2>
                </div>
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-zinc-500 dark:text-[#B2B2C0] shrink-0">
                  Studio Concept Demo
                </p>
              </div>

              <div className="divide-y divide-zinc-200 dark:divide-white/10 border-b border-zinc-200 dark:border-white/10">
                {EXPERIENCE_FEATURES.map((feature) => (
                  <div
                    key={feature.number}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 sm:py-7 items-baseline"
                  >
                    <span className="md:col-span-1 font-mono text-xs font-semibold tracking-[0.18em] text-[#3047FF] dark:text-[#B99CFF]">
                      {feature.number}
                    </span>
                    <h3 className="md:col-span-4 font-display text-lg sm:text-xl font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA]">
                      {feature.title}
                    </h3>
                    <p className="md:col-span-7 text-sm sm:text-base text-[#4E4E5E] dark:text-[#B2B2C0] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Live Interactive Website Preview */}
        <ProFitnessWebsitePreview />

        {/* Project-Specific Conversion Section */}
        <section
          aria-labelledby="fitness-cta-heading"
          className="relative w-full py-16 lg:py-24 border-t border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0D0D12]"
        >
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#14141D] p-8 sm:p-12 lg:p-14">
              <span className="block font-mono text-[11px] uppercase tracking-[0.22em] text-[#3047FF] dark:text-[#B99CFF] mb-4">
                FOR FITNESS BUSINESSES
              </span>

              <h2
                id="fitness-cta-heading"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0B0B11] dark:text-[#F7F7FA] max-w-2xl"
              >
                Your gym deserves
                <br />
                a digital experience
                <br />
                that moves people.
              </h2>

              <p className="mt-5 text-base sm:text-lg text-[#4E4E5E] dark:text-[#B2B2C0] max-w-2xl leading-relaxed">
                From showcasing your training space to helping potential members arrange their first visit, we design websites around the way your business grows.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openGymEnquiry(GYM_ENQUIRY_MESSAGE)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#3047FF] hover:bg-[#1914CC] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(48,71,255,0.28)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] focus-visible:ring-offset-2"
                >
                  <span>Build My Gym Website</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => openGymEnquiry(GYM_ENQUIRY_MESSAGE)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#1C1C28] hover:border-[#3047FF] dark:hover:border-[#B99CFF] px-6 py-3 text-sm font-semibold text-[#0B0B11] dark:text-[#F7F7FA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF]"
                >
                  <span>Discuss a Project</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Next Project */}
        <Link
          to="/work/happify"
          className="relative block w-full h-[42vh] min-h-[300px] overflow-hidden group bg-[#070709] text-white"
        >
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center p-6">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#B2B2C0] mb-3">
              Next Project
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6">
              Happify.me — Wellness Webinar Experience
            </h2>
            <div className="w-12 h-12 rounded-full border border-white/25 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </div>
        </Link>
      </main>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        initialServices={GYM_INITIAL_SERVICES}
        initialSubject="Gym Website Enquiry"
        initialMessage={modalMessage}
      />

      <FooterSection />
    </div>
  );
}
