import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  CampaignPhase,
  CampaignStatus,
  evaluateCampaignStatus,
  readAnnouncementDismissed,
  readDevPreviewFromBrowser,
  writeAnnouncementDismissed,
} from '../lib/newYearCampaign';

const MAX_TIMEOUT_MS = 2_147_483_647; // ~24.8 days (safe signed 32-bit timer ceiling)
const FALLBACK_POLL_MS = 60_000;

export interface CampaignContextValue {
  phase: CampaignPhase;
  isNewYearActive: boolean;
  isPreviewMode: boolean;
  isBannerDismissed: boolean;
  showAnnouncementBar: boolean;
  dismissAnnouncementBar: () => void;
  billingIntentVersion: number;
  requestMonthlyBilling: () => void;
  bannerHeightPx: number;
  setBannerHeightPx: (height: number) => void;
}

const DEFAULT_VALUE: CampaignContextValue = {
  phase: 'before',
  isNewYearActive: false,
  isPreviewMode: false,
  isBannerDismissed: false,
  showAnnouncementBar: false,
  dismissAnnouncementBar: () => {},
  billingIntentVersion: 0,
  requestMonthlyBilling: () => {},
  bannerHeightPx: 0,
  setBannerHeightPx: () => {},
};

const CampaignContext = createContext<CampaignContextValue>(DEFAULT_VALUE);

function computeCurrentStatus(): CampaignStatus {
  const isDev = Boolean(import.meta.env?.DEV);
  const previewActive = isDev ? readDevPreviewFromBrowser() : false;
  return evaluateCampaignStatus({
    nowMs: Date.now(),
    isDev,
    storedPreview: previewActive ? '1' : null,
  });
}

export function CampaignProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<CampaignStatus>(() => computeCurrentStatus());
  const [isBannerDismissed, setIsBannerDismissed] = useState<boolean>(() =>
    readAnnouncementDismissed()
  );
  const [billingIntentVersion, setBillingIntentVersion] = useState(0);
  const [bannerHeightPx, setBannerHeightPx] = useState(0);

  const syncStatus = useCallback(() => {
    const next = computeCurrentStatus();
    setStatus((prev) => {
      if (
        prev.phase === next.phase &&
        prev.isActive === next.isActive &&
        prev.isPreviewMode === next.isPreviewMode &&
        prev.nextTransitionMs === next.nextTransitionMs
      ) {
        return prev;
      }
      return next;
    });
  }, []);

  // Automatically flip campaign state at exact IST start/end boundaries without page reload
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let boundaryTimer: number | null = null;

    if (status.nextTransitionMs !== null) {
      const delay = status.nextTransitionMs - Date.now();
      if (delay <= 0) {
        syncStatus();
      } else {
        boundaryTimer = window.setTimeout(syncStatus, Math.min(delay + 50, MAX_TIMEOUT_MS));
      }
    }

    const pollInterval = window.setInterval(syncStatus, FALLBACK_POLL_MS);

    const handleVisibility = () => {
      if (!document.hidden) syncStatus();
    };
    window.addEventListener('focus', syncStatus);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (boundaryTimer !== null) window.clearTimeout(boundaryTimer);
      window.clearInterval(pollInterval);
      window.removeEventListener('focus', syncStatus);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [status.nextTransitionMs, syncStatus]);

  const showAnnouncementBar = status.isActive && !isBannerDismissed;

  // Keep global CSS variable synced for clean spacer & header scroll offset calculation
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const height = showAnnouncementBar && bannerHeightPx > 0 ? Math.round(bannerHeightPx) : 0;
    document.documentElement.style.setProperty('--neyza-banner-h', `${height}px`);
    document.documentElement.dataset.neyzaBannerVisible = showAnnouncementBar ? 'true' : 'false';
  }, [showAnnouncementBar, bannerHeightPx]);

  useEffect(() => {
    if (!showAnnouncementBar) {
      setBannerHeightPx(0);
    }
  }, [showAnnouncementBar]);

  const dismissAnnouncementBar = useCallback(() => {
    setIsBannerDismissed(true);
    setBannerHeightPx(0);
    writeAnnouncementDismissed();
  }, []);

  const requestMonthlyBilling = useCallback(() => {
    setBillingIntentVersion((v) => v + 1);
  }, []);

  const value = useMemo<CampaignContextValue>(
    () => ({
      phase: status.phase,
      isNewYearActive: status.isActive,
      isPreviewMode: status.isPreviewMode,
      isBannerDismissed,
      showAnnouncementBar,
      dismissAnnouncementBar,
      billingIntentVersion,
      requestMonthlyBilling,
      bannerHeightPx,
      setBannerHeightPx,
    }),
    [
      status,
      isBannerDismissed,
      showAnnouncementBar,
      dismissAnnouncementBar,
      billingIntentVersion,
      requestMonthlyBilling,
      bannerHeightPx,
    ]
  );

  return <CampaignContext.Provider value={value}>{children}</CampaignContext.Provider>;
}

export function useCampaign() {
  return useContext(CampaignContext);
}
