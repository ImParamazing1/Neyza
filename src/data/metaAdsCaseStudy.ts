export interface MetaAdsApprovedCreative {
  type: 'video' | 'poster';
  src: string;
  poster?: string;
  alt: string;
  durationLabel: string;
}

export interface MetaAdsApprovedProof {
  id: string;
  tabLabel: string;
  title: string;
  src: string;
  alt: string;
  caption: string;
}

export interface MetaAdsDailyPoint {
  date: string;
  conversations: number;
}

export interface MetaAdsPublishConfig {
  /** Approved to publish publicly on neyza.xyz. */
  isPublishedPublicly: boolean;
  /** Approved client brand name (GSTXpress) for public display. */
  approvedBrandName: boolean;
  /** Keep false until a clean standalone 11s video or un-badged 9:16 poster is supplied. */
  approvedCreativeMedia: boolean;
  /** Redacted Ads Manager proof screenshots supplied & stripped of client/account IDs. */
  approvedProofScreenshot: boolean;
  /** Keep false unless an approved daily export for this exact featured ad & period is supplied. */
  approvedDailyExport: boolean;
}

export const META_ADS_CASE_STUDY_PUBLISH_CONFIG: MetaAdsPublishConfig = {
  isPublishedPublicly: true,
  approvedBrandName: true,
  approvedCreativeMedia: false,
  approvedProofScreenshot: true,
  approvedDailyExport: false,
};

export function getMetaAdsClientName(
  approvedBrandName = META_ADS_CASE_STUDY_PUBLISH_CONFIG.approvedBrandName
): string {
  return approvedBrandName ? 'GSTXpress' : 'Tax services brand';
}

export interface VisibilityCheckContext {
  hostname?: string;
  isDev?: boolean;
  previewEnvFlag?: boolean;
}

/**
 * Controls visibility of the Meta Ads case study.
 * Always visible when isPublishedPublicly is true (including public neyza.xyz).
 * Otherwise visible only in local dev / preview environments.
 */
export function isMetaAdsCaseStudyVisibleInCurrentEnv(
  ctx: VisibilityCheckContext = {}
): boolean {
  if (META_ADS_CASE_STUDY_PUBLISH_CONFIG.isPublishedPublicly) {
    return true;
  }

  const previewFlag =
    ctx.previewEnvFlag ??
    (typeof import.meta !== 'undefined' &&
      Boolean((import.meta as any).env?.VITE_ENABLE_CASE_STUDY_PREVIEW === 'true'));
  if (previewFlag) {
    return true;
  }

  const hostname =
    ctx.hostname ??
    (typeof window !== 'undefined' ? window.location.hostname.toLowerCase() : '');

  if (hostname) {
    if (hostname === 'neyza.xyz' || hostname === 'www.neyza.xyz') {
      return false;
    }
    if (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname.endsWith('.run.app') ||
      hostname.endsWith('.pages.dev') ||
      hostname.endsWith('.workers.dev')
    ) {
      return true;
    }
    return false;
  }

  const isDev =
    ctx.isDev ??
    (typeof import.meta !== 'undefined' && Boolean((import.meta as any).env?.DEV));
  return isDev;
}

export const TAX_SERVICES_META_ADS_CASE_STUDY = {
  slug: 'tax-services-meta-ads',
  route: '/work/tax-services-meta-ads',
  brandDisplayName: getMetaAdsClientName(),
  eyebrow: 'Meta Ads / Campaign execution',
  cardTitle: `${getMetaAdsClientName()} — Meta Ads execution`,
  cardSummary:
    'Featured single-ad campaign performance reported in Meta Ads Manager from 12 Nov 2025 to 24 Jun 2026.',
  cardAccentColor: '#3047FF',
  primaryMetric: {
    value: '17,079',
    label: 'Messaging conversations started',
  },
  secondaryMetrics: [
    {
      value: '₹10.62',
      label: 'Cost per conversation started',
    },
    {
      value: '₹1,81,445.93',
      label: 'Actual ad spend',
    },
  ] as const,
  sourceLine: 'Featured ad · 12 Nov 2025 to 24 Jun 2026 · Meta Ads Manager.',
  metricClarification:
    'Figures represent the featured ad only. “Conversations started” reflects the Meta-reported metric rather than qualified leads, sales, or unique customers, and ad spend reflects actual spend rather than planned budget.',
  whoDidWhat: [
    {
      step: '01',
      title: 'Client provided',
      description: 'Supplied the video and funded the ad spend.',
    },
    {
      step: '02',
      title: 'Neyza handled',
      description: 'Set up and ran the Meta Ads campaign.',
    },
    {
      step: '03',
      title: 'Meta recorded',
      description: 'Reported messaging conversations started and the cost per conversation.',
    },
  ] as const,
  creativeTakeaway: {
    focalMetric: '2s average play time',
    contextMetric: '11s ad length',
    retentionSupportingLine: '5,141,893 video plays · 10.22% hook rate · 17.37% hold rate',
    nextTest: 'Suggested next test: Show the offer in the opening two seconds.',
    statusClarification:
      'Proposed creative hypothesis for a future iteration; this test has not been run.',
  },
  // Approved standalone creative slot (awaits clean MP4 video or un-badged 9:16 poster)
  creativeAsset: null as MetaAdsApprovedCreative | null,
  // Redacted Meta Ads Manager proof screenshots (account/brand identifiers removed)
  proofScreenshots: [
    {
      id: 'performance',
      tabLabel: 'Performance overview',
      title: 'Redacted Ads Manager performance overview',
      src: '/images/projects/tax-services-meta-ads/proof-performance-redacted.webp',
      alt: 'Redacted Meta Ads Manager performance overview showing 17,079 messaging conversations started, ₹10.62 per conversation, and ₹181,445.93 amount spent from Nov 12, 2025 to Jun 24, 2026.',
      caption:
        'Redacted Ads Manager performance overview (Nov 12, 2025 – Jun 24, 2026): 17,079 messaging conversations started, ₹10.62 cost per conversation started, and ₹1,81,445.93 actual ad spend.',
    },
    {
      id: 'video-retention',
      tabLabel: 'Video retention',
      title: 'Redacted Ads Manager video performance & retention',
      src: '/images/projects/tax-services-meta-ads/proof-video-retention-redacted.webp',
      alt: 'Redacted Meta Ads Manager video performance showing 5,141,893 video plays, 00:02 average play time, 10.22% hook rate, 17.37% hold rate, and 00:11 video length retention curve.',
      caption:
        'Redacted Ads Manager video performance (Nov 12, 2025 – Jun 24, 2026): 5,141,893 video plays, 00:02 average play time across an 11-second ad (10.22% hook rate, 17.37% hold rate).',
    },
  ] as MetaAdsApprovedProof[],
  dailyConversationsSeries: [] as MetaAdsDailyPoint[],
} as const;

export interface MetaAdsKpiItem {
  step: string;
  label: string;
  value: string;
  /** Numeric target for animated count-up reveal (exact verified figure). */
  numericValue: number;
  decimals: number;
  prefix?: string;
  useIndianGrouping?: boolean;
}

export interface MetaAdsStructureItem {
  label: string;
  value: string;
}

export interface MetaAdsNavLink {
  label: string;
  to: string;
}

export interface MetaAdsCampaignRecord {
  slug: string;
  route: string;
  projectNumber: string;
  client: string;
  year: string;
  periodShort: string;
  periodFull: string;
  periodBadge?: string;
  eyebrow: string;
  cardTitle: string;
  headline: string;
  cardSummary: string;
  overview: string;
  accentColor: string;
  primaryMetric: {
    value: string;
    label: string;
    numericValue: number;
    decimals: number;
  };
  cardSecondaryMetric: {
    value: string;
    label: string;
  };
  kpis: MetaAdsKpiItem[];
  structure: MetaAdsStructureItem[];
  reportingInsights?: string[];
  resultSummary: string;
  sourceLine: string;
  metricClarification: string;
  proofScreenshots: MetaAdsApprovedProof[];
  dailySeries: MetaAdsDailyPoint[];
  seoTitle: string;
  seoDescription: string;
  prevProject: MetaAdsNavLink;
  nextProject: MetaAdsNavLink;
}

export function formatIndianCurrencyValue(
  value: number,
  decimals: number,
  prefix = '',
  useIndianGrouping = true
): string {
  const fixed = value.toFixed(decimals);
  if (!useIndianGrouping) {
    return `${prefix}${fixed}`;
  }
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = Number(intPart).toLocaleString('en-IN');
  return decPart !== undefined
    ? `${prefix}${formattedInt}.${decPart}`
    : `${prefix}${formattedInt}`;
}

export const ANURAG_MISHRA_META_ADS_CASE_STUDY: MetaAdsCampaignRecord = {
  slug: 'anurag-mishra-meta-ads',
  route: '/work/anurag-mishra-meta-ads',
  projectNumber: '06',
  client: 'Anurag Mishra',
  year: '2026',
  periodShort: '26 Mar – 31 Jul 2026',
  periodFull: '26 March 2026 – 31 July 2026',
  eyebrow: 'META ADS · MESSAGING CAMPAIGN',
  cardTitle: 'Anurag Mishra — Meta Ads Campaign',
  headline: 'Turning attention into conversations.',
  cardSummary:
    'A messaging-focused Meta advertising campaign designed to initiate direct conversations with potential customers and create opportunities for business enquiries.',
  overview:
    "The campaign focused on encouraging potential customers to initiate direct conversations through Meta's advertising ecosystem. During the selected reporting period, the campaign recorded 466 messaging conversations at an average cost of ₹35.69 per conversation.",
  accentColor: '#3047FF',
  primaryMetric: {
    value: '466',
    label: 'Messaging conversations started',
    numericValue: 466,
    decimals: 0,
  },
  cardSecondaryMetric: {
    value: '₹35.69',
    label: 'Cost per conversation',
  },
  kpis: [
    {
      step: '01',
      label: 'Messaging Conversations',
      value: '466',
      numericValue: 466,
      decimals: 0,
    },
    {
      step: '02',
      label: 'Cost Per Conversation',
      value: '₹35.69',
      numericValue: 35.69,
      decimals: 2,
      prefix: '₹',
    },
    {
      step: '03',
      label: 'Advertising Spend',
      value: '₹16,632.27',
      numericValue: 16632.27,
      decimals: 2,
      prefix: '₹',
    },
  ],
  structure: [
    { label: 'Platform', value: 'Meta Ads' },
    { label: 'Campaign Type', value: 'Messaging' },
    { label: 'Ad Sets', value: '01' },
    { label: 'Advertisements', value: '01' },
    { label: 'Reporting Period', value: '26 Mar – 31 Jul 2026' },
  ],
  resultSummary:
    '466 direct messaging conversations recorded through a total advertising investment of ₹16,632.27.',
  sourceLine: 'Meta Ads Manager · 26 March 2026 – 31 July 2026 · 1 ad set, 1 ad.',
  metricClarification:
    '“Messaging conversations started” reflects the Meta-reported metric rather than confirmed customers, qualified leads, purchases, or sales. Advertising spend reflects actual spend reported in Meta Ads Manager rather than planned budget.',
  proofScreenshots: [
    {
      id: 'performance',
      tabLabel: 'Performance overview',
      title: 'Anurag Mishra — Meta Ads Manager performance overview',
      src: '/images/projects/anurag-mishra/meta-ads-performance.webp',
      alt: 'Original Meta Ads Manager screenshot for Anurag Mishra showing 466 messaging conversations started, ₹35.69 per messaging conversation started, and ₹16,632.27 amount spent from 26 March 2026 to 31 July 2026.',
      caption:
        'Original Meta Ads Manager performance overview (26 Mar 2026 – 31 Jul 2026): 466 messaging conversations started, ₹35.69 cost per conversation started, and ₹16,632.27 total amount spent across 1 ad set and 1 ad. Daily chart is shown verbatim from the screenshot; no daily data points were reconstructed.',
    },
  ],
  dailySeries: [],
  seoTitle: 'Anurag Mishra — Meta Ads Campaign | neyza.',
  seoDescription:
    'Meta Ads messaging campaign case study for Anurag Mishra: 466 messaging conversations started at ₹35.69 cost per conversation with ₹16,632.27 advertising spend.',
  prevProject: {
    label: 'GSTXpress — Meta Ads execution',
    to: '/work/tax-services-meta-ads',
  },
  nextProject: {
    label: 'Research Developers — Lead Generation',
    to: '/work/research-developers-meta-ads',
  },
};

export const RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY: MetaAdsCampaignRecord = {
  slug: 'research-developers-meta-ads',
  route: '/work/research-developers-meta-ads',
  projectNumber: '07',
  client: 'Research Developers',
  year: '2026',
  periodShort: '14 Nov – 13 Dec 2026',
  periodFull: '14 November 2026 – 13 December 2026',
  periodBadge: '30 Days',
  eyebrow: 'META ADS · LEAD GENERATION',
  cardTitle: 'Research Developers — Lead Generation',
  headline: '332 leads in 30 days.',
  cardSummary:
    'A performance marketing campaign using Meta lead forms to capture prospective customer enquiries through a structured seven-ad campaign.',
  overview:
    'A Meta lead generation campaign focused on collecting prospective customer enquiries through integrated lead forms. The campaign recorded 332 form leads across a 30-day reporting period, with an average acquisition cost of ₹57.17 per form lead.',
  accentColor: '#3047FF',
  primaryMetric: {
    value: '332',
    label: 'Form leads generated',
    numericValue: 332,
    decimals: 0,
  },
  cardSecondaryMetric: {
    value: '₹57.17',
    label: 'Cost per lead',
  },
  kpis: [
    {
      step: '01',
      label: 'Form Leads',
      value: '332',
      numericValue: 332,
      decimals: 0,
    },
    {
      step: '02',
      label: 'Cost Per Lead',
      value: '₹57.17',
      numericValue: 57.17,
      decimals: 2,
      prefix: '₹',
    },
    {
      step: '03',
      label: 'Total Advertising Spend',
      value: '₹18,979.34',
      numericValue: 18979.34,
      decimals: 2,
      prefix: '₹',
    },
    {
      step: '04',
      label: 'Average Daily Leads',
      value: '11.07',
      numericValue: 11.07,
      decimals: 2,
    },
  ],
  structure: [
    { label: 'Platform', value: 'Meta Ads' },
    { label: 'Campaign Type', value: 'Lead Generation' },
    { label: 'Ad Sets', value: '01' },
    { label: 'Advertisements', value: '07' },
    { label: 'Reporting Period', value: '14 Nov – 13 Dec 2026' },
  ],
  reportingInsights: [
    'The campaign recorded an average of approximately 11 form leads per calendar day during the selected 30-day reporting period.',
    'The Ads Manager demographic distribution shows the strongest visible concentration of results within the 35–44 age group.',
  ],
  resultSummary:
    '332 form leads generated with an advertising investment of ₹18,979.34 over 30 days.',
  sourceLine: 'Meta Ads Manager · 14 November 2026 – 13 December 2026 (30 days) · 1 ad set, 7 ads.',
  metricClarification:
    '“Form leads” reflects submissions captured through Meta lead forms rather than confirmed sales or paying customers. Advertising spend reflects actual spend reported in Meta Ads Manager rather than planned budget.',
  proofScreenshots: [
    {
      id: 'performance',
      tabLabel: 'Performance overview',
      title: 'Research Developers — Meta Ads Manager performance overview',
      src: '/images/projects/research-developers/meta-ads-performance.webp',
      alt: 'Original Meta Ads Manager screenshot for Research Developers showing 332 form leads, ₹57.17 per lead, ₹18,979.34 amount spent, and age and gender demographic distribution from 14 November 2026 to 13 December 2026.',
      caption:
        'Original Meta Ads Manager performance overview (14 Nov 2026 – 13 Dec 2026, 30 days inclusive): 332 form leads, ₹57.17 cost per lead, and ₹18,979.34 total amount spent across 1 ad set and 7 ads. Daily chart and demographic bars are shown verbatim from the screenshot; no daily data points were reconstructed.',
    },
  ],
  dailySeries: [],
  seoTitle: 'Research Developers — Lead Generation | neyza.',
  seoDescription:
    'Meta Ads lead generation case study for Research Developers: 332 form leads in 30 days at ₹57.17 cost per lead with ₹18,979.34 advertising spend.',
  prevProject: {
    label: 'Anurag Mishra — Meta Ads Campaign',
    to: '/work/anurag-mishra-meta-ads',
  },
  nextProject: {
    label: 'BLYMO — Web3 Consultancy Pitch Deck',
    to: '/work/blymo',
  },
};

export const ADDITIONAL_META_ADS_CASE_STUDIES: MetaAdsCampaignRecord[] = [
  ANURAG_MISHRA_META_ADS_CASE_STUDY,
  RESEARCH_DEVELOPERS_META_ADS_CASE_STUDY,
];

