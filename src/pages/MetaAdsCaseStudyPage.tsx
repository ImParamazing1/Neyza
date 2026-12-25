import React, { useRef, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowRight, BarChart2, ChevronRight, Eye, Film, Maximize2, SlidersHorizontal } from 'lucide-react';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import MetaAdsProofLightbox from '../components/MetaAdsProofLightbox';
import {
  getMetaAdsClientName,
  isMetaAdsCaseStudyVisibleInCurrentEnv,
  META_ADS_CASE_STUDY_PUBLISH_CONFIG,
  TAX_SERVICES_META_ADS_CASE_STUDY,
  type MetaAdsDailyPoint,
} from '../data/metaAdsCaseStudy';

function DailyConversationsChart({ points }: { points: ReadonlyArray<MetaAdsDailyPoint> }) {
  if (points.length < 2) return null;

  const width = 640;
  const height = 180;
  const padX = 16;
  const padY = 18;
  const maxVal = Math.max(...points.map((p) => p.conversations), 1);

  const coords = points.map((pt, idx) => {
    const x = padX + (idx / (points.length - 1)) * (width - padX * 2);
    const y = height - padY - (pt.conversations / maxVal) * (height - padY * 2);
    return { x, y, ...pt };
  });

  const polylinePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');

  return (
    <div className="mt-8 border-t border-white/10 pt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <h3 className="font-display text-sm font-semibold text-[#F7F7FA]">
          Daily messaging conversations started
        </h3>
        <span className="font-sans text-xs text-[#B2B2C0] tabular-nums">
          {points[0].date} — {points[points.length - 1].date}
        </span>
      </div>
      <div className="rounded-lg border border-white/10 bg-[#070709] p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Daily messaging conversations started from approved Meta Ads Manager export"
          className="w-full h-36 overflow-visible"
        >
          <line
            x1={padX}
            y1={height - padY}
            x2={width - padX}
            y2={height - padY}
            stroke="rgba(247,247,250,0.12)"
            strokeWidth="1"
          />
          <polyline
            fill="none"
            stroke="#3047FF"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={polylinePoints}
          />
        </svg>
      </div>
    </div>
  );
}

const STEP_ICONS = [Film, SlidersHorizontal, BarChart2] as const;

export default function MetaAdsCaseStudyPage() {
  const [isProofOpen, setIsProofOpen] = useState(false);
  const [activeProofIndex, setActiveProofIndex] = useState(0);
  const proofButtonRef = useRef<HTMLButtonElement | null>(null);

  if (!isMetaAdsCaseStudyVisibleInCurrentEnv()) {
    return <Navigate to="/" replace />;
  }

  const study = TAX_SERVICES_META_ADS_CASE_STUDY;
  const { isPublishedPublicly, approvedBrandName, approvedCreativeMedia, approvedProofScreenshot, approvedDailyExport } =
    META_ADS_CASE_STUDY_PUBLISH_CONFIG;

  const clientLabel = getMetaAdsClientName(approvedBrandName);
  const creativeAsset = approvedCreativeMedia ? study.creativeAsset : null;
  const proofScreenshots = approvedProofScreenshot ? study.proofScreenshots : [];
  const activeProof = proofScreenshots[activeProofIndex] ?? proofScreenshots[0] ?? null;
  const dailySeries = approvedDailyExport ? study.dailyConversationsSeries : [];
  const hasCreative = creativeAsset !== null;

  return (
    <div className="min-h-screen bg-[#070709] text-[#F7F7FA] font-sans selection:bg-[#3047FF]/30">
      <Helmet>
        <title>{`${clientLabel} — Meta Ads Case Study | neyza.`}</title>
        <meta
          name="description"
          content="Meta Ads campaign execution case study: 17,079 messaging conversations started at ₹10.62 cost per conversation."
        />
        {!isPublishedPublicly && <meta name="robots" content="noindex, nofollow" />}
      </Helmet>

      <Header />

      <main className="pt-28 sm:pt-32 lg:pt-36 pb-20 sm:pb-28">
        {/* 01 / RESULTS HERO */}
        <section
          aria-labelledby="meta-ads-results-heading"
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
              {clientLabel}
            </span>
          </nav>

          <div
            className={
              hasCreative
                ? 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start'
                : 'w-full'
            }
          >
            {/* Results Column (always rendered first on mobile and desktop) */}
            <div className={hasCreative ? 'lg:col-span-8 min-w-0' : 'w-full min-w-0'}>
              <p className="font-sans text-[13px] sm:text-sm font-medium text-[#3047FF] mb-5 sm:mb-6">
                <span>{study.eyebrow}</span>
                {approvedBrandName && (
                  <>
                    <span aria-hidden="true" className="mx-2 text-white/30">·</span>
                    <span className="text-[#F7F7FA]">{clientLabel}</span>
                  </>
                )}
              </p>

              <h1
                id="meta-ads-results-heading"
                className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[#F7F7FA] tabular-nums text-[clamp(3.25rem,12vw,7.75rem)]"
              >
                {study.primaryMetric.value}
              </h1>

              <p className="mt-3 sm:mt-4 font-display text-lg sm:text-2xl font-medium tracking-[-0.015em] text-[#F7F7FA]">
                {study.primaryMetric.label}
              </p>

              {/* Restrained 2-column secondary strip separated by a fine rule */}
              <div className="mt-8 sm:mt-10 border-t border-white/10 pt-6 sm:pt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                  {study.secondaryMetrics.map((metric, idx) => (
                    <div
                      key={metric.label}
                      className={
                        idx === 0
                          ? 'pb-5 sm:pb-0 sm:pr-8 min-w-0'
                          : 'pt-5 sm:pt-0 sm:pl-8 min-w-0'
                      }
                    >
                      <div className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F7F7FA] tabular-nums text-[clamp(1.5rem,5.2vw,2.5rem)]">
                        {metric.value}
                      </div>
                      <div className="mt-1.5 font-sans text-sm text-[#B2B2C0]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Source & Metric Boundary Clarification */}
              <div className="mt-6 sm:mt-8 border-t border-white/[0.08] pt-5 space-y-2 max-w-3xl">
                <p className="font-sans text-sm font-medium text-[#F7F7FA]/90">
                  {study.sourceLine}
                </p>
                <p className="font-sans text-[13px] leading-relaxed text-[#B2B2C0]">
                  {study.metricClarification}
                </p>
              </div>
            </div>

            {/* Optional Right Column: Slim 9:16 Client-Supplied Creative (omitted when null) */}
            {creativeAsset && (
              <div className="lg:col-span-4 w-full flex flex-col lg:items-end">
                <div className="w-full max-w-[300px] sm:max-w-[320px]">
                  <p className="font-sans text-xs font-medium text-[#B2B2C0] mb-3">
                    Client-supplied creative
                  </p>
                  <div className="aspect-[9/16] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0D0D12]">
                    {creativeAsset.type === 'video' ? (
                      <video
                        src={creativeAsset.src}
                        poster={creativeAsset.poster}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={creativeAsset.alt}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={creativeAsset.src}
                        alt={creativeAsset.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 02 / WHO DID WHAT */}
        <section
          aria-labelledby="meta-ads-process-heading"
          className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 mt-14 sm:mt-20"
        >
          <h2 id="meta-ads-process-heading" className="sr-only">
            Who did what
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 rounded-xl border border-white/10 bg-[#0D0D12]">
            {study.whoDidWhat.map((item, idx) => {
              const Icon = STEP_ICONS[idx] || Film;
              return (
                <div key={item.step} className="p-6 sm:p-7 lg:p-8">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-sans text-xs font-medium tabular-nums text-[#B2B2C0]">
                      {item.step}
                    </span>
                    <Icon
                      className="h-4 w-4 text-[#3047FF]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#F7F7FA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-[#B2B2C0]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 03 / CREATIVE TAKEAWAY + PROOF */}
        <section
          aria-labelledby="meta-ads-takeaway-heading"
          className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 mt-10 sm:mt-12"
        >
          <div className="rounded-xl border border-white/10 bg-[#0D0D12] p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 min-w-0">
                <p className="font-sans text-xs font-medium text-[#3047FF] mb-3">
                  Creative retention context
                </p>
                <div
                  id="meta-ads-takeaway-heading"
                  className="font-display font-bold tracking-[-0.03em] leading-[1.05] text-[#F7F7FA] tabular-nums text-[clamp(1.75rem,4.5vw,2.75rem)]"
                >
                  {study.creativeTakeaway.focalMetric}
                </div>
                <p className="mt-2 font-sans text-sm text-[#B2B2C0] tabular-nums">
                  {study.creativeTakeaway.contextMetric}
                </p>
                <p className="mt-2 font-sans text-xs text-[#B2B2C0]/90 tabular-nums">
                  {study.creativeTakeaway.retentionSupportingLine}
                </p>
              </div>

              <div className="lg:col-span-7 min-w-0 lg:border-l lg:border-white/10 lg:pl-10">
                <p className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#F7F7FA]">
                  {study.creativeTakeaway.nextTest}
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#B2B2C0]">
                  {study.creativeTakeaway.statusClarification}
                </p>

                <div className="mt-6">
                  <button
                    ref={proofButtonRef}
                    type="button"
                    onClick={() => setIsProofOpen(true)}
                    aria-haspopup="dialog"
                    aria-expanded={isProofOpen}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-lg border border-white/15 bg-[#14141D] px-5 py-2.5 font-sans text-sm font-medium text-[#F7F7FA] hover:border-[#3047FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="h-4 w-4 text-[#3047FF]" strokeWidth={1.75} aria-hidden="true" />
                    <span>Enlarge Ads Manager proof</span>
                  </button>
                </div>
              </div>
            </div>

            {activeProof && (
              <div className="mt-8 border-t border-white/10 pt-8 space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3047FF] mb-1.5">
                      Ads Manager proof
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#F7F7FA]">
                      {activeProof.title}
                    </h3>
                  </div>

                  {proofScreenshots.length > 1 && (
                    <div
                      role="tablist"
                      aria-label="Ads Manager proof views"
                      className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#070709] p-1"
                    >
                      {proofScreenshots.map((shot, idx) => {
                        const selected = idx === activeProofIndex;
                        return (
                          <button
                            key={shot.id}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setActiveProofIndex(idx)}
                            className={`min-h-[38px] rounded-md px-3.5 py-1.5 font-sans text-xs font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] ${
                              selected
                                ? 'bg-[#3047FF] text-white'
                                : 'text-[#B2B2C0] hover:text-[#F7F7FA]'
                            }`}
                          >
                            {shot.tabLabel}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setIsProofOpen(true)}
                  aria-label={`Enlarge ${activeProof.title}`}
                  className="group relative block w-full overflow-hidden rounded-xl border border-white/10 bg-[#070709] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] cursor-zoom-in"
                >
                  <img
                    src={activeProof.src}
                    alt={activeProof.alt}
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="block w-full h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#070709]/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F7F7FA] backdrop-blur-md">
                    <Maximize2 className="h-3 w-3 text-[#3047FF]" aria-hidden="true" />
                    <span>View full size</span>
                  </span>
                </button>

                <p className="font-sans text-xs leading-relaxed text-[#B2B2C0]">
                  {activeProof.caption}
                </p>
              </div>
            )}

            <DailyConversationsChart points={dailySeries} />
          </div>
        </section>

        {/* 04 / PREVIOUS & NEXT PROJECT NAVIGATION */}
        <section
          aria-label="Project navigation"
          className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 mt-12 sm:mt-16"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-8">
            <Link
              to="/work/chronix"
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
                  CHRONIX — Performance Ad System
                </span>
              </div>
            </Link>

            <Link
              to="/work/anurag-mishra-meta-ads"
              className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0D0D12] p-5 sm:p-6 hover:border-[#3047FF] transition-colors sm:text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF]"
            >
              <div className="min-w-0 flex-1">
                <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#B2B2C0] mb-1">
                  Next Project
                </span>
                <span className="block font-display text-base sm:text-lg font-semibold text-[#F7F7FA] truncate">
                  Anurag Mishra — Meta Ads Campaign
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
        proofScreenshots={proofScreenshots}
        sourceLine={study.sourceLine}
        primaryMetricValue={study.primaryMetric.value}
        secondaryMetrics={study.secondaryMetrics}
        initialIndex={activeProofIndex}
      />

      <FooterSection />
    </div>
  );
}
