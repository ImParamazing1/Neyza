import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import ContactModal from './ContactModal';
import { cn } from '../lib/utils';

interface TierItem {
  code: string;
  name: string;
  tagline: string;
  monthlyPrice: string;
  yearlyPrice: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

const PRICING_TIERS: TierItem[] = [
  {
    code: 'Plan 01',
    name: 'Neyza Launch',
    tagline: 'Essential creative consistency for emerging businesses building credibility.',
    monthlyPrice: '₹4,999',
    yearlyPrice: '₹3,999',
    features: [
      'Google Business Profile setup & optimisation',
      'Cohesive social grid creatives (monthly batch)',
      'Short-form Reels editing & visual covers',
      'Copywriting & brand tone alignment',
      'Monthly progress review call',
    ],
    ctaText: 'Start with Launch',
  },
  {
    code: 'Plan 02',
    name: 'Neyza Growth',
    tagline: 'Connected creative content, Meta Ads & local search momentum.',
    monthlyPrice: '₹9,999',
    yearlyPrice: '₹7,999',
    popular: true,
    features: [
      'Everything in Neyza Launch',
      'Structured Meta Ads campaign management',
      'Dedicated conversion landing page support',
      'Audience & creative A/B testing',
      'Weekly Google Business Profile activity',
      'Transparent bi-weekly reporting',
    ],
    ctaText: 'Choose Growth',
  },
  {
    code: 'Plan 03',
    name: 'Neyza Scale',
    tagline: 'Full-stack brand web presence, content studio & acquisition partner.',
    monthlyPrice: '₹24,999',
    yearlyPrice: '₹19,999',
    features: [
      'Custom website architecture & ongoing updates',
      'High-cadence Reels, ad visuals & motion content',
      'Multi-funnel Meta Ads creative & scaling',
      'Full Google Business Profile & review workflows',
      'Priority WhatsApp & strategy communication',
    ],
    ctaText: 'Partner with Scale',
  },
];

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

function FadeUp({ children, delay = 0, className }: FadeUpProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightBorderProps {
  children: React.ReactNode;
  className?: string;
  size?: number;
  featured?: boolean;
}

function SpotlightBorder({
  children,
  className,
  size = 460,
  featured = false,
}: SpotlightBorderProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const handlePointerLeave = () => {
    const el = wrapperRef.current;
    if (!el) return;
    el.style.setProperty('--spot-x', '-9999px');
    el.style.setProperty('--spot-y', '-9999px');
  };

  return (
    <div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          '--spot-x': '-9999px',
          '--spot-y': '-9999px',
          '--spot-size': `${size}px`,
        } as React.CSSProperties
      }
      className={cn(
        'group/spot relative rounded-2xl border border-zinc-200/80 dark:border-white/10',
        featured && 'border-[#3047FF]/25 dark:border-[#8247FF]/30',
        className
      )}
    >
      {/* Outer cursor-following 1px ring */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -inset-px rounded-2xl p-px transition-opacity duration-300',
          '[--spot-color:rgba(48,71,255,0.45)] dark:[--spot-color:rgba(255,255,255,0.48)]',
          'bg-[radial-gradient(circle_var(--spot-size)_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_60%)]',
          '[mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude]',
          '[-webkit-mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [-webkit-mask-composite:xor]'
        )}
      />
      {/* Brighter inner highlight ring on hover */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -inset-px rounded-2xl p-px opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100',
          '[--spot-color:rgba(48,71,255,0.72)] dark:[--spot-color:rgba(185,156,255,0.65)]',
          'bg-[radial-gradient(circle_calc(var(--spot-size)*0.65)_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_55%)]',
          '[mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude]',
          '[-webkit-mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [-webkit-mask-composite:xor]'
        )}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface PricingButtonProps {
  children: string;
  onClick: () => void;
  variant: 'primary' | 'secondary';
}

function PricingButton({ children, onClick, variant }: PricingButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group/btn inline-flex h-10 w-full sm:w-auto items-center justify-center gap-2 rounded-full px-5 text-sm font-medium leading-none transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] dark:focus-visible:ring-[#8247FF] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0D0D12]',
        variant === 'primary'
          ? 'bg-[#3047FF] hover:bg-[#1914CC] text-white shadow-[0_8px_24px_rgba(48,71,255,0.28)]'
          : 'bg-zinc-900/[0.06] hover:bg-zinc-900/[0.12] border border-zinc-200 text-[#0B0B11] dark:bg-white/10 dark:hover:bg-white/[0.16] dark:border-white/10 dark:text-[#F7F7FA] backdrop-blur-[2.5px]'
      )}
    >
      <span className="relative inline-flex h-[1.15em] overflow-hidden whitespace-nowrap">
        <span className="inline-flex items-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover/btn:translate-y-0">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-full inline-flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-full motion-reduce:hidden"
        >
          {children}
        </span>
      </span>
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
    </button>
  );
}

interface PricingCardProps {
  tier: TierItem;
  isYearly: boolean;
  onSelect: () => void;
}

function PricingCard({ tier, isYearly, onSelect }: PricingCardProps) {
  const displayPrice = isYearly ? tier.yearlyPrice : tier.monthlyPrice;

  return (
    <SpotlightBorder
      size={460}
      featured={tier.popular}
      className="relative h-full p-1.5 sm:p-2"
    >
      <div
        className={cn(
          'relative flex h-full flex-col rounded-2xl border p-5 sm:p-6 transition-colors duration-300',
          tier.popular
            ? 'bg-white dark:bg-[#14141D] border-[#3047FF]/50 dark:border-[#8247FF]/55 shadow-[0_20px_56px_rgba(48,71,255,0.12)] dark:shadow-[0_24px_70px_rgba(48,71,255,0.16)]'
            : 'bg-white dark:bg-[#0D0D12] border-zinc-200 dark:border-white/10'
        )}
      >
        {tier.popular && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-[#3047FF]/20 bg-[#3047FF] px-3 py-1 text-xs font-medium text-white whitespace-nowrap shadow-[0_6px_20px_rgba(48,71,255,0.32)]">
            Recommended
          </div>
        )}

        <FadeUp delay={0}>
          <h3
            className={cn(
              'font-display text-[16px] font-semibold tracking-[-0.015em]',
              tier.popular
                ? 'text-[#3047FF] dark:text-[#B99CFF]'
                : 'text-[#0B0B11] dark:text-[#F7F7FA]'
            )}
          >
            {tier.name}
          </h3>
        </FadeUp>

        <div className="mt-2.5 border-t border-zinc-200 dark:border-white/10" />

        <FadeUp delay={0.1}>
          <div className="mt-6 sm:mt-7 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-display text-[2.25rem] sm:text-[2.45rem] leading-none font-normal tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] tabular-nums">
              {displayPrice}
            </span>
            {isYearly && (
              <span className="text-base text-zinc-400 dark:text-[#F7F7FA]/40 line-through tabular-nums">
                {tier.monthlyPrice}
              </span>
            )}
            <span className="text-xs sm:text-sm text-zinc-500 dark:text-[#B2B2C0]">/ month</span>
          </div>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="mt-3 text-[13px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0] min-h-[38px]">
            {tier.tagline}
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div className="mt-5">
            <PricingButton
              onClick={onSelect}
              variant={tier.popular ? 'primary' : 'secondary'}
            >
              {tier.ctaText}
            </PricingButton>
          </div>
        </FadeUp>

        <FadeUp delay={0.4} className="flex flex-1 flex-col">
          <ul className="mt-5 flex flex-1 flex-col">
            {tier.features.map((feat, i) => (
              <li
                key={feat}
                className={cn(
                  'flex items-center gap-2.5 py-2.5 sm:py-3 text-[13px] text-zinc-700 dark:text-[#F7F7FA]/85',
                  i !== 0 && 'border-t border-zinc-200 dark:border-white/10'
                )}
              >
                <span
                  className={cn(
                    'flex h-4.5 w-4.5 flex-shrink-0 items-center justify-center rounded-full border',
                    tier.popular
                      ? 'border-[#3047FF]/30 bg-[#3047FF]/10 text-[#3047FF] dark:border-[#B99CFF]/35 dark:bg-[#8247FF]/15 dark:text-[#B99CFF]'
                      : 'border-zinc-300/80 bg-zinc-100 text-[#0B0B11] dark:border-white/20 dark:bg-white/[0.06] dark:text-[#F7F7FA]'
                  )}
                >
                  <Check className="h-2.5 w-2.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </FadeUp>
      </div>
    </SpotlightBorder>
  );
}

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const handleTrackScroll = () => {
    const el = mobileTrackRef.current;
    if (!el || el.clientWidth === 0) return;
    const cards = Array.from(
      el.querySelectorAll('[data-pricing-card]')
    ) as HTMLElement[];
    if (!cards.length) return;
    const containerCenter = el.scrollLeft + el.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(containerCenter - cardCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });
    setActiveCardIndex(closestIdx);
  };

  const scrollToCard = (index: number) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('[data-pricing-card]');
    const target = cards[index];
    if (!target) return;
    const targetLeft = target.offsetLeft - (el.clientWidth - target.offsetWidth) / 2;
    el.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  };

  return (
    <section
      id="pricing-section"
      className="relative w-full py-20 sm:py-28 lg:py-32 bg-[#FAFAFC] dark:bg-[#070709] text-[#0B0B11] dark:text-[#F7F7FA] overflow-x-clip border-t border-zinc-200 dark:border-white/[0.06] transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8 relative z-10">
        {/* Header + Billing Toggle */}
        <div className="mb-10 lg:mb-14 flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <FadeUp delay={0}>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#3047FF] dark:text-[#B99CFF] backdrop-blur">
                INVEST IN YOUR GROWTH
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-display text-[36px] sm:text-[50px] lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.03] text-[#0B0B11] dark:text-[#F7F7FA]">
                Scale your business
                <br className="hidden sm:block" /> with the{' '}
                <span className="neyza-accent-serif font-normal">right plan.</span>
              </h2>
            </FadeUp>
          </div>

          <FadeUp delay={0.2}>
            <div className="inline-flex items-center p-1 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0D0D12] w-fit">
              <button
                type="button"
                onClick={() => setIsYearly(false)}
                className={cn(
                  'px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap',
                  !isYearly
                    ? 'bg-[#0B0B11] text-white dark:bg-[#F7F7FA] dark:text-[#070709]'
                    : 'text-[#4E4E5E] dark:text-[#B2B2C0] hover:text-[#0B0B11] dark:hover:text-white'
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setIsYearly(true)}
                className={cn(
                  'px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap',
                  isYearly
                    ? 'bg-[#0B0B11] text-white dark:bg-[#F7F7FA] dark:text-[#070709]'
                    : 'text-[#4E4E5E] dark:text-[#B2B2C0] hover:text-[#0B0B11] dark:hover:text-white'
                )}
              >
                <span>Annual</span>
                <span
                  className={cn(
                    'text-[11px] font-mono',
                    isYearly
                      ? 'text-[#B99CFF] dark:text-[#3047FF]'
                      : 'text-[#3047FF] dark:text-[#B99CFF]'
                  )}
                >
                  −20%
                </span>
              </button>
            </div>
          </FadeUp>
        </div>

        {/* Horizontal scroll on mobile/tablet; original 3-column grid on desktop */}
        <div
          ref={mobileTrackRef}
          onScroll={handleTrackScroll}
          className="relative flex items-stretch overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-3.5 -mx-5 px-5 sm:-mx-6 sm:px-6 pt-4 pb-2 scroll-px-5 sm:scroll-px-6 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:mx-0 lg:px-0 lg:pt-0 lg:pb-0"
        >
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              data-pricing-card
              className="w-[78vw] max-w-[300px] sm:w-[330px] sm:max-w-none shrink-0 snap-center lg:w-auto lg:min-w-0 lg:shrink h-auto lg:h-full flex flex-col"
            >
              <PricingCard
                tier={tier}
                isYearly={isYearly}
                onSelect={() => setIsModalOpen(true)}
              />
            </div>
          ))}
        </div>

        {/* Mobile-only scroll position dots */}
        <div className="mt-5 flex items-center justify-center gap-2 lg:hidden" aria-label="Pricing plan pagination">
          {PRICING_TIERS.map((tier, idx) => (
            <button
              key={tier.name}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`View ${tier.name}`}
              aria-current={activeCardIndex === idx ? 'true' : undefined}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300 cursor-pointer',
                activeCardIndex === idx
                  ? 'w-6 bg-[#3047FF] dark:bg-[#B99CFF]'
                  : 'w-1.5 bg-zinc-300 dark:bg-white/25'
              )}
            />
          ))}
        </div>

        {/* Honest Scope Note */}
        <FadeUp delay={0.15}>
          <p className="mt-8 lg:mt-10 text-xs sm:text-sm text-zinc-500 dark:text-[#B2B2C0] text-center max-w-3xl mx-auto">
            Need a one-time website build or standalone campaign? Custom project scopes are available. Paid Meta ad spend, third-party hosting/domain renewals, and on-location shoot logistics are billed directly or quoted transparently before kickoff.
          </p>
        </FadeUp>
      </div>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
