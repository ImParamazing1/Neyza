import { useState } from 'react';
import {
  VI_ASSETS_SUPPLIED,
  VI_COVER_PATH,
  VI_MOBILE_COVER_PATH,
} from '../data/projects';

interface ViEditorialCoverProps {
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
 * Editorial cover for VI by neyza.
 * Renders the actual website screenshot once supplied at /public/images/projects/vi/cover.webp
 * (flipping VI_ASSETS_SUPPLIED = true in src/data/projects.ts). Until then, displays a clean
 * typographic placeholder in VI's authentic warm concrete-grey, black, and fine-orange identity
 * with zero fabricated photography or broken image requests.
 */
export default function ViEditorialCover({
  compact = false,
  imageSrc,
  mobileImageSrc,
  alt = 'VI by neyza. — Editorial website design studio concept',
  priority = false,
  className = '',
}: ViEditorialCoverProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = imageSrc || (VI_ASSETS_SUPPLIED ? VI_COVER_PATH : '');
  const resolvedMobile = mobileImageSrc || (VI_ASSETS_SUPPLIED ? VI_MOBILE_COVER_PATH : '');

  if (resolvedSrc && !hasError) {
    return (
      <div className={`relative w-full h-full bg-[#DCDAD4] overflow-hidden ${className}`}>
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
      className={`relative w-full h-full overflow-hidden bg-[#DCDAD4] text-[#111110] flex flex-col justify-between select-none ${
        compact ? 'p-5 sm:p-7' : 'p-6 sm:p-10 lg:p-14'
      } ${className}`}
    >
      {/* Top wordmark row with fine orange registration line */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-2 min-w-0">
          <span
            className={`font-display font-extrabold tracking-[-0.06em] leading-none text-[#111110] ${
              compact ? 'text-[22px] sm:text-[26px]' : 'text-[26px] sm:text-[34px]'
            }`}
          >
            VI
          </span>
          <span
            className={`font-sans text-[#4F4D49] tracking-[-0.01em] whitespace-nowrap ${
              compact ? 'text-[11px] sm:text-[12px]' : 'text-[12px] sm:text-[13.5px]'
            }`}
          >
            by neyza.
          </span>
        </div>

        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#4F4D49] whitespace-nowrap shrink-0">
          Concept · 2026
        </span>
      </div>

      {/* Center fine orange registration hairline & oversized editorial display statement */}
      <div className="relative z-10 my-auto py-4 sm:py-6">
        <div
          aria-hidden="true"
          className={`w-full h-[1px] bg-[#111110]/15 mb-4 sm:mb-6 flex items-center`}
        >
          <span className="block w-14 sm:w-20 h-[1.5px] bg-[#E2572C]" />
        </div>

        <div
          className={`font-display font-semibold tracking-[-0.05em] leading-[0.94] text-[#111110] ${
            compact
              ? 'text-[clamp(1.75rem,3.4vw,3rem)]'
              : 'text-[clamp(2.1rem,5.4vw,5.25rem)]'
          }`}
        >
          <span className="block">Form follows</span>
          <span className="neyza-accent-serif font-normal block text-[#111110]">
            feeling.
          </span>
        </div>
      </div>

      {/* Bottom restrained registration metadata */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#111110]/12 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#4F4D49]">
        <span>Independent Design Studio</span>
        <span className="text-[#111110]">Editorial Archive</span>
      </div>
    </div>
  );
}
