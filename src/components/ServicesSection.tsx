import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import serviceWebExperience from '../assets/images/regenerated_image_1797503624132.webp';
import serviceCreativeStudio from '../assets/images/regenerated_image_1797502281614.webp';
import serviceLocalGrowth from '../assets/images/regenerated_image_1797503671994.webp';

const CORE_CAPABILITIES = [
  {
    number: '01',
    slug: 'website-development',
    title: 'Website Development',
    editorialTitle: 'Digital Experience',
    summary:
      'Custom brand websites, conversion-focused landing pages, responsive layouts, performance optimisation and clear enquiry journeys.',
    deliverables: ['Custom Brand Websites', 'Landing Pages', 'Responsive Systems', 'Enquiry Pathways'],
    image: serviceWebExperience,
    accent: '#3047FF',
    glowClass: 'from-[#3047FF]/20 via-transparent to-transparent',
    colSpan: 'lg:col-span-7',
    layout: 'wide',
  },
  {
    number: '02',
    slug: 'performance-marketing',
    title: 'Meta Ads',
    editorialTitle: 'Performance Marketing',
    summary:
      'Audience strategy, campaign setup, lead generation campaigns, conversion focus, ad creative testing and disciplined optimisation.',
    deliverables: ['Audience Strategy', 'Lead Generation', 'Creative Testing', 'Optimisation'],
    image: '/images/services/meta-ads.webp',
    accent: '#8247FF',
    glowClass: 'from-[#8247FF]/22 via-transparent to-transparent',
    colSpan: 'lg:col-span-5',
    layout: 'tall',
  },
  {
    number: '03',
    slug: 'creative-content',
    title: 'Creative Content',
    editorialTitle: 'Creative Studio',
    summary:
      'Reels & short-form video, social media creatives, paid ad visuals, brand storytelling and kinetic motion design.',
    deliverables: ['Reels & Short Video', 'Ad Visuals', 'Social Creatives', 'Motion Design'],
    image: serviceCreativeStudio,
    accent: '#B99CFF',
    glowClass: 'from-[#B99CFF]/20 via-transparent to-transparent',
    colSpan: 'lg:col-span-5',
    layout: 'tall',
  },
  {
    number: '04',
    slug: 'google-business-profile',
    title: 'Google Business Profile',
    editorialTitle: 'Local Growth',
    summary:
      'Profile optimisation, local search visibility, category & keyword alignment, curated photo & update management and review strategy.',
    deliverables: ['Profile Optimisation', 'Local Visibility', 'Category Alignment', 'Review Strategy'],
    image: serviceLocalGrowth,
    accent: '#38D9FF',
    glowClass: 'from-[#38D9FF]/18 via-transparent to-transparent',
    colSpan: 'lg:col-span-7',
    layout: 'wide',
  },
] as const;

export default function ServicesSection() {
  return (
    <section
      id="services-section"
      className="relative w-full py-24 sm:py-32 lg:py-40 bg-[#FAFAFC] dark:bg-[#070709] text-[#0B0B11] dark:text-[#F7F7FA] overflow-hidden border-t border-zinc-200 dark:border-white/[0.06] transition-colors duration-300"
    >
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Editorial Heading Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <span className="block text-[11px] font-mono font-medium uppercase tracking-[0.22em] text-[#3047FF] dark:text-[#B99CFF] mb-4">
              WHAT WE DO
            </span>
            <h2 className="font-display text-[40px] sm:text-[56px] lg:text-[68px] font-bold tracking-[-0.03em] leading-[1.03] text-[#0B0B11] dark:text-[#F7F7FA]">
              Create brands.
              <br />
              Drive <span className="neyza-accent-serif inline-block font-normal leading-[1.2] -mb-[0.24em]">growth.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5 text-[16px] sm:text-[18px] leading-[1.65] text-[#4E4E5E] dark:text-[#B2B2C0] lg:pb-2"
          >
            Four connected capabilities. One clear purpose — helping your business move forward.
          </motion.p>
        </div>

        {/* Asymmetrical 4-Pillar Architectural Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
          {CORE_CAPABILITIES.map((service, idx) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: idx * 0.07 }}
              className={service.colSpan}
            >
              <Link
                to={`/services/${service.slug}`}
                className="group relative flex flex-col justify-between h-full rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#0D0D12] hover:border-[#3047FF]/45 dark:hover:border-white/25 transition-all duration-500 shadow-sm dark:shadow-none"
              >
                {/* Controlled lighting tint on hover */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${service.glowClass} opacity-45 group-hover:opacity-90 transition-opacity duration-500`}
                />

                {service.layout === 'wide' ? (
                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 h-full">
                    {/* Text Content */}
                    <div className="order-2 md:order-1 md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] mb-3.5">
                          {service.title}
                        </h3>

                        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0] mb-6">
                          {service.summary}
                        </p>
                      </div>

                      <div>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {service.deliverables.map((tag) => (
                            <span
                              key={tag}
                              className="text-[11.5px] font-medium px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-[#14141D] text-zinc-700 dark:text-[#B2B2C0] border border-zinc-200/80 dark:border-white/[0.07]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B11] dark:text-[#F7F7FA] group-hover:text-[#3047FF] dark:group-hover:text-[#B99CFF] transition-colors">
                          <span>Explore {service.title}</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>

                    {/* Visual Frame */}
                    <div className="order-1 md:order-2 md:col-span-6 relative aspect-[16/10] w-full md:aspect-auto md:min-h-full overflow-hidden bg-black border-b md:border-b-0 md:border-l border-zinc-200 dark:border-white/[0.07]">
                      <img
                        src={service.image}
                        alt={`${service.title} — ${service.editorialTitle}`}
                        loading="lazy"
                        className="absolute inset-y-0 left-1/2 -translate-x-1/2 h-full w-auto max-w-none scale-[1.75] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] md:inset-0 md:left-0 md:translate-x-0 md:w-full md:object-cover md:scale-100 md:[mask-image:none] transition-transform duration-700 ease-out group-hover:scale-[1.82] md:group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/60 via-transparent to-transparent" />
                      <div
                        aria-hidden="true"
                        className="md:hidden pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(11,77,255,0.68)_0%,rgba(48,71,255,0.28)_34%,transparent_70%)]"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070709] border-b border-zinc-200 dark:border-white/[0.07]">
                      <img
                        src={service.image}
                        alt={`${service.title} — ${service.editorialTitle}`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/65 via-transparent to-transparent" />
                    </div>

                    <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] mb-3">
                          {service.title}
                        </h3>
                        <p className="text-[14.5px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0] mb-6">
                          {service.summary}
                        </p>
                      </div>

                      <div>
                        <div className="flex flex-wrap gap-2 mb-5">
                          {service.deliverables.map((tag) => (
                            <span
                              key={tag}
                              className="text-[11.5px] font-medium px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-[#14141D] text-zinc-700 dark:text-[#B2B2C0] border border-zinc-200/80 dark:border-white/[0.07]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B11] dark:text-[#F7F7FA] group-hover:text-[#3047FF] dark:group-hover:text-[#B99CFF] transition-colors">
                          <span>Explore {service.title}</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
