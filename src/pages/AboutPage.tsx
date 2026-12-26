import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import PageTransition from '../components/PageTransition';
import ProcessSection from '../components/ProcessSection';
import SectionEnquiryCTA from '../components/SectionEnquiryCTA';
import BluePeriod from '../components/BluePeriod';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Understand the business',
    description:
      'Every website, campaign and piece of content starts with how your customers actually search, compare and decide.',
  },
  {
    number: '02',
    title: 'Make every detail count',
    description:
      'Typography, spacing, page speed and ad messaging work together—removing hesitation before someone ever clicks enquire.',
  },
  {
    number: '03',
    title: 'Learn from real behaviour',
    description:
      'We read platform data honestly, report what actually happened and refine the next iteration based on evidence rather than guesswork.',
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#101010] selection:bg-[#244BFF]/15 relative">
      <Helmet>
        <title>About | neyza. — Independent Creative Growth Agency, New Delhi</title>
        <meta
          name="description"
          content="An independent creative growth agency based in New Delhi. We work across websites, advertising and content to help businesses grow."
        />
        <link rel="canonical" href="https://neyza.xyz/about" />
        <meta property="og:title" content="About | neyza." />
        <meta
          property="og:description"
          content="An independent creative growth agency based in New Delhi. We work across websites, advertising and content to help businesses grow."
        />
        <meta property="og:url" content="https://neyza.xyz/about" />
        <meta property="og:type" content="website" />
      </Helmet>

      <CursorGlow />
      <Header />

      <PageTransition>
        <main className="pt-[108px] sm:pt-[124px] lg:pt-[136px]">
          {/* Editorial Opening */}
          <section className="neyza-container pb-12 sm:pb-16">
            <header className="max-w-[980px]">
              <h1 className="font-display font-semibold tracking-[-0.055em] leading-[0.94] text-[#101010] text-[clamp(3.1rem,7.8vw,7.75rem)]">
                Hello, we&apos;re{' '}
                <span className="whitespace-nowrap inline-block">
                  neyza
                  <BluePeriod />
                </span>
              </h1>
              <p className="mt-7 text-[18px] sm:text-[21px] leading-[1.55] text-[#626262] max-w-[660px]">
                An independent creative growth agency based in New Delhi. We work across
                websites, advertising and content to help businesses grow.
              </p>
            </header>
          </section>

          {/* Creative Brand Artwork (clearly presented as studio art direction, not office photography) */}
          <section className="neyza-container pb-20 sm:pb-28">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="overflow-hidden rounded-[8px] sm:rounded-[12px] bg-[#101010] border border-[#DEDEDE] aspect-[16/10]"
            >
              <img
                src="/assets/aistudio/image_adf6e10e.png"
                alt="Neyza creative direction concept visual"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#626262]">
              Brand visual · Creative direction concept
            </p>
          </section>

          {/* Dramatic Black Narrative Band */}
          <section className="w-full bg-[#101010] text-[#FFFFFF] py-20 sm:py-28 lg:py-36">
            <div className="neyza-container">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-16 sm:pb-24 border-b border-[#292929]">
                <div className="lg:col-span-5">
                  <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#A6A6A6]">
                    Why we work this way
                  </span>
                  <h2 className="mt-4 font-display text-[34px] sm:text-[46px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#FFFFFF] [text-wrap:balance]">
                    One connected system instead of scattered{' '}
                    <span className="whitespace-nowrap inline-block">
                      vendors
                      <BluePeriod />
                    </span>
                  </h2>
                </div>

                <div className="lg:col-span-7 space-y-6 text-[17px] sm:text-[19px] leading-[1.68] text-[#C8C8C8] max-w-[660px]">
                  <p>
                    Most growing businesses end up hiring one freelancer for a website, another
                    for social content and someone else to run ads. The messaging drifts, the
                    visual quality drops between touchpoints and enquiries fall through the gaps.
                  </p>
                  <p>
                    We built neyza. to close that gap. By keeping design, development, creative
                    direction and paid acquisition together, every click lands somewhere that
                    feels consistent, credible and ready for a real conversation.
                  </p>
                </div>
              </div>

              <div className="pt-14 sm:pt-20 grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-14">
                {PRINCIPLES.map((principle) => (
                  <motion.div
                    key={principle.number}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="pt-6 border-t border-[#292929]"
                  >
                    <span className="font-mono text-[12px] text-[#244BFF] tabular-nums">
                      {principle.number}
                    </span>
                    <h3 className="mt-4 font-display text-[24px] sm:text-[26px] font-semibold tracking-[-0.03em] leading-[1.15] text-[#FFFFFF]">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-[1.65] text-[#A6A6A6]">
                      {principle.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Existing 5-Stage Interactive Process Section */}
          <ProcessSection
            eyebrow="PROCESS"
            heading="How we"
            accentWord="work."
            subcopy="Clear phases from initial direction to live execution and ongoing refinement."
          />

          {/* Verified Studio Details Strip */}
          <section className="w-full bg-[#F5F5F3] border-t border-[#DEDEDE] py-16 sm:py-24">
            <div className="neyza-container grid grid-cols-1 md:grid-cols-3 gap-10">
              <div>
                <span className="block font-mono text-[12px] uppercase tracking-[0.12em] text-[#626262] mb-2">
                  Location
                </span>
                <p className="font-display text-[20px] font-semibold text-[#101010]">
                  Hauz Khas, New Delhi
                </p>
              </div>
              <div>
                <span className="block font-mono text-[12px] uppercase tracking-[0.12em] text-[#626262] mb-2">
                  Email
                </span>
                <a
                  href="mailto:contact@neyza.xyz"
                  className="group inline-flex items-center gap-1.5 font-display text-[20px] font-semibold text-[#101010] hover:text-[#244BFF] transition-colors"
                >
                  <span>contact@neyza.xyz</span>
                  <ArrowUpRight className="w-4 h-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
              <div>
                <span className="block font-mono text-[12px] uppercase tracking-[0.12em] text-[#626262] mb-2">
                  Phone
                </span>
                <a
                  href="tel:+917857990713"
                  className="font-display text-[20px] font-semibold text-[#101010] hover:text-[#244BFF] transition-colors tabular-nums"
                >
                  +91 78579 90713
                </a>
              </div>
            </div>
          </section>
        </main>

        <SectionEnquiryCTA
          label="Start a conversation"
          heading="Ready to build a sharper digital presence"
        />
        <FooterSection />
      </PageTransition>
    </div>
  );
}
