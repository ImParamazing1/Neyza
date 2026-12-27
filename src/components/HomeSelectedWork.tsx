import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import {
  isMetaAdsCaseStudyVisibleInCurrentEnv,
  TAX_SERVICES_META_ADS_CASE_STUDY,
} from '../data/metaAdsCaseStudy';
import BluePeriod from './BluePeriod';
import PropifyArtboard from './PropifyArtboard';
import ViEditorialCover from './ViEditorialCover';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Editorial Selected Work gallery on paper-white canvas.
 * Features Propify (real UI artboard), GSTXpress (electric-blue campaign poster),
 * and Pro Fitness Gym (cinematic architectural concept).
 */
export default function HomeSelectedWork() {
  const propify = projects.find((p) => p.id === 'propify');
  const proFitness = projects.find((p) => p.id === 'pro-fitness-gym');
  const vi = projects.find((p) => p.id === 'vi');
  const showGstxpress = isMetaAdsCaseStudyVisibleInCurrentEnv();
  const gstxpress = TAX_SERVICES_META_ADS_CASE_STUDY;

  return (
    <section
      id="selected-work"
      className="relative w-full py-20 sm:py-28 lg:py-36 bg-[#F5F5F3] text-[#101010] border-t border-[#DEDEDE]"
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
          <h2 className="font-display font-semibold tracking-[-0.05em] leading-[0.98] text-[#101010] text-[clamp(3rem,5.4vw,5.5rem)]">
            Selected{' '}
            <span className="whitespace-nowrap inline-block">
              work
              <BluePeriod />
            </span>
          </h2>

          <Link
            to="/work"
            className="group inline-flex items-center gap-2 pb-1.5 border-b-[1.5px] border-[#101010] hover:border-[#244BFF] text-[15px] font-semibold text-[#101010] hover:text-[#244BFF] w-fit transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-sm"
          >
            <span>View all work</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Row 1: Propify Real UI Artboard (7 cols) + GSTXpress Electric-Blue Poster (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {propify && (
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="lg:col-span-7"
            >
              <Link
                to={`/work/${propify.id}`}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F5F5F3] rounded-[8px]"
              >
                <PropifyArtboard variant="ice" />

                <div className="mt-5 pt-4 border-t border-[#DEDEDE] flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#101010] group-hover:underline decoration-[#244BFF] decoration-2 underline-offset-4 transition-colors">
                      Propify
                    </h3>
                    <p className="mt-1.5 text-[15px] text-[#626262]">
                      Website Development · Real Estate SaaS ·{' '}
                      <span className="tabular-nums">{propify.year}</span>
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 mt-2 shrink-0 text-[#626262] group-hover:text-[#244BFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </motion.article>
          )}

          {showGstxpress && (
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
              className="lg:col-span-5"
            >
              <Link
                to={gstxpress.route}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F5F5F3] rounded-[8px]"
              >
                {/* Solid electric-blue campaign poster — height adapts naturally with ZERO clipping on mobile */}
                <div className="w-full rounded-[8px] bg-[#244BFF] text-[#FFFFFF] p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-10 sm:gap-14 transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[12px] uppercase tracking-[0.08em] text-white/80">
                    <span>Meta Ads · Featured ad</span>
                    <span className="tabular-nums">2025–2026</span>
                  </div>

                  <div>
                    <div className="font-display font-bold tracking-[-0.05em] leading-[0.9] text-[#FFFFFF] tabular-nums text-[clamp(3.25rem,6vw,5.25rem)]">
                      {gstxpress.primaryMetric.value}
                    </div>
                    <p className="mt-3 text-[16px] sm:text-[18px] leading-[1.4] text-white/92">
                      {gstxpress.primaryMetric.label}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-white/25 space-y-1.5">
                    <div className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#FFFFFF] tabular-nums">
                      {gstxpress.secondaryMetrics[0].value} per conversation started
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/75 tabular-nums">
                      12 Nov 2025 – 24 Jun 2026 · Meta Ads Manager
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DEDEDE] flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#101010] group-hover:underline decoration-[#244BFF] decoration-2 underline-offset-4 transition-colors">
                      {gstxpress.brandDisplayName}
                    </h3>
                    <p className="mt-1.5 text-[15px] text-[#626262]">
                      Meta Ads Campaign · Messaging Conversations
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 mt-2 shrink-0 text-[#626262] group-hover:text-[#244BFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </motion.article>
          )}
        </div>

        {/* Row 2: Pro Fitness Gym (5 cols) + VI by neyza. (7 cols) */}
        {(proFitness || vi) && (
          <div className="mt-16 sm:mt-24 lg:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
            {proFitness && (
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="lg:col-span-5 flex flex-col"
              >
                <Link
                  to={`/work/${proFitness.id}`}
                  className="group h-full flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F5F5F3] rounded-[8px]"
                >
                  <div className="relative flex-1 min-h-[280px] aspect-[16/10] lg:aspect-auto w-full overflow-hidden rounded-[8px] bg-[#F4F3EE] border border-[#DEDEDE]">
                    <img
                      src="/assets/aistudio/Pro_Fitness_Gym_16e51f05.webp"
                      alt="Pro Fitness Gym — floorplan and website concept cover artwork"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                    />
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#DEDEDE] flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-display text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#101010] group-hover:underline decoration-[#244BFF] decoration-2 underline-offset-4">
                        Pro Fitness Gym
                      </h3>
                      <p className="mt-1.5 text-[15px] text-[#626262]">
                        Interactive Website Concept · {proFitness.labelBadge || 'Studio Concept'} ·{' '}
                        <span className="tabular-nums">{proFitness.year}</span>
                      </p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 mt-2 shrink-0 text-[#626262] group-hover:text-[#244BFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </motion.article>
            )}

            {vi && (
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
                className="lg:col-span-7 flex flex-col"
              >
                <Link
                  to="/work/vi"
                  className="group h-full flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F5F5F3] rounded-[8px]"
                >
                  <div className="relative flex-1 min-h-[280px] aspect-[16/10] lg:aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[#DEDEDE]">
                    <div className="w-full h-full transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]">
                      <ViEditorialCover
                        imageSrc={vi.heroCover || vi.coverImage || undefined}
                        mobileImageSrc={vi.mobileCover}
                      />
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#DEDEDE] flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-display text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#101010] group-hover:underline decoration-[#244BFF] decoration-2 underline-offset-4">
                        VI by neyza.
                      </h3>
                      <p className="mt-1.5 text-[15px] text-[#626262]">
                        Website Development · Studio Concept ·{' '}
                        <span className="tabular-nums">{vi.year}</span>
                      </p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 mt-2 shrink-0 text-[#626262] group-hover:text-[#244BFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </motion.article>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
