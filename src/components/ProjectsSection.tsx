import React, { useCallback, useEffect, useRef } from 'react';
import { motion, useMotionValue, animate } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import {
  ADDITIONAL_META_ADS_CASE_STUDIES,
  isMetaAdsCaseStudyVisibleInCurrentEnv,
  TAX_SERVICES_META_ADS_CASE_STUDY,
  type MetaAdsCampaignRecord,
} from '../data/metaAdsCaseStudy';

function wrapOffset(val: number, halfWidth: number): number {
  if (halfWidth <= 0) return val;
  let next = val % halfWidth;
  if (next > 0) next -= halfWidth;
  return next;
}

export default function ProjectsSection() {
  const x = useMotionValue(0);

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstCardRef = useRef<HTMLDivElement>(null);

  const isHoveringRef = useRef(false);
  const isDraggingRef = useRef(false);
  const isNudgingRef = useRef(false);
  const wasDraggedRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const hasCapturedPointerRef = useRef(false);
  const dragAxisLockedRef = useRef<'none' | 'x' | 'y'>('none');
  const clearDragTimerRef = useRef<number | null>(null);
  const dragOriginRef = useRef({ clientX: 0, clientY: 0, startX: 0 });
  const nudgeControlsRef = useRef<{ stop: () => void } | null>(null);

  const getHalfWidth = useCallback(() => {
    const el = trackRef.current;
    return el ? el.scrollWidth / 2 : 0;
  }, []);

  const getCardStride = useCallback(() => {
    const card = firstCardRef.current;
    const track = trackRef.current;
    if (!card) return 440;
    const gap = track ? parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '32') : 32;
    return card.offsetWidth + (Number.isFinite(gap) ? gap : 32);
  }, []);

  const nudgeBy = useCallback(
    (delta: number) => {
      const half = getHalfWidth();
      if (half <= 0) return;

      nudgeControlsRef.current?.stop();
      isNudgingRef.current = true;
      const base = x.get();

      const ctrl = animate(0, delta, {
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          x.set(wrapOffset(base + latest, half));
        },
        onComplete: () => {
          isNudgingRef.current = false;
        },
        onStop: () => {
          isNudgingRef.current = false;
        },
      });
      nudgeControlsRef.current = ctrl;
    },
    [getHalfWidth, x]
  );

  const handleNext = useCallback(() => {
    nudgeBy(-getCardStride());
  }, [getCardStride, nudgeBy]);

  const handlePrev = useCallback(() => {
    nudgeBy(getCardStride());
  }, [getCardStride, nudgeBy]);

  // Continuous smooth right-to-left gallery drift
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 52;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isHoveringRef.current && !isDraggingRef.current && !isNudgingRef.current) {
        const half = getHalfWidth();
        if (half > 0) {
          x.set(wrapOffset(x.get() - speedPxPerSec * dt, half));
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      nudgeControlsRef.current?.stop();
      if (clearDragTimerRef.current !== null) {
        window.clearTimeout(clearDragTimerRef.current);
      }
    };
  }, [getHalfWidth, x]);

  // Keyboard arrows when section is visible
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const section = document.getElementById('projects-section');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        if (e.key === 'ArrowRight') handleNext();
        if (e.key === 'ArrowLeft') handlePrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleNext, handlePrev]);

  // Horizontal trackpad / wheel scrolling
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 1) {
        e.preventDefault();
        nudgeControlsRef.current?.stop();
        const half = getHalfWidth();
        if (half > 0) {
          x.set(wrapOffset(x.get() - e.deltaX, half));
        }
      }
    };

    viewport.addEventListener('wheel', onWheel, { passive: false });
    return () => viewport.removeEventListener('wheel', onWheel);
  }, [getHalfWidth, x]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (clearDragTimerRef.current !== null) {
      window.clearTimeout(clearDragTimerRef.current);
      clearDragTimerRef.current = null;
    }
    nudgeControlsRef.current?.stop();
    activePointerIdRef.current = e.pointerId;
    isDraggingRef.current = true;
    wasDraggedRef.current = false;
    hasCapturedPointerRef.current = false;
    dragAxisLockedRef.current = 'none';
    dragOriginRef.current = { clientX: e.clientX, clientY: e.clientY, startX: x.get() };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || activePointerIdRef.current !== e.pointerId) return;
    const dx = e.clientX - dragOriginRef.current.clientX;
    const dy = e.clientY - dragOriginRef.current.clientY;

    if (dragAxisLockedRef.current === 'none') {
      if (e.pointerType !== 'mouse' && Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
        dragAxisLockedRef.current = 'y';
        isDraggingRef.current = false;
        activePointerIdRef.current = null;
        return;
      }
      if (Math.abs(dx) <= 6) {
        return;
      }
      dragAxisLockedRef.current = 'x';
      wasDraggedRef.current = true;
      try {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.setPointerCapture(e.pointerId);
        }
        hasCapturedPointerRef.current = true;
      } catch {
        hasCapturedPointerRef.current = false;
      }
    }

    const half = getHalfWidth();
    if (half > 0) {
      x.set(wrapOffset(dragOriginRef.current.startX + dx, half));
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    isDraggingRef.current = false;
    activePointerIdRef.current = null;
    dragAxisLockedRef.current = 'none';

    if (hasCapturedPointerRef.current) {
      hasCapturedPointerRef.current = false;
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore if capture already ended
      }
    }

    if (wasDraggedRef.current) {
      clearDragTimerRef.current = window.setTimeout(() => {
        wasDraggedRef.current = false;
        clearDragTimerRef.current = null;
      }, 80);
    } else {
      wasDraggedRef.current = false;
    }
  };

  const handleViewportClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (wasDraggedRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const showMetaAdsCard = isMetaAdsCaseStudyVisibleInCurrentEnv();
  type CarouselCardItem =
    | { kind: 'standard'; project: (typeof projects)[number] }
    | { kind: 'meta-ads' }
    | { kind: 'meta-ads-campaign'; campaign: MetaAdsCampaignRecord };

  const baseItems: CarouselCardItem[] = [
    ...projects.map((project) => ({ kind: 'standard' as const, project })),
    ...(showMetaAdsCard ? [{ kind: 'meta-ads' as const }] : []),
    ...ADDITIONAL_META_ADS_CASE_STUDIES.map((campaign) => ({
      kind: 'meta-ads-campaign' as const,
      campaign,
    })),
  ];
  const repeatedItems = [...baseItems, ...baseItems];

  return (
    <section
      id="projects-section"
      className="relative w-full py-24 sm:py-32 lg:py-40 bg-[#F5F6FA] dark:bg-[#070709] text-[#0B0B11] dark:text-[#F7F7FA] overflow-hidden border-t border-zinc-200 dark:border-white/[0.06] transition-colors duration-300"
    >
      {/* Top Editorial Header Row */}
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 mb-14 sm:mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <span className="block text-[11px] font-mono font-medium uppercase tracking-[0.22em] text-[#3047FF] dark:text-[#B99CFF] mb-4">
              SELECTED WORK
            </span>
            <h2 className="font-display text-[40px] sm:text-[56px] lg:text-[68px] font-bold tracking-[-0.03em] leading-[1.03] text-[#0B0B11] dark:text-[#F7F7FA]">
              Creating digital
              <br />
              <span className="neyza-accent-serif font-normal">masterpieces.</span>
            </h2>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-end justify-between gap-6 lg:pb-1">
            <p className="text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0] max-w-xs">
              Selected studio commissions and conceptual explorations crafted for clarity, speed and market distinction.
            </p>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Scroll projects left"
                className="w-11 h-11 rounded-full border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#0D0D12] flex items-center justify-center text-[#0B0B11] dark:text-[#F7F7FA] hover:border-[#3047FF] dark:hover:border-[#B99CFF] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Scroll projects right"
                className="w-11 h-11 rounded-full border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#0D0D12] flex items-center justify-center text-[#0B0B11] dark:text-[#F7F7FA] hover:border-[#3047FF] dark:hover:border-[#B99CFF] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Continuous Right-to-Left Scrollable Portfolio Gallery */}
      <div
        ref={viewportRef}
        onMouseEnter={() => {
          isHoveringRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveringRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={handleViewportClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className="relative w-full overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
      >
        {/* Subtle Edge Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#F5F6FA] dark:from-[#070709] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#F5F6FA] dark:from-[#070709] to-transparent z-10" />

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex items-start gap-6 sm:gap-8 lg:gap-10 w-max pr-6 sm:pr-8 lg:pr-10 will-change-transform"
        >
          {repeatedItems.map((item, rawIdx) => {
            const itemIdx = rawIdx % baseItems.length;
            const isOffset = rawIdx % 2 === 1;
            const indexLabel = String(itemIdx + 1).padStart(2, '0');

            if (item.kind === 'meta-ads') {
              const study = TAX_SERVICES_META_ADS_CASE_STUDY;
              return (
                <div
                  key={`${study.slug}-${rawIdx}`}
                  ref={rawIdx === 0 ? firstCardRef : undefined}
                  className={`shrink-0 w-[80vw] sm:w-[56vw] md:w-[42vw] lg:w-[34vw] xl:w-[31vw] transition-transform duration-500 ease-out ${
                    isOffset ? 'mt-3 sm:mt-6' : ''
                  }`}
                >
                  <div className="group flex flex-col">
                    {/* Restrained Typographic Metric Card */}
                    <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.1] bg-[#0D0D12] shadow-[0_24px_70px_rgba(0,0,0,0.2)] dark:shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
                      <Link
                        to={study.route}
                        onClick={(e) => {
                          if (wasDraggedRef.current) e.preventDefault();
                        }}
                        draggable={false}
                        className="flex h-full w-full flex-col justify-between p-6 sm:p-7 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3047FF]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-sans text-xs font-medium text-[#3047FF]">
                            {study.brandDisplayName}
                          </span>
                          <span className="font-mono text-[11px] tracking-[0.18em] text-[#F7F7FA]/80">
                            {indexLabel} / 2025–2026
                          </span>
                        </div>

                        <div className="my-auto py-2">
                          <div className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[#F7F7FA] tabular-nums text-[clamp(2.5rem,5vw,3.5rem)]">
                            {study.primaryMetric.value}
                          </div>
                          <div className="mt-2 font-sans text-xs sm:text-sm text-[#B2B2C0]">
                            {study.primaryMetric.label}
                          </div>
                        </div>

                        <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-3.5">
                          <div className="min-w-0">
                            <span className="block font-display text-sm sm:text-base font-semibold tabular-nums text-[#F7F7FA]">
                              {study.secondaryMetrics[0].value}
                            </span>
                            <span className="block font-sans text-[11px] text-[#B2B2C0] truncate">
                              {study.secondaryMetrics[0].label}
                            </span>
                          </div>
                          <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full border border-white/25 bg-[#14141D] flex items-center justify-center text-white group-hover:bg-[#3047FF] group-hover:border-[#3047FF] transition-all duration-300">
                            <ArrowUpRight className="w-4 h-4" />
                          </div>
                        </div>
                      </Link>
                    </div>

                    {/* Clean Metadata Below Card */}
                    <div className="pt-5 text-left">
                      <div
                        className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] font-medium mb-2"
                        style={{ color: study.cardAccentColor }}
                      >
                        META ADS · CAMPAIGN EXECUTION
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] leading-snug mb-2">
                        {study.cardTitle}
                      </h3>

                      <p className="text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0] line-clamp-2 mb-4">
                        {study.cardSummary}
                      </p>

                      <Link
                        to={study.route}
                        onClick={(e) => {
                          if (wasDraggedRef.current) e.preventDefault();
                        }}
                        draggable={false}
                        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0B0B11] dark:text-[#F7F7FA] hover:text-[#3047FF] dark:hover:text-[#3047FF] transition-colors"
                      >
                        <span>VIEW PROJECT</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

            if (item.kind === 'meta-ads-campaign') {
              const { campaign } = item;
              return (
                <div
                  key={`${campaign.slug}-${rawIdx}`}
                  ref={rawIdx === 0 ? firstCardRef : undefined}
                  className={`shrink-0 w-[80vw] sm:w-[56vw] md:w-[42vw] lg:w-[34vw] xl:w-[31vw] transition-transform duration-500 ease-out ${
                    isOffset ? 'mt-3 sm:mt-6' : ''
                  }`}
                >
                  <div className="group flex flex-col">
                    {/* Restrained Typographic Metric Card (matches GSTXpress template) */}
                    <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.1] bg-[#0D0D12] shadow-[0_24px_70px_rgba(0,0,0,0.2)] dark:shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
                      <Link
                        to={campaign.route}
                        onClick={(e) => {
                          if (wasDraggedRef.current) e.preventDefault();
                        }}
                        draggable={false}
                        className="flex h-full w-full flex-col justify-between p-6 sm:p-7 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3047FF]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-sans text-xs font-medium text-[#3047FF]">
                            {campaign.client}
                          </span>
                          <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#F7F7FA]/80">
                            {campaign.periodBadge && (
                              <span className="text-[10px] tracking-[0.12em] uppercase text-[#B2B2C0]">
                                {campaign.periodBadge}
                              </span>
                            )}
                            <span>
                              {indexLabel} / {campaign.year}
                            </span>
                          </span>
                        </div>

                        <div className="my-auto py-2">
                          <div className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[#F7F7FA] tabular-nums text-[clamp(2.5rem,5vw,3.5rem)]">
                            {campaign.primaryMetric.value}
                          </div>
                          <div className="mt-2 font-sans text-xs sm:text-sm text-[#B2B2C0]">
                            {campaign.primaryMetric.label}
                          </div>
                        </div>

                        <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-3.5">
                          <div className="min-w-0">
                            <span className="block font-display text-sm sm:text-base font-semibold tabular-nums text-[#F7F7FA]">
                              {campaign.cardSecondaryMetric.value}
                            </span>
                            <span className="block font-sans text-[11px] text-[#B2B2C0] truncate">
                              {campaign.cardSecondaryMetric.label}
                            </span>
                          </div>
                          <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full border border-white/25 bg-[#14141D] flex items-center justify-center text-white group-hover:bg-[#3047FF] group-hover:border-[#3047FF] transition-all duration-300">
                            <ArrowUpRight className="w-4 h-4" />
                          </div>
                        </div>
                      </Link>
                    </div>

                    {/* Clean Metadata Below Card */}
                    <div className="pt-5 text-left">
                      <div
                        className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] font-medium mb-2"
                        style={{ color: campaign.accentColor }}
                      >
                        {campaign.eyebrow}
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] leading-snug mb-2">
                        {campaign.cardTitle}
                      </h3>

                      <p className="text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0] line-clamp-2 mb-4">
                        {campaign.cardSummary}
                      </p>

                      <Link
                        to={campaign.route}
                        onClick={(e) => {
                          if (wasDraggedRef.current) e.preventDefault();
                        }}
                        draggable={false}
                        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0B0B11] dark:text-[#F7F7FA] hover:text-[#3047FF] dark:hover:text-[#3047FF] transition-colors"
                      >
                        <span>VIEW PROJECT</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

            const { project } = item;

            return (
              <div
                key={`${project.id}-${rawIdx}`}
                ref={rawIdx === 0 ? firstCardRef : undefined}
                className={`shrink-0 w-[80vw] sm:w-[56vw] md:w-[42vw] lg:w-[34vw] xl:w-[31vw] transition-transform duration-500 ease-out ${
                  isOffset ? 'mt-3 sm:mt-6' : ''
                }`}
              >
                <div className="group flex flex-col">
                  {/* Image Card */}
                  <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.1] bg-[#0D0D12] shadow-[0_24px_70px_rgba(0,0,0,0.2)] dark:shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
                    <Link
                      to={`/work/${project.id}`}
                      onClick={(e) => {
                        if (wasDraggedRef.current) e.preventDefault();
                      }}
                      draggable={false}
                      className="block w-full h-full"
                    >
                      <img
                        src={project.coverImage || project.image}
                        alt={project.headline}
                        loading="lazy"
                        draggable={false}
                        className={`w-full h-full object-cover ${project.coverPosition ?? ''} transition-transform duration-700 ease-out group-hover:scale-105`}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-[#070709]/35" />

                      {/* Top Badge & Index/Year */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        {project.labelBadge ? (
                          <span className="px-3 py-1 rounded-full border border-white/15 bg-[#070709]/75 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.18em] text-[#F7F7FA]">
                            {project.labelBadge}
                          </span>
                        ) : (
                          <span />
                        )}
                        <span className="font-mono text-[11px] tracking-[0.18em] text-[#F7F7FA]/85">
                          {project.year ? `${indexLabel} / ${project.year}` : indexLabel}
                        </span>
                      </div>

                      {/* Bottom Right Action Circle */}
                      <div className="absolute bottom-4 right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/25 bg-[#070709]/55 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#3047FF] group-hover:border-[#3047FF] transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </Link>
                  </div>

                  {/* Clean Metadata Below Card */}
                  <div className="pt-5 text-left">
                    <div
                      className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] font-medium mb-2"
                      style={{ color: project.accentColor }}
                    >
                      {project.eyebrowTag}
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] leading-snug mb-2">
                      {project.headline}
                    </h3>

                    <p className="text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0] line-clamp-2 mb-4">
                      {project.desc}
                    </p>

                    <Link
                      to={`/work/${project.id}`}
                      onClick={(e) => {
                        if (wasDraggedRef.current) e.preventDefault();
                      }}
                      draggable={false}
                      className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0B0B11] dark:text-[#F7F7FA] hover:text-[#3047FF] dark:hover:text-[#B99CFF] transition-colors"
                    >
                      <span>VIEW PROJECT</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
