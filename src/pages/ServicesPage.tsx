import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import PageTransition from '../components/PageTransition';
import PricingSection from '../components/PricingSection';
import FAQSection from '../components/FAQSection';
import SectionEnquiryCTA from '../components/SectionEnquiryCTA';
import BluePeriod from '../components/BluePeriod';
import ServiceArtwork from '../components/ServiceArtwork';

interface ServiceOverviewItem {
  number: string;
  slug: string;
  title: string;
  discipline: string;
  description: string;
  deliverables: string[];
  relatedWork?: {
    label: string;
    to: string;
  };
}

const SERVICE_ITEMS: ServiceOverviewItem[] = [
  {
    number: '01',
    slug: 'website-development',
    title: 'Website Development',
    discipline: 'Digital Experience',
    description:
      'Custom brand websites, conversion-focused landing pages, responsive layouts and clear enquiry pathways built for speed and trust.',
    deliverables: [
      'Custom brand websites',
      'Conversion-focused landing pages',
      'Responsive multi-device builds',
      'Enquiry & WhatsApp pathways',
    ],
    relatedWork: {
      label: 'Propify — Real Estate SaaS',
      to: '/work/propify',
    },
  },
  {
    number: '02',
    slug: 'performance-marketing',
    title: 'Meta Ads',
    discipline: 'Performance Marketing',
    description:
      'Structured Meta advertising combining audience strategy, creative testing, campaign setup and disciplined optimisation toward measurable enquiries.',
    deliverables: [
      'Audience & campaign architecture',
      'Messaging & lead-form funnels',
      'Ad creative testing cadence',
      'Transparent reporting & iteration',
    ],
    relatedWork: {
      label: 'GSTXpress — Meta Ads Campaign',
      to: '/work/tax-services-meta-ads',
    },
  },
  {
    number: '03',
    slug: 'creative-content',
    title: 'Creative Content',
    discipline: 'Creative Studio',
    description:
      'Short-form video, campaign visuals, social media creative systems and executive presentations designed to hold attention and communicate value clearly.',
    deliverables: [
      'Reels & short-form video',
      'Paid ad visuals & static sets',
      'Social media creative systems',
      'Executive decks & storytelling',
    ],
    relatedWork: {
      label: 'BLYMO — Pitch Deck System',
      to: '/work/blymo',
    },
  },
  {
    number: '04',
    slug: 'google-business-profile',
    title: 'Google Business Profile',
    discipline: 'Local Growth',
    description:
      'Complete local search optimisation so high-intent nearby customers find accurate details, strong visual proof and clear ways to reach you.',
    deliverables: [
      'Profile setup & audit',
      'Category & keyword alignment',
      'Photo, service & update curation',
      'Review response guidance',
    ],
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F3] text-[#101010] selection:bg-[#244BFF]/15 relative">
      <Helmet>
        <title>Services | neyza. — Websites, Meta Ads, Creative Content &amp; Local Search</title>
        <meta
          name="description"
          content="Everything your business needs to get found online and turn interest into enquiries."
        />
        <link rel="canonical" href="https://neyza.xyz/services" />
        <meta property="og:title" content="Services | neyza." />
        <meta
          property="og:description"
          content="Websites, Meta Ads, Creative Content and Google Business Profile built as one connected growth system."
        />
        <meta property="og:url" content="https://neyza.xyz/services" />
        <meta property="og:type" content="website" />
      </Helmet>

      <CursorGlow />
      <Header />

      <PageTransition>
        <main className="pt-[108px] sm:pt-[124px] lg:pt-[136px]">
          <section className="neyza-container pb-16 sm:pb-24">
            <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
              <div className="lg:col-span-7">
                <h1 className="font-display font-semibold tracking-[-0.055em] leading-[0.94] text-[#101010] text-[clamp(3.25rem,8vw,8rem)]">
                  <span className="whitespace-nowrap inline-block">
                    Services
                    <BluePeriod />
                  </span>
                </h1>
              </div>
              <div className="lg:col-span-5 lg:pb-2">
                <p className="text-[17px] sm:text-[19px] leading-[1.55] text-[#626262] max-w-md">
                  Everything your business needs to get found online and turn interest into
                  enquiries.
                </p>
              </div>
            </header>
          </section>

          {/* Alternating Editorial Capability Sections */}
          <section className="neyza-container pb-20 sm:pb-28">
            <div className="divide-y divide-[#DEDEDE] border-t border-b border-[#DEDEDE]">
              {SERVICE_ITEMS.map((service, index) => {
                const isReversed = index % 2 === 1;
                return (
                  <motion.article
                    key={service.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.65, ease: EASE }}
                    className="py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                  >
                    <div
                      className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <Link
                        to={`/services/${service.slug}`}
                        className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-4 rounded-[10px]"
                      >
                        <ServiceArtwork slug={service.slug} surface="light" priority={index === 0} />
                      </Link>
                    </div>

                    <div
                      className={`lg:col-span-6 flex flex-col ${
                        isReversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                      }`}
                    >
                      <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.12em] text-[#626262] mb-4">
                        <span className="text-[#244BFF] tabular-nums">{service.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.discipline}</span>
                      </div>

                      <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#101010]">
                        {service.title}
                      </h2>

                      <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-[#626262] max-w-[540px]">
                        {service.description}
                      </p>

                      <ul className="mt-8 divide-y divide-[#DEDEDE] border-t border-b border-[#DEDEDE]">
                        {service.deliverables.map((item, i) => (
                          <li
                            key={item}
                            className="py-3 flex items-center justify-between gap-4 text-[15px] text-[#101010]"
                          >
                            <span>{item}</span>
                            <span className="font-mono text-[12px] text-[#626262] tabular-nums shrink-0">
                              0{i + 1}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                        <Link
                          to={`/services/${service.slug}`}
                          className="group inline-flex items-center gap-2 pb-1 border-b-[1.5px] border-[#101010] hover:border-[#244BFF] text-[15px] font-semibold text-[#101010] hover:text-[#244BFF] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-sm"
                        >
                          <span>Explore service</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>

                        {service.relatedWork && (
                          <Link
                            to={service.relatedWork.to}
                            className="group inline-flex items-center gap-1.5 text-[14px] text-[#626262] hover:text-[#101010] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-sm"
                          >
                            <span>Related work: {service.relatedWork.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>

          <PricingSection />
          <FAQSection />
        </main>

        <SectionEnquiryCTA
          label="Scope your project"
          heading="Not sure which mix fits your goals"
        />
        <FooterSection />
      </PageTransition>
    </div>
  );
}
