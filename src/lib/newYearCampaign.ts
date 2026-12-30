/**
 * Centralized configuration and IST timing helpers for the New Year 2027 promotional campaign.
 * All campaign activation and expiry logic runs in Asia/Kolkata (IST, UTC+05:30).
 */

export const NEW_YEAR_CAMPAIGN = {
  name: 'New Year 2027',
  timezone: 'Asia/Kolkata',
  startIso: '2027-01-01T00:00:00+05:30',
  endExclusiveIso: '2027-01-15T00:00:00+05:30',
  validityLabel: '01 — 14 January 2027',
  eyebrow: 'NEW YEAR OFFER · 2027',
  headline: 'A stronger start to the year',
  supportingCopy:
    'Start the year with a sharper digital presence. Save up to 50% on your first month with neyza.',
  brandBlue: '#0047FF',
  announcementSessionKey: 'neyza_new_year_2027_bar_dismissed',
  devPreviewSessionKey: 'neyza_new_year_2027_dev_preview',
  devPreviewQueryParam: 'previewPromo',
  whatsappNumber: '917857990713',
  offerTerms: [
    'Valid for new clients booking between 1 January and 14 January 2027.',
    'Discount applies to the first month of service only.',
    'Standard monthly pricing applies from the second month.',
    'Advertising spend is paid separately by the client.',
    'Domain, hosting, premium third-party services and on-location production costs are excluded unless explicitly agreed.',
    'The New Year offer cannot be combined with annual discounts or other promotions.',
    'Project scope and deliverables are confirmed before onboarding.',
  ] as const,
} as const;

export const CAMPAIGN_START_MS = Date.parse(NEW_YEAR_CAMPAIGN.startIso);
export const CAMPAIGN_END_EXCLUSIVE_MS = Date.parse(NEW_YEAR_CAMPAIGN.endExclusiveIso);

export type CampaignPhase = 'before' | 'active' | 'after';

export interface CampaignStatus {
  phase: CampaignPhase;
  isActive: boolean;
  isPreviewMode: boolean;
  nextTransitionMs: number | null;
}

export interface EvaluateCampaignOptions {
  nowMs?: number;
  isDev?: boolean;
  previewParam?: string | null;
  storedPreview?: string | null;
  envPreview?: string | boolean | null;
}

/**
 * Pure IST campaign status evaluator.
 * Development preview mode is strictly gated behind `isDev === true`
 * so public production visitors can never activate it via URL or storage.
 */
export function evaluateCampaignStatus(options: EvaluateCampaignOptions = {}): CampaignStatus {
  const nowMs = options.nowMs ?? Date.now();
  const isDev = Boolean(options.isDev);

  let phase: CampaignPhase;
  let nextTransitionMs: number | null = null;

  if (nowMs < CAMPAIGN_START_MS) {
    phase = 'before';
    nextTransitionMs = CAMPAIGN_START_MS;
  } else if (nowMs < CAMPAIGN_END_EXCLUSIVE_MS) {
    phase = 'active';
    nextTransitionMs = CAMPAIGN_END_EXCLUSIVE_MS;
  } else {
    phase = 'after';
    nextTransitionMs = null;
  }

  // Dev-only preview activation (impossible in production)
  let isPreviewMode = false;
  if (isDev) {
    const param = typeof options.previewParam === 'string' ? options.previewParam.trim().toLowerCase() : null;
    if (param === 'off' || param === '0' || param === 'false') {
      isPreviewMode = false;
    } else if (param === 'newyear2027' || param === '1' || param === 'true' || param === 'on') {
      isPreviewMode = true;
    } else if (options.storedPreview === '1') {
      isPreviewMode = true;
    } else if (options.envPreview === true || options.envPreview === 'true') {
      isPreviewMode = true;
    }
  }

  const isActive = isPreviewMode || phase === 'active';

  return {
    phase: isPreviewMode ? 'active' : phase,
    isActive,
    isPreviewMode,
    nextTransitionMs: isPreviewMode ? null : nextTransitionMs,
  };
}

export function isNewYearCampaignActive(nowMs: number = Date.now()): boolean {
  return evaluateCampaignStatus({ nowMs, isDev: false }).isActive;
}

export function readDevPreviewFromBrowser(): boolean {
  if (!import.meta.env?.DEV || typeof window === 'undefined') {
    return false;
  }

  const params = new URLSearchParams(window.location.search);
  const rawParam = params.get(NEW_YEAR_CAMPAIGN.devPreviewQueryParam);

  try {
    if (rawParam !== null) {
      const normalized = rawParam.trim().toLowerCase();
      if (normalized === 'off' || normalized === '0' || normalized === 'false') {
        window.sessionStorage.removeItem(NEW_YEAR_CAMPAIGN.devPreviewSessionKey);
        return false;
      }
      if (normalized === 'newyear2027' || normalized === '1' || normalized === 'true' || normalized === 'on') {
        window.sessionStorage.setItem(NEW_YEAR_CAMPAIGN.devPreviewSessionKey, '1');
        return true;
      }
    }

    const stored = window.sessionStorage.getItem(NEW_YEAR_CAMPAIGN.devPreviewSessionKey);
    if (stored === '1') return true;
  } catch {
    // Ignore storage access errors
  }

  return import.meta.env.VITE_PREVIEW_NEW_YEAR_2027 === 'true';
}

export function readAnnouncementDismissed(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(NEW_YEAR_CAMPAIGN.announcementSessionKey) === '1';
  } catch {
    return false;
  }
}

export function writeAnnouncementDismissed(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(NEW_YEAR_CAMPAIGN.announcementSessionKey, '1');
  } catch {
    // Ignore storage access errors
  }
}

/** Format rupee amount in Indian numbering format (e.g. 12499 -> ₹12,499). */
export function formatINR(amount: number): string {
  return `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(amount)}`;
}

export function buildWhatsAppPlanUrl(message: string): string {
  return `https://wa.me/${NEW_YEAR_CAMPAIGN.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
