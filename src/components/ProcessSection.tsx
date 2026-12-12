import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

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

const STAGE_DURATION_MS = 4200;

const STAGE_ARTWORK_MASK_CLASSES =
  'w-full h-full object-contain scale-110 mix-blend-multiply dark:mix-blend-normal [mask-image:radial-gradient(circle_at_center,black_32%,rgba(0,0,0,0.75)_48%,transparent_72%)] [-webkit-mask-image:radial-gradient(circle_at_center,black_32%,rgba(0,0,0,0.75)_48%,transparent_72%)]';

const SLIDE_VARIANTS = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 48 : -48 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -48 : 48 }),
};

const ARTWORK_SLIDE_VARIANTS = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 36 : -36, scale: 0.96 }),
  center: { opacity: 0.2, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -36 : 36, scale: 0.98 }),
};

export default function ProcessSection() {
  const [{ index: activeStage, dir: slideDirection }, setStageState] = useState<{
    index: number;
    dir: 1 | -1;
  }>({ index: 0, dir: 1 });
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const desktopBlockRef = useRef<HTMLDivElement>(null);
  const trackPercent = useMotionValue(0);
  const trackWidth = useTransform(trackPercent, (v) => `${v}%`);

  const activeStageRef = useRef(activeStage);
  activeStageRef.current = activeStage;

  const isHoveringRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isInViewRef = useRef(true);
  const elapsedMsRef = useRef(0);
  const trackAnimRef = useRef<{ stop: () => void } | null>(null);
  const pointerDownXRef = useRef<number | null>(null);

  const current = STAGES[activeStage];

  const markImageFailed = (stageId: number) => {
    setFailedImages((prev) => (prev[stageId] ? prev : { ...prev, [stageId]: true }));
  };

  const selectStage = useCallback(
    (nextIndex: number, explicitDir?: 1 | -1) => {
      const clamped = ((nextIndex % STAGES.length) + STAGES.length) % STAGES.length;
      const prevIndex = activeStageRef.current;
      const dir: 1 | -1 = explicitDir ?? (clamped >= prevIndex ? 1 : -1);

      elapsedMsRef.current = 0;
      trackAnimRef.current?.stop();
      trackAnimRef.current = animate(
        trackPercent,
        (clamped / (STAGES.length - 1)) * 100,
        { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
      );

      setStageState({ index: clamped, dir });
    },
    [trackPercent]
  );

  // Pause auto-slide when desktop block is offscreen
  useEffect(() => {
    const el = desktopBlockRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Continuous smooth desktop auto-slide progression synchronized with progress bar
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(80, now - lastTime);
      lastTime = now;

      const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
      if (isDesktop && isInViewRef.current && !isHoveringRef.current && !isFocusedRef.current) {
        elapsedMsRef.current += dt;
        const idx = activeStageRef.current;
        const maxStage = STAGES.length - 1;

        if (idx < maxStage) {
          const frac = Math.min(1, elapsedMsRef.current / STAGE_DURATION_MS);
          trackPercent.set(((idx + frac) / maxStage) * 100);
        }

        if (elapsedMsRef.current >= STAGE_DURATION_MS) {
          elapsedMsRef.current = 0;
          const nextIdx = (idx + 1) % STAGES.length;

          if (nextIdx === 0) {
            trackAnimRef.current?.stop();
            trackAnimRef.current = animate(trackPercent, 0, {
              duration: 0.55,
              ease: [0.16, 1, 0.3, 1],
            });
          } else {
            trackPercent.set((nextIdx / maxStage) * 100);
          }

          setStageState({ index: nextIdx, dir: 1 });
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      trackAnimRef.current?.stop();
    };
  }, [trackPercent]);

  const handleDetailPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    pointerDownXRef.current = e.clientX;
  };

  const handleDetailPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerDownXRef.current === null) return;
    const dx = e.clientX - pointerDownXRef.current;
    pointerDownXRef.current = null;
    if (Math.abs(dx) >= 48) {
      if (dx < 0) {
        selectStage(activeStage + 1, 1);
      } else {
        selectStage(activeStage - 1, -1);
      }
    }
  };

  return (
    <section
      id="process-section"
      className="relative w-full py-24 sm:py-32 lg:py-40 bg-[#FAFAFC] dark:bg-[#070709] text-[#0B0B11] dark:text-[#F7F7FA] overflow-hidden border-t border-zinc-200 dark:border-white/[0.06] transition-colors duration-300"
    >
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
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

          <p className="lg:col-span-5 text-[16px] sm:text-[18px] leading-[1.65] text-[#4E4E5E] dark:text-[#B2B2C0] lg:pb-2">
            Every capability strengthens the next—creating a connected system rather than isolated marketing tasks.
          </p>
        </div>

        {/* Desktop Interactive Luminous Horizontal Auto-Slider */}
        <div
          ref={desktopBlockRef}
          onMouseEnter={() => {
            isHoveringRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveringRef.current = false;
          }}
          onFocusCapture={() => {
            isFocusedRef.current = true;
          }}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              isFocusedRef.current = false;
            }
          }}
          className="hidden lg:block"
        >
          <div className="relative pt-4 pb-10">
            {/* Path bounds aligned to exact center of Stage 01 circle (12px) through Stage 05 circle (calc(20% - 28px) from right) */}
            <div className="pointer-events-none absolute top-[28px] -translate-y-1/2 left-[12px] right-[calc(20%-28px)] h-px">
              {/* Base connecting path */}
              <div className="w-full h-px bg-zinc-200 dark:bg-white/10" />
              {/* Animated continuous progress path */}
              <motion.div
                style={{ width: trackWidth }}
                className="absolute top-1/2 -translate-y-1/2 left-0 h-[2px] bg-gradient-to-r from-[#38D9FF] via-[#3047FF] to-[#8247FF] shadow-[0_0_16px_rgba(48,71,255,0.45)]"
              />
            </div>

            <div className="grid grid-cols-5 gap-5 relative z-10">
              {STAGES.map((stage, idx) => {
                const isSelected = idx === activeStage;
                const isReached = idx <= activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => selectStage(idx)}
                    className="group text-left flex flex-col items-start cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300 mb-5 ${
                        isSelected
                          ? 'bg-[#3047FF] border-[#3047FF] scale-115 shadow-[0_0_20px_rgba(48,71,255,0.55)]'
                          : isReached
                          ? 'bg-white dark:bg-[#0D0D12] border-[#3047FF] dark:border-[#8247FF]'
                          : 'bg-white dark:bg-[#0D0D12] border-zinc-300 dark:border-white/20 group-hover:border-[#3047FF]/60'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full transition-colors ${
                          isSelected ? 'bg-white' : isReached ? 'bg-[#3047FF] dark:bg-[#8247FF]' : 'bg-zinc-400 dark:bg-white/30'
                        }`}
                      />
                    </div>

                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-[#B2B2C0] mb-1.5">
                      {stage.stage}
                    </span>
                    <span
                      className={`font-display text-lg font-semibold tracking-tight transition-colors ${
                        isSelected
                          ? 'text-[#0B0B11] dark:text-[#F7F7FA]'
                          : 'text-[#4E4E5E] dark:text-[#B2B2C0] group-hover:text-[#0B0B11] dark:group-hover:text-white'
                      }`}
                    >
                      {stage.title}
                    </span>
                    <span className="text-xs mt-1 text-zinc-500 dark:text-[#B2B2C0]/75">
                      {stage.capability}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Synchronized Active Stage Detail Viewport (Right-to-Left Sliding + Swipe) */}
          <div
            onPointerDown={handleDetailPointerDown}
            onPointerUp={handleDetailPointerUp}
            onPointerCancel={() => {
              pointerDownXRef.current = null;
            }}
            className="relative overflow-hidden mt-4 rounded-3xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#0D0D12] p-10 lg:p-12 shadow-sm dark:shadow-none"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2 translate-x-[30%] w-[300px] h-[300px] xl:w-[350px] xl:h-[350px] z-0"
            >
              <AnimatePresence mode="wait" custom={slideDirection}>
                {!failedImages[current.id] && (
                  <motion.div
                    key={`stage-art-${current.id}`}
                    custom={slideDirection}
                    variants={ARTWORK_SLIDE_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                  >
                    <img
                      src={current.image}
                      alt=""
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onError={() => markImageFailed(current.id)}
                      className={STAGE_ARTWORK_MASK_CLASSES}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait" custom={slideDirection}>
              <motion.div
                key={current.id}
                custom={slideDirection}
                variants={SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 grid grid-cols-12 gap-10 items-center"
              >
                <div className="col-span-7">
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="font-mono text-xs uppercase tracking-[0.2em] font-medium"
                      style={{ color: current.accent }}
                    >
                      {current.stage} · {current.capability}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl xl:text-4xl font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] mb-4">
                    {current.title}
                  </h3>
                  <p className="text-[17px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0]">
                    {current.summary}
                  </p>
                </div>

                <div className="col-span-5 pl-8 border-l border-zinc-200 dark:border-white/10 flex flex-col justify-between gap-6">
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-[#B2B2C0] mb-2">
                      How it connects
                    </span>
                    <p className="text-[15px] leading-relaxed text-[#0B0B11] dark:text-[#F7F7FA]/90">
                      {current.outcome}
                    </p>
                  </div>

                  <Link
                    to={current.slug}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#3047FF] dark:text-[#B99CFF] hover:underline underline-offset-4 w-fit"
                  >
                    <span>Explore {current.capability}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Interactive Vertical Timeline / Accordion */}
        <div className="lg:hidden space-y-3">
          {STAGES.map((stage, idx) => {
            const isOpen = idx === activeStage;
            return (
              <div
                key={stage.id}
                className={`relative overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-white dark:bg-[#0D0D12] border-[#3047FF]/50 dark:border-[#8247FF]/50'
                    : 'bg-white/70 dark:bg-[#0D0D12]/60 border-zinc-200 dark:border-white/10'
                }`}
              >
                <button
                  type="button"
                  onClick={() => selectStage(idx)}
                  aria-expanded={isOpen}
                  className="relative z-10 w-full p-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#3047FF] dark:text-[#B99CFF] mb-1">
                      {stage.stage} · {stage.capability}
                    </span>
                    <span className="font-display text-lg font-semibold text-[#0B0B11] dark:text-[#F7F7FA]">
                      {stage.title}
                    </span>
                  </div>
                  <span
                    className={`w-7 h-7 rounded-full border border-zinc-300 dark:border-white/15 flex items-center justify-center text-sm font-mono shrink-0 ${
                      isOpen ? 'bg-[#3047FF] text-white border-[#3047FF]' : 'text-zinc-500'
                    }`}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="relative overflow-hidden"
                    >
                      {!failedImages[stage.id] && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2 translate-x-[30%] w-48 h-48 sm:w-56 sm:h-56 opacity-20 z-0"
                        >
                          <img
                            src={stage.image}
                            alt=""
                            referrerPolicy="no-referrer"
                            onError={() => markImageFailed(stage.id)}
                            className={STAGE_ARTWORK_MASK_CLASSES}
                          />
                        </div>
                      )}

                      <div className="relative z-10 px-5 pb-5 pt-1 border-t border-zinc-200/80 dark:border-white/[0.07] space-y-3">
                        <p className="text-sm leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0] pt-3">
                          {stage.summary}
                        </p>
                        <p className="text-sm leading-relaxed text-[#0B0B11] dark:text-[#F7F7FA]/90">
                          {stage.outcome}
                        </p>
                        <Link
                          to={stage.slug}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3047FF] dark:text-[#B99CFF] pt-1"
                        >
                          <span>Explore {stage.capability}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
