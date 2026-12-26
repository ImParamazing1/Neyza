import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import BluePeriod from './BluePeriod';
import ServiceArtwork from './ServiceArtwork';

const HOME_SERVICES = [
  {
    number: '01',
    slug: 'website-development',
    title: 'Website Development',
    summary: 'Custom websites and landing pages built for clarity, speed, and enquiries.',
  },
  {
    number: '02',
    slug: 'performance-marketing',
    title: 'Meta Ads',
    summary: 'Targeted campaigns built around a clear offer and measurable conversations.',
  },
  {
    number: '03',
    slug: 'creative-content',
    title: 'Creative Content',
    summary: 'Presentations, ad visuals, and short-form content designed to hold attention.',
  },
  {
    number: '04',
    slug: 'google-business-profile',
    title: 'Google Business Profile',
    summary: 'Local search visibility so nearby customers find and trust you first.',
  },
] as const;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Dramatic black services section with art-directed real UI/campaign/SVG visuals.
 */
export default function HomeServicesOverview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = HOME_SERVICES[activeIndex];

  return (
    <section
      id="services-overview"
      className="relative w-full py-20 sm:py-28 lg:py-36 bg-[#101010] text-[#FFFFFF]"
    >
      <div className="neyza-container">
        {/* Heading Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 sm:mb-20"
        >
          <h2 className="font-display font-semibold tracking-[-0.05em] leading-[0.98] text-[#FFFFFF] text-[clamp(3rem,5.4vw,5.5rem)]">
            What we{' '}
            <span className="whitespace-nowrap inline-block">
              do
              <BluePeriod />
            </span>
          </h2>

          <Link
            to="/services"
            className="group inline-flex items-center gap-2 pb-1.5 border-b-[1.5px] border-white/40 hover:border-[#244BFF] text-[15px] font-semibold text-[#FFFFFF] hover:text-[#244BFF] w-fit transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-sm"
          >
            <span>Explore all services</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Desktop Interactive Split */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-12 xl:gap-16 items-stretch">
          <div className="lg:col-span-5 relative min-h-[440px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.slug}
                initial={{ opacity: 0.2 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="w-full"
              >
                <ServiceArtwork slug={activeService.slug} surface="dark" priority={activeIndex === 0} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center border-t border-[#292929]">
            {HOME_SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className="group flex items-center justify-between gap-6 py-8 border-b border-[#292929] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#244BFF]"
                >
                  <div className="flex items-baseline gap-6 min-w-0">
                    <span
                      className={`font-mono text-[13px] tabular-nums transition-colors duration-200 shrink-0 ${
                        isActive ? 'text-[#244BFF]' : 'text-[#626262]'
                      }`}
                    >
                      {service.number}
                    </span>

                    <div className="min-w-0">
                      <h3
                        className={`font-display text-[30px] xl:text-[38px] font-semibold tracking-[-0.035em] leading-[1.08] transition-colors duration-200 ${
                          isActive
                            ? 'text-[#FFFFFF]'
                            : 'text-[#8C8C8C] group-hover:text-[#FFFFFF]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-2 text-[16px] leading-[1.55] text-[#A6A6A6] max-w-lg">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`w-5 h-5 shrink-0 transition-all duration-200 ${
                      isActive
                        ? 'text-[#244BFF] translate-x-0.5 -translate-y-0.5'
                        : 'text-[#626262] group-hover:text-[#FFFFFF]'
                    }`}
                  />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Touch-Friendly List */}
        <div className="lg:hidden border-t border-[#292929]">
          {HOME_SERVICES.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group flex flex-col gap-5 py-8 border-b border-[#292929] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[12px] tabular-nums text-[#244BFF]">
                    {service.number}
                  </span>
                  <h3 className="mt-1 font-display text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#A6A6A6]">
                    {service.summary}
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 shrink-0 mt-6 text-[#A6A6A6] group-hover:text-[#244BFF]" />
              </div>

              <div className="w-full">
                <ServiceArtwork slug={service.slug} surface="dark" compact />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
