import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import CursorGlow from '../components/CursorGlow';
import PageTransition from '../components/PageTransition';
import SectionEnquiryCTA from '../components/SectionEnquiryCTA';
import BluePeriod from '../components/BluePeriod';
import PropifyArtboard from '../components/PropifyArtboard';
import ViEditorialCover from '../components/ViEditorialCover';
import YummyBroCover from '../components/YummyBroCover';
import { getProjectPortfolioCover, projects } from '../data/projects';
import {
  ANURAG_MISHRA_META_ADS_CASE_STUDY,
  RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY,
  TAX_SERVICES_META_ADS_CASE_STUDY,
  isMetaAdsCaseStudyVisibleInCurrentEnv,
} from '../data/metaAdsCaseStudy';

type FilterKey = 'all' | 'websites' | 'meta-ads' | 'creative';

const WORK_FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'websites', label: 'Websites' },
  { key: 'meta-ads', label: 'Meta Ads' },
  { key: 'creative', label: 'Creative' },
];

interface PortfolioEntry {
  id: string;
  to: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  filterGroup: Exclude<FilterKey, 'all'>;
  year?: string;
  status?: string;
  kind: 'propify-artboard' | 'vi-cover' | 'yummy-bro-cover' | 'image' | 'meta-poster';
  image?: string;
  mobileImage?: string;
  imageAlt?: string;
  imagePosition?: string;
  poster?: {
    theme: 'blue' | 'black' | 'paper';
    eyebrow: string;
    period: string;
    primaryValue: string;
    primaryLabel: string;
    secondaryLine: string;
    spendLine: string;
    note: string;
  };
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function buildPortfolioEntries(): PortfolioEntry[] {
  const showMeta = isMetaAdsCaseStudyVisibleInCurrentEnv();
  const byId = new Map(projects.map((p) => [p.id, p]));
  const entries: PortfolioEntry[] = [];

  const propify = byId.get('propify');
  if (propify) {
    entries.push({
      id: propify.id,
      to: `/work/${propify.id}`,
      title: 'Propify',
      subtitle: 'Real Estate SaaS Platform',
      categoryLabel: 'Website Development',
      filterGroup: 'websites',
      year: propify.year,
      kind: 'propify-artboard',
    });
  }

  if (showMeta) {
    entries.push({
      id: TAX_SERVICES_META_ADS_CASE_STUDY.slug,
      to: TAX_SERVICES_META_ADS_CASE_STUDY.route,
      title: TAX_SERVICES_META_ADS_CASE_STUDY.brandDisplayName,
      subtitle: 'Meta Ads Messaging Campaign',
      categoryLabel: 'Meta Ads',
      filterGroup: 'meta-ads',
      year: '2026',
      kind: 'meta-poster',
      poster: {
        theme: 'blue',
        eyebrow: 'Featured ad · Meta Ads Manager',
        period: '12 Nov 2025 – 24 Jun 2026',
        primaryValue: TAX_SERVICES_META_ADS_CASE_STUDY.primaryMetric.value,
        primaryLabel: TAX_SERVICES_META_ADS_CASE_STUDY.primaryMetric.label,
        secondaryLine: `${TAX_SERVICES_META_ADS_CASE_STUDY.secondaryMetrics[0].value} per conversation started`,
        spendLine: `${TAX_SERVICES_META_ADS_CASE_STUDY.secondaryMetrics[1].value} actual spend`,
        note: 'Meta-reported conversations started, not qualified leads or sales.',
      },
    });
  }

  const proFitness = byId.get('pro-fitness-gym');
  if (proFitness) {
    entries.push({
      id: proFitness.id,
      to: `/work/${proFitness.id}`,
      title: proFitness.name,
      subtitle: 'Interactive Website Concept',
      categoryLabel: 'Website Development',
      filterGroup: 'websites',
      year: proFitness.year,
      status: proFitness.isConcept ? 'Studio Concept' : undefined,
      kind: 'image',
      image: proFitness.portfolioCover || '/images/projects/pro-fitness-gym/cover.webp',
      mobileImage: proFitness.mobileCover,
      imageAlt:
        'Pro Fitness Gym — interactive fitness website displayed against a concrete wall with cable weight stacks',
      imagePosition: 'object-center',
    });
  }

  const vi = byId.get('vi');
  if (vi) {
    entries.push({
      id: vi.id,
      to: '/work/vi',
      title: 'VI by neyza.',
      subtitle: 'Editorial Website Experience',
      categoryLabel: 'Website Development',
      filterGroup: 'websites',
      year: vi.year,
      status: vi.isConcept ? 'Studio Concept' : undefined,
      kind: 'vi-cover',
      image: vi.portfolioCover || vi.coverImage || undefined,
      mobileImage: vi.mobileCover,
      imageAlt: 'VI by neyza. — Editorial website design studio concept',
    });
  }

  const yummyBro = byId.get('yummy-bro');
  if (yummyBro) {
    entries.push({
      id: yummyBro.id,
      to: '/work/yummy-bro',
      title: yummyBro.name,
      subtitle: 'Restaurant Website Experience',
      categoryLabel: 'Website Development',
      filterGroup: 'websites',
      year: yummyBro.year,
      status: yummyBro.isConcept ? 'Studio Concept' : undefined,
      kind: 'yummy-bro-cover',
      image: yummyBro.portfolioCover || yummyBro.coverImage || undefined,
      mobileImage: yummyBro.mobileCover,
      imageAlt:
        'Yummy Bro — Interactive pizza restaurant website displayed on a studio monitor surrounded by red pizza boxes and a freshly baked pizza',
    });
  }

  const blymo = byId.get('blymo');
  if (blymo) {
    entries.push({
      id: blymo.id,
      to: `/work/${blymo.id}`,
      title: 'BLYMO',
      subtitle: 'Web3 Consultancy Pitch Deck',
      categoryLabel: 'Creative Content',
      filterGroup: 'creative',
      year: blymo.year,
      kind: 'image',
      image: getProjectPortfolioCover(blymo),
      mobileImage: blymo.mobileCover,
      imageAlt: 'BLYMO — Web3 consultancy pitch deck showcase',
      imagePosition: 'object-center',
    });
  }

  if (showMeta) {
    entries.push({
      id: ANURAG_MISHRA_META_ADS_CASE_STUDY.slug,
      to: ANURAG_MISHRA_META_ADS_CASE_STUDY.route,
      title: ANURAG_MISHRA_META_ADS_CASE_STUDY.client,
      subtitle: 'Meta Ads Messaging Campaign',
      categoryLabel: 'Meta Ads',
      filterGroup: 'meta-ads',
      year: ANURAG_MISHRA_META_ADS_CASE_STUDY.year,
      kind: 'meta-poster',
      poster: {
        theme: 'black',
        eyebrow: 'Meta Ads Manager · 1 ad set, 1 ad',
        period: ANURAG_MISHRA_META_ADS_CASE_STUDY.periodShort,
        primaryValue: ANURAG_MISHRA_META_ADS_CASE_STUDY.primaryMetric.value,
        primaryLabel: ANURAG_MISHRA_META_ADS_CASE_STUDY.primaryMetric.label,
        secondaryLine: `${ANURAG_MISHRA_META_ADS_CASE_STUDY.cardSecondaryMetric.value} per conversation`,
        spendLine: `${ANURAG_MISHRA_META_ADS_CASE_STUDY.kpis[2].value} advertising spend`,
        note: 'Meta-reported conversations started, not confirmed customers or sales.',
      },
    });

    entries.push({
      id: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.slug,
      to: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.route,
      title: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.client,
      subtitle: 'Meta Ads Lead Generation',
      categoryLabel: 'Meta Ads',
      filterGroup: 'meta-ads',
      year: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.year,
      status: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.periodBadge,
      kind: 'meta-poster',
      poster: {
        theme: 'paper',
        eyebrow: 'Meta Ads Manager · 1 ad set, 7 ads',
        period: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.periodShort,
        primaryValue: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.primaryMetric.value,
        primaryLabel: RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.primaryMetric.label,
        secondaryLine: `${RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.cardSecondaryMetric.value} cost per lead`,
        spendLine: `${RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.kpis[2].value} actual ad spend`,
        note: 'Meta lead form submissions, not confirmed sales.',
      },
    });
  }

  return entries;
}

function CampaignPoster({ entry }: { entry: PortfolioEntry }) {
  const p = entry.poster!;
  const surfaceClass =
    p.theme === 'blue'
      ? 'bg-[#244BFF] text-[#FFFFFF]'
      : p.theme === 'black'
      ? 'bg-[#101010] text-[#FFFFFF]'
      : 'bg-[#F5F5F3] text-[#101010] border border-[#DEDEDE]';

  const mutedText = p.theme === 'paper' ? 'text-[#626262]' : 'text-white/75';
  const divider = p.theme === 'paper' ? 'border-[#DEDEDE]' : 'border-white/25';
  const numberColor = p.theme === 'paper' ? 'text-[#244BFF]' : 'text-[#FFFFFF]';

  return (
    <div
      className={`w-full flex-1 rounded-[8px] p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-10 sm:gap-12 transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.018] ${surfaceClass}`}
    >
      <div className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.08em] ${mutedText}`}>
        <span>{p.eyebrow}</span>
        <span className="tabular-nums">{p.period}</span>
      </div>

      <div>
        <div
          className={`font-display font-bold tracking-[-0.05em] leading-[0.9] tabular-nums text-[clamp(3.25rem,5.8vw,5.25rem)] ${numberColor}`}
        >
          {p.primaryValue}
        </div>
        <p className={`mt-3 text-[16px] sm:text-[18px] ${p.theme === 'paper' ? 'text-[#101010]' : 'text-white/92'}`}>
          {p.primaryLabel}
        </p>
      </div>

      <div className={`pt-5 border-t space-y-1.5 ${divider}`}>
        <div className="font-display text-[21px] sm:text-[25px] font-semibold tracking-[-0.025em] tabular-nums">
          {p.secondaryLine}
        </div>
        <div className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[13px] ${mutedText}`}>
          <span className="tabular-nums">{p.spendLine}</span>
          <span className="text-[12px]">{p.note}</span>
        </div>
      </div>
    </div>
  );
}

function ProjectTile({
  entry,
  imageAspect = 'aspect-[16/10]',
  imageContainerBg = 'bg-[#101010]',
  className = '',
}: {
  entry: PortfolioEntry;
  imageAspect?: string;
  imageContainerBg?: string;
  className?: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, ease: EASE }}
      className={`h-full flex flex-col ${className}`}
    >
      <Link
        to={entry.to}
        className="group h-full flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-4 rounded-[8px]"
      >
        {entry.kind === 'propify-artboard' ? (
          <PropifyArtboard variant="ice" />
        ) : entry.kind === 'vi-cover' ? (
          <div
            className={`relative w-full overflow-hidden rounded-[8px] border border-[#DEDEDE] bg-[#EDEAE4] ${imageAspect}`}
          >
            <div className="w-full h-full transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]">
              <ViEditorialCover
                compact={false}
                imageSrc={entry.image}
                mobileImageSrc={entry.mobileImage}
                alt={entry.imageAlt || entry.title}
              />
            </div>
          </div>
        ) : entry.kind === 'yummy-bro-cover' ? (
          <div
            className={`relative w-full overflow-hidden rounded-[8px] border border-[#DEDEDE] bg-[#161412] ${imageAspect}`}
          >
            <div className="w-full h-full transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]">
              <YummyBroCover
                compact={false}
                imageSrc={entry.image}
                mobileImageSrc={entry.mobileImage}
                alt={entry.imageAlt || entry.title}
              />
            </div>
          </div>
        ) : entry.kind === 'meta-poster' ? (
          <CampaignPoster entry={entry} />
        ) : (
          <div
            className={`relative w-full overflow-hidden rounded-[8px] ${imageContainerBg} border border-[#DEDEDE] ${imageAspect}`}
          >
            <picture className="block w-full h-full">
              {entry.mobileImage && (
                <source media="(max-width: 639px)" srcSet={entry.mobileImage} />
              )}
              <img
                src={entry.image}
                alt={entry.imageAlt || entry.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className={`w-full h-full object-cover ${entry.imagePosition || 'object-center'} transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]`}
              />
            </picture>
          </div>
        )}

        <div className="mt-4 pt-3.5 border-t border-[#DEDEDE] flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-display text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#101010] group-hover:underline decoration-[#244BFF] decoration-2 underline-offset-4">
              {entry.title}
            </h2>
            <p className="mt-1 text-[14.5px] sm:text-[15px] text-[#626262]">
              {entry.categoryLabel}
              {entry.status ? ` · ${entry.status}` : ''}
              {entry.year ? (
                <>
                  {' '}
                  · <span className="tabular-nums">{entry.year}</span>
                </>
              ) : null}
            </p>
          </div>

          <ArrowUpRight className="w-5 h-5 mt-2 shrink-0 text-[#626262] group-hover:text-[#244BFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>
    </motion.article>
  );
}

export default function WorkPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category') || 'all';
  const activeFilter: FilterKey = WORK_FILTERS.some((f) => f.key === rawCategory)
    ? (rawCategory as FilterKey)
    : 'all';

  const allEntries = useMemo(() => buildPortfolioEntries(), []);
  const filteredEntries = useMemo(() => {
    if (activeFilter === 'all') return allEntries;
    return allEntries.filter((e) => e.filterGroup === activeFilter);
  }, [activeFilter, allEntries]);

  const handleFilterChange = (key: FilterKey) => {
    const next = new URLSearchParams(searchParams);
    if (key === 'all') next.delete('category');
    else next.set('category', key);
    setSearchParams(next, { replace: true });
  };

  const propify = allEntries.find((e) => e.id === 'propify');
  const gstxpress = allEntries.find((e) => e.id === TAX_SERVICES_META_ADS_CASE_STUDY.slug);
  const proFitness = allEntries.find((e) => e.id === 'pro-fitness-gym');
  const vi = allEntries.find((e) => e.id === 'vi');
  const yummyBro = allEntries.find((e) => e.id === 'yummy-bro');
  const blymo = allEntries.find((e) => e.id === 'blymo');
  const anurag = allEntries.find((e) => e.id === ANURAG_MISHRA_META_ADS_CASE_STUDY.slug);
  const research = allEntries.find((e) => e.id === RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY.slug);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#101010] selection:bg-[#244BFF]/15 relative">
      <Helmet>
        <title>Work | neyza. — Selected Websites, Meta Ads &amp; Creative Projects</title>
        <meta
          name="description"
          content="Explore websites, Meta Ads campaigns, presentation systems and interactive web concepts built by neyza. in New Delhi."
        />
        <link rel="canonical" href="https://neyza.xyz/work" />
        <meta property="og:title" content="Work | neyza." />
        <meta
          property="og:description"
          content="Selected websites, Meta Ads case studies, presentation systems and interactive digital concepts."
        />
        <meta property="og:url" content="https://neyza.xyz/work" />
        <meta property="og:type" content="website" />
      </Helmet>

      <CursorGlow />
      <Header />

      <PageTransition>
        <main className="pt-[108px] sm:pt-[124px] lg:pt-[136px] pb-20 sm:pb-28">
          <div className="neyza-container">
            {/* Compact Editorial Page Header so project artwork appears immediately */}
            <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-10 sm:mb-12">
              <div className="lg:col-span-7">
                <h1 className="font-display font-semibold tracking-[-0.055em] leading-[0.94] text-[#101010] text-[clamp(3.25rem,8vw,8rem)]">
                  <span className="whitespace-nowrap inline-block">
                    Work
                    <BluePeriod />
                  </span>
                </h1>
              </div>
              <div className="lg:col-span-5 lg:pb-2 space-y-2">
                <p className="text-[17px] sm:text-[18px] leading-[1.55] text-[#626262] max-w-md">
                  Websites, paid social campaigns, presentation systems and interactive concepts
                  built around clear business outcomes.
                </p>
              </div>
            </header>

            {/* Minimal Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-10 sm:mb-14 border-b border-[#DEDEDE]">
              <nav
                aria-label="Filter work by discipline"
                className="flex flex-wrap items-center gap-x-6 gap-y-2"
              >
                {WORK_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.key;
                  return (
                    <button
                      key={filter.key}
                      type="button"
                      onClick={() => handleFilterChange(filter.key)}
                      aria-pressed={isActive}
                      className={`relative pb-1.5 text-[14.5px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-sm ${
                        isActive ? 'text-[#101010]' : 'text-[#626262] hover:text-[#101010]'
                      }`}
                    >
                      {filter.label}
                      {isActive && (
                        <motion.span
                          layoutId="neyza-work-filter-underline"
                          transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#244BFF]"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>

              <p className="font-mono text-[12px] text-[#626262] tabular-nums shrink-0">
                {String(filteredEntries.length).padStart(2, '0')}{' '}
                {filteredEntries.length === 1 ? 'project' : 'projects'}
              </p>
            </div>

            {activeFilter === 'all' ? (
              <div className="space-y-16 sm:space-y-24">
                {/* Row 1: 7-col Propify + 5-col GSTXpress */}
                {(propify || gstxpress) && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
                    {propify && <ProjectTile entry={propify} className="lg:col-span-7" />}
                    {gstxpress && <ProjectTile entry={gstxpress} className="lg:col-span-5" />}
                  </div>
                )}

                {/* Row 2: 5-col Pro Fitness Gym + 7-col VI by neyza. */}
                {(proFitness || vi) && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
                    {proFitness && (
                      <ProjectTile
                        entry={proFitness}
                        imageAspect="aspect-[3/2]"
                        imageContainerBg="bg-[#EDEAE4]"
                        className="lg:col-span-5"
                      />
                    )}
                    {vi && (
                      <ProjectTile
                        entry={vi}
                        imageAspect="aspect-[3/2]"
                        imageContainerBg="bg-[#EDEAE4]"
                        className="lg:col-span-7"
                      />
                    )}
                  </div>
                )}

                {/* Row 3: 6-col Yummy Bro + 6-col BLYMO */}
                {(yummyBro || blymo) && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
                    {yummyBro && (
                      <ProjectTile
                        entry={yummyBro}
                        imageAspect="aspect-[3/2]"
                        imageContainerBg="bg-[#161412]"
                        className="lg:col-span-6"
                      />
                    )}
                    {blymo && (
                      <ProjectTile
                        entry={blymo}
                        imageAspect="aspect-[3/2]"
                        imageContainerBg="bg-[#EDEAE4]"
                        className="lg:col-span-6"
                      />
                    )}
                  </div>
                )}

                {/* Row 4: Asymmetric campaign compositions */}
                {(anurag || research) && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
                    {anurag && <ProjectTile entry={anurag} className="lg:col-span-5" />}
                    {research && <ProjectTile entry={research} className="lg:col-span-7" />}
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-8 items-stretch">
                {filteredEntries.map((entry, idx) => (
                  <div
                    key={entry.id}
                    className={`h-full ${
                      filteredEntries.length === 1 ||
                      (filteredEntries.length === 3 && idx === 0)
                        ? 'md:col-span-2'
                        : ''
                    }`}
                  >
                    <ProjectTile
                      entry={entry}
                      imageAspect="aspect-[3/2]"
                      imageContainerBg="bg-[#EDEAE4]"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>

        <SectionEnquiryCTA
          label="Next project"
          heading="Have a brief worth building properly"
        />
        <FooterSection />
      </PageTransition>
    </div>
  );
}
