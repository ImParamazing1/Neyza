import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import ContactModal from './ContactModal';
import BluePeriod from './BluePeriod';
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
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PricingCardProps {
  tier: TierItem;
  isYearly: boolean;
  onSelect: () => void;
}

function PricingCard({ tier, isYearly, onSelect }: PricingCardProps) {
  const displayPrice = isYearly ? tier.yearlyPrice : tier.monthlyPrice;
  const isFeatured = Boolean(tier.popular);

  return (
    <div
      className={cn(
        'relative flex h-full flex-col rounded-[8px] border p-6 sm:p-8 transition-colors duration-200',
        isFeatured
          ? 'bg-[#101010] border-[#101010] text-[#FFFFFF]'
          : 'bg-[#FFFFFF] border-[#DEDEDE] text-[#101010]'
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            'font-mono text-[12px] uppercase tracking-[0.14em]',
            isFeatured ? 'text-[#A6A6A6]' : 'text-[#626262]'
          )}
        >
          {tier.code}
        </span>
        {isFeatured && (
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FFFFFF] bg-[#244BFF] px-2.5 py-1 rounded-[4px]">
            Recommended
          </span>
        )}
      </div>

      <h3
        className={cn(
          'mt-4 font-display text-[22px] font-bold tracking-[-0.025em]',
          isFeatured ? 'text-[#FFFFFF]' : 'text-[#101010]'
        )}
      >
        {tier.name}
      </h3>

      <div
        className={cn(
          'mt-4 border-t',
          isFeatured ? 'border-[#292929]' : 'border-[#DEDEDE]'
        )}
      />

      <div className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <span
          className={cn(
            'font-display text-[2.5rem] sm:text-[2.75rem] leading-none font-bold tracking-[-0.04em] tabular-nums',
            isFeatured ? 'text-[#FFFFFF]' : 'text-[#101010]'
          )}
        >
          {displayPrice}
        </span>
        {isYearly && (
          <span
            className={cn(
              'text-base line-through tabular-nums',
              isFeatured ? 'text-[#7A7A7A]' : 'text-[#8C8C8C]'
            )}
          >
            {tier.monthlyPrice}
          </span>
        )}
        <span
          className={cn(
            'text-sm',
            isFeatured ? 'text-[#A6A6A6]' : 'text-[#626262]'
          )}
        >
          / month
        </span>
      </div>

      <p
        className={cn(
          'mt-3.5 text-[15px] leading-relaxed min-h-[46px]',
          isFeatured ? 'text-[#C4C4C4]' : 'text-[#626262]'
        )}
      >
        {tier.tagline}
      </p>

      <div className="mt-6">
        <button
          type="button"
          onClick={onSelect}
          className={cn(
            'inline-flex h-11 w-full items-center justify-center gap-2 rounded-[6px] px-5 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]',
            isFeatured
              ? 'bg-[#244BFF] hover:bg-[#173ADC] text-[#FFFFFF]'
              : 'bg-[#101010] hover:bg-[#244BFF] text-[#FFFFFF]'
          )}
        >
          <span>{tier.ctaText}</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" />
        </button>
      </div>

      <ul className="mt-7 flex flex-1 flex-col">
        {tier.features.map((feat, i) => (
          <li
            key={feat}
            className={cn(
              'flex items-start gap-3 py-3 text-[14.5px] leading-snug',
              isFeatured ? 'text-[#E5E5E5]' : 'text-[#2B2B2B]',
              i !== 0 && (isFeatured ? 'border-t border-[#292929]' : 'border-t border-[#EBEBEB]')
            )}
          >
            <Check
              className={cn(
                'h-4 w-4 shrink-0 mt-0.5',
                isFeatured ? 'text-[#244BFF]' : 'text-[#244BFF]'
              )}
              strokeWidth={2.4}
              aria-hidden="true"
            />
            <span>{feat}</span>
          </li>
        ))}
      </ul>
    </div>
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
    const cards = Array.from(el.querySelectorAll('[data-pricing-card]')) as HTMLElement[];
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
      className="relative w-full py-24 sm:py-32 lg:py-36 bg-[#F5F5F3] text-[#101010] overflow-x-clip border-t border-[#DEDEDE]"
    >
      <div className="neyza-container">
        {/* Header + Billing Toggle */}
        <div className="mb-12 lg:mb-16 flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <FadeUp delay={0}>
              <span className="block font-mono text-[12px] font-medium uppercase tracking-[0.2em] text-[#244BFF] mb-4">
                Plans &amp; Investment
              </span>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="font-display text-[clamp(44px,5.2vw,80px)] font-bold tracking-[-0.045em] leading-[0.95] text-[#101010]">
                Scale with the
                <br className="hidden sm:block" /> right{' '}
                <span className="whitespace-nowrap inline-block">
                  plan
                  <BluePeriod />
                </span>
              </h2>
            </FadeUp>
          </div>

          <FadeUp delay={0.14}>
            <div className="inline-flex items-center p-1 rounded-[6px] border border-[#DEDEDE] bg-[#FFFFFF] w-fit">
              <button
                type="button"
                onClick={() => setIsYearly(false)}
                className={cn(
                  'px-5 py-2.5 rounded-[4px] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap',
                  !isYearly
                    ? 'bg-[#101010] text-[#FFFFFF]'
                    : 'text-[#626262] hover:text-[#101010]'
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setIsYearly(true)}
                className={cn(
                  'px-5 py-2.5 rounded-[4px] text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap',
                  isYearly
                    ? 'bg-[#101010] text-[#FFFFFF]'
                    : 'text-[#626262] hover:text-[#101010]'
                )}
              >
                <span>Annual</span>
                <span
                  className={cn(
                    'text-[12px] font-mono',
                    isYearly ? 'text-[#8FA8FF]' : 'text-[#244BFF]'
                  )}
                >
                  −20%
                </span>
              </button>
            </div>
          </FadeUp>
        </div>

        {/* Horizontal scroll on mobile/tablet; clean 3-column grid on desktop */}
        <div
          ref={mobileTrackRef}
          onScroll={handleTrackScroll}
          className="relative flex items-stretch overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-4 -mx-5 px-5 sm:-mx-8 sm:px-8 pb-2 scroll-px-5 sm:scroll-px-8 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0"
        >
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              data-pricing-card
              className="w-[82vw] max-w-[330px] sm:w-[350px] sm:max-w-none shrink-0 snap-center lg:w-auto lg:min-w-0 lg:shrink h-auto lg:h-full flex flex-col"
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
        <div className="mt-6 flex items-center justify-center gap-2 lg:hidden" aria-label="Pricing plan pagination">
          {PRICING_TIERS.map((tier, idx) => (
            <button
              key={tier.name}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`View ${tier.name}`}
              aria-current={activeCardIndex === idx ? 'true' : undefined}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300 cursor-pointer',
                activeCardIndex === idx ? 'w-6 bg-[#244BFF]' : 'w-1.5 bg-[#CCCCCC]'
              )}
            />
          ))}
        </div>

        {/* Honest Scope Note */}
        <FadeUp delay={0.12}>
          <p className="mt-10 text-sm text-[#626262] max-w-3xl leading-relaxed">
            Need a one-time website build or standalone campaign? Custom project scopes are available. Paid Meta ad spend, third-party hosting/domain renewals, and on-location shoot logistics are billed directly or quoted transparently before kickoff.
          </p>
        </FadeUp>
      </div>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
