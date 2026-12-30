import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export interface ScrollToOptions {
  offset?: number;
  immediate?: boolean;
  duration?: number;
  force?: boolean;
}

interface SmoothScrollContextValue {
  getLenis: () => Lenis | null;
  scrollToTarget: (target: number | string | HTMLElement, options?: ScrollToOptions) => void;
  scrollToTop: (options?: { immediate?: boolean; force?: boolean }) => void;
  lockScroll: () => void;
  unlockScroll: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  getLenis: () => null,
  scrollToTarget: (target, options) => {
    if (typeof window === 'undefined') return;
    const top = resolveScrollTargetTop(target, options?.offset);
    if (top === null) return;
    window.scrollTo({
      top,
      left: 0,
      behavior: options?.immediate ? 'auto' : 'smooth',
    });
  },
  scrollToTop: (options) => {
    if (typeof window === 'undefined') return;
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: options?.immediate ? 'auto' : 'smooth',
    });
  },
  lockScroll: () => {},
  unlockScroll: () => {},
});

const LENIS_CONFIG = {
  lerp: 0.085,
  smoothWheel: true,
  wheelMultiplier: 0.95,
  touchMultiplier: 1,
  syncTouch: false,
  orientation: 'vertical' as const,
  gestureOrientation: 'vertical' as const,
  infinite: false,
  autoResize: true,
  autoRaf: true,
  anchors: false,
};

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

function getDynamicHeaderOffset(): number {
  if (typeof document === 'undefined') return 88;
  const chrome =
    document.querySelector('[data-neyza-top-chrome]') || document.querySelector('header');
  if (!chrome) return 88;
  const rect = chrome.getBoundingClientRect();
  const measured = Math.ceil(rect.height);
  if (!Number.isFinite(measured) || measured <= 0) return 88;
  return measured + 16;
}

function computeDistanceDuration(distancePx: number): number {
  const absDist = Math.abs(distancePx);
  if (absDist < 400) {
    return 0.45 + (absDist / 400) * 0.25;
  }
  if (absDist < 1800) {
    return 0.7 + ((absDist - 400) / 1400) * 0.3;
  }
  return Math.min(1.35, 1.0 + ((absDist - 1800) / 2400) * 0.35);
}

function resolveTargetElement(target: string | HTMLElement): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  if (typeof target === 'string') {
    const trimmed = target.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith('#')) {
      return document.getElementById(trimmed.slice(1));
    }
    return document.getElementById(trimmed) || (document.querySelector(trimmed) as HTMLElement | null);
  }
  return target;
}

function resolveScrollTargetTop(
  target: number | string | HTMLElement,
  explicitOffset?: number
): number | null {
  if (typeof window === 'undefined') return null;
  if (typeof target === 'number') {
    const offset = explicitOffset ?? 0;
    return Math.max(0, target + offset);
  }
  const el = resolveTargetElement(target);
  if (!el) return null;
  const offset = explicitOffset !== undefined ? explicitOffset : -getDynamicHeaderOffset();
  const rect = el.getBoundingClientRect();
  return Math.max(0, rect.top + window.scrollY + offset);
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotionRef = useRef(false);
  const lockCountRef = useRef(0);
  const previousBodyOverflowRef = useRef<string>('');
  const pendingHashRafRef = useRef<number | null>(null);
  const location = useLocation();
  const previousPathnameRef = useRef<string | null>(null);

  const applyBodyLock = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (lockCountRef.current === 0) {
      previousBodyOverflowRef.current = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      lenisRef.current?.stop();
    }
    lockCountRef.current += 1;
  }, []);

  const releaseBodyLock = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (lockCountRef.current <= 0) {
      lockCountRef.current = 0;
      return;
    }
    lockCountRef.current -= 1;
    if (lockCountRef.current === 0) {
      document.body.style.overflow = previousBodyOverflowRef.current;
      previousBodyOverflowRef.current = '';
      lenisRef.current?.start();
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = motionQuery.matches;

    const destroyLenis = () => {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const initLenis = () => {
      if (reducedMotionRef.current || lenisRef.current) return;
      const instance = new Lenis(LENIS_CONFIG);
      lenisRef.current = instance;
      // Preserve active modal/drawer lock across reduced-motion toggles
      if (lockCountRef.current > 0) {
        instance.stop();
      }
    };

    if (!motionQuery.matches) {
      initLenis();
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
      if (event.matches) {
        destroyLenis();
      } else {
        initLenis();
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      if (pendingHashRafRef.current !== null) {
        window.cancelAnimationFrame(pendingHashRafRef.current);
        pendingHashRafRef.current = null;
      }
      destroyLenis();
    };
  }, []);

  const scrollToTarget = useCallback(
    (target: number | string | HTMLElement, options: ScrollToOptions = {}) => {
      if (typeof window === 'undefined') return;

      const isImmediate = Boolean(options.immediate || reducedMotionRef.current);
      const lenis = lenisRef.current;

      if (typeof target === 'number') {
        const dest = Math.max(0, target + (options.offset ?? 0));
        if (lenis && !reducedMotionRef.current) {
          const distance = dest - window.scrollY;
          lenis.scrollTo(dest, {
            immediate: isImmediate,
            force: options.force,
            lock: false,
            duration: isImmediate ? 0 : options.duration ?? computeDistanceDuration(distance),
            easing: easeOutQuart,
          });
        } else {
          window.scrollTo({
            top: dest,
            left: 0,
            behavior: isImmediate ? 'auto' : 'smooth',
          });
        }
        return;
      }

      const el = resolveTargetElement(target);
      if (!el) return;

      const offset =
        options.offset !== undefined ? options.offset : -getDynamicHeaderOffset();
      const targetTop = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);

      if (lenis && !reducedMotionRef.current) {
        const distance = targetTop - window.scrollY;
        lenis.scrollTo(targetTop, {
          immediate: isImmediate,
          force: options.force,
          lock: false,
          duration: isImmediate ? 0 : options.duration ?? computeDistanceDuration(distance),
          easing: easeOutQuart,
        });
      } else {
        window.scrollTo({
          top: targetTop,
          left: 0,
          behavior: isImmediate ? 'auto' : 'smooth',
        });
      }
    },
    []
  );

  const scrollToTop = useCallback(
    (options: { immediate?: boolean; force?: boolean } = {}) => {
      scrollToTarget(0, {
        immediate: options.immediate,
        force: options.force,
      });
    },
    [scrollToTarget]
  );

  // Coordinate route changes and cross-page hash navigation cleanly with Lenis
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (pendingHashRafRef.current !== null) {
      window.cancelAnimationFrame(pendingHashRafRef.current);
      pendingHashRafRef.current = null;
    }

    const prevPathname = previousPathnameRef.current;
    previousPathnameRef.current = location.pathname;
    const isPathnameChange = prevPathname !== location.pathname;

    if (location.hash) {
      const targetId = location.hash.slice(1);
      if (isPathnameChange) {
        scrollToTop({ immediate: true, force: true });
      }

      let attempts = 0;
      const maxAttempts = 24;

      const tryScrollToHash = () => {
        const el = document.getElementById(targetId);
        if (el) {
          scrollToTarget(el, { force: true });
          pendingHashRafRef.current = null;
          return;
        }
        attempts += 1;
        if (attempts < maxAttempts) {
          pendingHashRafRef.current = window.requestAnimationFrame(tryScrollToHash);
        } else {
          pendingHashRafRef.current = null;
        }
      };

      pendingHashRafRef.current = window.requestAnimationFrame(tryScrollToHash);
      return () => {
        if (pendingHashRafRef.current !== null) {
          window.cancelAnimationFrame(pendingHashRafRef.current);
          pendingHashRafRef.current = null;
        }
      };
    }

    if (isPathnameChange) {
      scrollToTop({ immediate: true, force: true });
    }
  }, [location.pathname, location.hash, scrollToTarget, scrollToTop]);

  const contextValue = useMemo<SmoothScrollContextValue>(
    () => ({
      getLenis: () => lenisRef.current,
      scrollToTarget,
      scrollToTop,
      lockScroll: applyBodyLock,
      unlockScroll: releaseBodyLock,
    }),
    [applyBodyLock, releaseBodyLock, scrollToTarget, scrollToTop]
  );

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function useScrollLock(isLocked: boolean) {
  const { lockScroll, unlockScroll } = useSmoothScroll();

  useEffect(() => {
    if (!isLocked) return;
    lockScroll();
    return () => {
      unlockScroll();
    };
  }, [isLocked, lockScroll, unlockScroll]);
}
