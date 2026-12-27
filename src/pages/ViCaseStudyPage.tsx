import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import Breadcrumbs from '../components/Breadcrumbs';
import BluePeriod from '../components/BluePeriod';
import ContactModal from '../components/ContactModal';
import ViEditorialCover from '../components/ViEditorialCover';
import LiveWebsitePreview from '../components/LiveWebsitePreview';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';
import {
  VI_ASSETS_SUPPLIED,
  VI_COVER_PATH,
  VI_LIVE_URL,
  getProjectCaseStudyCover,
  projects,
} from '../data/projects';

const EXPERIENCE_FEATURES = [
  {
    number: '01',
    title: 'Editorial Art Direction',
    description:
      'Oversized typography, sculptural imagery and a warm neutral palette establish a distinctive visual identity, with subtle orange accents guiding attention.',
  },
  {
    number: '02',
    title: 'Interactive Project Archive',
    description:
      "Visitors can switch between a visual gallery and a structured project index, choosing how they explore the studio's collection of work.",
  },
  {
    number: '03',
    title: 'Individual Brand Experiences',
    description:
      'Three self-initiated projects explore technical fashion, architecture and contemporary skincare, each with its own visual language and design rationale.',
  },
  {
    number: '04',
    title: 'Creative Process Exploration',
    description:
      'An interactive five-stage journey follows the Serein skincare concept from initial observations and visual research through refinement and final delivery.',
  },
  {
    number: '05',
    title: 'Capabilities & Editorial Journal',
    description:
      'Expandable service descriptions connect creative disciplines with relevant projects, while the journal explores typography, identity and digital design.',
  },
  {
    number: '06',
    title: 'Contextual Enquiry Journey',
    description:
      'Visitors can carry their project interest into a structured enquiry experience and preview their creative brief within the concept demonstration.',
  },
] as const;

const VI_ENQUIRY_MESSAGE =
  'Hi Neyza, I came across the VI by neyza. project and would like to discuss a similar editorial website for my brand or creative studio.';
const VI_INITIAL_SERVICES = ['Website Development'];

export default function ViCaseStudyPage() {
  const { scrollToTarget } = useSmoothScroll();
  const [isContactOpen, setIsContactOpen] = useState(false);

  const viProject = projects.find((p) => p.id === 'vi');
  const heroCoverSrc = viProject ? getProjectCaseStudyCover(viProject) : '';
  const hasRealCover = Boolean(heroCoverSrc);

  const details = [
    { label: 'Services', value: 'Web Design · Interactive Dev' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'Studio Concept' },
  ];

  const coverNode = (
    <ViEditorialCover
      imageSrc={hasRealCover ? heroCoverSrc : undefined}
      mobileImageSrc={viProject?.mobileCover}
      alt="VI by neyza. — Independent design studio editorial website cover"
      priority
    />
  );

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#101010] overflow-hidden font-sans selection:bg-[#244BFF]/15">
      <Helmet>
        <title>VI by neyza. — Editorial Website Design | neyza.</title>
        <meta
          name="description"
          content="Explore VI by neyza., an independent design studio website featuring editorial typography, interactive project discovery and immersive visual storytelling."
        />
        <link rel="canonical" href="https://neyza.xyz/work/vi" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://neyza.xyz/work/vi" />
        <meta property="og:site_name" content="neyza." />
        <meta
          property="og:title"
          content="VI by neyza. — Editorial Website Design | neyza."
        />
        <meta
          property="og:description"
          content="Explore VI by neyza., an independent design studio website featuring editorial typography, interactive project discovery and immersive visual storytelling."
        />
        {VI_ASSETS_SUPPLIED && (
          <meta
            property="og:image"
            content={`https://neyza.xyz${VI_COVER_PATH}`}
          />
        )}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="VI by neyza. — Editorial Website Design | neyza."
        />
        <meta
          name="twitter:description"
          content="Explore VI by neyza., an independent design studio website featuring editorial typography, interactive project discovery and immersive visual storytelling."
        />
        {VI_ASSETS_SUPPLIED && (
          <meta
            name="twitter:image"
            content={`https://neyza.xyz${VI_COVER_PATH}`}
          />
        )}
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
                { label: 'VI by neyza.' },
              ]}
              className="mb-10"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end pb-12 border-b border-[#DEDEDE]">
              <div className="lg:col-span-8">
                <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-4">
                  Studio Concept · Editorial Experience
                </span>
                <h1 className="font-display text-[clamp(44px,5.8vw,84px)] font-bold tracking-[-0.045em] leading-[0.94] text-[#101010]">
                  VI by{' '}
                  <span className="whitespace-nowrap inline-block">
                    neyza
                    <BluePeriod />
                  </span>
                </h1>
                <p className="mt-6 text-[18px] sm:text-[20px] text-[#626262] max-w-2xl leading-[1.55]">
                  An independent design studio concept exploring how typography, material and movement can shape the way people experience creative work online.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={VI_LIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-[#101010] hover:bg-[#244BFF] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
                  >
                    <span>Experience Live Website</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => scrollToTarget('#project-details')}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border border-[#DEDEDE] hover:border-[#101010] px-6 text-sm font-semibold text-[#101010] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
                  >
                    <span>Explore Project</span>
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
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

            {/* Full-Width Project Cover */}
            <a
              href={VI_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open VI by neyza. live website in a new tab"
              className="group relative block w-full mt-12 rounded-[8px] overflow-hidden border border-[#DEDEDE] aspect-[16/9] bg-[#F4F3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
            >
              <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.018]">
                {coverNode}
              </div>
              <div className="pointer-events-none absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-[4px] bg-[#101010]/90 px-4 py-2 text-xs font-semibold text-[#FFFFFF] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <span>View Live Website</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </a>
          </div>
        </section>

        {/* Design Story & Experience Features */}
        <section
          id="project-details"
          className="relative w-full py-16 lg:py-24 border-t border-[#DEDEDE] bg-[#F5F5F3]"
        >
          <div className="neyza-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pb-16 border-b border-[#DEDEDE]">
              <div className="lg:col-span-4">
                <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-3">
                  Design Story
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#101010]">
                  Designing the first{' '}
                  <span className="whitespace-nowrap inline-block">
                    impression
                    <BluePeriod />
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-8 max-w-[700px] space-y-5 text-[17.5px] sm:text-[19px] text-[#2A2A2A] leading-[1.7]">
                <p>
                  A creative studio&apos;s website is often the first piece of its work that a potential client encounters.
                </p>
                <p>
                  For VI, we wanted that first impression to communicate the studio&apos;s taste, perspective and attention to detail before a visitor even opened a project.
                </p>
                <p>
                  We paired expressive typography with sculptural photography and a restrained architectural palette. The result is a digital environment where visitors can explore the work visually, understand the thinking behind it and discover how the studio approaches a creative brief.
                </p>
              </div>
            </div>

            <div className="pt-14 pb-6">
              <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-3">
                Experience Features
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#101010] max-w-2xl">
                Built around the way people discover{' '}
                <span className="whitespace-nowrap inline-block">
                  design
                  <BluePeriod />
                </span>
              </h2>
            </div>

            <div className="divide-y divide-[#DEDEDE] border-y border-[#DEDEDE] mt-4">
              {EXPERIENCE_FEATURES.map((feature) => (
                <div
                  key={feature.number}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 sm:py-7 items-baseline"
                >
                  <span className="md:col-span-1 font-mono text-xs font-semibold tracking-[0.18em] text-[#244BFF]">
                    {feature.number}
                  </span>
                  <h3 className="md:col-span-4 font-display text-lg sm:text-xl font-bold tracking-tight text-[#101010]">
                    {feature.title}
                  </h3>
                  <p className="md:col-span-7 text-[15.5px] sm:text-base text-[#626262] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Live Website Preview */}
        <LiveWebsitePreview
          title="VI by neyza."
          liveUrl={VI_LIVE_URL}
          description="Explore VI's editorial homepage, browse the interactive project archive and follow the creative process behind its design studies."
          headingId="vi-preview-heading"
          cover={coverNode}
        />

        {/* Project-Specific Conversion Section */}
        <section
          aria-labelledby="vi-cta-heading"
          className="relative w-full py-20 lg:py-28 border-t border-[#DEDEDE] bg-[#101010] text-[#FFFFFF]"
        >
          <div className="neyza-container">
            <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#A6A6A6] mb-4">
              For Creative Studios &amp; Independent Brands
            </span>

            <h2
              id="vi-cta-heading"
              className="font-display text-[clamp(36px,4.8vw,68px)] font-bold tracking-[-0.04em] leading-[0.98] text-[#FFFFFF] max-w-3xl"
            >
              Your website should feel like your{' '}
              <span className="whitespace-nowrap inline-block">
                work
                <BluePeriod />
              </span>
            </h2>

            <p className="mt-6 text-[17px] sm:text-[18px] text-[#C4C4C4] max-w-2xl leading-[1.6]">
              We design portfolio websites that communicate your creative identity, showcase your strongest work and make it easier for the right clients to get in touch.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-[#244BFF] hover:bg-[#173ADC] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <span>Build My Portfolio Website</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border border-[#292929] hover:border-[#FFFFFF] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <span>Discuss a Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Next Project */}
        <Link
          to="/work/yummy-bro"
          className="relative block w-full py-24 sm:py-32 group bg-[#080808] text-[#FFFFFF] border-t border-[#292929]"
        >
          <div className="neyza-container flex flex-col sm:flex-row sm:items-end justify-between gap-8">
            <div>
              <span className="block font-mono text-[12px] tracking-[0.2em] uppercase text-[#A6A6A6] mb-3">
                Next Project
              </span>
              <h2 className="font-display text-[clamp(36px,5vw,68px)] font-bold tracking-[-0.04em] leading-none text-[#FFFFFF] group-hover:text-[#244BFF] transition-colors">
                Yummy Bro — Restaurant Website Experience
              </h2>
            </div>
            <div className="w-12 h-12 rounded-[6px] border border-[#292929] flex items-center justify-center text-[#FFFFFF] group-hover:bg-[#244BFF] group-hover:border-[#244BFF] transition-colors shrink-0">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
        </Link>
      </main>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        initialServices={VI_INITIAL_SERVICES}
        initialSubject="Creative Portfolio Website Enquiry"
        initialMessage={VI_ENQUIRY_MESSAGE}
      />

      <FooterSection />
    </div>
  );
}
