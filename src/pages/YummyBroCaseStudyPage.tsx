import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import Breadcrumbs from '../components/Breadcrumbs';
import BluePeriod from '../components/BluePeriod';
import ContactModal from '../components/ContactModal';
import YummyBroCover from '../components/YummyBroCover';
import LiveWebsitePreview from '../components/LiveWebsitePreview';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';
import {
  YUMMY_BRO_ASSETS_SUPPLIED,
  YUMMY_BRO_COVER_PATH,
  YUMMY_BRO_LIVE_URL,
  getProjectCaseStudyCover,
  projects,
} from '../data/projects';

const EXPERIENCE_FEATURES = [
  {
    number: '01',
    title: 'Interactive Menu Discovery',
    description:
      'A category-based digital menu makes it easy to explore signature pizzas, classic favourites, chicken specials, sides, shakes and coolers.',
  },
  {
    number: '02',
    title: 'Personalised Pizza Selection',
    description:
      'Customers can explore different pizza sizes and select a cheese burst crust, bringing familiar restaurant choices into the digital experience.',
  },
  {
    number: '03',
    title: 'Deals & Bro Combos',
    description:
      'Dedicated offers, solo meal boxes and group combinations give visitors multiple ways to discover a meal that fits the occasion.',
  },
  {
    number: '04',
    title: 'Preference-Based Browsing',
    description:
      'A Veg Only filter helps customers narrow down the menu and discover suitable options without browsing every item.',
  },
  {
    number: '05',
    title: 'Shopping Cart Experience',
    description:
      'Visitors can add items, review selected sizes and crusts, adjust quantities and check their live order summary inside a focused cart drawer.',
  },
  {
    number: '06',
    title: 'Brand & Business Discovery',
    description:
      'Dedicated sections for Our Story, Outlets and Franchise allow diners and prospective partners to explore the Yummy Bro concept directly within the site.',
  },
] as const;

const YUMMY_BRO_ENQUIRY_MESSAGE =
  'Hi Neyza, I came across the Yummy Bro project and would like to discuss a website for my restaurant or food brand.';
const YUMMY_BRO_INITIAL_SERVICES = ['Website Development'];

export default function YummyBroCaseStudyPage() {
  const { scrollToTarget } = useSmoothScroll();
  const [isContactOpen, setIsContactOpen] = useState(false);

  const yummyBroProject = projects.find((p) => p.id === 'yummy-bro');
  const heroCoverSrc = yummyBroProject ? getProjectCaseStudyCover(yummyBroProject) : '';
  const hasRealCover = Boolean(heroCoverSrc);

  const details = [
    { label: 'Services', value: 'Website Design & Development, UI/UX Design' },
    { label: 'Industry', value: 'Food & Beverage' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'Studio Concept' },
  ];

  const coverNode = (
    <YummyBroCover
      imageSrc={hasRealCover ? heroCoverSrc : undefined}
      mobileImageSrc={yummyBroProject?.mobileCover}
      alt="Yummy Bro — Interactive pizza restaurant website displayed on a studio monitor surrounded by red pizza boxes and a freshly baked pizza"
      priority
    />
  );

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#101010] overflow-hidden font-sans selection:bg-[#244BFF]/15">
      <Helmet>
        <title>Yummy Bro — Restaurant Website Design | neyza.</title>
        <meta
          name="description"
          content="Explore Yummy Bro, a quick-service pizza restaurant website concept designed by neyza. featuring an interactive menu, crust customisation, combo deals and cart flow."
        />
        <link rel="canonical" href="https://neyza.xyz/work/yummy-bro" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://neyza.xyz/work/yummy-bro" />
        <meta property="og:site_name" content="neyza." />
        <meta
          property="og:title"
          content="Yummy Bro — Restaurant Website Design | neyza."
        />
        <meta
          property="og:description"
          content="Explore Yummy Bro, a quick-service pizza restaurant website concept designed by neyza. featuring an interactive menu, crust customisation, combo deals and cart flow."
        />
        {YUMMY_BRO_ASSETS_SUPPLIED && (
          <meta
            property="og:image"
            content={`https://neyza.xyz${YUMMY_BRO_COVER_PATH}`}
          />
        )}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Yummy Bro — Restaurant Website Design | neyza."
        />
        <meta
          name="twitter:description"
          content="Explore Yummy Bro, a quick-service pizza restaurant website concept designed by neyza. featuring an interactive menu, crust customisation, combo deals and cart flow."
        />
        {YUMMY_BRO_ASSETS_SUPPLIED && (
          <meta
            name="twitter:image"
            content={`https://neyza.xyz${YUMMY_BRO_COVER_PATH}`}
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
                { label: 'Yummy Bro' },
              ]}
              className="mb-10"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end pb-12 border-b border-[#DEDEDE]">
              <div className="lg:col-span-8">
                <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-4">
                  Studio Concept · Digital Experience
                </span>
                <h1 className="font-display text-[clamp(44px,5.8vw,84px)] font-bold tracking-[-0.045em] leading-[0.94] text-[#101010]">
                  Yummy{' '}
                  <span className="whitespace-nowrap inline-block">
                    Bro
                    <BluePeriod />
                  </span>
                </h1>
                <p className="mt-6 text-[18px] sm:text-[20px] text-[#626262] max-w-2xl leading-[1.55]">
                  An interactive pizza ordering experience built around bold Indian flavours, playful branding and the simple joy of discovering your next favourite pizza.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={YUMMY_BRO_LIVE_URL}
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

            {/* Full-Width Project Showcase Cover */}
            <a
              href={YUMMY_BRO_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Yummy Bro live website in a new tab"
              className="group relative block w-full mt-12 rounded-[8px] overflow-hidden border border-[#DEDEDE] aspect-[3/2] sm:aspect-[16/10] bg-[#161412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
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

        {/* Project Overview & Experience Features */}
        <section
          id="project-details"
          className="relative w-full py-16 lg:py-24 border-t border-[#DEDEDE] bg-[#F5F5F3]"
        >
          <div className="neyza-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pb-16 border-b border-[#DEDEDE]">
              <div className="lg:col-span-4">
                <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-3">
                  Project Overview
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#101010]">
                  Built around the way people crave, choose and{' '}
                  <span className="whitespace-nowrap inline-block">
                    order
                    <BluePeriod />
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-8 max-w-[700px] space-y-5 text-[17.5px] sm:text-[19px] text-[#2A2A2A] leading-[1.7]">
                <p>
                  Yummy Bro is a restaurant website concept exploring how a quick-service food brand can bring its personality into the digital ordering experience.
                </p>
                <p>
                  From discovering signature pizzas to customising crusts and exploring group deals, the website brings menu discovery, product selection and brand storytelling together in one cohesive experience.
                </p>
                <p>
                  Choosing a pizza can start with a favourite flavour, a group of friends or an irresistible deal. For Yummy Bro, we explored how these different starting points could lead naturally into a clear and enjoyable ordering experience.
                </p>
              </div>
            </div>

            <div className="pt-14 pb-6">
              <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-3">
                Experience Features
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#101010] max-w-2xl">
                Key flows inside the ordering{' '}
                <span className="whitespace-nowrap inline-block">
                  concept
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
          title="Yummy Bro"
          liveUrl={YUMMY_BRO_LIVE_URL}
          description="Explore the Yummy Bro experience, from discovering desi pizza flavours to selecting sizes, browsing combos and building a cart."
          headingId="yummy-bro-preview-heading"
          cover={coverNode}
        />

        {/* Project-Specific Enquiry Section */}
        <section
          aria-labelledby="yummy-bro-cta-heading"
          className="relative w-full py-20 lg:py-28 border-t border-[#DEDEDE] bg-[#101010] text-[#FFFFFF]"
        >
          <div className="neyza-container">
            <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#A6A6A6] mb-4">
              For Restaurants, Cafés &amp; QSR Brands
            </span>

            <h2
              id="yummy-bro-cta-heading"
              className="font-display text-[clamp(36px,4.8vw,68px)] font-bold tracking-[-0.04em] leading-[0.98] text-[#FFFFFF] max-w-3xl"
            >
              Hungry for a better{' '}
              <span className="whitespace-nowrap inline-block">
                website
                <span className="text-[#244BFF]" aria-hidden="true">?</span>
                <span className="sr-only">?</span>
              </span>
            </h2>

            <p className="mt-6 text-[17px] sm:text-[18px] text-[#C4C4C4] max-w-2xl leading-[1.6]">
              From neighbourhood cafés to growing restaurant brands, we design websites that make it easier for customers to discover your menu and take the next step.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-[#244BFF] hover:bg-[#173ADC] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Next Project */}
        <Link
          to="/work/blymo"
          className="relative block w-full py-24 sm:py-32 group bg-[#080808] text-[#FFFFFF] border-t border-[#292929]"
        >
          <div className="neyza-container flex flex-col sm:flex-row sm:items-end justify-between gap-8">
            <div>
              <span className="block font-mono text-[12px] tracking-[0.2em] uppercase text-[#A6A6A6] mb-3">
                Next Project
              </span>
              <h2 className="font-display text-[clamp(36px,5vw,68px)] font-bold tracking-[-0.04em] leading-none text-[#FFFFFF] group-hover:text-[#244BFF] transition-colors">
                BLYMO — Web3 Consultancy Pitch Deck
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
        initialServices={YUMMY_BRO_INITIAL_SERVICES}
        initialSubject="Restaurant Website Enquiry"
        initialMessage={YUMMY_BRO_ENQUIRY_MESSAGE}
      />

      <FooterSection />
    </div>
  );
}
