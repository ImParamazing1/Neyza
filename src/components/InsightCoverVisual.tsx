interface InsightCoverVisualProps {
  slug: string;
  featured?: boolean;
  className?: string;
}

/**
 * Subject-specific editorial cover artwork for Insights articles.
 * Eliminates mismatched client project photos on unrelated topics.
 */
export default function InsightCoverVisual({
  slug,
  featured = false,
  className = '',
}: InsightCoverVisualProps) {
  switch (slug) {
    case 'more-than-an-instagram-page':
      return (
        <div
          className={`relative w-full h-full bg-[#101010] text-[#FFFFFF] overflow-hidden flex flex-col justify-between p-6 sm:p-9 ${className}`}
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#A6A6A6]">
            <span>Digital Strategy</span>
            <span>01</span>
          </div>

          {/* Overlapping cropped social vs website frame geometry */}
          <div className="relative flex-1 flex items-center justify-center my-4 min-h-[140px]">
            <div className="w-[46%] max-w-[190px] aspect-[4/5] rounded-[4px] border border-white/20 bg-[#1B1B1B] -translate-x-10 -rotate-3 flex flex-col p-3.5 justify-between">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-white/25" />
                <span className="h-2 w-14 rounded-[1px] bg-white/30" />
              </div>
              <div className="space-y-1.5">
                <span className="block h-1.5 w-full bg-white/15" />
                <span className="block h-1.5 w-2/3 bg-white/15" />
              </div>
            </div>

            <div className="w-[54%] max-w-[235px] aspect-[4/3] rounded-[4px] bg-[#244BFF] translate-x-6 translate-y-3 p-4 sm:p-5 flex flex-col justify-between shadow-[0_20px_48px_rgba(0,0,0,0.45)]">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/80">
                Owned Web Home
              </span>
              <div
                className={`font-display font-bold tracking-[-0.04em] leading-[0.98] text-white ${
                  featured ? 'text-[22px] sm:text-[28px]' : 'text-[18px] sm:text-[20px]'
                }`}
              >
                Rented reach vs owned trust.
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-white/15" />
        </div>
      );

    case 'what-makes-a-website-convert':
      return (
        <div
          className={`relative w-full h-full bg-[#EDF1FF] overflow-hidden flex items-end justify-center pt-7 px-5 sm:pt-9 sm:px-7 ${className}`}
        >
          <div className="w-full h-full overflow-hidden rounded-t-[6px] border border-b-0 border-[#101010]/10 bg-white shadow-[0_18px_40px_rgba(16,16,16,0.14)]">
            <img
              src="/images/projects/propify/propify-01-hero.webp"
              alt="Clean website interface hierarchy example"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      );

    case 'local-businesses-google-visibility':
      return (
        <div
          className={`relative w-full h-full bg-[#F5F5F3] border border-[#DEDEDE] overflow-hidden ${className}`}
        >
          <svg
            viewBox="0 0 480 300"
            className="w-full h-full"
            fill="none"
            role="img"
            aria-label="Geometric local search map illustration"
          >
            <g stroke="#DEDEDE" strokeWidth="1">
              <line x1="0" y1="60" x2="480" y2="60" />
              <line x1="0" y1="120" x2="480" y2="120" />
              <line x1="0" y1="180" x2="480" y2="180" />
              <line x1="0" y1="240" x2="480" y2="240" />
              <line x1="80" y1="0" x2="80" y2="300" />
              <line x1="160" y1="0" x2="160" y2="300" />
              <line x1="240" y1="0" x2="240" y2="300" />
              <line x1="320" y1="0" x2="320" y2="300" />
              <line x1="400" y1="0" x2="400" y2="300" />
            </g>
            <circle cx="240" cy="150" r="105" stroke="#101010" strokeOpacity="0.16" strokeDasharray="5 6" />
            <circle cx="240" cy="150" r="64" stroke="#244BFF" strokeWidth="1.5" />
            <circle cx="240" cy="150" r="24" fill="#244BFF" fillOpacity="0.14" stroke="#244BFF" strokeWidth="1.5" />
            <circle cx="240" cy="150" r="8" fill="#244BFF" />
            <line x1="40" y1="280" x2="440" y2="30" stroke="#101010" strokeOpacity="0.18" strokeWidth="1.25" />
            <text
              x="28"
              y="34"
              fill="#626262"
              fontFamily="JetBrains Mono, monospace"
              fontSize="11"
              letterSpacing="1.2"
            >
              LOCAL SEARCH · VISIBILITY
            </text>
          </svg>
        </div>
      );

    case 'creative-quality-meta-ads':
    default:
      return (
        <div
          className={`relative w-full h-full bg-[#244BFF] text-[#FFFFFF] overflow-hidden flex flex-col justify-between p-6 sm:p-8 ${className}`}
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-white/80">
            <span>Meta Ads</span>
            <span>Creative</span>
          </div>

          <div className="font-display font-bold tracking-[-0.045em] leading-[0.94] text-[clamp(2rem,3.6vw,3rem)] text-white">
            The creative
            <br />
            is the targeting<span className="text-[#101010]">.</span>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-white/25 font-mono text-[11px] text-white/80">
            <span>Hook · Contrast · Offer</span>
            <span>9:16 / 4:5</span>
          </div>
        </div>
      );
  }
}
