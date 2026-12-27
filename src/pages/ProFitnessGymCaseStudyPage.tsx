import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import Breadcrumbs from '../components/Breadcrumbs';
import BluePeriod from '../components/BluePeriod';
import ContactModal from '../components/ContactModal';
import ProFitnessWebsitePreview, {
  PRO_FITNESS_COVER_IMAGE,
  PRO_FITNESS_LIVE_URL,
} from '../components/ProFitnessWebsitePreview';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';
import { getProjectCaseStudyCover, projects } from '../data/projects';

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
  const gymProject = projects.find((p) => p.id === 'pro-fitness-gym');
  const heroCoverSrc = gymProject
    ? getProjectCaseStudyCover(gymProject)
    : PRO_FITNESS_COVER_IMAGE;

  const details = [
    { label: 'Services', value: 'Web Design · Interactive Dev' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'Studio Concept' },
  ];

  const openGymEnquiry = (prefillMessage: string) => {
    setModalMessage(prefillMessage);
    setIsContactOpen(true);
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#101010] overflow-hidden font-sans">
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

      <Header />

      <main className="relative z-10 pt-28 sm:pt-36">
        {/* Two-column editorial intro */}
        <section className="relative w-full pb-16 lg:pb-24">
          <div className="neyza-container">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Work', href: '/work' },
                { label: 'Pro Fitness Gym' },
              ]}
              className="mb-10"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end pb-12 border-b border-[#DEDEDE]">
              <div className="lg:col-span-8">
                <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-4">
                  Studio Concept · Digital Experience
                </span>
                <h1 className="font-display text-[clamp(44px,5.8vw,84px)] font-bold tracking-[-0.045em] leading-[0.94] text-[#101010]">
                  Pro Fitness{' '}
                  <span className="whitespace-nowrap inline-block">
                    Gym
                    <BluePeriod />
                  </span>
                </h1>
                <p className="mt-6 text-[18px] sm:text-[20px] text-[#626262] max-w-2xl leading-[1.55]">
                  Bringing the gym experience beyond its walls through cinematic storytelling, interactive exploration and a membership journey designed around the visitor.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={PRO_FITNESS_LIVE_URL}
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
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border border-[#DEDEDE] hover:border-[#101010] px-6 text-sm font-semibold text-[#101010] transition-colors cursor-pointer"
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

            {/* Featured Project Visual */}
            <a
              href={PRO_FITNESS_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Pro Fitness Gym live website in a new tab"
              className="group relative block w-full mt-12 rounded-[8px] overflow-hidden border border-[#DEDEDE] aspect-[16/9] bg-[#F4F3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
            >
              <img
                src={heroCoverSrc}
                alt="Pro Fitness Gym — floorplan and website concept cover artwork"
                width={4992}
                height={3328}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-500" />
              <div className="pointer-events-none absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-[4px] bg-[#101010]/90 px-4 py-2 text-xs font-semibold text-[#FFFFFF] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <span>View Live Website</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </a>
          </div>
        </section>

        {/* Project Highlights & Design Focus */}
        <section
          id="project-details"
          className="relative w-full py-16 lg:py-24 border-t border-[#DEDEDE] bg-[#F5F5F3]"
        >
          <div className="neyza-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pb-16 border-b border-[#DEDEDE]">
              <div className="lg:col-span-4">
                <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-3">
                  Design Focus
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#101010]">
                  Built around how members explore a gym.
                </h2>
              </div>
              <div className="lg:col-span-8 max-w-[700px] space-y-5 text-[17.5px] sm:text-[19px] text-[#2A2A2A] leading-[1.7]">
                <p>
                  Choosing a gym often begins with questions about the space, equipment, coaching and membership experience. For Pro Fitness, we explored how a website could answer those questions before someone walks through the door.
                </p>
                <p>
                  The experience combines warm architectural imagery, bold athletic typography and an interactive club walkthrough. Visitors can explore training spaces, discover suitable programmes, compare memberships and request their first visit through one connected digital journey.
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#DEDEDE] border-b border-[#DEDEDE] mt-4">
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

        {/* Live Interactive Website Preview */}
        <ProFitnessWebsitePreview />

        {/* Project-Specific Conversion Section */}
        <section
          aria-labelledby="fitness-cta-heading"
          className="relative w-full py-20 lg:py-28 border-t border-[#DEDEDE] bg-[#101010] text-[#FFFFFF]"
        >
          <div className="neyza-container">
            <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#A6A6A6] mb-4">
              For Fitness Businesses
            </span>

            <h2
              id="fitness-cta-heading"
              className="font-display text-[clamp(36px,4.8vw,68px)] font-bold tracking-[-0.04em] leading-[0.98] text-[#FFFFFF] max-w-3xl"
            >
              Your gym deserves a digital experience that moves{' '}
              <span className="whitespace-nowrap inline-block">
                people
                <BluePeriod />
              </span>
            </h2>

            <p className="mt-6 text-[17px] sm:text-[18px] text-[#C4C4C4] max-w-2xl leading-[1.6]">
              From showcasing your training space to helping potential members arrange their first visit, we design websites around the way your business grows.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openGymEnquiry(GYM_ENQUIRY_MESSAGE)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-[#244BFF] hover:bg-[#173ADC] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <span>Build My Gym Website</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => openGymEnquiry(GYM_ENQUIRY_MESSAGE)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border border-[#292929] hover:border-[#FFFFFF] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <span>Discuss a Project</span>
              </button>
            </div>
          </div>
        </section>

        {/* Next Project */}
        <Link
          to="/work/vi"
          className="relative block w-full py-24 sm:py-32 group bg-[#080808] text-[#FFFFFF] border-t border-[#292929]"
        >
          <div className="neyza-container flex flex-col sm:flex-row sm:items-end justify-between gap-8">
            <div>
              <span className="block font-mono text-[12px] tracking-[0.2em] uppercase text-[#A6A6A6] mb-3">
                Next Project
              </span>
              <h2 className="font-display text-[clamp(36px,5vw,68px)] font-bold tracking-[-0.04em] leading-none text-[#FFFFFF] group-hover:text-[#244BFF] transition-colors">
                VI by neyza. — Editorial Website Experience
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
        initialServices={GYM_INITIAL_SERVICES}
        initialSubject="Gym Website Enquiry"
        initialMessage={modalMessage}
      />

      <FooterSection />
    </div>
  );
}
