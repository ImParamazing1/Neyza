import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ProjectSlide } from '../data/projects';

interface PresentationViewerProps {
  images: string[];
  slides?: ProjectSlide[];
  projectTitle: string;
  accentColor?: string;
}

export default function PresentationViewer({
  images,
  slides,
  projectTitle,
  accentColor = '#8247FF',
}: PresentationViewerProps) {
  const resolvedSlides: ProjectSlide[] =
    slides && slides.length > 0
      ? slides
      : images.map((src, idx) => ({
          src,
          slideNumber: String(idx + 1).padStart(2, '0'),
          title: `Slide ${idx + 1}`,
          description: `${projectTitle} presentation frame ${idx + 1}.`,
        }));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const stageRef = useRef<HTMLDivElement>(null);
  const thumbStripRef = useRef<HTMLDivElement>(null);
  const thumbButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const wheelLockRef = useRef(false);

  const totalSlides = resolvedSlides.length;
  const activeSlide = resolvedSlides[currentIndex] || resolvedSlides[0];

  const goToSlide = useCallback(
    (index: number) => {
      if (totalSlides === 0) return;
      const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
      setCurrentIndex(normalized);
      setIsZoomed(false);
    },
    [totalSlides]
  );

  const handleNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  // Auto-center active thumbnail inside the serial strip
  useEffect(() => {
    const activeThumb = thumbButtonRefs.current[currentIndex];
    if (activeThumb && typeof activeThumb.scrollIntoView === 'function') {
      activeThumb.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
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
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, isFullscreen]);

  // Lock body scroll in fullscreen
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isFullscreen]);

  // Horizontal trackpad/wheel gesture support on the main slide canvas
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let timer: number | null = null;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 22) {
        e.preventDefault();
        if (!wheelLockRef.current) {
          wheelLockRef.current = true;
          if (e.deltaX > 0) handleNext();
          else handlePrev();
          timer = window.setTimeout(() => {
            wheelLockRef.current = false;
          }, 380);
        }
      }
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      stage.removeEventListener('wheel', onWheel);
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [handleNext, handlePrev]);

  if (totalSlides === 0 || !activeSlide) return null;

  const formattedIndex = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  return (
    <div
      className={`w-full flex flex-col overflow-hidden border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0D0D12] transition-colors duration-200 ${
        isFullscreen
          ? 'fixed inset-0 z-[75] rounded-none h-screen bg-[#070709] border-0'
          : 'rounded-2xl sm:rounded-3xl shadow-[0_24px_60px_rgba(15,23,42,0.12)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.55)]'
      }`}
    >
      {/* Top Bar: Clean Unobstructed Metadata + Primary Navigation Controls */}
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#14141D]">
        <div className="min-w-0 flex-1 flex items-center gap-3 sm:gap-4">
          <span
            className="shrink-0 font-mono tabular-nums text-xs sm:text-sm font-semibold tracking-wider"
            style={{ color: accentColor }}
          >
            {formattedIndex} / {formattedTotal}
          </span>
          <span className="text-zinc-300 dark:text-white/15 shrink-0" aria-hidden="true">
            ·
          </span>
          <div className="min-w-0 flex items-baseline gap-2">
            <span className="hidden sm:inline shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 dark:text-[#B2B2C0]">
              {activeSlide.slideNumber === 'Cover'
                ? 'Cover'
                : `Slide ${activeSlide.slideNumber}`}
            </span>
            <h3 className="text-sm sm:text-base font-display font-semibold text-[#0B0B11] dark:text-[#F7F7FA] truncate">
              {activeSlide.title}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#1C1C28] text-[#0B0B11] dark:text-[#F7F7FA] hover:bg-zinc-100 dark:hover:bg-[#242434] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#1C1C28] text-[#0B0B11] dark:text-[#F7F7FA] hover:bg-zinc-100 dark:hover:bg-[#242434] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsZoomed((z) => !z)}
            aria-label={isZoomed ? 'Zoom out slide' : 'Zoom in slide'}
            className={`min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF] ${
              isZoomed
                ? 'border-[#8247FF] bg-[#8247FF]/15 text-[#0B0B11] dark:text-white'
                : 'border-zinc-300 dark:border-white/15 bg-white dark:bg-[#1C1C28] text-[#0B0B11] dark:text-[#F7F7FA] hover:bg-zinc-100 dark:hover:bg-[#242434]'
            }`}
          >
            {isZoomed ? (
              <ZoomOut className="w-4 h-4" />
            ) : (
              <ZoomIn className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((fs) => !fs)}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Open fullscreen'}
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#1C1C28] text-[#0B0B11] dark:text-[#F7F7FA] hover:bg-zinc-100 dark:hover:bg-[#242434] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF]"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Main 16:9 Slide Stage (Zero Overlay Occlusion) */}
      <div
        ref={stageRef}
        className={`relative w-full bg-[#070709] overflow-hidden flex items-center justify-center select-none ${
          isFullscreen ? 'flex-1 min-h-0' : 'aspect-video'
        }`}
      >
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={activeSlide.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, scale: isZoomed ? 1.45 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            drag={isZoomed ? true : 'x'}
            dragConstraints={isZoomed ? stageRef : { left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, { offset }) => {
              if (isZoomed) return;
              if (offset.x < -50) handleNext();
              else if (offset.x > 50) handlePrev();
            }}
            className={`w-full h-full flex items-center justify-center ${
              isZoomed ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
            }`}
          >
            {failedSrcs[activeSlide.src] ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#0D0D12] text-[#F7F7FA]">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B2B2C0] mb-2">
                  {activeSlide.slideNumber === 'Cover'
                    ? 'Cover Slide'
                    : `Slide ${activeSlide.slideNumber}`}
                </span>
                <p className="font-display text-xl sm:text-2xl font-bold">
                  {activeSlide.title}
                </p>
                <p className="mt-2 text-sm text-[#B2B2C0] max-w-md">
                  {activeSlide.description}
                </p>
              </div>
            ) : (
              <img
                src={activeSlide.src}
                alt={`${projectTitle} — ${
                  activeSlide.slideNumber === 'Cover'
                    ? 'Cover'
                    : `Slide ${activeSlide.slideNumber}`
                }: ${activeSlide.title}`}
                draggable={false}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedSrcs((prev) => ({ ...prev, [activeSlide.src]: true }))
                }
                className="w-full h-full object-contain block"
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Caption Row Below Canvas */}
      <div className="shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 sm:px-6 py-3 border-t border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0D0D12]">
        <p className="text-xs sm:text-sm text-[#4E4E5E] dark:text-[#B2B2C0] leading-relaxed">
          {activeSlide.description}
        </p>
        <span className="shrink-0 font-mono text-[11px] text-zinc-500 dark:text-[#B2B2C0]/80 whitespace-nowrap">
          Use ← → keys or select a slide below
        </span>
      </div>

      {/* Always-Visible Serial Thumbnail Bar */}
      <div
        aria-label="Pitch deck slide sequence"
        className="shrink-0 border-t border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#14141D] px-3 sm:px-5 py-3.5"
      >
        <div
          ref={thumbStripRef}
          className="flex items-stretch gap-3 overflow-x-auto pb-1 hide-scrollbar snap-x"
        >
          {resolvedSlides.map((slide, idx) => {
            const isActive = idx === currentIndex;
            const orderLabel = String(idx + 1).padStart(2, '0');
            return (
              <button
                key={slide.src}
                ref={(el) => {
                  thumbButtonRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-current={isActive ? 'true' : undefined}
                aria-label={`View slide ${orderLabel}: ${slide.title}`}
                className={`group/thumb shrink-0 w-36 sm:w-44 flex flex-col rounded-xl overflow-hidden text-left border transition-all duration-150 snap-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF] ${
                  isActive
                    ? 'bg-white dark:bg-[#1C1C28] shadow-sm'
                    : 'bg-white/70 dark:bg-[#0D0D12]/80 border-zinc-200 dark:border-white/10 opacity-75 hover:opacity-100 hover:border-zinc-300 dark:hover:border-white/25'
                }`}
                style={{
                  borderColor: isActive ? accentColor : undefined,
                  boxShadow: isActive ? `0 0 0 1px ${accentColor}` : undefined,
                }}
              >
                <div className="relative aspect-video w-full bg-[#070709] overflow-hidden">
                  <img
                    src={slide.src}
                    alt={`Thumbnail ${orderLabel}: ${slide.title}`}
                    loading="lazy"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain block"
                  />
                </div>
                <div className="px-2.5 py-2 flex items-center gap-2 min-w-0">
                  <span
                    className="shrink-0 font-mono tabular-nums text-[10px] font-semibold"
                    style={{ color: isActive ? accentColor : undefined }}
                  >
                    {orderLabel}
                  </span>
                  <span className="text-[11px] font-medium text-[#0B0B11] dark:text-[#F7F7FA] truncate">
                    {slide.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
