import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, ExternalLink, Maximize2, X } from 'lucide-react';
import { useScrollLock } from '../providers/SmoothScrollProvider';

export const PRO_FITNESS_LIVE_URL = 'https://pro-fitness-gym-neyza.ai.studio/';
export const PRO_FITNESS_COVER_IMAGE = '/images/projects/pro-fitness-gym/cover.webp';

export default function ProFitnessWebsitePreview() {
  const [isInteractive, setIsInteractive] = useState(false);
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);
  const [loadTimedOut, setLoadTimedOut] = useState(false);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [isModalInteractive, setIsModalInteractive] = useState(false);
  const [isModalIframeLoaded, setIsModalIframeLoaded] = useState(false);

  useScrollLock(isFullscreenOpen);

  const expandButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileExpandButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    if (!isInteractive || isIframeLoaded) {
      setLoadTimedOut(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setLoadTimedOut(true);
    }, 10_000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isInteractive, isIframeLoaded]);

  useEffect(() => {
    if (!isFullscreenOpen) {
      return;
    }

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsFullscreenOpen(false);
        setIsModalInteractive(false);
        setIsModalIframeLoaded(false);
        window.setTimeout(() => {
          const trigger =
            lastTriggerRef.current === 'mobile'
              ? mobileExpandButtonRef.current
              : expandButtonRef.current;
          trigger?.focus();
        }, 0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreenOpen]);

  const handleOpenFullscreen = (origin: 'desktop' | 'mobile') => {
    lastTriggerRef.current = origin;
    setIsModalInteractive(origin === 'desktop');
    setIsModalIframeLoaded(false);
    setIsFullscreenOpen(true);
  };

  const handleCloseFullscreen = () => {
    setIsFullscreenOpen(false);
    setIsModalInteractive(false);
    setIsModalIframeLoaded(false);
    window.setTimeout(() => {
      const trigger =
        lastTriggerRef.current === 'mobile'
          ? mobileExpandButtonRef.current
          : expandButtonRef.current;
      trigger?.focus();
    }, 0);
  };

  const handleActivateInteractive = () => {
    setIsIframeLoaded(false);
    setLoadTimedOut(false);
    setIsInteractive(true);
  };

  const handleExitInteractive = () => {
    setIsInteractive(false);
    setIsIframeLoaded(false);
    setLoadTimedOut(false);
  };

  return (
    <section
      id="website-preview"
      aria-labelledby="pro-fitness-preview-heading"
      className="relative w-full py-16 lg:py-24 border-t border-zinc-200 dark:border-white/5 bg-[#FAFAFC] dark:bg-[#070709]"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <div>
            <h2
              id="pro-fitness-preview-heading"
              className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA]"
            >
              Website preview
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#4E4E5E] dark:text-[#B2B2C0]">
              Explore the interactive fitness website, from the virtual club walkthrough to membership discovery.
            </p>
          </div>
          <a
            href={PRO_FITNESS_LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-[#3047FF] dark:text-[#B99CFF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>Open Live Website</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Desktop & Tablet: Propify-matching browser frame with on-demand live interactive iframe */}
        <div className="hidden md:flex flex-col rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0D0D12] shadow-xl">
          <div className="shrink-0 flex items-center justify-between gap-4 px-5 py-3 border-b border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#14141D]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-white/15" />
              </div>
              <span className="text-xs font-mono text-zinc-600 dark:text-[#B2B2C0] truncate">
                Pro Fitness Gym
              </span>
              <span className="hidden lg:inline-flex items-center px-2 py-0.5 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/[0.04] text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-600 dark:text-[#B2B2C0] shrink-0">
                Live Demo
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {isInteractive && (
                <button
                  type="button"
                  onClick={handleExitInteractive}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#1C1C28] px-2.5 py-1.5 text-xs font-medium text-[#0B0B11] dark:text-[#F7F7FA] hover:bg-zinc-100 dark:hover:bg-[#232332] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF]"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Exit Interactive</span>
                </button>
              )}

              <a
                href={PRO_FITNESS_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Pro Fitness Gym live website in a new tab"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#1C1C28] text-zinc-600 dark:text-[#B2B2C0] hover:text-[#0B0B11] dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-[#232332] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF]"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                ref={expandButtonRef}
                type="button"
                onClick={() => handleOpenFullscreen('desktop')}
                aria-label="Expand website preview fullscreen"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#1C1C28] text-zinc-600 dark:text-[#B2B2C0] hover:text-[#0B0B11] dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-[#232332] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF]"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            data-lenis-prevent={isInteractive ? 'true' : undefined}
            className="relative w-full h-[clamp(500px,70vh,850px)] bg-[#090908] overflow-hidden"
          >
            {!isInteractive ? (
              <div className="relative w-full h-full">
                <img
                  src={PRO_FITNESS_COVER_IMAGE}
                  alt="Pro Fitness Gym warm architectural interior hero preview"
                  width={2688}
                  height={1520}
                  loading="eager"
                  className="block w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/30 flex flex-col items-center justify-center text-center p-8">
                  <button
                    type="button"
                    onClick={handleActivateInteractive}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white hover:bg-[#3047FF] text-[#0B0B11] hover:text-white px-7 py-3 text-sm font-semibold shadow-2xl transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    <span>Explore Interactive Demo</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <p className="mt-3 text-xs text-white/80 max-w-md">
                    Loads the live website inside this browser frame on demand so page scrolling stays uninterrupted until you interact.
                  </p>
                </div>
              </div>
            ) : (
              <>
                {!isIframeLoaded && (
                  <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#090908]/95 px-6 text-center">
                    <img
                      src={PRO_FITNESS_COVER_IMAGE}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover opacity-20"
                    />
                    <div className="relative z-10 max-w-md space-y-3 pointer-events-auto">
                      <p className="text-sm font-medium text-white">
                        {loadTimedOut
                          ? 'The embedded preview is taking longer than expected.'
                          : 'Loading live website demo…'}
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <a
                          href={PRO_FITNESS_LIVE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#0B0B11] hover:bg-[#3047FF] hover:text-white px-5 py-2.5 text-xs font-semibold transition-colors"
                        >
                          <span>Open Live Website</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={handleExitInteractive}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 px-4 py-2.5 text-xs font-medium transition-colors cursor-pointer"
                        >
                          Return to preview
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <iframe
                  src={PRO_FITNESS_LIVE_URL}
                  title="Pro Fitness Gym interactive website demo"
                  loading="lazy"
                  onLoad={() => setIsIframeLoaded(true)}
                  className="w-full h-full border-0 bg-[#090908]"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </>
            )}
          </div>
        </div>

        {/* Mobile: lightweight cover + direct tap to live site (never forces tiny mobile iframe) */}
        <div className="md:hidden rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0D0D12]">
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#14141D]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-white/15" />
                <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-white/15" />
                <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-white/15" />
              </div>
              <span className="text-xs font-mono text-zinc-600 dark:text-[#B2B2C0] truncate">
                Pro Fitness Gym
              </span>
            </div>
            <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-zinc-500 dark:text-[#B2B2C0] whitespace-nowrap shrink-0">
              Live Demo
            </span>
          </div>

          <a
            href={PRO_FITNESS_LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative aspect-[16/10] overflow-hidden bg-[#090908]"
          >
            <img
              src={PRO_FITNESS_COVER_IMAGE}
              alt="Pro Fitness Gym interactive website preview cover"
              width={2688}
              height={1520}
              loading="eager"
              className="block w-full h-full object-cover"
            />
          </a>

          <div className="px-4 py-3.5 border-t border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#14141D] flex flex-col gap-2.5">
            <a
              href={PRO_FITNESS_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#3047FF] hover:bg-[#1914CC] px-4 py-2.5 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF]"
            >
              <span>Open Live Website</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              ref={mobileExpandButtonRef}
              type="button"
              onClick={() => handleOpenFullscreen('mobile')}
              className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#1C1C28] px-4 py-2 text-xs font-semibold text-[#0B0B11] dark:text-[#F7F7FA] hover:bg-zinc-100 dark:hover:bg-[#232332] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF]"
            >
              <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Expand cover preview</span>
            </button>
          </div>
        </div>
      </div>

      {isFullscreenOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Pro Fitness Gym fullscreen website preview"
            className="fixed inset-0 z-[100] flex flex-col bg-black/90 p-3 sm:p-6 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                handleCloseFullscreen();
              }
            }}
          >
            <div className="flex-1 min-h-0 flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-[#0D0D12] shadow-2xl">
              <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-white/10 bg-[#14141D]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="text-xs font-mono text-[#B2B2C0] truncate">
                    Pro Fitness Gym
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={PRO_FITNESS_LIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#1C1C28] px-3 py-1.5 text-xs font-medium text-white hover:border-[#3047FF] transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Open Live Website</span>
                  </a>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={handleCloseFullscreen}
                    aria-label="Close fullscreen preview"
                    className="min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#1C1C28] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#232332] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF]"
                  >
                    <X className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Close</span>
                  </button>
                </div>
              </div>

              <div
                data-lenis-prevent="true"
                className="relative flex-1 min-h-0 w-full bg-[#090908] overflow-hidden"
              >
                {isModalInteractive ? (
                  <>
                    {!isModalIframeLoaded && (
                      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#090908] px-6 text-center gap-3">
                        <p className="text-sm text-white/85">Loading live website demo…</p>
                        <a
                          href={PRO_FITNESS_LIVE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white text-[#0B0B11] px-5 py-2.5 text-xs font-semibold"
                        >
                          <span>Open Live Website</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                    <iframe
                      src={PRO_FITNESS_LIVE_URL}
                      title="Pro Fitness Gym interactive website demo (fullscreen)"
                      loading="lazy"
                      onLoad={() => setIsModalIframeLoaded(true)}
                      className="w-full h-full border-0 bg-[#090908]"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 sm:p-8 gap-6 overflow-y-auto">
                    <img
                      src={PRO_FITNESS_COVER_IMAGE}
                      alt="Pro Fitness Gym hero cover preview"
                      className="max-w-full max-h-[65vh] rounded-xl object-contain"
                    />
                    <a
                      href={PRO_FITNESS_LIVE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#3047FF] hover:bg-[#1914CC] px-6 py-2.5 text-sm font-semibold text-white transition-colors"
                    >
                      <span>Open Live Website</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
