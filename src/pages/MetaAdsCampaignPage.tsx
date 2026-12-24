import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { animate, motion, useInView } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Eye,
  Maximize2,
} from 'lucide-react';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import MetaAdsProofLightbox from '../components/MetaAdsProofLightbox';
import {
  formatIndianCurrencyValue,
  type MetaAdsCampaignRecord,
} from '../data/metaAdsCaseStudy';

interface AnimatedMetricProps {
  value: number;
  decimals: number;
  prefix?: string;
  useIndianGrouping?: boolean;
  fallback: string;
}

function AnimatedMetricValue({
  value,
  decimals,
  prefix = '',
  useIndianGrouping = true,
  fallback,
}: AnimatedMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(fallback);

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplay(fallback);
      return;
    }

    const controls = animate(0, value, {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplay(
          formatIndianCurrencyValue(latest, decimals, prefix, useIndianGrouping)
        );
      },
      onComplete: () => {
        setDisplay(fallback);
      },
    });

    return () => {
      controls.stop();
    };
  }, [isInView, value, decimals, prefix, useIndianGrouping, fallback]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

interface MetaAdsCampaignPageProps {
  campaign: MetaAdsCampaignRecord;
}

export default function MetaAdsCampaignPage({ campaign }: MetaAdsCampaignPageProps) {
  const [isProofOpen, setIsProofOpen] = useState(false);
  const proofButtonRef = useRef<HTMLButtonElement | null>(null);

  const primaryProof = campaign.proofScreenshots[0];
  const secondaryLightboxMetrics = campaign.kpis
    .slice(1)
    .map((kpi) => ({ value: kpi.value, label: kpi.label }));

  return (
    <div className="min-h-screen bg-[#070709] text-[#F7F7FA] font-sans selection:bg-[#3047FF]/30">
      <Helmet>
        <title>{campaign.seoTitle}</title>
        <meta name="description" content={campaign.seoDescription} />
      </Helmet>

      <Header />

      <main className="pt-28 sm:pt-32 lg:pt-36 pb-20 sm:pb-28">
        {/* 01 / RESULTS HERO */}
        <section
          aria-labelledby={`${campaign.slug}-heading`}
          className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12"
        >
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#B2B2C0] mb-8 sm:mb-10"
          >
            <Link
              to="/"
              className="hover:text-[#F7F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] rounded-sm transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30 shrink-0" aria-hidden="true" />
            <Link
              to="/#projects-section"
              className="hover:text-[#F7F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] rounded-sm transition-colors"
            >
              Work
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30 shrink-0" aria-hidden="true" />
            <span className="text-[#F7F7FA]" aria-current="page">
              {campaign.client}
            </span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="w-full min-w-0"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-6">
              <p className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.18em] uppercase text-[#3047FF]">
                <span>{campaign.eyebrow}</span>
                <span aria-hidden="true" className="mx-2 text-white/30">·</span>
                <span className="text-[#F7F7FA]">{campaign.client}</span>
              </p>
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#B2B2C0]">
                {campaign.projectNumber} / {campaign.year}
                {campaign.periodBadge ? ` · ${campaign.periodBadge}` : ''}
              </span>
            </div>

            <h1
              id={`${campaign.slug}-heading`}
              className="font-display font-bold tracking-[-0.035em] leading-[1.02] text-[#F7F7FA] text-[clamp(2.25rem,6.5vw,4.75rem)] max-w-4xl"
            >
              {campaign.client}
            </h1>

            <p className="mt-3 sm:mt-4 font-display text-xl sm:text-3xl font-medium tracking-[-0.02em] text-[#B2B2C0]">
              {campaign.headline}
            </p>

            {/* Primary Metric Callout */}
            <div className="mt-8 sm:mt-10 border-t border-white/10 pt-6 sm:pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-6 min-w-0">
                <div className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[#F7F7FA] text-[clamp(3.25rem,11vw,6.75rem)]">
                  <AnimatedMetricValue
                    value={campaign.primaryMetric.numericValue}
                    decimals={campaign.primaryMetric.decimals}
                    fallback={campaign.primaryMetric.value}
                  />
                </div>
                <p className="mt-3 font-display text-base sm:text-xl font-medium tracking-[-0.015em] text-[#F7F7FA]">
                  {campaign.primaryMetric.label}
                </p>
              </div>

              <div className="lg:col-span-6 min-w-0 space-y-3">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B2B2C0]">
                  Project Overview
                </h2>
                <p className="font-sans text-[15px] sm:text-base leading-relaxed text-[#B2B2C0] max-w-2xl">
                  {campaign.overview}
                </p>
              </div>
            </div>

            {/* Source & Metric Boundary Clarification */}
            <div className="mt-6 sm:mt-8 border-t border-white/[0.08] pt-5 space-y-2 max-w-3xl">
              <p className="font-sans text-sm font-medium text-[#F7F7FA]/90">
                {campaign.sourceLine}
              </p>
              <p className="font-sans text-[13px] leading-relaxed text-[#B2B2C0]">
                {campaign.metricClarification}
              </p>
            </div>
          </motion.div>
        </section>

        {/* 02 / KEY PERFORMANCE INDICATORS */}
        <section
          aria-labelledby={`${campaign.slug}-kpi-heading`}
          className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 mt-14 sm:mt-20"
        >
          <div className="mb-5">
            <h2
              id={`${campaign.slug}-kpi-heading`}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3047FF]"
            >
              Key Performance Indicators
            </h2>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              campaign.kpis.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } divide-y sm:divide-y-0 sm:divide-x divide-white/10 rounded-xl border border-white/10 bg-[#0D0D12] overflow-hidden`}
          >
            {campaign.kpis.map((kpi) => (
              <motion.div
                key={kpi.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 sm:p-7 lg:p-8 min-w-0"
              >
                <span className="block font-mono text-[11px] font-medium tabular-nums text-[#B2B2C0] mb-4">
                  {kpi.step}
                </span>
                <div className="font-display font-semibold tracking-[-0.025em] leading-[1.08] text-[#F7F7FA] text-[clamp(1.6rem,3.6vw,2.25rem)]">
                  <AnimatedMetricValue
                    value={kpi.numericValue}
                    decimals={kpi.decimals}
                    prefix={kpi.prefix}
                    useIndianGrouping={kpi.useIndianGrouping ?? true}
                    fallback={kpi.value}
                  />
                </div>
                <p className="mt-2 font-sans text-sm text-[#B2B2C0]">{kpi.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 03 / CAMPAIGN STRUCTURE & REPORTING INSIGHTS */}
        <section
          aria-labelledby={`${campaign.slug}-structure-heading`}
          className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 mt-10 sm:mt-12"
        >
          <div className="rounded-xl border border-white/10 bg-[#0D0D12] p-6 sm:p-8 lg:p-10">
            <h2
              id={`${campaign.slug}-structure-heading`}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3047FF] mb-6"
            >
              Campaign Structure
            </h2>

            <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 border-b border-white/10 pb-7">
              {campaign.structure.map((item) => (
                <div key={item.label} className="min-w-0">
                  <dt className="font-sans text-xs text-[#B2B2C0] mb-1.5">
                    {item.label}
                  </dt>
                  <dd className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#F7F7FA] tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="pt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className={campaign.reportingInsights?.length ? 'lg:col-span-7 space-y-3' : 'lg:col-span-12 space-y-2'}>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B2B2C0]">
                  Result Summary
                </p>
                <p className="font-display text-lg sm:text-2xl font-semibold tracking-tight text-[#F7F7FA] leading-snug">
                  {campaign.resultSummary}
                </p>
              </div>

              {campaign.reportingInsights && campaign.reportingInsights.length > 0 && (
                <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-8 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B2B2C0]">
                    Reporting Insights
                  </p>
                  <ul className="space-y-2.5">
                    {campaign.reportingInsights.map((insight) => (
                      <li
                        key={insight}
                        className="font-sans text-sm leading-relaxed text-[#B2B2C0]"
                      >
                        {insight}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 04 / PERFORMANCE EVIDENCE (ORIGINAL SCREENSHOT) */}
        <section
          aria-labelledby={`${campaign.slug}-evidence-heading`}
          className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 mt-10 sm:mt-12"
        >
          <div className="rounded-xl border border-white/10 bg-[#0D0D12] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3047FF] mb-2">
                  Performance Evidence
                </p>
                <h2
                  id={`${campaign.slug}-evidence-heading`}
                  className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F7F7FA]"
                >
                  Original Meta Ads Manager screenshot
                </h2>
              </div>

              <button
                ref={proofButtonRef}
                type="button"
                onClick={() => setIsProofOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={isProofOpen}
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-lg border border-white/15 bg-[#14141D] px-5 py-2.5 font-sans text-sm font-medium text-[#F7F7FA] hover:border-[#3047FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Eye className="h-4 w-4 text-[#3047FF]" strokeWidth={1.75} aria-hidden="true" />
                <span>Enlarge screenshot</span>
              </button>
            </div>

            {primaryProof && (
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => setIsProofOpen(true)}
                  aria-label={`Enlarge ${primaryProof.title}`}
                  className="group relative block w-full overflow-hidden rounded-xl border border-white/10 bg-[#070709] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] cursor-zoom-in"
                >
                  <img
                    src={primaryProof.src}
                    alt={primaryProof.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="block w-full h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#070709]/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F7F7FA] backdrop-blur-md">
                    <Maximize2 className="h-3 w-3 text-[#3047FF]" aria-hidden="true" />
                    <span>View full size</span>
                  </span>
                </button>

                <p className="font-sans text-xs leading-relaxed text-[#B2B2C0]">
                  {primaryProof.caption}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* 05 / PREVIOUS & NEXT PROJECT NAVIGATION */}
        <section
          aria-label="Project navigation"
          className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 mt-12 sm:mt-16"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-8">
            <Link
              to={campaign.prevProject.to}
              className="group flex items-center gap-4 rounded-xl border border-white/10 bg-[#0D0D12] p-5 sm:p-6 hover:border-[#3047FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF]"
            >
              <div className="w-10 h-10 shrink-0 rounded-full border border-white/15 bg-[#14141D] flex items-center justify-center text-[#F7F7FA] group-hover:bg-[#3047FF] group-hover:border-[#3047FF] transition-colors">
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#B2B2C0] mb-1">
                  Previous Project
                </span>
                <span className="block font-display text-base sm:text-lg font-semibold text-[#F7F7FA] truncate">
                  {campaign.prevProject.label}
                </span>
              </div>
            </Link>

            <Link
              to={campaign.nextProject.to}
              className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0D0D12] p-5 sm:p-6 hover:border-[#3047FF] transition-colors sm:text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF]"
            >
              <div className="min-w-0 flex-1">
                <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#B2B2C0] mb-1">
                  Next Project
                </span>
                <span className="block font-display text-base sm:text-lg font-semibold text-[#F7F7FA] truncate">
                  {campaign.nextProject.label}
                </span>
              </div>
              <div className="w-10 h-10 shrink-0 rounded-full border border-white/15 bg-[#14141D] flex items-center justify-center text-[#F7F7FA] group-hover:bg-[#3047FF] group-hover:border-[#3047FF] transition-colors">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <MetaAdsProofLightbox
        isOpen={isProofOpen}
        onClose={() => setIsProofOpen(false)}
        returnFocusToRef={proofButtonRef}
        proofScreenshots={campaign.proofScreenshots}
        sourceLine={campaign.sourceLine}
        primaryMetricValue={campaign.primaryMetric.value}
        primaryMetricLabel={campaign.primaryMetric.label}
        secondaryMetrics={secondaryLightboxMetrics}
      />

      <FooterSection />
    </div>
  );
}
