import React, { createContext, useContext, useState, useRef, useCallback } from 'react';
import { trackEvent } from '../utils/analytics';

export interface OpenEnquiryOptions {
  preselectedService?: string;
  preselectedPlan?: string;
  source?: string;
}

interface EnquiryContextValue {
  isOpen: boolean;
  preselectedService: string | null;
  preselectedPlan: string | null;
  source: string;
  openEnquiry: (options?: OpenEnquiryOptions) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | undefined>(undefined);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [preselectedPlan, setPreselectedPlan] = useState<string | null>(null);
  const [source, setSource] = useState<string>('general');
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);

  const openEnquiry = useCallback((options: OpenEnquiryOptions = {}) => {
    if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
      lastFocusedElementRef.current = document.activeElement;
    }

    setPreselectedService(options.preselectedService ?? null);
    setPreselectedPlan(options.preselectedPlan ?? null);
    setSource(options.source ?? 'general');
    setIsOpen(true);

    trackEvent('enquiry_modal_open', {
      source: options.source ?? 'general',
      plan: options.preselectedPlan,
      service: options.preselectedService,
    });
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
    const opener = lastFocusedElementRef.current;
    if (opener && typeof opener.focus === 'function') {
      window.setTimeout(() => {
        if (document.contains(opener)) {
          opener.focus();
        }
      }, 40);
    }
  }, []);

  return (
    <EnquiryContext.Provider
      value={{
        isOpen,
        preselectedService,
        preselectedPlan,
        source,
        openEnquiry,
        closeEnquiry,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error('useEnquiry must be used within an EnquiryProvider');
  }
  return ctx;
}
