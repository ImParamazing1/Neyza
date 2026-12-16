import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, animate } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const STAGES = [
  {
    id: 0,
    stage: 'Stage 01',
    title: 'Be discovered',
    capability: 'Google Business Profile',
    slug: '/services/google-business-profile',
    accent: '#38D9FF',
    image: '/assets/aistudio/Electric_Cobalt_Location_Pin_9fb267d7.png',
    summary:
      'Capture nearby and high-intent searchers the moment they look for what you offer on Google Search and Maps.',
    outcome:
      'Accurate categories, service listings, verified photos, and structured review signals make you easy to find and trust locally.',
  },
  {
    id: 1,
    stage: 'Stage 02',
    title: 'Be noticed',
    capability: 'Creative Content',
    slug: '/services/creative-content',
    accent: '#B99CFF',
    image: '/assets/aistudio/Cobalt_play_button_on_floating_acrylic_cards_fffab97a.png',
    summary:
      'Earn attention across feeds with intentional reels, short-form storytelling, and high-contrast visual direction.',
    outcome:
      'Consistent creative craft makes people pause scrolling, remember your brand, and associate your name with authority.',
  },
  {
    id: 2,
    stage: 'Stage 03',
    title: 'Create demand',
    capability: 'Meta Advertising',
    slug: '/services/performance-marketing',
    accent: '#8247FF',
    image: '/assets/aistudio/Sculptural_cobalt_target_with_cyan_arrow_0d8e57ef.png',
    summary:
      'Put your strongest creative angles and clear offers directly in front of qualified audiences ready to enquire.',
    outcome:
      'Structured campaign testing and audience segmentation generate steady inbound conversations without wasted impressions.',
  },
  {
    id: 3,
    stage: 'Stage 04',
    title: 'Build trust & convert',
    capability: 'Websites & Landing Pages',
    slug: '/services/website-development',
    accent: '#3047FF',
    image: '/assets/aistudio/Cobalt_cursor_over_a_translucent_browser_window_6463d699.png',
    summary:
      'Turn interested visitors into serious enquiries through fast, focused web architecture and clear pathways.',
    outcome:
      'Editorial storytelling, social proof, and frictionless WhatsApp or form capture remove hesitation when buyers compare options.',
  },
  {
    id: 4,
    stage: 'Stage 05',
    title: 'Measure & improve',
    capability: 'Performance Optimisation',
    slug: '/services/performance-marketing',
    accent: '#B99CFF',
    image: '/assets/aistudio/Cobalt_Growth_Bars_with_Cyan_Sweep_8044bb49.png',
    summary:
      'Review real enquiry quality, creative engagement, and conversion feedback to sharpen every part of the system.',
    outcome:
      'Continuous iteration keeps campaigns resilient and compounds returns as your market positioning strengthens.',
  },
] as const;

const STAGE_ARTWORK_MASK_CLASSES =
  'w-full h-full object-contain scale-110 mix-blend-multiply dark:mix-blend-normal [mask-image:radial-gradient(circle_at_center,black_32%,rgba(0,0,0,0.75)_48%,transparent_72%)] [-webkit-mask-image:radial-gradient(circle_at_center,black_32%,rgba(0,0,0,0.75)_48%,transparent_72%)]';

function wrapOffset(val: number, halfWidth: number): number {
  if (halfWidth <= 0) return val;
  let next = val % halfWidth;
  if (next > 0) next -= halfWidth;
  return next;
}

export default function ProcessSection() {
  const x = useMotionValue(0);
  const trackPercent = useMotionValue(0);

  const [activeStage, setActiveStage] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstCardRef = useRef<HTMLDivElement>(null);

  const activeStageRef = useRef(0);
  const isHoveringRef = useRef(false);
  const isDraggingRef = useRef(false);
  const isNudgingRef = useRef(false);
  const wasDraggedRef = useRef(false);
  const dragOriginRef = useRef({ clientX: 0, startX: 0 });
  const nudgeControlsRef = useRef<{ stop: () => void } | null>(null);

  const markImageFailed = (stageId: number) => {
    setFailedImages((prev) => (prev[stageId] ? prev : { ...prev, [stageId]: true }));
  };

  const getHalfWidth = useCallback(() => {
    const el = trackRef.current;
    return el ? el.scrollWidth / 2 : 0;
  }, []);

  const getCardStride = useCallback(() => {
    const card = firstCardRef.current;
    const track = trackRef.current;
    if (!card) return 520;
    const gap = track
      ? parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '24')
      : 24;
    return card.offsetWidth + (Number.isFinite(gap) ? gap : 24);
  }, []);

  const syncProgressFromX = useCallback(
    (currentX: number, halfWidth: number) => {
      if (halfWidth <= 0) return;
      const wrapped = wrapOffset(currentX, halfWidth);
      const progress = Math.min(1, Math.max(0, -wrapped / halfWidth));

      // Continuous periodic path progress (0..0.8 maps 0%..100%; 0.8..1.0 smoothly returns to 0%)
      const barPct =
        progress <= 0.8
          ? (progress / 0.8) * 100
          : Math.max(0, ((1 - progress) / 0.2) * 100);
      trackPercent.set(barPct);

      const nextIdx = Math.floor((progress * STAGES.length + 0.15) % STAGES.length);
      if (nextIdx !== activeStageRef.current) {
        activeStageRef.current = nextIdx;
        setActiveStage(nextIdx);
      }
    },
    [trackPercent]
  );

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
          const nextX = wrapOffset(base + latest, half);
          x.set(nextX);
          syncProgressFromX(nextX, half);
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
    [getHalfWidth, syncProgressFromX, x]
  );

  const handleNext = useCallback(() => {
    nudgeBy(-getCardStride());
  }, [getCardStride, nudgeBy]);

  const handlePrev = useCallback(() => {
    nudgeBy(getCardStride());
  }, [getCardStride, nudgeBy]);

  const jumpToStage = useCallback(
    (stageIndex: number) => {
      const half = getHalfWidth();
      if (half <= 0) return;

      const stride = half / STAGES.length;
      const targetWrapped = wrapOffset(-stageIndex * stride, half);
      const currentWrapped = wrapOffset(x.get(), half);

      let delta = targetWrapped - currentWrapped;
      if (delta > half / 2) delta -= half;
      if (delta < -half / 2) delta += half;

      nudgeBy(delta);
    },
    [getHalfWidth, nudgeBy, x]
  );

  // Continuous smooth right-to-left stage slider (mirrors Work section motion)
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 46;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isHoveringRef.current && !isDraggingRef.current && !isNudgingRef.current) {
        const half = getHalfWidth();
        if (half > 0) {
          const nextX = wrapOffset(x.get() - speedPxPerSec * dt, half);
          x.set(nextX);
          syncProgressFromX(nextX, half);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      nudgeControlsRef.current?.stop();
    };
  }, [getHalfWidth, syncProgressFromX, x]);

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
          const nextX = wrapOffset(x.get() - e.deltaX, half);
          x.set(nextX);
          syncProgressFromX(nextX, half);
        }
      }
    };

    viewport.addEventListener('wheel', onWheel, { passive: false });
    return () => viewport.removeEventListener('wheel', onWheel);
  }, [getHalfWidth, syncProgressFromX, x]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    nudgeControlsRef.current?.stop();
    isDraggingRef.current = true;
    wasDraggedRef.current = false;
    dragOriginRef.current = { clientX: e.clientX, startX: x.get() };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragOriginRef.current.clientX;
    if (Math.abs(dx) > 6) {
      wasDraggedRef.current = true;
    }
    const half = getHalfWidth();
    if (half > 0) {
      const nextX = wrapOffset(dragOriginRef.current.startX + dx, half);
      x.set(nextX);
      syncProgressFromX(nextX, half);
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    window.setTimeout(() => {
      wasDraggedRef.current = false;
    }, 60);
  };

  const repeatedStages = [...STAGES, ...STAGES];

  return (
    <section
      id="process-section"
      className="relative w-full py-24 sm:py-32 lg:py-40 bg-[#FAFAFC] dark:bg-[#070709] text-[#0B0B11] dark:text-[#F7F7FA] overflow-hidden border-t border-zinc-200 dark:border-white/[0.06] transition-colors duration-300"
    >
      {/* Top Heading + Step Controls */}
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <span className="block text-[11px] font-mono font-medium uppercase tracking-[0.22em] text-[#3047FF] dark:text-[#B99CFF] mb-4">
              OUR APPROACH
            </span>
            <h2 className="font-display text-[40px] sm:text-[56px] lg:text-[68px] font-bold tracking-[-0.03em] leading-[1.03] text-[#0B0B11] dark:text-[#F7F7FA]">
              From strategy
              <br />
              to <span className="neyza-accent-serif font-normal">growth.</span>
            </h2>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-end justify-between gap-6 lg:pb-1">
            <p className="text-[15.5px] sm:text-[17px] leading-[1.65] text-[#4E4E5E] dark:text-[#B2B2C0] max-w-sm">
              Every capability strengthens the next—creating a connected system rather than isolated marketing tasks.
            </p>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous stage"
                className="w-11 h-11 rounded-full border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#0D0D12] flex items-center justify-center text-[#0B0B11] dark:text-[#F7F7FA] hover:border-[#3047FF] dark:hover:border-[#B99CFF] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next stage"
                className="w-11 h-11 rounded-full border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#0D0D12] flex items-center justify-center text-[#0B0B11] dark:text-[#F7F7FA] hover:border-[#3047FF] dark:hover:border-[#B99CFF] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Synchronized 5-Stage Luminous Path Indicator */}
        <div className="hidden md:block">
          <div className="relative pt-4 pb-10">
            {/* Path bounds aligned to exact center of Stage 01 circle (12px) through Stage 05 circle */}
            <div className="pointer-events-none absolute top-[28px] -translate-y-1/2 left-[12px] right-[calc(20%-28px)] h-px">
              <div className="w-full h-px bg-zinc-200 dark:bg-white/10" />
              <TrackProgressBar percent={trackPercent} />
            </div>

            <div className="grid grid-cols-5 gap-5 relative z-10">
              {STAGES.map((stage, idx) => {
                const isSelected = idx === activeStage;
                const isReached = idx <= activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    className="group text-left flex flex-col items-start cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300 mb-4 ${
                        isSelected
                          ? 'bg-[#3047FF] border-[#3047FF] scale-115 shadow-[0_0_20px_rgba(48,71,255,0.55)]'
                          : isReached
                          ? 'bg-white dark:bg-[#0D0D12] border-[#3047FF] dark:border-[#8247FF]'
                          : 'bg-white dark:bg-[#0D0D12] border-zinc-300 dark:border-white/20 group-hover:border-[#3047FF]/60'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full transition-colors ${
                          isSelected
                            ? 'bg-white'
                            : isReached
                            ? 'bg-[#3047FF] dark:bg-[#8247FF]'
                            : 'bg-zinc-400 dark:bg-white/30'
                        }`}
                      />
                    </div>

                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-[#B2B2C0] mb-1">
                      {stage.stage}
                    </span>
                    <span
                      className={`font-display text-base lg:text-lg font-semibold tracking-tight transition-colors ${
                        isSelected
                          ? 'text-[#0B0B11] dark:text-[#F7F7FA]'
                          : 'text-[#4E4E5E] dark:text-[#B2B2C0] group-hover:text-[#0B0B11] dark:group-hover:text-white'
                      }`}
                    >
                      {stage.title}
                    </span>
                    <span className="text-xs mt-0.5 text-zinc-500 dark:text-[#B2B2C0]/75">
                      {stage.capability}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Right-to-Left Auto-Sliding Stage Cards (All Screen Sizes) */}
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
        className="relative w-full overflow-hidden select-none cursor-grab active:cursor-grabbing mt-2"
      >
        {/* Subtle Edge Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-20 bg-gradient-to-r from-[#FAFAFC] dark:from-[#070709] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-20 bg-gradient-to-l from-[#FAFAFC] dark:from-[#070709] to-transparent z-20" />

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex items-stretch gap-5 sm:gap-7 lg:gap-8 w-max pr-5 sm:pr-7 lg:pr-8 will-change-transform"
        >
          {repeatedStages.map((stage, rawIdx) => {
            const isCurrent = rawIdx % STAGES.length === activeStage;
            return (
              <div
                key={`${stage.id}-${rawIdx}`}
                ref={rawIdx === 0 ? firstCardRef : undefined}
                className={`relative overflow-hidden shrink-0 w-[88vw] sm:w-[76vw] md:w-[68vw] lg:w-[58vw] xl:w-[52vw] max-w-[760px] rounded-[12px] border p-6 sm:p-8 lg:p-9 flex flex-col transition-colors duration-300 ${
                  isCurrent
                    ? 'bg-white dark:bg-[#0D0D12] border-[#3047FF]/45 dark:border-[#8247FF]/50 shadow-[0_18px_50px_rgba(48,71,255,0.08)] dark:shadow-[0_22px_60px_rgba(0,0,0,0.55)]'
                    : 'bg-white dark:bg-[#0D0D12] border-zinc-200 dark:border-white/[0.09] shadow-sm dark:shadow-none'
                }`}
              >
                {/* Right-aligned subtle cobalt 3D stage artwork */}
                {!failedImages[stage.id] && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2 translate-x-[28%] w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 opacity-15 z-0"
                  >
                    <img
                      src={stage.image}
                      alt=""
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onError={() => markImageFailed(stage.id)}
                      className={STAGE_ARTWORK_MASK_CLASSES}
                    />
                  </div>
                )}

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-0 h-full items-stretch">
                  {/* Left Column: Stage Summary + Explore Capability Link */}
                  <div className="md:col-span-7 md:pr-8 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] font-medium"
                          style={{ color: stage.accent }}
                        >
                          {stage.stage} · {stage.capability}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] mb-2.5">
                        {stage.title}
                      </h3>

                      <p className="text-[15px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0]">
                        {stage.summary}
                      </p>
                    </div>

                    <Link
                      to={stage.slug}
                      onClick={(e) => {
                        if (wasDraggedRef.current) e.preventDefault();
                      }}
                      draggable={false}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#3047FF] dark:text-[#B99CFF] hover:underline underline-offset-4 w-fit mt-auto"
                    >
                      <span>Explore {stage.capability}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Right Column: How it connects */}
                  <div className="md:col-span-5 md:pl-8 pt-5 md:pt-0 border-t md:border-t-0 md:border-l border-zinc-200/80 dark:border-white/10 flex flex-col justify-start">
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-zinc-500 dark:text-[#B2B2C0] mb-2">
                      How it connects
                    </span>
                    <p className="text-sm sm:text-[14.5px] leading-relaxed text-[#0B0B11] dark:text-[#F7F7FA]/90">
                      {stage.outcome}
                    </p>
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

function TrackProgressBar({ percent }: { percent: ReturnType<typeof useMotionValue<number>> }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = (v: number) => {
      if (barRef.current) {
        barRef.current.style.width = `${v}%`;
      }
    };
    update(percent.get());
    return percent.on('change', update);
  }, [percent]);

  return (
    <div
      ref={barRef}
      className="absolute top-1/2 -translate-y-1/2 left-0 h-[2px] bg-gradient-to-r from-[#38D9FF] via-[#3047FF] to-[#8247FF] shadow-[0_0_16px_rgba(48,71,255,0.45)]"
    />
  );
}
