import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, animate } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import BluePeriod from './BluePeriod';

const STAGES = [
  {
    id: 0,
    stage: 'Stage 01',
    title: 'Be discovered',
    capability: 'Google Business Profile',
    slug: '/services/google-business-profile',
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
    summary:
      'Review real enquiry quality, creative engagement, and conversion feedback to sharpen every part of the system.',
    outcome:
      'Continuous iteration keeps campaigns resilient and compounds returns as your market positioning strengthens.',
  },
] as const;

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

export interface ProcessSectionProps {
  eyebrow?: string;
  heading?: string;
  accentWord?: string;
  subcopy?: string;
}

export default function ProcessSection({
  eyebrow = 'Our Approach',
  heading = 'From strategy to',
  accentWord = 'growth',
  subcopy = 'Every capability strengthens the next—creating a connected system rather than isolated marketing tasks.',
}: ProcessSectionProps = {}) {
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

  useEffect(() => {
    if (isPaused) return;
    const timeoutId = window.setTimeout(() => {
      nextHandlerRef.current();
    }, AUTO_HOLD_MS);
    return () => window.clearTimeout(timeoutId);
  }, [activeStage, isPaused, restartToken]);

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
  const cleanAccent = accentWord.replace(/\.$/, '');

  return (
    <section
      id="process-section"
      onFocusCapture={handleSectionFocusCapture}
      onBlurCapture={handleSectionBlurCapture}
      onPointerDownCapture={handleSectionPointerDownCapture}
      onKeyDown={handleSectionKeyDown}
      className="relative w-full py-24 sm:py-32 lg:py-36 bg-[#FFFFFF] text-[#101010] overflow-hidden border-t border-[#DEDEDE]"
    >
      {/* Top Heading + Step Controls */}
      <div className="neyza-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="block font-mono text-[12px] font-medium uppercase tracking-[0.2em] text-[#244BFF] mb-4">
              {eyebrow}
            </span>
            <h2 className="font-display text-[clamp(44px,5.2vw,80px)] font-bold tracking-[-0.045em] leading-[0.95] text-[#101010] [text-wrap:balance]">
              {heading}{' '}
              <span className="whitespace-nowrap inline-block">
                <span className="neyza-accent-serif font-normal text-[#101010]">
                  {cleanAccent}
                </span>
                <BluePeriod />
              </span>
            </h2>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-end justify-between gap-6 lg:pb-1">
            <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#626262] max-w-sm">
              {subcopy}
            </p>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleToggleAutoplay}
                aria-label={isAutoplayEnabled ? 'Pause stage autoplay' : 'Play stage autoplay'}
                aria-pressed={!isAutoplayEnabled}
                title={isAutoplayEnabled ? 'Pause autoplay' : 'Play autoplay'}
                className="w-10 h-10 rounded-[6px] border border-[#DEDEDE] bg-[#FFFFFF] flex items-center justify-center text-[#101010] hover:border-[#244BFF] hover:text-[#244BFF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
              >
                {isAutoplayEnabled ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous stage"
                className="w-10 h-10 rounded-[6px] border border-[#DEDEDE] bg-[#FFFFFF] flex items-center justify-center text-[#101010] hover:border-[#244BFF] hover:text-[#244BFF] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next stage"
                className="w-10 h-10 rounded-[6px] border border-[#DEDEDE] bg-[#FFFFFF] flex items-center justify-center text-[#101010] hover:border-[#244BFF] hover:text-[#244BFF] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Synchronized 5-Stage Progress Indicator */}
        <div className="hidden md:block">
          <div className="relative pt-4 pb-10">
            <div className="pointer-events-none absolute top-[28px] -translate-y-1/2 left-[12px] right-[calc(20%-28px)] h-px">
              <div className="w-full h-px bg-[#DEDEDE]" />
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
                    className="group text-left flex flex-col items-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded"
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-200 mb-4 ${
                        isSelected
                          ? 'bg-[#244BFF] border-[#244BFF] scale-110'
                          : isReached
                          ? 'bg-[#FFFFFF] border-[#244BFF]'
                          : 'bg-[#FFFFFF] border-[#DEDEDE] group-hover:border-[#101010]'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full transition-colors ${
                          isSelected
                            ? 'bg-[#FFFFFF]'
                            : isReached
                            ? 'bg-[#244BFF]'
                            : 'bg-[#C4C4C4]'
                        }`}
                      />
                    </div>

                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#626262] mb-1">
                      {stage.stage}
                    </span>
                    <span
                      className={`font-display text-base lg:text-lg font-semibold tracking-tight transition-colors ${
                        isSelected
                          ? 'text-[#101010]'
                          : 'text-[#626262] group-hover:text-[#101010]'
                      }`}
                    >
                      {stage.title}
                    </span>
                    <span className="text-xs mt-0.5 text-[#7A7A7A]">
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
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-20 bg-gradient-to-r from-[#FFFFFF] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-20 bg-gradient-to-l from-[#FFFFFF] to-transparent z-20" />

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
                className={`relative overflow-hidden shrink-0 w-[88vw] sm:w-[76vw] md:w-[68vw] lg:w-[58vw] xl:w-[52vw] max-w-[760px] rounded-[8px] border p-7 sm:p-9 lg:p-10 flex flex-col transition-colors duration-200 ${
                  isCurrent
                    ? 'bg-[#101010] border-[#101010] text-[#FFFFFF]'
                    : 'bg-[#F5F5F3] border-[#DEDEDE] text-[#101010]'
                }`}
              >
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-0 h-full items-stretch">
                  {/* Left Column */}
                  <div className="md:col-span-7 md:pr-8 flex flex-col justify-between gap-6">
                    <div>
                      <div
                        className={`flex items-center gap-2.5 mb-3 font-mono text-[12px] uppercase tracking-[0.14em] ${
                          isCurrent ? 'text-[#A6A6A6]' : 'text-[#626262]'
                        }`}
                      >
                        <span className={isCurrent ? 'text-[#244BFF] font-semibold' : 'text-[#101010] font-semibold'}>
                          {String(stage.id + 1).padStart(2, '0')}
                        </span>
                        <span>{stage.capability}</span>
                      </div>

                      <h3
                        className={`font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] mb-3 ${
                          isCurrent ? 'text-[#FFFFFF]' : 'text-[#101010]'
                        }`}
                      >
                        {stage.title}
                      </h3>

                      <p
                        className={`text-[15.5px] leading-[1.6] ${
                          isCurrent ? 'text-[#C4C4C4]' : 'text-[#626262]'
                        }`}
                      >
                        {stage.summary}
                      </p>
                    </div>

                    <Link
                      to={stage.slug}
                      onClick={(e) => {
                        if (wasDraggedRef.current) e.preventDefault();
                      }}
                      draggable={false}
                      className={`inline-flex items-center gap-2 text-sm font-semibold hover:underline underline-offset-4 w-fit mt-auto ${
                        isCurrent ? 'text-[#FFFFFF]' : 'text-[#244BFF]'
                      }`}
                    >
                      <span>Explore {stage.capability}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#244BFF]" />
                    </Link>
                  </div>

                  {/* Right Column */}
                  <div
                    className={`md:col-span-5 md:pl-8 pt-6 md:pt-0 border-t md:border-t-0 md:border-l flex flex-col justify-start ${
                      isCurrent ? 'border-[#292929]' : 'border-[#DEDEDE]'
                    }`}
                  >
                    <span
                      className={`block font-mono text-[11px] uppercase tracking-[0.18em] mb-2.5 ${
                        isCurrent ? 'text-[#8F8F8F]' : 'text-[#626262]'
                      }`}
                    >
                      How it connects
                    </span>
                    <p
                      className={`text-[15px] leading-[1.65] ${
                        isCurrent ? 'text-[#E5E5E5]' : 'text-[#2B2B2B]'
                      }`}
                    >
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
      className="absolute top-1/2 -translate-y-1/2 left-0 h-[2px] bg-[#244BFF]"
    />
  );
}
