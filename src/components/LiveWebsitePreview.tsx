import { type ReactNode, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, ExternalLink, Maximize2, X } from 'lucide-react';
import { useScrollLock } from '../providers/SmoothScrollProvider';

interface LiveWebsitePreviewProps {
  title: string;
  liveUrl: string;
  description: string;
  /** Rendered cover visual (actual screenshot or clean editorial placeholder) */
  cover: ReactNode;
  headingId?: string;
}

/**
 * Reusable Swiss-editorial live website preview frame.
 * Initially renders a lightweight static cover so page scrolling stays uninterrupted;
 * loads the external live site inside an iframe on demand where embedding is permitted,
 * with a 10s fallback timeout, fullscreen portal dialog, and mobile external launch.
 */
export default function LiveWebsitePreview({
  title,
  liveUrl,
  description,
  cover,
  headingId = 'live-website-preview-heading',
}: LiveWebsitePreviewProps) {
  const [isInteractive, setIsInteractive] = useState(false);
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);
  const [loadTimedOut, setLoadTimedOut] = useState(false);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [isModalInteractive, setIsModalInteractive] = useState(false);
  const [isModalIframeLoaded, setIsModalIframeLoaded] = useState(false);
  const [modalLoadTimedOut, setModalLoadTimedOut] = useState(false);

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
    if (!isFullscreenOpen || !isModalInteractive || isModalIframeLoaded) {
      setModalLoadTimedOut(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setModalLoadTimedOut(true);
    }, 10_000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isFullscreenOpen, isModalInteractive, isModalIframeLoaded]);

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
        setModalLoadTimedOut(false);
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
    setModalLoadTimedOut(false);
    setIsFullscreenOpen(true);
  };

  const handleCloseFullscreen = () => {
    setIsFullscreenOpen(false);
    setIsModalInteractive(false);
    setIsModalIframeLoaded(false);
    setModalLoadTimedOut(false);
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
      aria-labelledby={headingId}
      className="relative w-full py-20 lg:py-28 border-t border-[#DEDEDE] bg-[#FFFFFF]"
    >
      <div className="neyza-container">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-3">
              Interactive Demonstration
            </span>
            <h2
              id={headingId}
              className="text-3xl sm:text-4xl font-display font-bold tracking-[-0.03em] text-[#101010]"
            >
              Website preview
            </h2>
            <p className="mt-2.5 text-[16px] text-[#626262] leading-[1.6]">
              {description}
            </p>
          </div>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[12px] font-mono uppercase tracking-[0.14em] text-[#101010] hover:text-[#244BFF] border-b border-[#101010] hover:border-[#244BFF] pb-1 transition-colors whitespace-nowrap shrink-0 w-fit"
          >
            <span>Open Live Website</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Desktop & Tablet Browser Frame */}
        <div className="hidden md:flex flex-col rounded-[10px] overflow-hidden border border-[#DEDEDE] bg-[#FFFFFF]">
          <div className="shrink-0 flex items-center justify-between gap-4 px-5 py-3 border-b border-[#DEDEDE] bg-[#F5F5F3]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D0D0CC]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#D0D0CC]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#D0D0CC]" />
              </div>
              <span className="text-xs font-mono text-[#101010] truncate">{title}</span>
              <span className="hidden lg:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] border border-[#DEDEDE] bg-[#FFFFFF] text-[10px] font-mono uppercase tracking-[0.14em] text-[#626262] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#244BFF]" aria-hidden="true" />
                Live Demo
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {isInteractive && (
                <button
                  type="button"
                  onClick={handleExitInteractive}
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#DEDEDE] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#101010] hover:border-[#101010] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Exit Interactive</span>
                </button>
              )}

              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${title} live website in a new tab`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#DEDEDE] bg-[#FFFFFF] text-[#101010] hover:border-[#244BFF] hover:text-[#244BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                ref={expandButtonRef}
                type="button"
                onClick={() => handleOpenFullscreen('desktop')}
                aria-label="Expand website preview fullscreen"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#DEDEDE] bg-[#FFFFFF] text-[#101010] hover:border-[#244BFF] hover:text-[#244BFF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            data-lenis-prevent={isInteractive ? 'true' : undefined}
            className="relative w-full h-[clamp(500px,70vh,820px)] bg-[#DCDAD4] overflow-hidden"
          >
            {!isInteractive ? (
              <div className="relative w-full h-full">
                {cover}
                <div className="absolute inset-0 bg-[#101010]/35 flex flex-col items-center justify-center text-center p-8">
                  <button
                    type="button"
                    onClick={handleActivateInteractive}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-[#101010] hover:bg-[#244BFF] text-[#FFFFFF] px-7 py-3 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Explore Interactive Demo</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <p className="mt-3 text-xs text-white/90 max-w-md bg-[#101010]/65 px-3 py-1.5 rounded-[4px]">
                    Loads the live site inside this frame on demand so scrolling stays uninterrupted until you interact.
                  </p>
                </div>
              </div>
            ) : (
              <>
                {!isIframeLoaded && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#F5F5F3]/96 px-6 text-center">
                    <div className="max-w-md space-y-4">
                      <p className="text-sm font-medium text-[#101010]">
                        {loadTimedOut
                          ? 'The embedded preview could not load or is restricted in this browser.'
                          : 'Loading live website demo…'}
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#101010] hover:bg-[#244BFF] text-[#FFFFFF] px-5 py-2.5 text-xs font-semibold transition-colors"
                        >
                          <span>Open Live Website</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={handleExitInteractive}
                          className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#DEDEDE] bg-[#FFFFFF] text-[#101010] hover:border-[#101010] px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Return to preview
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <iframe
                  src={liveUrl}
                  title={`${title} interactive website demo`}
                  loading="lazy"
                  onLoad={() => setIsIframeLoaded(true)}
                  className="w-full h-full border-0 bg-[#FFFFFF]"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </>
            )}
          </div>
        </div>

        {/* Mobile Preview: lightweight cover + direct live launch */}
        <div className="md:hidden rounded-[10px] overflow-hidden border border-[#DEDEDE] bg-[#FFFFFF]">
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[#DEDEDE] bg-[#F5F5F3]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#244BFF] shrink-0" aria-hidden="true" />
              <span className="text-xs font-mono text-[#101010] truncate">{title}</span>
            </div>
            <span className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#626262] whitespace-nowrap shrink-0">
              Live Demo
            </span>
          </div>

          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative aspect-[16/10] overflow-hidden bg-[#DCDAD4]"
          >
            {cover}
          </a>

          <div className="px-4 py-3.5 border-t border-[#DEDEDE] bg-[#F5F5F3] flex flex-col gap-2.5">
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#101010] hover:bg-[#244BFF] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
            >
              <span>Open Live Website</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              ref={mobileExpandButtonRef}
              type="button"
              onClick={() => handleOpenFullscreen('mobile')}
              className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-[6px] border border-[#DEDEDE] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#101010] hover:border-[#101010] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
            >
              <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Expand Preview</span>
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
            aria-label={`${title} fullscreen website preview`}
            className="fixed inset-0 z-[100] flex flex-col bg-[#080808]/90 p-3 sm:p-6 backdrop-blur-[2px]"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                handleCloseFullscreen();
              }
            }}
          >
            <div className="flex-1 min-h-0 flex flex-col rounded-[10px] overflow-hidden border border-[#292929] bg-[#101010]">
              <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#292929] bg-[#101010]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-[#244BFF] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-mono text-[#FFFFFF] truncate">{title}</span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-[6px] border border-[#292929] hover:border-[#244BFF] px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Open Live Website</span>
                  </a>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={handleCloseFullscreen}
                    aria-label="Close fullscreen preview"
                    className="min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-[6px] bg-[#FFFFFF] text-[#101010] hover:bg-[#244BFF] hover:text-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
                  >
                    <X className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Close</span>
                  </button>
                </div>
              </div>

              <div
                data-lenis-prevent="true"
                className="relative flex-1 min-h-0 w-full bg-[#DCDAD4] overflow-hidden"
              >
                {isModalInteractive ? (
                  <>
                    {!isModalIframeLoaded && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#101010] px-6 text-center gap-3">
                        <p className="text-sm text-white/90">
                          {modalLoadTimedOut
                            ? 'The embedded preview could not load or is restricted in this browser.'
                            : 'Loading live website demo…'}
                        </p>
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#244BFF] hover:bg-[#173ADC] text-[#FFFFFF] px-5 py-2.5 text-xs font-semibold transition-colors"
                        >
                          <span>Open Live Website</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                    <iframe
                      src={liveUrl}
                      title={`${title} interactive website demo (fullscreen)`}
                      loading="lazy"
                      onLoad={() => setIsModalIframeLoaded(true)}
                      className="w-full h-full border-0 bg-[#FFFFFF]"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 sm:p-8 gap-6 overflow-y-auto bg-[#101010]">
                    <div className="w-full max-w-4xl aspect-[16/10] rounded-[8px] overflow-hidden border border-[#292929]">
                      {cover}
                    </div>
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] bg-[#244BFF] hover:bg-[#173ADC] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors"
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
