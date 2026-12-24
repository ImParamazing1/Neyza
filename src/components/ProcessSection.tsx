import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, animate } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';

const STAGES = [
  {
    id: 0,
    stage: 'Stage 01',
    title: 'Be discovered',
    capability: 'Google Business Profile',
    slug: '/services/google-business-profile',
    accent: '#38D9FF',
    image: '/images/process/Electric_Cobalt_Location_Pin_9fb267d7.webp',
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
    image: '/images/process/Cobalt_play_button_on_floating_acrylic_cards_fffab97a.webp',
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
    image: '/images/process/Sculptural_cobalt_target_with_cyan_arrow_0d8e57ef.webp',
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
    image: '/images/process/Cobalt_cursor_over_a_translucent_browser_window_6463d699.webp',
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
    image: '/images/process/Cobalt_Growth_Bars_with_Cyan_Sweep_8044bb49.webp',
    summary:
      'Review real enquiry quality, creative engagement, and conversion feedback to sharpen every part of the system.',
    outcome:
      'Continuous iteration keeps campaigns resilient and compounds returns as your market positioning strengthens.',
  },
] as const;

const STAGE_ARTWORK_MASK_CLASSES =
  'w-full h-full object-contain scale-110 mix-blend-multiply dark:mix-blend-normal [mask-image:radial-gradient(circle_at_center,black_32%,rgba(0,0,0,0.75)_48%,transparent_72%)] [-webkit-mask-image:radial-gradient(circle_at_center,black_32%,rgba(0,0,0,0.75)_48%,transparent_72%)]';

const AUTO_HOLD_MS = 10000;
const SLIDE_DURATION_SEC = 0.75;
const SLIDE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function wrapOffset(val: number, halfWidth: number): number {
  if (halfWidth <= 0) return val;
  let next = val % halfWidth;
  if (next > 0) next -= halfWidth;
  if (Object.is(next, -0)) return 0;
  return next;
}

export default function ProcessSection() {
  const x = useMotionValue(0);
  const trackPercent = useMotionValue(0);

  const [activeStage, setActiveStage] = useState(0);
  const [restartToken, setRestartToken] = useState(0);
  const [isViewportVisible, setIsViewportVisible] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [manualPlayOverride, setManualPlayOverride] = useState<boolean | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstCardRef = useRef<HTMLDivElement>(null);
  const secondCopyFirstCardRef = useRef<HTMLDivElement>(null);

  const activeStageRef = useRef(0);
  const prefersReducedMotionRef = useRef(false);
  const isDraggingRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const hasCapturedPointerRef = useRef(false);
  const dragAxisLockedRef = useRef<'none' | 'x' | 'y'>('none');
  const wasDraggedRef = useRef(false);
  const dragOriginRef = useRef({ clientX: 0, clientY: 0, startX: 0, lastDx: 0 });

  const nudgeControlsRef = useRef<{ stop: () => void } | null>(null);
  const dragResetRafRef = useRef<number | null>(null);
  const lastWheelStepAtRef = useRef(0);

  const markImageFailed = (stageId: number) => {
    setFailedImages((prev) => (prev[stageId] ? prev : { ...prev, [stageId]: true }));
  };

  const getMetrics = useCallback(() => {
    const first = firstCardRef.current;
    const mirror = secondCopyFirstCardRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    let cycleWidth = 0;
    if (first && mirror) {
      const span = mirror.offsetLeft - first.offsetLeft;
      if (span > 0) cycleWidth = span;
    } else if (track) {
      cycleWidth = track.scrollWidth / 3;
    }

    const cardWidth = first ? first.offsetWidth : 0;
    const viewportWidth = viewport ? viewport.clientWidth : 0;
    const centerBase =
      cycleWidth > 0 && viewportWidth > 0 && cardWidth > 0
        ? (viewportWidth - cardWidth) / 2 - cycleWidth
        : 0;

    return { cycleWidth, cardWidth, viewportWidth, centerBase };
  }, []);

  const syncProgressFromX = useCallback(
    (
      currentX: number,
      cycleWidth: number,
      centerBase: number,
      updateStageState = false
    ) => {
      if (cycleWidth <= 0) return;
      const wrappedU = wrapOffset(currentX - centerBase, cycleWidth);
      const progress = Math.min(1, Math.max(0, -wrappedU / cycleWidth));

      // Continuous periodic path progress (0..0.8 maps 0%..100%; 0.8..1.0 smoothly wraps back to 0%)
      const barPct =
        progress <= 0.8
          ? (progress / 0.8) * 100
          : Math.max(0, ((1 - progress) / 0.2) * 100);
      trackPercent.set(barPct);

      if (updateStageState) {
        const nextIdx = Math.round(progress * STAGES.length) % STAGES.length;
        if (nextIdx !== activeStageRef.current) {
          activeStageRef.current = nextIdx;
          setActiveStage(nextIdx);
        }
      }
    },
    [trackPercent]
  );

  const stepToStage = useCallback(
    (
      rawTargetIdx: number,
      direction: 'forward' | 'backward' | 'shortest' = 'shortest',
      isManual = false
    ) => {
      const targetIdx = ((rawTargetIdx % STAGES.length) + STAGES.length) % STAGES.length;
      const previousIdx = activeStageRef.current;
      const { cycleWidth, centerBase } = getMetrics();

      activeStageRef.current = targetIdx;
      setActiveStage(targetIdx);
      if (isManual) {
        setRestartToken((n) => n + 1);
      }

      if (cycleWidth <= 0) return;

      const stride = cycleWidth / STAGES.length;
      const targetU = wrapOffset(-targetIdx * stride, cycleWidth);
      const targetX = centerBase + targetU;

      nudgeControlsRef.current?.stop();

      if (prefersReducedMotionRef.current) {
        x.set(targetX);
        syncProgressFromX(targetX, cycleWidth, centerBase, false);
        return;
      }

      const baseU = wrapOffset(x.get() - centerBase, cycleWidth);
      let delta = targetU - baseU;

      if (direction === 'forward') {
        if (delta > 0) delta -= cycleWidth;
        if (Math.abs(delta) < 1 && targetIdx !== previousIdx) {
          delta = -stride;
        }
      } else if (direction === 'backward') {
        if (delta < 0) delta += cycleWidth;
      } else {
        if (delta > cycleWidth / 2) delta -= cycleWidth;
        if (delta < -cycleWidth / 2) delta += cycleWidth;
      }

      if (Math.abs(delta) < 0.5) {
        x.set(targetX);
        syncProgressFromX(targetX, cycleWidth, centerBase, false);
        return;
      }

      let stoppedExternally = false;
      const ctrl = animate(0, delta, {
        duration: SLIDE_DURATION_SEC,
        ease: SLIDE_EASE,
        onUpdate: (latest) => {
          const nextX = centerBase + wrapOffset(baseU + latest, cycleWidth);
          x.set(nextX);
          syncProgressFromX(nextX, cycleWidth, centerBase, false);
        },
        onComplete: () => {
          if (stoppedExternally) return;
          const settled = getMetrics();
          if (settled.cycleWidth > 0) {
            const settledTarget =
              settled.centerBase +
              wrapOffset(
                -targetIdx * (settled.cycleWidth / STAGES.length),
                settled.cycleWidth
              );
            x.set(settledTarget);
            syncProgressFromX(settledTarget, settled.cycleWidth, settled.centerBase, false);
          }
        },
        onStop: () => {
          stoppedExternally = true;
        },
      });
      nudgeControlsRef.current = ctrl;
    },
    [getMetrics, syncProgressFromX, x]
  );

  const handleAutoNext = useCallback(() => {
    const nextIdx = (activeStageRef.current + 1) % STAGES.length;
    stepToStage(nextIdx, 'forward', false);
  }, [stepToStage]);

  const handleNext = useCallback(() => {
    const nextIdx = (activeStageRef.current + 1) % STAGES.length;
    stepToStage(nextIdx, 'forward', true);
  }, [stepToStage]);

  const handlePrev = useCallback(() => {
    const prevIdx = (activeStageRef.current - 1 + STAGES.length) % STAGES.length;
    stepToStage(prevIdx, 'backward', true);
  }, [stepToStage]);

  const jumpToStage = useCallback(
    (stageIndex: number) => {
      if (stageIndex === activeStageRef.current) {
        stepToStage(stageIndex, 'shortest', true);
        return;
      }
      const forwardSteps = (stageIndex - activeStageRef.current + STAGES.length) % STAGES.length;
      const backwardSteps = (activeStageRef.current - stageIndex + STAGES.length) % STAGES.length;
      stepToStage(
        stageIndex,
        forwardSteps <= backwardSteps ? 'forward' : 'backward',
        true
      );
    },
    [stepToStage]
  );

  // Latest next handler stored in ref so the autoplay timeout never depends on callback identity
  const nextHandlerRef = useRef(handleAutoNext);
  nextHandlerRef.current = handleAutoNext;

  const isAutoplayEnabled =
    manualPlayOverride !== null ? manualPlayOverride : !prefersReducedMotion;
  const isHoveringActiveCard = hoveredCardId === activeStage;
  const isPaused =
    !isAutoplayEnabled ||
    !isViewportVisible ||
    isTabHidden ||
    isDragging ||
    isHoveringActiveCard ||
    hasKeyboardFocus;

  // Single cleaned-up autoplay timer keyed strictly by active slide, pause state, and manual restart
  useEffect(() => {
    if (isPaused) return;
    const timeoutId = window.setTimeout(() => {
      nextHandlerRef.current();
    }, AUTO_HOLD_MS);
    return () => window.clearTimeout(timeoutId);
  }, [activeStage, isPaused, restartToken]);

  // Observe visible card viewport (low threshold), hidden tab, reduced motion, and responsive resize
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedMotionRef.current = motionQuery.matches;
    setPrefersReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = e.matches;
      setPrefersReducedMotion(e.matches);
      if (e.matches) {
        nudgeControlsRef.current?.stop();
        const { cycleWidth, centerBase } = getMetrics();
        if (cycleWidth > 0) {
          const snapped =
            centerBase + wrapOffset(-activeStageRef.current * (cycleWidth / STAGES.length), cycleWidth);
          x.set(snapped);
          syncProgressFromX(snapped, cycleWidth, centerBase, false);
        }
      }
    };
    motionQuery.addEventListener('change', handleMotionChange);

    const handleVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const snapToCurrentCenter = () => {
      const { cycleWidth, centerBase } = getMetrics();
      if (cycleWidth > 0) {
        const nextX =
          centerBase + wrapOffset(-activeStageRef.current * (cycleWidth / STAGES.length), cycleWidth);
        x.set(nextX);
        syncProgressFromX(nextX, cycleWidth, centerBase, false);
      }
    };

    // Center initial active stage immediately on mount
    snapToCurrentCenter();

    const viewportEl = viewportRef.current;
    let observer: IntersectionObserver | null = null;
    if (viewportEl) {
      const checkRectVisible = () => {
        const rect = viewportEl.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        const vw = window.innerWidth || document.documentElement.clientWidth;
        return rect.height > 0 && rect.bottom > 0 && rect.top < vh && rect.right > 0 && rect.left < vw;
      };

      if (typeof IntersectionObserver !== 'undefined') {
        if (checkRectVisible()) {
          setIsViewportVisible(true);
        }
        observer = new IntersectionObserver(
          ([entry]) => {
            if (!entry) return;
            setIsViewportVisible(entry.isIntersecting || entry.intersectionRatio >= 0.05);
          },
          { threshold: [0, 0.05] }
        );
        observer.observe(viewportEl);
      } else {
        setIsViewportVisible(checkRectVisible());
      }
    }

    let resizeObserver: ResizeObserver | null = null;
    if (viewportEl && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (isDraggingRef.current) return;
        snapToCurrentCenter();
      });
      resizeObserver.observe(viewportEl);
    }

    return () => {
      nudgeControlsRef.current?.stop();
      if (dragResetRafRef.current !== null) {
        window.cancelAnimationFrame(dragResetRafRef.current);
      }
      motionQuery.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer?.disconnect();
      resizeObserver?.disconnect();
    };
  }, [getMetrics, syncProgressFromX, x]);

  // Horizontal trackpad / wheel step (never intercepts vertical page scroll)
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 16) {
        e.preventDefault();
        const now = performance.now();
        if (now - lastWheelStepAtRef.current < 450) return;
        lastWheelStepAtRef.current = now;
        if (e.deltaX > 0) handleNext();
        else handlePrev();
      }
    };

    viewport.addEventListener('wheel', onWheel, { passive: false });
    return () => viewport.removeEventListener('wheel', onWheel);
  }, [handleNext, handlePrev]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (dragResetRafRef.current !== null) {
      window.cancelAnimationFrame(dragResetRafRef.current);
      dragResetRafRef.current = null;
    }
    activePointerIdRef.current = e.pointerId;
    isDraggingRef.current = true;
    wasDraggedRef.current = false;
    hasCapturedPointerRef.current = false;
    dragAxisLockedRef.current = 'none';
    dragOriginRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      startX: x.get(),
      lastDx: 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || activePointerIdRef.current !== e.pointerId) return;
    const dx = e.clientX - dragOriginRef.current.clientX;
    const dy = e.clientY - dragOriginRef.current.clientY;
    dragOriginRef.current.lastDx = dx;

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
      setIsDragging(true);
      nudgeControlsRef.current?.stop();
      try {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.setPointerCapture(e.pointerId);
        }
        hasCapturedPointerRef.current = true;
      } catch {
        hasCapturedPointerRef.current = false;
      }
    }

    const { cycleWidth, centerBase } = getMetrics();
    if (cycleWidth > 0) {
      const nextX =
        centerBase + wrapOffset(dragOriginRef.current.startX + dx - centerBase, cycleWidth);
      x.set(nextX);
      syncProgressFromX(nextX, cycleWidth, centerBase, true);
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    const didHorizontalDrag = dragAxisLockedRef.current === 'x';
    const finalDx = dragOriginRef.current.lastDx;

    isDraggingRef.current = false;
    setIsDragging(false);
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

    if (didHorizontalDrag) {
      const { cycleWidth, centerBase } = getMetrics();
      if (cycleWidth > 0) {
        const stride = cycleWidth / STAGES.length;
        const wrappedU = wrapOffset(x.get() - centerBase, cycleWidth);
        const exactStage = -wrappedU / stride;

        if (finalDx < -48) {
          stepToStage(Math.ceil(exactStage) % STAGES.length, 'forward', true);
        } else if (finalDx > 48) {
          stepToStage(
            (Math.floor(exactStage) + STAGES.length) % STAGES.length,
            'backward',
            true
          );
        } else {
          stepToStage(Math.round(exactStage) % STAGES.length, 'shortest', true);
        }
      } else {
        setRestartToken((n) => n + 1);
      }

      dragResetRafRef.current = window.requestAnimationFrame(() => {
        wasDraggedRef.current = false;
        dragResetRafRef.current = null;
      });
    } else {
      wasDraggedRef.current = false;
    }
  };

  const handleViewportClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (wasDraggedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      wasDraggedRef.current = false;
    }
  };

  const handleSectionFocusCapture = (e: React.FocusEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.matches?.(':focus-visible')) {
      setHasKeyboardFocus(true);
    }
  };

  const handleSectionBlurCapture = (e: React.FocusEvent<HTMLElement>) => {
    const nextTarget = e.relatedTarget as Node | null;
    if (!nextTarget || !e.currentTarget.contains(nextTarget)) {
      setHasKeyboardFocus(false);
    }
  };

  const handleSectionPointerDownCapture = () => {
    if (hasKeyboardFocus) {
      setHasKeyboardFocus(false);
    }
  };

  const handleSectionKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable)
    ) {
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleToggleAutoplay = () => {
    setManualPlayOverride(!isAutoplayEnabled);
  };

  const repeatedStages = [...STAGES, ...STAGES, ...STAGES];

  return (
    <section
      id="process-section"
      onFocusCapture={handleSectionFocusCapture}
      onBlurCapture={handleSectionBlurCapture}
      onPointerDownCapture={handleSectionPointerDownCapture}
      onKeyDown={handleSectionKeyDown}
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
              to <span className="neyza-accent-serif inline-block font-normal leading-[1.2] -mb-[0.24em]">growth.</span>
            </h2>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-end justify-between gap-6 lg:pb-1">
            <p className="text-[15.5px] sm:text-[17px] leading-[1.65] text-[#4E4E5E] dark:text-[#B2B2C0] max-w-sm">
              Every capability strengthens the next—creating a connected system rather than isolated marketing tasks.
            </p>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleToggleAutoplay}
                aria-label={isAutoplayEnabled ? 'Pause stage autoplay' : 'Play stage autoplay'}
                aria-pressed={!isAutoplayEnabled}
                title={isAutoplayEnabled ? 'Pause autoplay' : 'Play autoplay'}
                className="w-11 h-11 rounded-full border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#0D0D12] flex items-center justify-center text-[#0B0B11] dark:text-[#F7F7FA] hover:border-[#3047FF] dark:hover:border-[#B99CFF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF]"
              >
                {isAutoplayEnabled ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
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
                    className="group text-left flex flex-col items-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF] rounded"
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

      {/* Synchronized Hold-Then-Slide Five-Stage Carousel */}
      <div
        ref={viewportRef}
        onMouseLeave={() => setHoveredCardId(null)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onClickCapture={handleViewportClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className="relative w-full overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing mt-2"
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
                ref={
                  rawIdx === 0
                    ? firstCardRef
                    : rawIdx === STAGES.length
                    ? secondCopyFirstCardRef
                    : undefined
                }
                onMouseEnter={() => setHoveredCardId(stage.id)}
                onMouseLeave={() =>
                  setHoveredCardId((prev) => (prev === stage.id ? null : prev))
                }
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
                      <div className="flex items-center gap-2.5 mb-3 text-[13px] font-medium text-[#4E4E5E] dark:text-[#B2B2C0]">
                        <span className="tabular-nums text-zinc-400 dark:text-white/40">
                          {String(stage.id + 1).padStart(2, '0')}
                        </span>
                        <span>{stage.capability}</span>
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
