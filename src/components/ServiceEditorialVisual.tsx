interface ServiceEditorialVisualProps {
  slug: string;
  surface?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
}

/**
 * Meaningful art-directed service visuals replacing generic 3D icon renders.
 * Strictly uses real project screenshots, verified campaign typography,
 * and minimal original SVG geometry in black, white, and electric blue.
 */
export default function ServiceEditorialVisual({
  slug,
  surface = 'dark',
  compact = false,
  className = '',
}: ServiceEditorialVisualProps) {
  const isDark = surface === 'dark';

  switch (slug) {
    case 'website-development':
      return (
        <div
          className={`relative w-full h-full overflow-hidden rounded-[8px] flex flex-col justify-end pt-6 px-5 sm:pt-10 sm:px-8 ${
            isDark
              ? 'bg-[#171717] border border-[#292929]'
              : 'bg-[#EDF1FF] border border-[#DEDEDE]'
          } ${className}`}
        >
          <div className="w-full h-full overflow-hidden rounded-t-[6px] border border-b-0 border-black/15 bg-white shadow-[0_20px_48px_rgba(0,0,0,0.22)]">
            <img
              src="/images/projects/propify/propify-01-hero.webp"
              alt="Website interface architecture preview — Propify"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </div>
          {!compact && (
            <div className="hidden sm:block absolute bottom-6 right-6 w-[38%] aspect-[16/10] overflow-hidden rounded-[4px] border border-black/20 bg-white shadow-[0_14px_32px_rgba(0,0,0,0.35)]">
              <img
                src="/images/projects/happify/happify-01-hero.webp"
                alt="Secondary web interface crop — Happify.me"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}
        </div>
      );

    case 'performance-marketing':
      return (
        <div
          className={`relative w-full h-full overflow-hidden rounded-[8px] bg-[#244BFF] text-[#FFFFFF] flex flex-col justify-between ${
            compact ? 'p-4' : 'p-7 sm:p-10'
          } ${className}`}
        >
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-white/80">
            <span>GSTXpress</span>
            {!compact && <span className="tabular-nums">Meta Ads</span>}
          </div>

          <div className={compact ? 'py-2' : 'py-6'}>
            <div
              className={`font-display font-bold tracking-[-0.05em] leading-[0.92] tabular-nums text-white ${
                compact ? 'text-[28px]' : 'text-[clamp(3.25rem,5.2vw,5.25rem)]'
              }`}
            >
              17,079
            </div>
            <p className={`text-white/90 ${compact ? 'text-[11px] mt-1 leading-tight' : 'text-[15px] mt-3'}`}>
              Messaging conversations started
            </p>
          </div>

          {!compact && (
            <div className="pt-4 border-t border-white/25 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <span className="font-display text-2xl sm:text-[26px] font-semibold tracking-[-0.03em] tabular-nums text-white">
                  ₹10.62
                </span>
                <span className="block text-[12.5px] text-white/80 mt-0.5">
                  Cost per conversation started
                </span>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/75 tabular-nums">
                12 Nov 2025 – 24 Jun 2026
              </span>
            </div>
          )}
        </div>
      );

    case 'creative-content':
      return (
        <div
          className={`relative w-full h-full overflow-hidden rounded-[8px] flex flex-col justify-center ${
            compact ? 'p-3 gap-2' : 'p-6 sm:p-9 gap-4'
          } ${
            isDark
              ? 'bg-[#171717] border border-[#292929]'
              : 'bg-[#101010]'
          } ${className}`}
        >
          <div className="w-[88%] overflow-hidden rounded-[4px] border border-white/10 shadow-[0_14px_30px_rgba(0,0,0,0.4)] aspect-[16/10]">
            <img
              src="/images/projects/blymo/Demo_3dcd9b01.webp"
              alt="BLYMO creative presentation cover"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          {!compact && (
            <div className="grid grid-cols-2 gap-3.5 w-[92%] self-end">
              <div className="overflow-hidden rounded-[4px] border border-white/10 aspect-[16/10]">
                <img
                  src="/images/projects/blymo/Demo-2_ca8fdcb3.webp"
                  alt="Editorial data map slide"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[4px] border border-white/10 aspect-[16/10]">
                <img
                  src="/images/projects/blymo/Demo-5_91efd613.webp"
                  alt="Structured presentation slide"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      );

    case 'google-business-profile':
    default:
      return (
        <div
          className={`relative w-full h-full overflow-hidden rounded-[8px] flex items-center justify-center ${
            isDark
              ? 'bg-[#141414] border border-[#292929]'
              : 'bg-[#F5F5F3] border border-[#DEDEDE]'
          } ${className}`}
        >
          {/* Minimal original Swiss local-discovery vector composition (no fake ratings or businesses) */}
          <svg
            viewBox="0 0 480 420"
            className="w-full h-full"
            fill="none"
            role="img"
            aria-label="Abstract local search and geographic grid diagram"
          >
            {/* Subtle street grid hairlines */}
            <g stroke={isDark ? '#292929' : '#DEDEDE'} strokeWidth="1">
              <line x1="0" y1="84" x2="480" y2="84" />
              <line x1="0" y1="168" x2="480" y2="168" />
              <line x1="0" y1="252" x2="480" y2="252" />
              <line x1="0" y1="336" x2="480" y2="336" />
              <line x1="96" y1="0" x2="96" y2="420" />
              <line x1="192" y1="0" x2="192" y2="420" />
              <line x1="288" y1="0" x2="288" y2="420" />
              <line x1="384" y1="0" x2="384" y2="420" />
            </g>

            {/* Diagonal avenue geometry */}
            <line
              x1="40"
              y1="420"
              x2="440"
              y2="0"
              stroke={isDark ? '#343434' : '#CCCCCC'}
              strokeWidth="1.5"
            />
            <line
              x1="0"
              y1="300"
              x2="340"
              y2="420"
              stroke={isDark ? '#2F2F2F' : '#D5D5D5'}
              strokeWidth="1"
            />

            {/* Concentric discovery rings */}
            <circle
              cx="264"
              cy="202"
              r="142"
              stroke={isDark ? '#FFFFFF' : '#101010'}
              strokeOpacity="0.14"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle
              cx="264"
              cy="202"
              r="94"
              stroke="#244BFF"
              strokeOpacity="0.45"
              strokeWidth="1.25"
            />
            <circle
              cx="264"
              cy="202"
              r="46"
              fill="#244BFF"
              fillOpacity="0.14"
              stroke="#244BFF"
              strokeWidth="1.5"
            />

            {/* Signature location dot + crosshair */}
            <circle cx="264" cy="202" r="10" fill="#244BFF" />
            <circle cx="264" cy="202" r="3.5" fill="#FFFFFF" />
            <line x1="264" y1="142" x2="264" y2="170" stroke="#244BFF" strokeWidth="1.5" />
            <line x1="264" y1="234" x2="264" y2="262" stroke="#244BFF" strokeWidth="1.5" />
            <line x1="204" y1="202" x2="232" y2="202" stroke="#244BFF" strokeWidth="1.5" />
            <line x1="296" y1="202" x2="324" y2="202" stroke="#244BFF" strokeWidth="1.5" />

            {/* Abstract search query bar (no fabricated reviews or names) */}
            {!compact && (
              <g transform="translate(42, 42)">
                <rect
                  x="0"
                  y="0"
                  width="228"
                  height="42"
                  rx="4"
                  fill={isDark ? '#080808' : '#FFFFFF'}
                  stroke={isDark ? '#383838' : '#DEDEDE'}
                  strokeWidth="1"
                />
                <circle cx="21" cy="21" r="6" stroke="#244BFF" strokeWidth="1.75" />
                <line x1="25.5" y1="25.5" x2="29.5" y2="29.5" stroke="#244BFF" strokeWidth="1.75" strokeLinecap="round" />
                <rect
                  x="42"
                  y="17"
                  width="110"
                  height="8"
                  rx="2"
                  fill={isDark ? '#FFFFFF' : '#101010'}
                  fillOpacity="0.8"
                />
                <rect
                  x="160"
                  y="17"
                  width="46"
                  height="8"
                  rx="2"
                  fill="#244BFF"
                  fillOpacity="0.35"
                />
              </g>
            )}

            {/* Minimal coordinate labels */}
            {!compact && (
              <g
                fill={isDark ? '#A6A6A6' : '#626262'}
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
                letterSpacing="1.2"
              >
                <text x="42" y="382">LOCAL DISCOVERY · MAPS &amp; SEARCH</text>
              </g>
            )}
          </svg>
        </div>
      );
  }
}
