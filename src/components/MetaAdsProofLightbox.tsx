import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ShieldAlert, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { MetaAdsApprovedProof } from '../data/metaAdsCaseStudy';
import { useScrollLock } from '../providers/SmoothScrollProvider';

interface MetaAdsProofLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusToRef: React.RefObject<HTMLButtonElement | null>;
  proofScreenshots: ReadonlyArray<MetaAdsApprovedProof>;
  sourceLine: string;
  primaryMetricValue: string;
  primaryMetricLabel?: string;
  secondaryMetrics: ReadonlyArray<{ value: string; label: string }>;
  initialIndex?: number;
}

export default function MetaAdsProofLightbox({
  isOpen,
  onClose,
  returnFocusToRef,
  proofScreenshots,
  sourceLine,
  primaryMetricValue,
  primaryMetricLabel = 'Conversations started',
  secondaryMetrics,
  initialIndex = 0,
}: MetaAdsProofLightboxProps) {
  useScrollLock(isOpen);
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(initialIndex);
      setIsZoomed(false);
    }
  }, [isOpen, initialIndex]);

  // Move focus into the dialog on open and return focus to trigger button on close
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const timer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 0);
      return () => window.clearTimeout(timer);
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const timer = window.setTimeout(() => {
        returnFocusToRef.current?.focus();
      }, 0);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, returnFocusToRef]);

  // Support Escape + Tab focus containment while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const activeProof = proofScreenshots[activeIndex] ?? proofScreenshots[0] ?? null;

  const modalContent = (
    <div
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      data-lenis-prevent
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-sm overflow-y-auto"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="relative my-auto w-full max-w-5xl rounded-2xl border border-white/15 bg-[#0D0D12] text-[#F7F7FA] shadow-2xl overflow-hidden"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <p className="font-sans text-xs font-medium text-[#3047FF]">
              Ads Manager proof
            </p>
            <h2
              id={titleId}
              className="mt-1 font-display text-lg sm:text-xl font-bold tracking-tight text-[#F7F7FA]"
            >
              {activeProof ? activeProof.title : 'Proof screenshot pending redaction'}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeProof && (
              <button
                type="button"
                onClick={() => setIsZoomed((prev) => !prev)}
                aria-label={isZoomed ? 'Reset screenshot zoom' : 'Zoom in on screenshot'}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#14141D] px-3 font-sans text-xs font-medium text-[#F7F7FA] hover:border-[#3047FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] transition-colors cursor-pointer"
              >
                {isZoomed ? (
                  <>
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Fit</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Zoom</span>
                  </>
                )}
              </button>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close Ads Manager proof viewer"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#14141D] text-[#F7F7FA] hover:border-[#3047FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div id={descriptionId} className="p-5 sm:p-7">
          {activeProof ? (
            <div className="space-y-4">
              {proofScreenshots.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Ads Manager proof views"
                  className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#070709] p-1"
                >
                  {proofScreenshots.map((shot, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={shot.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => {
                          setActiveIndex(idx);
                          setIsZoomed(false);
                        }}
                        className={`min-h-[38px] rounded-md px-3.5 py-1.5 font-sans text-xs font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] ${
                          selected
                            ? 'bg-[#3047FF] text-white'
                            : 'text-[#B2B2C0] hover:text-[#F7F7FA]'
                        }`}
                      >
                        {shot.tabLabel}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="overflow-auto rounded-xl border border-white/10 bg-[#070709] max-h-[68vh]">
                <img
                  src={activeProof.src}
                  alt={activeProof.alt}
                  referrerPolicy="no-referrer"
                  onClick={() => setIsZoomed((prev) => !prev)}
                  className={
                    isZoomed
                      ? 'block w-[1150px] max-w-none h-auto cursor-zoom-out'
                      : 'block w-full h-auto object-contain max-h-[64vh] cursor-zoom-in'
                  }
                />
              </div>

              <p className="font-sans text-xs leading-relaxed text-[#B2B2C0]">
                {activeProof.caption}
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#14141D] p-4 sm:p-5">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#3047FF]"
                  aria-hidden="true"
                />
                <div className="space-y-2 text-sm leading-relaxed text-[#B2B2C0]">
                  <p className="font-medium text-[#F7F7FA]">
                    No redacted Ads Manager screenshot is bundled in this preview yet.
                  </p>
                  <p>
                    Unredacted screenshots and raw campaign exports are withheld by policy so
                    account IDs, billing details, and client identifiers remain private until
                    approved for public release.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#070709] p-4 sm:p-5">
                <p className="font-sans text-xs text-[#B2B2C0] mb-3">
                  Verified single-ad summary covered by this record
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 pt-4">
                  <div>
                    <div className="font-display text-lg font-bold tabular-nums text-[#F7F7FA]">
                      {primaryMetricValue}
                    </div>
                    <div className="font-sans text-xs text-[#B2B2C0]">
                      {primaryMetricLabel}
                    </div>
                  </div>
                  {secondaryMetrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-display text-lg font-bold tabular-nums text-[#F7F7FA]">
                        {metric.value}
                      </div>
                      <div className="font-sans text-xs text-[#B2B2C0]">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <p className="font-sans text-xs text-[#B2B2C0]">{sourceLine}</p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#14141D] px-4 py-2 font-sans text-xs font-medium text-[#F7F7FA] hover:border-[#3047FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (typeof document !== 'undefined' && document.body) {
    return createPortal(modalContent, document.body);
  }
  return modalContent;
}
