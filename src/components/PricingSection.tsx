import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import ContactModal from './ContactModal';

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

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      id="pricing-section"
      className="relative w-full py-24 sm:py-32 lg:py-40 bg-[#FAFAFC] dark:bg-[#070709] text-[#0B0B11] dark:text-[#F7F7FA] overflow-hidden border-t border-zinc-200 dark:border-white/[0.06] transition-colors duration-300"
    >
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header + Clean Billing Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 sm:mb-18">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <span className="block text-[11px] font-mono font-medium uppercase tracking-[0.22em] text-[#3047FF] dark:text-[#B99CFF] mb-4">
              INVEST IN YOUR GROWTH
            </span>
            <h2 className="font-display text-[40px] sm:text-[56px] lg:text-[66px] font-bold tracking-[-0.03em] leading-[1.03] text-[#0B0B11] dark:text-[#F7F7FA]">
              Scale your business
              <br />
              with the <span className="neyza-accent-serif font-normal">right plan.</span>
            </h2>
          </motion.div>

          {/* Clean Monochrome Toggle */}
          <div className="inline-flex items-center p-1 rounded-full border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#0D0D12] w-fit">
            <button
              type="button"
              onClick={() => setIsYearly(false)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                !isYearly
                  ? 'bg-[#0B0B11] text-white dark:bg-[#F7F7FA] dark:text-[#070709]'
                  : 'text-[#4E4E5E] dark:text-[#B2B2C0] hover:text-[#0B0B11] dark:hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setIsYearly(true)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center gap-2 ${
                isYearly
                  ? 'bg-[#0B0B11] text-white dark:bg-[#F7F7FA] dark:text-[#070709]'
                  : 'text-[#4E4E5E] dark:text-[#B2B2C0] hover:text-[#0B0B11] dark:hover:text-white'
              }`}
            >
              <span>Annual</span>
              <span className="text-[11px] font-mono text-[#3047FF] dark:text-[#B99CFF]">−20%</span>
            </button>
          </div>
        </div>

        {/* 3 Refined Pricing Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`relative rounded-2xl sm:rounded-3xl p-8 sm:p-9 flex flex-col justify-between border transition-all duration-300 ${
                tier.popular
                  ? 'bg-white dark:bg-[#14141D] border-[#3047FF]/60 dark:border-[#8247FF]/70 shadow-[0_24px_64px_rgba(48,71,255,0.14)] dark:shadow-[0_28px_80px_rgba(48,71,255,0.2)]'
                  : 'bg-white dark:bg-[#0D0D12] border-zinc-200 dark:border-white/[0.08]'
              }`}
            >
              {tier.popular && (
                <div className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#3047FF]/[0.07] via-[#8247FF]/[0.05] to-transparent" />
              )}

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#3047FF] dark:text-[#B99CFF]">
                    {tier.code}
                  </span>
                  {tier.popular && (
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] px-2.5 py-1 rounded bg-[#3047FF] text-white">
                      Recommended
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] mb-2">
                  {tier.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0] mb-7 min-h-[42px]">
                  {tier.tagline}
                </p>

                <div className="flex items-baseline gap-2 pb-7 mb-7 border-b border-zinc-200 dark:border-white/10">
                  <span className="font-display text-4xl sm:text-[44px] font-extrabold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA]">
                    {isYearly ? tier.yearlyPrice : tier.monthlyPrice}
                  </span>
                  <span className="text-sm text-zinc-500 dark:text-[#B2B2C0]">/ month</span>
                </div>

                <ul className="space-y-3.5 mb-8">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-[14.5px] text-zinc-700 dark:text-[#F7F7FA]/90">
                      <Check className="w-4 h-4 text-[#3047FF] dark:text-[#8247FF] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className={`relative z-10 w-full h-12 rounded-full inline-flex items-center justify-center gap-2 text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  tier.popular
                    ? 'bg-[#3047FF] hover:bg-[#1914CC] text-white shadow-[0_10px_28px_rgba(48,71,255,0.3)]'
                    : 'bg-[#0B0B11] hover:bg-[#3047FF] text-white dark:bg-white/[0.07] dark:hover:bg-[#3047FF] dark:text-[#F7F7FA] border border-transparent dark:border-white/10'
                }`}
              >
                <span>{tier.ctaText}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Honest Scope Note */}
        <p className="mt-8 text-xs sm:text-sm text-zinc-500 dark:text-[#B2B2C0] text-center max-w-3xl mx-auto">
          Need a one-time website build or standalone campaign? Custom project scopes are available. Paid Meta ad spend, third-party hosting/domain renewals, and on-location shoot logistics are billed directly or quoted transparently before kickoff.
        </p>
      </div>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
