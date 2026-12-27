import { useState } from 'react';
import {
  YUMMY_BRO_ASSETS_SUPPLIED,
  YUMMY_BRO_COVER_PATH,
  YUMMY_BRO_MOBILE_COVER_PATH,
} from '../data/projects';

interface YummyBroCoverProps {
  /** Render a slightly tighter typographic hierarchy for smaller cards */
  compact?: boolean;
  /** Optional custom hero cover override when supplied */
  imageSrc?: string;
  mobileImageSrc?: string;
  alt?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Editorial cover for Yummy Bro.
 * Renders the supplied studio display cover artwork (/assets/aistudio/image_82e00c95.png)
 * controlled via YUMMY_BRO_ASSETS_SUPPLIED and YUMMY_BRO_COVER_PATH in src/data/projects.ts.
 * Includes a polished CSS fallback in Yummy Bro's brand palette if the image ever fails to load.
 */
export default function YummyBroCover({
  compact = false,
  imageSrc,
  mobileImageSrc,
  alt = 'Yummy Bro — Interactive pizza restaurant website displayed on a studio monitor surrounded by red pizza boxes and a freshly baked pizza',
  priority = false,
  className = '',
}: YummyBroCoverProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = imageSrc || (YUMMY_BRO_ASSETS_SUPPLIED ? YUMMY_BRO_COVER_PATH : '');
  const resolvedMobile =
    mobileImageSrc || (YUMMY_BRO_ASSETS_SUPPLIED ? YUMMY_BRO_MOBILE_COVER_PATH : '');

  if (resolvedSrc && !hasError) {
    return (
      <div className={`relative w-full h-full bg-[#161412] overflow-hidden ${className}`}>
        <picture className="block w-full h-full">
          {resolvedMobile && (
            <source media="(max-width: 639px)" srcSet={resolvedMobile} />
          )}
          <img
            src={resolvedSrc}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding={priority ? 'sync' : 'async'}
            onError={() => setHasError(true)}
            className="block w-full h-full object-cover object-center select-none"
          />
        </picture>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full h-full overflow-hidden bg-[#161412] text-[#FAF4E8] flex flex-col justify-between select-none ${
        compact ? 'p-5 sm:p-7' : 'p-6 sm:p-10 lg:p-14'
      } ${className}`}
    >
      {/* Top brand bar */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center rounded-[6px] bg-[#D62828] w-7 h-7 sm:w-8 sm:h-8 shrink-0"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-[#F4B942]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3L4 19l16-4L12 3z" />
              <circle cx="11.5" cy="12" r="1.2" fill="currentColor" />
              <circle cx="14.2" cy="14.2" r="1" fill="currentColor" />
            </svg>
          </span>
          <span
            className={`font-display font-extrabold tracking-[-0.04em] leading-none uppercase ${
              compact ? 'text-[18px] sm:text-[21px]' : 'text-[22px] sm:text-[26px]'
            }`}
          >
            Yummy <span className="text-[#F4B942]">Bro</span>
          </span>
        </div>

        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#FAF4E8]/70 whitespace-nowrap shrink-0">
          Concept · 2026
        </span>
      </div>

      {/* Center bold display statement */}
      <div className="relative z-10 my-auto py-4 sm:py-6">
        <div
          aria-hidden="true"
          className="w-full h-[1px] bg-[#FAF4E8]/15 mb-4 sm:mb-6 flex items-center"
        >
          <span className="block w-14 sm:w-20 h-[2px] bg-[#D62828]" />
          <span className="block w-6 sm:w-8 h-[2px] bg-[#F4B942]" />
        </div>

        <div
          className={`font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.9] text-[#FAF4E8] ${
            compact
              ? 'text-[clamp(1.75rem,3.4vw,3rem)]'
              : 'text-[clamp(2.25rem,5.4vw,5.25rem)]'
          }`}
        >
          <span className="block">Loaded Crusts.</span>
          <span className="block text-[#F4B942]">Desi Cravings.</span>
        </div>
      </div>

      {/* Bottom registration metadata */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#FAF4E8]/15 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#FAF4E8]/70">
        <span>Food &amp; Beverage</span>
        <span className="text-[#FAF4E8]">Interactive Menu UI</span>
      </div>
    </div>
  );
}
