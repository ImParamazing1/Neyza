import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { getProjectHeroCover, projects, type ProjectItem } from '../data/projects';
import ViEditorialCover from './ViEditorialCover';

interface ReelSlideConfig {
  id: string;
  index: string;
  shortName: string;
  title: string;
  category: string;
  to: string;
  status?: string;
}

const SLIDE_CONFIGS: ReelSlideConfig[] = [
  {
    id: 'pro-fitness-gym',
    index: '01',
    shortName: 'Pro Fitness',
    title: 'Pro Fitness Gym',
    category: 'Interactive Website Concept',
    status: 'Studio Concept',
    to: '/work/pro-fitness-gym',
  },
  {
    id: 'vi',
    index: '02',
    shortName: 'VI',
    title: 'VI by neyza.',
    category: 'Editorial Website',
    status: 'Studio Concept',
    to: '/work/vi',
  },
  {
    id: 'propify',
    index: '03',
    shortName: 'Propify',
    title: 'Propify',
    category: 'Real Estate SaaS Platform',
    to: '/work/propify',
  },
  {
    id: 'blymo',
    index: '04',
    shortName: 'BLYMO',
    title: 'BLYMO',
    category: 'Web3 Consultancy Pitch Deck',
    to: '/work/blymo',
  },
  {
    id: 'happify',
    index: '05',
    shortName: 'Happify.me',
    title: 'Happify.me',
    category: 'Wellness Webinar Experience',
    to: '/work/happify',
  },
];

interface ResolvedReelSlide extends ReelSlideConfig {
  heroCover: string;
  customHeroCover?: string;
  mobileCover?: string;
}

const SLIDE_INTERVAL_MS = 6000;
const TRANSITION_DURATION_S = 0.75;
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DRAG_CLICK_THRESHOLD_PX = 8;
const SWIPE_SNAP_THRESHOLD_PX = 48;

function getPreloadUrlsForSlide(slide: ResolvedReelSlide): string[] {
  if (slide.customHeroCover) {
    if (
      slide.mobileCover &&
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 639px)').matches
    ) {
      return [slide.mobileCover];
    }
    return [slide.customHeroCover];
  }
  if (slide.id === 'vi') {
    return slide.heroCover ? [slide.heroCover] : [];
  }
  if (slide.id === 'blymo') {
    return [
      '/images/projects/blymo/Demo_3dcd9b01.webp',
      '/images/projects/blymo/Demo-2_ca8fdcb3.webp',
      '/images/projects/blymo/Demo-5_91efd613.webp',
    ];
  }
  if (slide.id === 'propify') {
    return ['/images/projects/propify/propify-01-hero.webp'];
  }
  return slide.heroCover ? [slide.heroCover] : [];
}

export default function HeroProjectReel() {
  const slides: ResolvedReelSlide[] = useMemo(() => {
    const projectMap = new Map<string, ProjectItem>(projects.map((p) => [p.id, p]));
    return SLIDE_CONFIGS.map((cfg) => {
      const project = projectMap.get(cfg.id);
      const fallback =
        cfg.id === 'pro-fitness-gym'
          ? '/images/projects/pro-fitness-gym/cover.webp'
          : cfg.id === 'vi'
          ? ''
          : cfg.id === 'propify'
          ? '/images/projects/propify/propify-01-hero.webp'
          : cfg.id === 'happify'
          ? '/images/projects/happify/happify-01-hero.webp'
          : '/images/projects/blymo/Demo_3dcd9b01.webp';

      return {
        ...cfg,
        heroCover: project ? getProjectHeroCover(project) : fallback,
        customHeroCover: project?.heroCover,
        mobileCover: project?.mobileCover,
      };
    });
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const pointerStartYRef = useRef<number | null>(null);
  const pointerIdRef = useRef<number | null>(null);
  const gestureAxisRef = useRef<'none' | 'horizontal' | 'vertical'>('none');
  const didDragRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // Autoplay pause flags
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Pause when browser tab is inactive
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    handleVisibility();
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Pause when carousel leaves viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Warm/preload only the next slide while the current slide is visible
  useEffect(() => {
    const nextSlide = slides[(activeIndex + 1) % slides.length];
    const urls = getPreloadUrlsForSlide(nextSlide);
    urls.forEach((url) => {
      if (!url) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
    });
  }, [activeIndex, slides]);

  const isAutoplayRunning =
    !userPaused &&
    !isHovered &&
    !isDragging &&
    !isFocusedWithin &&
    isInView &&
    isTabVisible &&
    !reducedMotion;

  // Single autoplay timer, cleaned up properly
  useEffect(() => {
    if (!isAutoplayRunning) return;
    const timerId = window.setTimeout(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % slides.length);
      setCycleKey((k) => k + 1);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timerId);
  }, [isAutoplayRunning, activeIndex, slides.length]);

  const goToSlide = useCallback(
    (nextIndex: number, dir: 1 | -1, manual: boolean) => {
      const total = slides.length;
      const normalized = ((nextIndex % total) + total) % total;
      if (normalized === activeIndex && !manual) return;
      setDirection(dir);
      setActiveIndex(normalized);
      setCycleKey((k) => k + 1);
      if (manual) {
        setUserPaused(true);
      }
    },
    [activeIndex, slides.length]
  );

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1, 1, true);
  }, [activeIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1, -1, true);
  }, [activeIndex, goToSlide]);

  const handleSelect = useCallback(
    (idx: number) => {
      if (idx === activeIndex) {
        setUserPaused(true);
        return;
      }
      goToSlide(idx, idx > activeIndex ? 1 : -1, true);
    },
    [activeIndex, goToSlide]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  // Pointer drag / touch swipe handlers (preserves vertical scrolling via touch-action: pan-y)
  const resetGesture = () => {
    pointerStartXRef.current = null;
    pointerStartYRef.current = null;
    pointerIdRef.current = null;
    gestureAxisRef.current = 'none';
    setDragOffsetX(0);
    setIsDragging(false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only primary mouse button or touch/pen
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointerStartXRef.current = e.clientX;
    pointerStartYRef.current = e.clientY;
    pointerIdRef.current = e.pointerId;
    gestureAxisRef.current = 'none';
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null || pointerStartYRef.current === null) return;
    if (pointerIdRef.current !== e.pointerId) return;

    const dx = e.clientX - pointerStartXRef.current;
    const dy = e.clientY - pointerStartYRef.current;

    if (gestureAxisRef.current === 'none') {
      if (Math.abs(dx) < DRAG_CLICK_THRESHOLD_PX && Math.abs(dy) < DRAG_CLICK_THRESHOLD_PX) {
        return;
      }
      if (Math.abs(dx) > Math.abs(dy)) {
        gestureAxisRef.current = 'horizontal';
        didDragRef.current = true;
        setIsDragging(true);
        setUserPaused(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if capture is unsupported
        }
      } else {
        gestureAxisRef.current = 'vertical';
        return;
      }
    }

    if (gestureAxisRef.current === 'horizontal') {
      // Restrained resistance at high drag distances
      const dampened = Math.max(-180, Math.min(180, dx * 0.65));
      setDragOffsetX(dampened);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return;

    if (gestureAxisRef.current === 'horizontal' && pointerStartXRef.current !== null) {
      const rawDx = e.clientX - pointerStartXRef.current;
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors
      }
      if (rawDx <= -SWIPE_SNAP_THRESHOLD_PX) {
        goToSlide(activeIndex + 1, 1, true);
      } else if (rawDx >= SWIPE_SNAP_THRESHOLD_PX) {
        goToSlide(activeIndex - 1, -1, true);
      }
    }

    resetGesture();
  };

  const handlePointerCancel = () => {
    resetGesture();
  };

  const handleArtworkLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (didDragRef.current) {
      e.preventDefault();
      didDragRef.current = false;
    }
  };

  const handleToggleAutoplay = () => {
    setUserPaused((prev) => !prev);
    setCycleKey((k) => k + 1);
  };

  const active = slides[activeIndex];
  const totalLabel = String(slides.length).padStart(2, '0');

  const renderArtwork = (slide: ResolvedReelSlide, isFirstSlide: boolean) => {
    const eagerProps = isFirstSlide
      ? { loading: 'eager' as const, fetchPriority: 'high' as const, decoding: 'sync' as const }
      : { loading: 'eager' as const, decoding: 'async' as const };

    switch (slide.id) {
      case 'pro-fitness-gym':
        return (
          <div className="relative w-full h-full bg-[#101010]">
            <picture className="block w-full h-full">
              {slide.mobileCover && (
                <source media="(max-width: 639px)" srcSet={slide.mobileCover} />
              )}
              <img
                src={slide.heroCover}
                alt="Pro Fitness Gym — architectural club interior and interactive website concept"
                referrerPolicy="no-referrer"
                draggable={false}
                {...eagerProps}
                className="w-full h-full object-cover object-center select-none pointer-events-none"
              />
            </picture>
          </div>
        );

      case 'vi':
        return (
          <ViEditorialCover
            imageSrc={slide.customHeroCover || slide.heroCover || undefined}
            mobileImageSrc={slide.mobileCover}
            alt="VI by neyza. — Editorial website design studio concept"
            priority={isFirstSlide}
          />
        );

      case 'propify':
        return slide.customHeroCover ? (
          <div className="relative w-full h-full bg-[#F4F3EE]">
            <picture className="block w-full h-full">
              {slide.mobileCover && (
                <source media="(max-width: 639px)" srcSet={slide.mobileCover} />
              )}
              <img
                src={slide.customHeroCover}
                alt="Propify — real estate SaaS platform cover artwork"
                referrerPolicy="no-referrer"
                draggable={false}
                {...eagerProps}
                className="block w-full h-full object-cover object-center select-none pointer-events-none"
              />
            </picture>
          </div>
        ) : (
          <div className="relative w-full h-full bg-[#EDF1FF] flex items-end justify-center px-5 pt-7 sm:px-12 sm:pt-12 lg:px-20 lg:pt-14 overflow-hidden">
            <div className="w-full max-w-[1040px] h-full overflow-hidden rounded-t-[8px] border border-b-0 border-[#101010]/10 bg-[#FFFFFF] shadow-[0_24px_60px_rgba(16,16,16,0.14)]">
              <picture className="block w-full h-full">
                {slide.mobileCover && (
                  <source media="(max-width: 639px)" srcSet={slide.mobileCover} />
                )}
                <img
                  src="/images/projects/propify/propify-01-hero.webp"
                  alt="Propify — real estate SaaS platform hero interface"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  {...eagerProps}
                  className="w-full h-full object-cover object-top select-none pointer-events-none"
                />
              </picture>
            </div>
          </div>
        );

      case 'blymo':
        return slide.customHeroCover ? (
          <div className="relative w-full h-full bg-[#101010]">
            <picture className="block w-full h-full">
              {slide.mobileCover && (
                <source media="(max-width: 639px)" srcSet={slide.mobileCover} />
              )}
              <img
                src={slide.customHeroCover}
                alt="BLYMO executive presentation cover slide"
                referrerPolicy="no-referrer"
                draggable={false}
                {...eagerProps}
                className="w-full h-full object-cover object-center select-none pointer-events-none"
              />
            </picture>
          </div>
        ) : (
          <div className="relative w-full h-full bg-[#101010] grid grid-cols-12 gap-4 sm:gap-6 p-6 sm:p-10 lg:p-14 items-center overflow-hidden">
            <div className="col-span-12 sm:col-span-7 overflow-hidden rounded-[6px] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.45)] aspect-[16/10]">
              <img
                src="/images/projects/blymo/Demo_3dcd9b01.webp"
                alt="BLYMO executive presentation cover slide"
                referrerPolicy="no-referrer"
                draggable={false}
                {...eagerProps}
                className="w-full h-full object-cover select-none pointer-events-none"
              />
            </div>
            <div className="hidden sm:grid sm:col-span-5 gap-4 lg:gap-5">
              <div className="overflow-hidden rounded-[6px] border border-white/10 aspect-[16/10]">
                <img
                  src="/images/projects/blymo/Demo-2_ca8fdcb3.webp"
                  alt="BLYMO Asia market data slide"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  {...eagerProps}
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              </div>
              <div className="overflow-hidden rounded-[6px] border border-white/10 aspect-[16/10]">
                <img
                  src="/images/projects/blymo/Demo-5_91efd613.webp"
                  alt="BLYMO services presentation slide"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  {...eagerProps}
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              </div>
            </div>
          </div>
        );

      case 'happify':
      default:
        return (
          <div className="relative w-full h-full bg-[#F5F5F3] flex items-end justify-center px-5 pt-7 sm:px-12 sm:pt-12 lg:px-20 lg:pt-14 overflow-hidden">
            <div className="w-full max-w-[1040px] h-full overflow-hidden rounded-t-[8px] border border-b-0 border-[#101010]/10 bg-[#FFFFFF] shadow-[0_24px_60px_rgba(16,16,16,0.12)]">
              <picture className="block w-full h-full">
                {slide.mobileCover && (
                  <source media="(max-width: 639px)" srcSet={slide.mobileCover} />
                )}
                <img
                  src={slide.heroCover}
                  alt="Happify.me — wellness webinar landing page interface"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  {...eagerProps}
                  className="w-full h-full object-cover object-top select-none pointer-events-none"
                />
              </picture>
            </div>
          </div>
        );
    }
  };

  const slideVariants = {
    enter: (dir: 1 | -1) =>
      reducedMotion
        ? { opacity: 0 }
        : {
            clipPath: dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)',
            scale: 1.045,
            zIndex: 2,
          },
    center: {
      clipPath: 'inset(0 0 0 0%)',
      scale: 1,
      opacity: 1,
      zIndex: 2,
      transition: {
        duration: reducedMotion ? 0.15 : TRANSITION_DURATION_S,
        ease: EASE,
      },
    },
    exit: () =>
      reducedMotion
        ? { opacity: 0, transition: { duration: 0.15 } }
        : {
            scale: 1.025,
            zIndex: 1,
            transition: {
              duration: TRANSITION_DURATION_S,
              ease: EASE,
            },
          },
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocusedWithin(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusedWithin(false);
        }
      }}
      className="w-full mt-8 sm:mt-11 lg:mt-14 outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-4 rounded-[12px]"
    >
      <div className="neyza-container">
        {/* Screen-reader live announcement for active slide */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          Slide {active.index} of {totalLabel}: {active.title}, {active.category}
        </div>

        {/* Cinematic Project Artwork Frame with Drag / Swipe */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          style={{ touchAction: 'pan-y' }}
          className={`relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[2.05/1] overflow-hidden rounded-[8px] sm:rounded-[12px] bg-[#101010] border border-[#DEDEDE] select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <motion.div
            animate={{ x: dragOffsetX }}
            transition={
              isDragging
                ? { duration: 0 }
                : { duration: 0.42, ease: EASE }
            }
            className="relative w-full h-full"
          >
            <Link
              to={active.to}
              onClick={handleArtworkLinkClick}
              draggable={false}
              aria-label={`View ${active.title} case study`}
              className="group relative block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#244BFF]"
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={active.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0 w-full h-full will-change-[transform,clip-path]"
                >
                  {renderArtwork(active, activeIndex === 0)}
                </motion.div>
              </AnimatePresence>
            </Link>
          </motion.div>
        </div>

        {/* Dedicated Editorial Navigation Row Directly Beneath Artwork */}
        <div className="mt-4 sm:mt-5 pt-4 border-t border-[#DEDEDE] flex items-center justify-between gap-4">
          {/* Left: Number / Total, Project Name, Category, Diagonal Arrow */}
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={active.id}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="flex flex-col sm:flex-row sm:items-baseline gap-x-4 gap-y-0.5 min-w-0"
              >
                <span className="font-mono text-[12px] sm:text-[13px] font-medium text-[#244BFF] tabular-nums shrink-0">
                  {active.index} / {totalLabel}
                </span>

                <Link
                  to={active.to}
                  className="group inline-flex items-center gap-2 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-sm w-fit max-w-full"
                >
                  <span className="font-display text-[19px] sm:text-[22px] lg:text-[24px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#101010] group-hover:text-[#244BFF] transition-colors truncate">
                    {active.title}
                  </span>
                  <span className="hidden md:inline text-[14px] lg:text-[15px] text-[#626262] whitespace-nowrap">
                    {active.category}
                    {active.status ? ` · ${active.status}` : ''}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="w-4 h-4 text-[#626262] group-hover:text-[#244BFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                  />
                </Link>

                <span className="md:hidden text-[13px] text-[#626262] truncate">
                  {active.category}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Play/Pause + Circular Previous / Next Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {!reducedMotion && (
              <button
                type="button"
                onClick={handleToggleAutoplay}
                aria-label={userPaused ? 'Resume project slideshow' : 'Pause project slideshow'}
                aria-pressed={userPaused}
                className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full text-[#626262] hover:text-[#101010] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
              >
                {userPaused ? (
                  <Play className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FFFFFF] border border-[#D8D8D8] text-[#101010] flex items-center justify-center transition-all duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#244BFF] hover:border-[#244BFF] hover:text-[#FFFFFF] hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-2"
            >
              <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FFFFFF] border border-[#D8D8D8] text-[#101010] flex items-center justify-center transition-all duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#244BFF] hover:border-[#244BFF] hover:text-[#FFFFFF] hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-2"
            >
              <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Interactive Project Selectors with Horizontal Progress Lines */}
        <div
          role="tablist"
          aria-label="Select featured project"
          className="mt-5 grid grid-cols-5 gap-2 sm:gap-5"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show project ${slide.index}: ${slide.title}`}
                onClick={() => handleSelect(idx)}
                className="group/tab text-left py-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-sm"
              >
                <span
                  className={`hidden md:block font-display text-[13.5px] lg:text-[14px] tracking-[-0.015em] mb-2.5 transition-colors duration-200 truncate ${
                    isActive
                      ? 'font-semibold text-[#101010]'
                      : 'font-medium text-[#626262] group-hover/tab:text-[#101010]'
                  }`}
                >
                  {slide.shortName}
                </span>

                <span className="relative block w-full h-[2px] bg-[#DEDEDE] overflow-hidden">
                  {isActive && isAutoplayRunning ? (
                    <motion.span
                      key={`${slide.id}-${cycleKey}-play`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: SLIDE_INTERVAL_MS / 1000, ease: 'linear' }}
                      style={{ transformOrigin: 'left center' }}
                      className="absolute inset-0 bg-[#244BFF]"
                    />
                  ) : isActive ? (
                    <span className="absolute inset-0 bg-[#244BFF]" />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact mobile autoplay toggle below bars when motion allowed */}
        {!reducedMotion && (
          <div className="mt-1 flex sm:hidden justify-end">
            <button
              type="button"
              onClick={handleToggleAutoplay}
              aria-label={userPaused ? 'Resume project slideshow' : 'Pause project slideshow'}
              aria-pressed={userPaused}
              className="inline-flex items-center gap-1.5 py-1 text-[11px] font-mono uppercase tracking-[0.08em] text-[#626262] hover:text-[#101010] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-sm"
            >
              {userPaused ? (
                <>
                  <Play className="w-3 h-3" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
