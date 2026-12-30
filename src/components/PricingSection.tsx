import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { useInRouterContext, useLocation } from 'react-router-dom';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import ContactModal from './ContactModal';
import BluePeriod from './BluePeriod';
import { useCampaign } from '../context/CampaignContext';
import { buildWhatsAppPlanUrl, formatINR, NEW_YEAR_CAMPAIGN } from '../lib/newYearCampaign';
import {
  buildPlanEnquiryPrefill,
  PRICING_TIERS,
  PricingTier,
} from '../data/pricing';
import { cn } from '../lib/utils';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
      transition={{ duration: 0.55, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SelectedModalPrefill {
  subject: string;
  message: string;
  services: string[];
  planLabel: string;
  whatsappHref: string;
}

interface PricingCardProps {
  tier: PricingTier;
  isYearly: boolean;
  isPromoActive: boolean;
  onSelect: () => void;
}

function PricingCard({ tier, isYearly, isPromoActive, onSelect }: PricingCardProps) {
  const [isChoiceOpen, setIsChoiceOpen] = useState(false);
  const choicePanelId = useId();
  const prefersReducedMotion = useReducedMotion();

  const isFeatured = Boolean(tier.popular);
  const showPromoPrice = isPromoActive && !isYearly;

  const regularPriceText = formatINR(tier.regularMonthlyAmount);
  const promoPriceText = formatINR(tier.promoMonthlyAmount);
  const annualPriceText = formatINR(tier.annualMonthlyAmount);
  const savingsText = formatINR(tier.promoSavingsAmount);

  return (
    <div
      className={cn(
        'relative flex h-full flex-col rounded-[8px] border p-6 sm:p-8 transition-colors duration-200',
        isFeatured
          ? 'bg-[#101010] border-[#101010] text-[#FFFFFF]'
          : 'bg-[#FFFFFF] border-[#DEDEDE] text-[#101010]'
      )}
    >
      {/* Plan Code & Recommended Badge */}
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
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FFFFFF] bg-[#0047FF] px-2.5 py-1 rounded-[4px]">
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

      {/* Price Block — aligned height across all three cards */}
      <div className={cn('mt-6 flex flex-col justify-start', isPromoActive ? 'min-h-[126px]' : 'min-h-[56px]')}>
        {showPromoPrice ? (
          <>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span
                className={cn(
                  'text-[13.5px] font-medium line-through decoration-[1px] tabular-nums',
                  isFeatured ? 'text-[#9E9E9E]' : 'text-[#6E6E6E]'
                )}
              >
                {regularPriceText}/month
              </span>
              <span
                className={cn(
                  'inline-flex items-center rounded-[3px] px-2 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em]',
                  isFeatured
                    ? 'bg-[#0047FF] text-[#FFFFFF]'
                    : 'bg-[#EDF1FF] text-[#0047FF]'
                )}
              >
                {tier.promoDiscountPercent}% OFF
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-2">
              <span
                className={cn(
                  'font-display text-[2.6rem] sm:text-[2.9rem] leading-none font-bold tracking-[-0.045em] tabular-nums',
                  isFeatured ? 'text-[#FFFFFF]' : 'text-[#0047FF]'
                )}
              >
                {promoPriceText}
              </span>
            </div>

            <p
              className={cn(
                'mt-1.5 text-[13.5px] font-medium leading-snug',
                isFeatured ? 'text-[#D0D0D0]' : 'text-[#2B2B2B]'
              )}
            >
              for your first month
            </p>

            <div
              className={cn(
                'mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px] tabular-nums',
                isFeatured ? 'text-[#A6A6A6]' : 'text-[#626262]'
              )}
            >
              <span>{regularPriceText}/month thereafter</span>
              <span aria-hidden="true">·</span>
              <span
                className={cn(
                  'font-medium',
                  isFeatured ? 'text-[#A8BDFF]' : 'text-[#0047FF]'
                )}
              >
                Save {savingsText}
              </span>
            </div>
          </>
        ) : (
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span
              className={cn(
                'font-display text-[2.5rem] sm:text-[2.75rem] leading-none font-bold tracking-[-0.04em] tabular-nums',
                isFeatured ? 'text-[#FFFFFF]' : 'text-[#101010]'
              )}
            >
              {isYearly ? annualPriceText : regularPriceText}
            </span>
            {isYearly && (
              <span
                className={cn(
                  'text-base line-through tabular-nums',
                  isFeatured ? 'text-[#8A8A8A]' : 'text-[#767676]'
                )}
              >
                {regularPriceText}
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
        )}
      </div>

      <p
        className={cn(
          'mt-4 text-[15px] leading-relaxed min-h-[68px]',
          isFeatured ? 'text-[#C4C4C4]' : 'text-[#626262]'
        )}
      >
        {tier.description}
      </p>

      <div className="mt-6">
        <button
          type="button"
          onClick={onSelect}
          className={cn(
            'group inline-flex h-11 w-full items-center justify-center gap-2 rounded-[6px] px-5 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF] focus-visible:ring-offset-2',
            isFeatured
              ? 'bg-[#0047FF] hover:bg-[#173ADC] text-[#FFFFFF] focus-visible:ring-offset-[#101010]'
              : 'bg-[#101010] hover:bg-[#0047FF] text-[#FFFFFF] focus-visible:ring-offset-[#FFFFFF]'
          )}
        >
          <span>{tier.ctaText}</span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      <ul className="mt-7 flex flex-1 flex-col">
        {tier.deliverables.map((feat, i) => (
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
                isFeatured ? 'text-[#6D92FF]' : 'text-[#0047FF]'
              )}
              strokeWidth={2.4}
              aria-hidden="true"
            />
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      {/* Expandable Option A / Option B clarification for Neyza Launch */}
      {tier.choiceNote && (
        <div
          className={cn(
            'mt-4 pt-4 border-t',
            isFeatured ? 'border-[#292929]' : 'border-[#EBEBEB]'
          )}
        >
          <button
            type="button"
            onClick={() => setIsChoiceOpen((prev) => !prev)}
            aria-expanded={isChoiceOpen}
            aria-controls={choicePanelId}
            className={cn(
              'flex w-full items-center justify-between gap-2 text-left text-[13px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF] rounded-[3px]',
              isFeatured
                ? 'text-[#D0D0D0] hover:text-[#FFFFFF]'
                : 'text-[#101010] hover:text-[#0047FF]'
            )}
          >
            <span>{tier.choiceNote.triggerLabel}</span>
            <ChevronDown
              className={cn(
                'h-4 w-4 shrink-0 transition-transform duration-200',
                isChoiceOpen && 'rotate-180'
              )}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {isChoiceOpen && (
              <motion.div
                id={choicePanelId}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={prefersReducedMotion ? { duration: 0.01 } : { duration: 0.24, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="mt-3 space-y-3 rounded-[6px] border border-[#E8E8E8] bg-[#F8F8F7] p-3.5 text-[#2B2B2B]">
                  {tier.choiceNote.options.map((opt) => (
                    <div key={opt.label}>
                      <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0047FF]">
                        {opt.label}
                      </p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-[#4A4A4A]">
                        {opt.description}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Understated plan-specific footnote */}
      {tier.footnote && (
        <p
          className={cn(
            'mt-3.5 text-[12.5px] leading-relaxed',
            isFeatured ? 'text-[#A6A6A6]' : 'text-[#626262]'
          )}
        >
          {tier.footnote}
        </p>
      )}
    </div>
  );
}

function RouterBillingIntentListener({ onMonthlyIntent }: { onMonthlyIntent: () => void }) {
  const location = useLocation();
  useEffect(() => {
    const state = location.state as { billing?: string; promoEntry?: boolean } | null;
    if (state?.billing === 'monthly' || state?.promoEntry) {
      onMonthlyIntent();
    }
  }, [location.state, onMonthlyIntent]);
  return null;
}

export default function PricingSection() {
  const { isNewYearActive, billingIntentVersion } = useCampaign();
  const inRouter = useInRouterContext();
  const prefersReducedMotion = useReducedMotion();

  const [isYearly, setIsYearly] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalPrefill, setModalPrefill] = useState<SelectedModalPrefill | null>(null);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const termsPanelId = useId();

  // Default back to Monthly when entering through the promotional announcement bar
  useEffect(() => {
    if (billingIntentVersion > 0) {
      setIsYearly(false);
    }
  }, [billingIntentVersion]);

  const handlePlanSelect = (tier: PricingTier) => {
    const prefill = buildPlanEnquiryPrefill(tier, {
      isPromoActive: isNewYearActive,
      isYearly,
    });
    const planLabel = isYearly
      ? `${tier.name} · Annual Plan`
      : isNewYearActive
      ? `${tier.name} · New Year Offer`
      : `${tier.name} · Monthly Plan`;

    setModalPrefill({
      subject: prefill.subject,
      message: prefill.message,
      services: prefill.services,
      planLabel,
      whatsappHref: buildWhatsAppPlanUrl(prefill.message),
    });
    setIsModalOpen(true);
  };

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
      {inRouter && <RouterBillingIntentListener onMonthlyIntent={() => setIsYearly(false)} />}

      <div className="neyza-container">
        {/* Header + Billing Toggle */}
        <div className="mb-12 lg:mb-16 flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <FadeUp delay={0}>
              <span
                className={cn(
                  'block font-mono text-[12px] font-medium uppercase tracking-[0.2em] mb-4',
                  isNewYearActive ? 'text-[#0047FF]' : 'text-[#244BFF]'
                )}
              >
                {isNewYearActive ? NEW_YEAR_CAMPAIGN.eyebrow : 'Plans & Investment'}
              </span>
            </FadeUp>

            <FadeUp delay={0.08}>
              {isNewYearActive ? (
                <>
                  <h2 className="font-display text-[clamp(42px,5vw,76px)] font-bold tracking-[-0.045em] leading-[0.96] text-[#101010]">
                    A stronger start
                    <br className="hidden sm:block" /> to the{' '}
                    <span className="whitespace-nowrap inline-block">
                      year
                      <BluePeriod colorClass="bg-[#0047FF]" />
                    </span>
                  </h2>
                  <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.55] text-[#626262] max-w-xl">
                    {NEW_YEAR_CAMPAIGN.supportingCopy}
                  </p>
                  <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.14em] text-[#4A4A4A]">
                    Offer valid · {NEW_YEAR_CAMPAIGN.validityLabel}
                  </p>
                </>
              ) : (
                <h2 className="font-display text-[clamp(44px,5.2vw,80px)] font-bold tracking-[-0.045em] leading-[0.95] text-[#101010]">
                  Scale with the
                  <br className="hidden sm:block" /> right{' '}
                  <span className="whitespace-nowrap inline-block">
                    plan
                    <BluePeriod />
                  </span>
                </h2>
              )}
            </FadeUp>
          </div>

          <FadeUp delay={0.14} className="flex flex-col items-start lg:items-end gap-2.5">
            <div
              role="group"
              aria-label="Billing frequency"
              className="inline-flex items-center p-1 rounded-[6px] border border-[#DEDEDE] bg-[#FFFFFF] w-fit"
            >
              <button
                type="button"
                aria-pressed={!isYearly}
                onClick={() => setIsYearly(false)}
                className={cn(
                  'px-5 py-2.5 rounded-[4px] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF]',
                  !isYearly
                    ? 'bg-[#101010] text-[#FFFFFF]'
                    : 'text-[#626262] hover:text-[#101010]'
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                aria-pressed={isYearly}
                onClick={() => setIsYearly(true)}
                className={cn(
                  'px-5 py-2.5 rounded-[4px] text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF]',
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

            {isNewYearActive && (
              <p className="text-[12.5px] text-[#626262] max-w-[300px] lg:text-right leading-snug">
                {isYearly
                  ? 'New Year offer applies to the first month of monthly plans only.'
                  : 'First-month New Year pricing applies to monthly plans only.'}
              </p>
            )}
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
              key={tier.id}
              data-pricing-card
              className="w-[82vw] max-w-[330px] sm:w-[350px] sm:max-w-none shrink-0 snap-center lg:w-auto lg:min-w-0 lg:shrink h-auto lg:h-full flex flex-col"
            >
              <PricingCard
                tier={tier}
                isYearly={isYearly}
                isPromoActive={isNewYearActive}
                onSelect={() => handlePlanSelect(tier)}
              />
            </div>
          ))}
        </div>

        {/* Mobile-only scroll position dots */}
        <div
          className="mt-6 flex items-center justify-center gap-2 lg:hidden"
          aria-label="Pricing plan pagination"
        >
          {PRICING_TIERS.map((tier, idx) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`View ${tier.name}`}
              aria-current={activeCardIndex === idx ? 'true' : undefined}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300 cursor-pointer',
                activeCardIndex === idx ? 'w-6 bg-[#0047FF]' : 'w-1.5 bg-[#CCCCCC]'
              )}
            />
          ))}
        </div>

        {/* Always-visible Scope & Renewal Note */}
        <FadeUp delay={0.12}>
          <div className="mt-10 space-y-5 max-w-3xl">
            <p className="text-sm text-[#555555] leading-relaxed">
              {isNewYearActive
                ? 'Standard monthly pricing applies from month two (₹4,999 Launch, ₹9,999 Growth, ₹24,999 Scale). Advertising spend is paid separately by the client. Custom project scopes are also available before kickoff.'
                : 'Need a one-time website build or standalone campaign? Custom project scopes are available. Paid Meta ad spend, third-party hosting/domain renewals, and on-location shoot logistics are billed directly or quoted transparently before kickoff.'}
            </p>

            {/* Expandable Offer terms — displayed only while New Year 2027 campaign is active */}
            {isNewYearActive && (
              <div className="border-t border-b border-[#DEDEDE]">
                <button
                  type="button"
                  onClick={() => setIsTermsOpen((prev) => !prev)}
                  aria-expanded={isTermsOpen}
                  aria-controls={termsPanelId}
                  className="flex w-full items-center justify-between gap-4 py-3.5 text-left text-[13.5px] font-medium text-[#101010] hover:text-[#0047FF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047FF] rounded-[3px]"
                >
                  <span className="font-mono text-[11.5px] uppercase tracking-[0.16em]">
                    Offer terms
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform duration-200',
                      isTermsOpen && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isTermsOpen && (
                    <motion.div
                      id={termsPanelId}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={prefersReducedMotion ? { duration: 0.01 } : { duration: 0.25, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <ul className="pb-4 pt-1 space-y-2 text-[13.5px] leading-relaxed text-[#555555]">
                        {NEW_YEAR_CAMPAIGN.offerTerms.map((term) => (
                          <li key={term} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 rounded-full bg-[#0047FF] shrink-0"
                            />
                            <span>{term}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </FadeUp>
      </div>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialSubject={modalPrefill?.subject}
        initialMessage={modalPrefill?.message}
        initialServices={modalPrefill?.services}
        initialPlanLabel={modalPrefill?.planLabel}
        initialWhatsAppHref={modalPrefill?.whatsappHref}
      />
    </section>
  );
}
