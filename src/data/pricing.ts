import { formatINR } from '../lib/newYearCampaign';

export type PlanId = 'launch' | 'growth' | 'scale';

export interface PlanChoiceOption {
  label: string;
  description: string;
}

export interface PricingTier {
  id: PlanId;
  code: string;
  name: string;
  description: string;
  regularMonthlyAmount: number;
  promoMonthlyAmount: number;
  promoDiscountPercent: number;
  promoSavingsAmount: number;
  annualMonthlyAmount: number;
  popular?: boolean;
  deliverables: string[];
  choiceNote?: {
    triggerLabel: string;
    options: PlanChoiceOption[];
  };
  footnote?: string;
  ctaText: string;
  defaultServices: string[];
}

/**
 * Single source of truth for Neyza monthly, annual, and New Year 2027 promotional pricing.
 * Promotional rupee figures are fixed intentionally to preserve exact rounded prices.
 * Revised Launch deliverables remain permanent after the promotional window expires.
 */
export const PRICING_TIERS: readonly PricingTier[] = [
  {
    id: 'launch',
    code: 'Plan 01',
    name: 'Neyza Launch',
    description:
      'For businesses building their digital presence and taking their first step towards growth.',
    regularMonthlyAmount: 4999,
    promoMonthlyAmount: 3499,
    promoDiscountPercent: 30,
    promoSavingsAmount: 1500,
    annualMonthlyAmount: 3999,
    deliverables: [
      'Choose one: Meta Ads campaign or Google Business Profile setup & optimisation',
      '4 custom social media creatives per month',
      '2 short-form reel edits per month',
      'Professional reel covers',
      'Copywriting & brand tone alignment',
      'Monthly performance review call',
    ],
    choiceNote: {
      triggerLabel: 'Compare Option A & Option B',
      options: [
        {
          label: 'Option A — Meta Ads',
          description:
            'One campaign setup, audience targeting, ad launch and basic performance monitoring during the service month. Advertising spend is separate.',
        },
        {
          label: 'Option B — Google Business Profile',
          description:
            'Profile setup or optimisation, business information, category selection, service listings and profile improvements. Verification is subject to Google approval.',
        },
      ],
    },
    footnote: 'Reel editing uses client-provided footage.',
    ctaText: 'Start with Launch',
    defaultServices: ['Creative Content', 'Google Business Profile'],
  },
  {
    id: 'growth',
    code: 'Plan 02',
    name: 'Neyza Growth',
    description:
      'For growing businesses ready to turn attention into measurable enquiries.',
    regularMonthlyAmount: 9999,
    promoMonthlyAmount: 5999,
    promoDiscountPercent: 40,
    promoSavingsAmount: 4000,
    annualMonthlyAmount: 7999,
    popular: true,
    deliverables: [
      'Everything in Neyza Launch',
      'Both Meta Ads management and Google Business Profile optimisation',
      'Structured Meta Ads campaign management',
      'Dedicated conversion landing page support',
      'Audience and creative A/B testing',
      'Weekly Google Business Profile activity',
      'Transparent biweekly performance reporting',
    ],
    ctaText: 'Choose Growth',
    defaultServices: ['Meta Ads', 'Creative Content', 'Google Business Profile'],
  },
  {
    id: 'scale',
    code: 'Plan 03',
    name: 'Neyza Scale',
    description:
      'For ambitious businesses looking for a complete creative and digital growth partner.',
    regularMonthlyAmount: 24999,
    promoMonthlyAmount: 12499,
    promoDiscountPercent: 50,
    promoSavingsAmount: 12500,
    annualMonthlyAmount: 19999,
    deliverables: [
      'Custom website architecture & ongoing updates',
      'High-cadence reels, ad visuals & motion content',
      'Multi-funnel Meta Ads creative & scaling',
      'Full Google Business Profile & review workflows',
      'Priority WhatsApp & strategy communication',
    ],
    footnote: 'Website scope and delivery milestones are confirmed before project kickoff.',
    ctaText: 'Partner with Scale',
    defaultServices: [
      'Website Development',
      'Meta Ads',
      'Creative Content',
      'Google Business Profile',
    ],
  },
];

export interface PlanEnquiryPrefill {
  subject: string;
  message: string;
  services: string[];
}

export function buildPlanEnquiryPrefill(
  tier: PricingTier,
  options: { isPromoActive: boolean; isYearly: boolean }
): PlanEnquiryPrefill {
  const { isPromoActive, isYearly } = options;

  if (isYearly) {
    const annualPrice = formatINR(tier.annualMonthlyAmount);
    return {
      subject: `${tier.name} — Annual Plan`,
      message: `Hi neyza., I'm interested in the ${tier.name} plan on annual billing at ${annualPrice}/month. I'd like to discuss the next steps.`,
      services: tier.defaultServices,
    };
  }

  if (isPromoActive) {
    const promoPrice = formatINR(tier.promoMonthlyAmount);
    return {
      subject: `${tier.name} — New Year Offer`,
      message: `Hi neyza., I'm interested in the ${tier.name} plan at ${promoPrice} for the first month under the New Year offer. I'd like to discuss the next steps.`,
      services: tier.defaultServices,
    };
  }

  const regularPrice = formatINR(tier.regularMonthlyAmount);
  return {
    subject: `${tier.name} — Monthly Plan`,
    message: `Hi neyza., I'm interested in the ${tier.name} plan at ${regularPrice}/month. I'd like to discuss the next steps.`,
    services: tier.defaultServices,
  };
}
