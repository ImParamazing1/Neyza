import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, X } from 'lucide-react';
import { useScrollLock } from '../providers/SmoothScrollProvider';

export const PROPIFY_PREVIEW_SCREENSHOTS = [
  {
    src: '/images/projects/propify/propify-01-hero.webp',
    alt: 'Propify website screenshot preview section 1: Hero and platform introduction',
  },
  {
    src: '/images/projects/propify/propify-02-results-and-problems.webp',
    alt: 'Propify website screenshot preview section 2: Real estate results and industry pain points',
  },
  {
    src: '/images/projects/propify/propify-03-features-and-walkthrough.webp',
    alt: 'Propify website screenshot preview section 3: Platform features and product walkthrough',
  },
  {
    src: '/images/projects/propify/propify-04-templates-and-benefits.webp',
    alt: 'Propify website screenshot preview section 4: Customizable templates, benefits, and integrations',
  },
  {
    src: '/images/projects/propify/propify-05-recognition-faq-and-contact.webp',
    alt: 'Propify website screenshot preview section 5: Recognition, FAQs, and contact footer',
  },
] as const;

function ScreenshotStack() {
  return (
    <div className="w-full flex flex-col pointer-events-none select-none">
      {PROPIFY_PREVIEW_SCREENSHOTS.map((shot) => (
        <img
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          draggable={false}
          referrerPolicy="no-referrer"
          className="block w-full h-auto m-0 p-0 border-0"
        />
      ))}
    </div>
  );
}

export default function PropifyWebsitePreview() {
  const [isMobileModalOpen, setIsMobileModalOpen] = useState(false);
  useScrollLock(isMobileModalOpen);
  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isMobileModalOpen) {
      return;
    }

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileModalOpen(false);
        window.setTimeout(() => {
          triggerButtonRef.current?.focus();
        }, 0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileModalOpen]);

  const handleCloseModal = () => {
    setIsMobileModalOpen(false);
    window.setTimeout(() => {
      triggerButtonRef.current?.focus();
    }, 0);
  };

  return (
    <section
      aria-labelledby="website-preview-heading"
      className="relative w-full py-16 lg:py-24 border-t border-zinc-200 dark:border-white/5 bg-[#FAFAFC] dark:bg-[#070709]"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
          <div>
            <h2
              id="website-preview-heading"
              className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA]"
            >
              Website preview
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#4E4E5E] dark:text-[#B2B2C0]">
              Full-page layout capture shown inside a static browser frame.
            </p>
          </div>
          <p className="hidden md:block text-xs text-zinc-500 dark:text-[#B2B2C0] whitespace-nowrap shrink-0">
            Scroll to explore
          </p>
        </div>

        {/* Desktop & Tablet: slim fixed browser bar + ~60vh native scrollable viewport */}
        <div className="hidden md:flex flex-col rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0D0D12]">
          <div className="shrink-0 flex items-center justify-between gap-4 px-5 py-3 border-b border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#14141D]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-white/15" />
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-[#B2B2C0] truncate">
                propify
              </span>
            </div>
            <span className="text-xs font-medium text-zinc-500 dark:text-[#B2B2C0] whitespace-nowrap shrink-0">
              Screenshot preview
            </span>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-label="Propify website screenshot preview. Scroll with mouse wheel, trackpad, or keyboard arrow keys."
            data-lenis-prevent
            className="h-[60vh] min-h-[420px] max-h-[760px] overflow-y-auto overscroll-contain bg-white cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF]"
          >
            <ScreenshotStack />
          </div>
        </div>

        {/* Mobile: static frame + button to open full-screen scrollable viewer */}
        <div className="md:hidden rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0D0D12]">
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#14141D]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-white/15" />
                <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-white/15" />
                <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-white/15" />
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-[#B2B2C0] truncate">
                propify
              </span>
            </div>
            <span className="text-xs font-medium text-zinc-500 dark:text-[#B2B2C0] whitespace-nowrap shrink-0">
              Screenshot preview
            </span>
          </div>

          <div className="max-h-[260px] overflow-hidden bg-white pointer-events-none select-none">
            <img
              src={PROPIFY_PREVIEW_SCREENSHOTS[0].src}
              alt={PROPIFY_PREVIEW_SCREENSHOTS[0].alt}
              draggable={false}
              referrerPolicy="no-referrer"
              className="block w-full h-auto"
            />
          </div>

          <div className="px-4 py-3.5 border-t border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#14141D]">
            <button
              ref={triggerButtonRef}
              type="button"
              onClick={() => setIsMobileModalOpen(true)}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#1C1C28] px-4 py-2.5 text-sm font-semibold text-[#0B0B11] dark:text-[#F7F7FA] hover:bg-zinc-100 dark:hover:bg-[#232332] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF]"
            >
              <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Open scrollable preview</span>
            </button>
          </div>
        </div>
      </div>

      {isMobileModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Propify website screenshot preview"
            className="fixed inset-0 z-[70] flex flex-col bg-white dark:bg-[#070709]"
          >
            <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-3 border-b border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#14141D]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-white/15" />
                  <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-white/15" />
                  <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-white/15" />
                </div>
                <span className="text-xs font-medium text-zinc-600 dark:text-[#B2B2C0] truncate">
                  Screenshot preview
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleCloseModal}
                aria-label="Close preview"
                className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#1C1C28] px-3.5 py-2 text-xs font-semibold text-[#0B0B11] dark:text-[#F7F7FA] hover:bg-zinc-100 dark:hover:bg-[#232332] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF]"
              >
                <X className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-label="Scrollable Propify screenshot preview"
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-white focus:outline-none"
            >
              <ScreenshotStack />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
