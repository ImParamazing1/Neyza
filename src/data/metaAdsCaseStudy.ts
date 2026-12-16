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
  /** Keep false until explicit approval is granted to publish publicly on neyza.xyz. */
  isPublishedPublicly: boolean;
  /** Keep false until the client brand name is explicitly approved for public use. */
  approvedBrandName: boolean;
  /** Keep false until a clean standalone 11s video or un-badged 9:16 poster is supplied. */
  approvedCreativeMedia: boolean;
  /** Redacted Ads Manager proof screenshots supplied & stripped of client/account IDs. */
  approvedProofScreenshot: boolean;
  /** Keep false unless an approved daily export for this exact featured ad & period is supplied. */
  approvedDailyExport: boolean;
}

export const META_ADS_CASE_STUDY_PUBLISH_CONFIG: MetaAdsPublishConfig = {
  isPublishedPublicly: false,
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
 * Controls visibility of the unpublished Meta Ads case study.
 * Always visible when isPublishedPublicly is true.
 * Otherwise visible only in local dev / preview environments (never on public neyza.xyz).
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
