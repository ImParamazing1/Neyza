import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useScrollLock } from '../providers/SmoothScrollProvider';
import './HeroBrandFilm.css';

export const BRAND_FILM_URL = 'https://media.neyza.xyz/neyza-brand-film-v1.mp4';
export const BRAND_FILM_POSTER_URL = '/assets/neyza-film-poster.webp';
const BRAND_FILM_DURATION_FALLBACK_S = 46;

const STAGE_B_DELAY_MS = 180;
const SLOW_TEXT_DELAY_MS = 2500;
const LOADER_EXIT_MS = 150;
const BUFFER_DEBOUNCE_MS = 280;
const LOAD_TIMEOUT_MS = 16000;
const CONTROLS_AUTO_HIDE_MS = 2500;
const ZOOM_IN_DURATION_MS = 480;
const ZOOM_OUT_DURATION_MS = 420;

type PlayerState =
  | 'idle'
  | 'loading'
  | 'ready'
  | 'playing'
  | 'paused'
  | 'buffering'
  | 'ended'
  | 'error';

type VideoWithFrameCallback = HTMLVideoElement & {
  requestVideoFrameCallback?: (
    callback: (now: number, metadata: unknown) => void
  ) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

type DocumentWithWebkit = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

type ElementWithWebkitFullscreen = HTMLDivElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

type VideoWithWebkitFullscreen = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitDisplayingFullscreen?: boolean;
};

function formatTime(seconds: number): string {
  const safe = Number.isFinite(seconds) && seconds >= 0 ? Math.floor(seconds) : 0;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getPrefersSaveData(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return Boolean(nav.connection?.saveData);
}

/**
 * Editorial homepage brand film player for neyza. ("Hide the logo.")
 * Features "The Selection" bespoke vector/brushed-steel loading animation anchored
 * precisely to the opening frame poster, seamlessly handing off to the real 16:9 MP4.
 */
export default function HeroBrandFilm() {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [playerState, setPlayerState] = useState<PlayerState>('idle');
  const [hasFirstFrame, setHasFirstFrame] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [isLoaderExiting, setIsLoaderExiting] = useState(false);
  const [showSlowNotice, setShowSlowNotice] = useState(false);
  const [showBufferIris, setShowBufferIris] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(BRAND_FILM_DURATION_FALLBACK_S);
  const [shouldPreload, setShouldPreload] = useState(false);
  const [needsManualStart, setNeedsManualStart] = useState(
    () => getPrefersReducedMotion() || getPrefersSaveData()
  );
  const [hasSoundCompleted, setHasSoundCompleted] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [isCinemaZoomed, setIsCinemaZoomed] = useState(false);
  const [showCinemaControls, setShowCinemaControls] = useState(true);
  const [isControlBarEngaged, setIsControlBarEngaged] = useState(false);

  const hasFirstFrameRef = useRef(false);
  const showLoaderRef = useRef(false);
  const userPausedRef = useRef(false);
  const intentionalSoundRef = useRef(false);
  const isInViewportRef = useRef(false);
  const shouldAutoPlayRef = useRef(false);
  const reducedMotionRef = useRef(getPrefersReducedMotion());
  const saveDataRef = useRef(getPrefersSaveData());
  const isScrubbingRef = useRef(false);
  const durationRef = useRef(BRAND_FILM_DURATION_FALLBACK_S);
  const isCinemaZoomedRef = useRef(false);
  const isControlBarEngagedRef = useRef(false);
  const isPlayingRef = useRef(false);
  const hasSoundCompletedRef = useRef(false);
  const hideControlsTimerRef = useRef<number | null>(null);
  const flipRectRef = useRef<DOMRect | null>(null);
  const flipAnimationRef = useRef<Animation | null>(null);

  useScrollLock(isCinemaZoomed);

  const stageBTimerRef = useRef<number | null>(null);
  const slowNoticeTimerRef = useRef<number | null>(null);
  const loaderExitTimerRef = useRef<number | null>(null);
  const bufferTimerRef = useRef<number | null>(null);
  const loadTimeoutRef = useRef<number | null>(null);
  const progressRafRef = useRef<number | null>(null);
  const frameCallbackRef = useRef<{ type: 'rvfc' | 'raf'; id: number } | null>(null);

  const clearTimer = (ref: React.MutableRefObject<number | null>) => {
    if (ref.current !== null) {
      window.clearTimeout(ref.current);
      ref.current = null;
    }
  };

  const cancelFrameWait = useCallback(() => {
    const pending = frameCallbackRef.current;
    const video = videoRef.current as VideoWithFrameCallback | null;
    if (!pending) return;
    if (pending.type === 'rvfc' && video?.cancelVideoFrameCallback) {
      try {
        video.cancelVideoFrameCallback(pending.id);
      } catch {
        // Ignore stale callback handle
      }
    } else if (pending.type === 'raf') {
      window.cancelAnimationFrame(pending.id);
    }
    frameCallbackRef.current = null;
  }, []);

  const revealFirstFrame = useCallback(() => {
    if (hasFirstFrameRef.current) return;
    hasFirstFrameRef.current = true;
    clearTimer(stageBTimerRef);
    clearTimer(slowNoticeTimerRef);
    clearTimer(loadTimeoutRef);
    setShowSlowNotice(false);
    setHasFirstFrame(true);

    if (showLoaderRef.current) {
      setIsLoaderExiting(true);
      clearTimer(loaderExitTimerRef);
      loaderExitTimerRef.current = window.setTimeout(() => {
        showLoaderRef.current = false;
        setShowLoader(false);
        setIsLoaderExiting(false);
      }, LOADER_EXIT_MS);
    }
  }, []);

  const waitForCompositedFrame = useCallback(() => {
    const video = videoRef.current as VideoWithFrameCallback | null;
    if (!video || hasFirstFrameRef.current) return;

    cancelFrameWait();

    if (typeof video.requestVideoFrameCallback === 'function') {
      const handle = video.requestVideoFrameCallback(() => {
        frameCallbackRef.current = null;
        revealFirstFrame();
      });
      frameCallbackRef.current = { type: 'rvfc', id: handle };
      return;
    }

    const rafId = window.requestAnimationFrame(() => {
      frameCallbackRef.current = null;
      if (video.readyState >= 2) {
        revealFirstFrame();
      }
    });
    frameCallbackRef.current = { type: 'raf', id: rafId };
  }, [cancelFrameWait, revealFirstFrame]);

  const startOpeningLoadTimers = useCallback(() => {
    if (hasFirstFrameRef.current) return;
    if (stageBTimerRef.current === null && !showLoaderRef.current) {
      stageBTimerRef.current = window.setTimeout(() => {
        stageBTimerRef.current = null;
        if (!hasFirstFrameRef.current) {
          showLoaderRef.current = true;
          setShowLoader(true);
        }
      }, STAGE_B_DELAY_MS);
    }
    if (slowNoticeTimerRef.current === null) {
      slowNoticeTimerRef.current = window.setTimeout(() => {
        slowNoticeTimerRef.current = null;
        if (!hasFirstFrameRef.current) {
          setShowSlowNotice(true);
        }
      }, SLOW_TEXT_DELAY_MS);
    }
    if (loadTimeoutRef.current === null) {
      loadTimeoutRef.current = window.setTimeout(() => {
        loadTimeoutRef.current = null;
        if (!hasFirstFrameRef.current) {
          clearTimer(stageBTimerRef);
          clearTimer(slowNoticeTimerRef);
          showLoaderRef.current = false;
          setShowLoader(false);
          setShowSlowNotice(false);
          setPlayerState('error');
        }
      }, LOAD_TIMEOUT_MS);
    }
  }, []);

  const attemptPlay = useCallback(
    async ({ fromUserGesture = false }: { fromUserGesture?: boolean } = {}) => {
      const video = videoRef.current;
      if (!video) return;

      if (!fromUserGesture) {
        if (userPausedRef.current || reducedMotionRef.current || saveDataRef.current) return;
      }

      try {
        setAutoplayBlocked(false);
        setNeedsManualStart(false);
        if (!hasFirstFrameRef.current) {
          setPlayerState('loading');
          startOpeningLoadTimers();
        }
        await video.play();
      } catch (err) {
        const errorName = err instanceof DOMException ? err.name : '';
        if (errorName === 'AbortError') return;
        // Autoplay policy blocked playback — keep clean poster and offer Play film
        clearTimer(stageBTimerRef);
        clearTimer(slowNoticeTimerRef);
        clearTimer(loadTimeoutRef);
        showLoaderRef.current = false;
        setShowLoader(false);
        setShowSlowNotice(false);
        setAutoplayBlocked(true);
        setPlayerState('paused');
      }
    },
    [startOpeningLoadTimers]
  );

  // Sync reduced-motion preference dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      reducedMotionRef.current = mq.matches;
      if (mq.matches) {
        setNeedsManualStart(true);
        if (!userPausedRef.current && !intentionalSoundRef.current) {
          videoRef.current?.pause();
        }
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Attach native HTMLMediaElement listeners (React Strict Mode safe)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
        setDuration(video.duration);
      }
    };

    const handleLoadedData = () => {
      if (!hasFirstFrameRef.current) {
        setPlayerState((prev) => (prev === 'playing' ? prev : 'ready'));
        if (video.readyState >= 2) {
          waitForCompositedFrame();
        }
      }
    };

    const handleCanPlay = () => {
      clearTimer(bufferTimerRef);
      setShowBufferIris(false);
      if (!hasFirstFrameRef.current) {
        setPlayerState((prev) => (prev === 'playing' ? prev : 'ready'));
        // Cached or fast connections bypass loader entirely
        if (video.paused && !shouldAutoPlayRef.current && video.readyState >= 2) {
          // Wait for actual playing frame when autoplaying, or reveal immediately if paused cleanly
          waitForCompositedFrame();
        }
      }
    };

    const handlePlaying = () => {
      clearTimer(bufferTimerRef);
      setShowBufferIris(false);
      setHasSoundCompleted(false);
      setAutoplayBlocked(false);
      setPlayerState('playing');
      waitForCompositedFrame();
    };

    const handleWaiting = () => {
      if (!hasFirstFrameRef.current) {
        setPlayerState('loading');
        startOpeningLoadTimers();
        return;
      }
      setPlayerState('buffering');
      if (bufferTimerRef.current === null) {
        bufferTimerRef.current = window.setTimeout(() => {
          bufferTimerRef.current = null;
          setShowBufferIris(true);
        }, BUFFER_DEBOUNCE_MS);
      }
    };

    const handleStalled = () => {
      if (!hasFirstFrameRef.current && shouldAutoPlayRef.current) {
        startOpeningLoadTimers();
      }
    };

    const handlePause = () => {
      clearTimer(bufferTimerRef);
      setShowBufferIris(false);
      setPlayerState((prev) => (prev === 'ended' || prev === 'error' ? prev : 'paused'));
    };

    const handleEnded = () => {
      clearTimer(bufferTimerRef);
      setShowBufferIris(false);
      if (!video.muted && intentionalSoundRef.current) {
        // Intentional sound-on viewing holds the final wordmark and offers Replay
        setHasSoundCompleted(true);
        setPlayerState('ended');
        setCurrentTime(Number.isFinite(video.duration) ? video.duration : durationRef.current);
        return;
      }
      // Muted ambient autoplay smoothly loops back to opening
      setHasSoundCompleted(false);
      video.currentTime = 0;
      if (isInViewportRef.current && !userPausedRef.current && !reducedMotionRef.current && !saveDataRef.current) {
        video.play().catch(() => {
          setPlayerState('ended');
        });
      } else {
        setPlayerState('ended');
      }
    };

    const handleError = () => {
      clearTimer(stageBTimerRef);
      clearTimer(slowNoticeTimerRef);
      clearTimer(bufferTimerRef);
      clearTimer(loadTimeoutRef);
      showLoaderRef.current = false;
      setShowLoader(false);
      setShowSlowNotice(false);
      setShowBufferIris(false);
      setPlayerState('error');
    };

    const handleTimeUpdate = () => {
      if (!isScrubbingRef.current) {
        setCurrentTime(video.currentTime);
      }
    };

    const handleVolumeChange = () => {
      setIsMuted(video.muted);
    };

    const handleWebkitEndFullscreen = () => {
      setIsFullscreen(false);
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('playing', handlePlaying);
    video.addEventListener('waiting', handleWaiting);
    video.addEventListener('stalled', handleStalled);
    video.addEventListener('pause', handlePause);
    video.addEventListener('ended', handleEnded);
    video.addEventListener('error', handleError);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('volumechange', handleVolumeChange);
    video.addEventListener('webkitendfullscreen', handleWebkitEndFullscreen);

    // If video already cached before listeners attached
    if (video.readyState >= 2) {
      waitForCompositedFrame();
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('playing', handlePlaying);
      video.removeEventListener('waiting', handleWaiting);
      video.removeEventListener('stalled', handleStalled);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('error', handleError);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('volumechange', handleVolumeChange);
      video.removeEventListener('webkitendfullscreen', handleWebkitEndFullscreen);
      cancelFrameWait();
      clearTimer(stageBTimerRef);
      clearTimer(slowNoticeTimerRef);
      clearTimer(loaderExitTimerRef);
      clearTimer(bufferTimerRef);
      clearTimer(loadTimeoutRef);
    };
  }, [cancelFrameWait, startOpeningLoadTimers, waitForCompositedFrame]);

  // Smooth 60fps progress line updates while actively playing
  useEffect(() => {
    if (playerState !== 'playing') {
      if (progressRafRef.current !== null) {
        window.cancelAnimationFrame(progressRafRef.current);
        progressRafRef.current = null;
      }
      return;
    }

    const tick = () => {
      const video = videoRef.current;
      if (video && !isScrubbingRef.current) {
        setCurrentTime(video.currentTime);
      }
      progressRafRef.current = window.requestAnimationFrame(tick);
    };
    progressRafRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (progressRafRef.current !== null) {
        window.cancelAnimationFrame(progressRafRef.current);
        progressRafRef.current = null;
      }
    };
  }, [playerState]);

  // IntersectionObservers: pre-warm streaming near viewport & auto-play/pause at 35% visibility
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell || typeof IntersectionObserver === 'undefined') {
      if (!reducedMotionRef.current && !saveDataRef.current) {
        setShouldPreload(true);
        shouldAutoPlayRef.current = true;
        isInViewportRef.current = true;
        attemptPlay();
      }
      return;
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !reducedMotionRef.current && !saveDataRef.current) {
            setShouldPreload(true);
          }
        }
      },
      { rootMargin: '600px 0px', threshold: 0 }
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const ratio = entry.intersectionRatio;
          if (ratio >= 0.35) {
            isInViewportRef.current = true;
            if (!reducedMotionRef.current && !saveDataRef.current) {
              setShouldPreload(true);
              shouldAutoPlayRef.current = true;
              const video = videoRef.current;
              const soundDone = !video?.muted && intentionalSoundRef.current && video?.ended;
              if (video && video.paused && !userPausedRef.current && !soundDone && !document.hidden) {
                attemptPlay();
              }
            }
          } else if (ratio === 0 || !entry.isIntersecting) {
            isInViewportRef.current = false;
            const video = videoRef.current;
            if (video && !video.paused) {
              video.pause();
            }
          }
        }
      },
      { threshold: [0, 0.35] }
    );

    preloadObserver.observe(shell);
    visibilityObserver.observe(shell);

    return () => {
      preloadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [attemptPlay]);

  // Pause on background tab, resume on foreground if visible & not manually paused
  useEffect(() => {
    const handleVisibilityChange = () => {
      const video = videoRef.current;
      if (!video) return;
      if (document.hidden) {
        if (!video.paused) {
          video.pause();
        }
      } else if (
        isInViewportRef.current &&
        !userPausedRef.current &&
        !reducedMotionRef.current &&
        !saveDataRef.current &&
        !hasSoundCompleted
      ) {
        attemptPlay();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [attemptPlay, hasSoundCompleted]);

  // Fullscreen sync across standard + WebKit
  useEffect(() => {
    const handleFsChange = () => {
      const doc = document as DocumentWithWebkit;
      const fsEl = doc.fullscreenElement || doc.webkitFullscreenElement || null;
      setIsFullscreen(Boolean(fsEl && (fsEl === frameRef.current || fsEl === videoRef.current)));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    document.addEventListener('webkitfullscreenchange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.removeEventListener('webkitfullscreenchange', handleFsChange);
    };
  }, []);

  const scheduleHideControls = useCallback(() => {
    clearTimer(hideControlsTimerRef);
    if (
      !isCinemaZoomedRef.current ||
      !isPlayingRef.current ||
      hasSoundCompletedRef.current ||
      isControlBarEngagedRef.current ||
      isScrubbingRef.current
    ) {
      return;
    }
    hideControlsTimerRef.current = window.setTimeout(() => {
      hideControlsTimerRef.current = null;
      if (
        isCinemaZoomedRef.current &&
        isPlayingRef.current &&
        !hasSoundCompletedRef.current &&
        !isControlBarEngagedRef.current &&
        !isScrubbingRef.current
      ) {
        setShowCinemaControls(false);
      }
    }, CONTROLS_AUTO_HIDE_MS);
  }, []);

  const revealCinemaControls = useCallback(() => {
    setShowCinemaControls(true);
    scheduleHideControls();
  }, [scheduleHideControls]);

  const enterCinemaZoom = useCallback(() => {
    const frame = frameRef.current;
    if (isCinemaZoomedRef.current || !frame) return;
    flipRectRef.current = frame.getBoundingClientRect();
    isCinemaZoomedRef.current = true;
    isControlBarEngagedRef.current = false;
    setIsControlBarEngaged(false);
    setShowCinemaControls(true);
    setIsCinemaZoomed(true);
  }, []);

  const exitCinemaZoom = useCallback((e?: React.MouseEvent | Event) => {
    e?.stopPropagation?.();
    clearTimer(hideControlsTimerRef);
    isControlBarEngagedRef.current = false;
    setIsControlBarEngaged(false);
    setShowCinemaControls(true);

    // Exit native fullscreen if active so Exit always works regardless of how zoom was entered
    const doc = document as DocumentWithWebkit;
    if (doc.fullscreenElement || doc.webkitFullscreenElement) {
      try {
        if (doc.exitFullscreen) {
          doc.exitFullscreen().catch(() => {});
        } else if (doc.webkitExitFullscreen) {
          doc.webkitExitFullscreen();
        }
      } catch {
        // Ignore fullscreen exit rejection
      }
    }

    const frame = frameRef.current;
    if (frame && isCinemaZoomedRef.current) {
      flipRectRef.current = frame.getBoundingClientRect();
    } else {
      flipRectRef.current = null;
    }

    flipAnimationRef.current?.cancel();
    flipAnimationRef.current = null;
    isCinemaZoomedRef.current = false;
    setIsCinemaZoomed(false);
  }, []);

  // FLIP animation keeping the exact same <video> element playing seamlessly
  useLayoutEffect(() => {
    const frame = frameRef.current;
    const before = flipRectRef.current;
    if (!frame || !before) return;
    flipRectRef.current = null;

    if (reducedMotionRef.current || typeof frame.animate !== 'function') return;

    const after = frame.getBoundingClientRect();
    if (!after.width || !after.height) return;

    const dx = before.left - after.left;
    const dy = before.top - after.top;
    const sx = before.width / after.width;
    const sy = before.height / after.height;

    if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01) {
      return;
    }

    flipAnimationRef.current?.cancel();
    const isMobile = window.innerWidth < 640;
    const inlineRadius = isMobile ? '8px' : '12px';

    try {
      const anim = frame.animate(
        [
          {
            transformOrigin: 'top left',
            transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`,
            borderRadius: isCinemaZoomed ? inlineRadius : '0px',
          },
          {
            transformOrigin: 'top left',
            transform: 'translate3d(0, 0, 0) scale(1, 1)',
            borderRadius: isCinemaZoomed ? '0px' : inlineRadius,
          },
        ],
        {
          duration: isCinemaZoomed ? ZOOM_IN_DURATION_MS : ZOOM_OUT_DURATION_MS,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }
      );

      flipAnimationRef.current = anim;
      anim.onfinish = () => {
        if (flipAnimationRef.current === anim) {
          flipAnimationRef.current = null;
        }
      };
      anim.oncancel = () => {
        if (flipAnimationRef.current === anim) {
          flipAnimationRef.current = null;
        }
      };
    } catch {
      flipAnimationRef.current = null;
    }
  }, [isCinemaZoomed]);

  // Keep refs synchronized for auto-hide timer logic
  const isPlayingNow = playerState === 'playing' || playerState === 'buffering';
  isPlayingRef.current = isPlayingNow;
  hasSoundCompletedRef.current = hasSoundCompleted;

  // Manage 2.5s auto-hide based on playback state and control bar engagement
  useEffect(() => {
    if (!isCinemaZoomed) {
      clearTimer(hideControlsTimerRef);
      setShowCinemaControls(true);
      return;
    }

    if (!isPlayingNow || hasSoundCompleted || isControlBarEngaged) {
      clearTimer(hideControlsTimerRef);
      setShowCinemaControls(true);
      return;
    }

    scheduleHideControls();
  }, [isCinemaZoomed, isPlayingNow, hasSoundCompleted, isControlBarEngaged, scheduleHideControls]);

  // Any scroll, pointer move, touch, or key reveals controls; Escape closes zoom
  useEffect(() => {
    if (!isCinemaZoomed) return;

    const handleActivity = () => {
      revealCinemaControls();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        exitCinemaZoom(e);
        return;
      }
      revealCinemaControls();
    };

    window.addEventListener('wheel', handleActivity, { passive: true, capture: true });
    window.addEventListener('touchstart', handleActivity, { passive: true, capture: true });
    window.addEventListener('pointermove', handleActivity, { passive: true });
    window.addEventListener('mousemove', handleActivity, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('wheel', handleActivity, { capture: true });
      window.removeEventListener('touchstart', handleActivity, { capture: true });
      window.removeEventListener('pointermove', handleActivity);
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [exitCinemaZoom, isCinemaZoomed, revealCinemaControls]);

  // Clean up any running FLIP animation and control timer on unmount
  useEffect(() => {
    return () => {
      clearTimer(hideControlsTimerRef);
      flipAnimationRef.current?.cancel();
      flipAnimationRef.current = null;
    };
  }, []);

  const handleWatchWithSound = () => {
    const video = videoRef.current;
    if (!video) return;

    setShouldPreload(true);
    shouldAutoPlayRef.current = true;
    userPausedRef.current = false;
    intentionalSoundRef.current = true;
    setHasSoundCompleted(false);
    setNeedsManualStart(false);
    setAutoplayBlocked(false);

    if (playerState === 'error') {
      video.load();
    }

    video.currentTime = 0;
    video.muted = false;
    setIsMuted(false);
    setCurrentTime(0);

    enterCinemaZoom();
    attemptPlay({ fromUserGesture: true });
  };

  const handleTogglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (playerState === 'error') {
      handleRetry();
      return;
    }

    if (video.paused || video.ended) {
      setShouldPreload(true);
      shouldAutoPlayRef.current = true;
      userPausedRef.current = false;
      setNeedsManualStart(false);
      setAutoplayBlocked(false);
      if (video.ended || hasSoundCompleted) {
        setHasSoundCompleted(false);
        video.currentTime = 0;
        setCurrentTime(0);
      }
      enterCinemaZoom();
      attemptPlay({ fromUserGesture: true });
    } else {
      userPausedRef.current = true;
      video.pause();
      if (isCinemaZoomedRef.current) {
        setShowCinemaControls(true);
      }
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      intentionalSoundRef.current = true;
      setHasSoundCompleted(false);
    }
  };

  const handleToggleFullscreen = async () => {
    const doc = document as DocumentWithWebkit;
    const frame = frameRef.current as ElementWithWebkitFullscreen | null;
    const video = videoRef.current as VideoWithWebkitFullscreen | null;

    if (doc.fullscreenElement || doc.webkitFullscreenElement) {
      try {
        if (doc.exitFullscreen) {
          await doc.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      } catch {
        // Ignore fullscreen exit rejection
      }
      return;
    }

    try {
      if (frame?.requestFullscreen) {
        await frame.requestFullscreen();
      } else if (frame?.webkitRequestFullscreen) {
        await frame.webkitRequestFullscreen();
      } else if (video?.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    } catch {
      // Fallback for iOS Safari when container fullscreen is disallowed
      if (video?.webkitEnterFullscreen) {
        try {
          video.webkitEnterFullscreen();
        } catch {
          // Ignore unsupported fullscreen error
        }
      }
    }
  };

  const handleRetry = () => {
    const video = videoRef.current;
    if (!video) return;
    hasFirstFrameRef.current = false;
    setHasFirstFrame(false);
    setPlayerState('loading');
    setShouldPreload(true);
    shouldAutoPlayRef.current = true;
    userPausedRef.current = false;
    setAutoplayBlocked(false);
    setNeedsManualStart(false);
    video.load();
    startOpeningLoadTimers();
    attemptPlay({ fromUserGesture: true });
  };

  const seekToClientX = (clientX: number, trackEl: HTMLDivElement) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const rect = trackEl.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const nextTime = ratio * duration;
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
    if (hasSoundCompleted && ratio < 0.99) {
      setHasSoundCompleted(false);
    }
  };

  const handleProgressPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isScrubbingRef.current = true;
    clearTimer(hideControlsTimerRef);
    setShowCinemaControls(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    seekToClientX(e.clientX, e.currentTarget);
  };

  const handleProgressPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    seekToClientX(e.clientX, e.currentTarget);
  };

  const handleProgressPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    isScrubbingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore already released capture
    }
    scheduleHideControls();
  };

  const handleProgressKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const step = 5;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(duration, video.currentTime + step);
      video.currentTime = next;
      setCurrentTime(next);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = Math.max(0, video.currentTime - step);
      video.currentTime = next;
      setCurrentTime(next);
      if (hasSoundCompleted) setHasSoundCompleted(false);
    } else if (e.key === 'Home') {
      e.preventDefault();
      video.currentTime = 0;
      setCurrentTime(0);
      if (hasSoundCompleted) setHasSoundCompleted(false);
    } else if (e.key === 'End') {
      e.preventDefault();
      video.currentTime = duration;
      setCurrentTime(duration);
    }
  };

  const isPlaying = playerState === 'playing' || playerState === 'buffering';
  const progressPct = duration > 0 ? Math.max(0, Math.min(100, (currentTime / duration) * 100)) : 0;
  const showManualPlayOverlay =
    !isPlaying &&
    !showLoader &&
    !hasSoundCompleted &&
    (autoplayBlocked || needsManualStart || playerState === 'error');

  return (
    <section
      ref={shellRef}
      aria-label="neyza. brand film — Hide the logo."
      className="neyza-film-shell mt-8 sm:mt-11 lg:mt-14"
    >
      <div className="neyza-container">
        {/* Accessible film description for screen readers */}
        <p id="neyza-brand-film-description" className="sr-only">
          A 46-second commercial for neyza. titled Hide the logo. Opening with the lowercase
          neyza. wordmark and electric-blue dot, a cursor moves through a precision brushed-steel
          iris and showcases digital work including Propify, Pro Fitness Gym, VI by neyza., and
          BLYMO before returning to the final neyza. wordmark.
        </p>

        {/* Reserved 16:9 slot preventing layout shift while the video zooms */}
        <div className="neyza-film-slot">
          <div
            ref={frameRef}
            className={`neyza-film-frame dark:border-[#292929] ${
              isCinemaZoomed ? 'is-cinema-zoomed' : ''
            } ${isCinemaZoomed && !showCinemaControls ? 'is-controls-hidden' : ''}`}
            aria-describedby="neyza-brand-film-description"
          >
            <video
              ref={videoRef}
              src={BRAND_FILM_URL}
              poster={posterFailed ? undefined : BRAND_FILM_POSTER_URL}
              muted
              playsInline
              preload={shouldPreload ? 'auto' : 'none'}
              aria-label="neyza. brand film — Hide the logo."
              className="neyza-film-video"
              onClick={() => {
                if (isCinemaZoomedRef.current && !showCinemaControls) {
                  revealCinemaControls();
                  return;
                }
                if (isCinemaZoomedRef.current) {
                  revealCinemaControls();
                }
                handleTogglePlayPause();
              }}
            />

            {/* Stage A: Exact first-frame poster overlay for zero-jump handoff */}
            <div
              aria-hidden="true"
              className={`neyza-film-poster-layer ${hasFirstFrame ? 'is-hidden' : ''}`}
            >
              {!posterFailed ? (
                <img
                  src={BRAND_FILM_POSTER_URL}
                  alt=""
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  draggable={false}
                  onError={() => setPosterFailed(true)}
                  className="neyza-film-poster-img"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#F7F7FA]">
                  <span className="font-display font-bold tracking-[-0.055em] text-[#070709] text-[clamp(2.5rem,7vw,5.5rem)] leading-none">
                    neyza
                    <span className="inline-block w-[0.16em] h-[0.16em] ml-[0.04em] rounded-full bg-[#3047FF] align-baseline" />
                  </span>
                </div>
              )}
            </div>

            {/* Stage B & C: "The Selection" vector rectangle + brushed-steel iris */}
            {showLoader && (
              <div
                aria-hidden="true"
                className={`neyza-film-loader ${isLoaderExiting ? 'is-exiting' : ''}`}
              >
                <div className="neyza-selection-box">
                  <svg
                    className="neyza-selection-svg"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                  >
                    {/* Path starts at the right edge of the wordmark and traces leftwards */}
                    <path
                      d="M 100 0 L 0 0 L 0 100 L 100 100 Z"
                      pathLength={100}
                      className="neyza-selection-rect"
                    />
                  </svg>
                  <span className="neyza-selection-handle neyza-selection-handle--tr" />
                  <span className="neyza-selection-handle neyza-selection-handle--br" />
                  <span className="neyza-selection-handle neyza-selection-handle--tl" />
                  <span className="neyza-selection-handle neyza-selection-handle--bl" />
                </div>

                <div className="neyza-steel-iris-wrap">
                  <div className="neyza-steel-iris" />
                </div>
              </div>
            )}

            {/* Mid-playback buffering indicator (subtle corner iris only) */}
            {showBufferIris && hasFirstFrame && (
              <div aria-hidden="true" className="neyza-buffer-iris">
                <div className="neyza-steel-iris" />
              </div>
            )}

            {/* Minimal unobtrusive bottom-anchored action only when playback requires gesture or retry */}
            {showManualPlayOverlay && (
              <div className="pointer-events-none absolute inset-x-0 bottom-3 sm:bottom-5 z-[5] flex justify-center px-3">
                <button
                  type="button"
                  onClick={playerState === 'error' ? handleRetry : handleWatchWithSound}
                  className="pointer-events-auto inline-flex min-h-[44px] items-center gap-2 rounded-[6px] bg-[#070709] hover:bg-[#3047FF] text-[#FFFFFF] px-5 text-[13.5px] font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] focus-visible:ring-offset-2"
                >
                  {playerState === 'error' ? (
                    <>
                      <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Retry and play</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 shrink-0 fill-current" aria-hidden="true" />
                      <span>Play film</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Minimal floating control strip shown only during full-viewport cinema zoom */}
            {isCinemaZoomed && (
              <div
                className={`neyza-cinema-bar ${
                  showCinemaControls ? 'is-visible' : 'is-hidden'
                }`}
                onPointerEnter={() => {
                  isControlBarEngagedRef.current = true;
                  setIsControlBarEngaged(true);
                }}
                onPointerLeave={() => {
                  isControlBarEngagedRef.current = false;
                  setIsControlBarEngaged(false);
                }}
                onFocusCapture={() => {
                  isControlBarEngagedRef.current = true;
                  setIsControlBarEngaged(true);
                }}
                onBlurCapture={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    isControlBarEngagedRef.current = false;
                    setIsControlBarEngaged(false);
                  }
                }}
              >
                <div
                  role="slider"
                  tabIndex={showCinemaControls ? 0 : -1}
                  aria-label="Film playback progress"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration)}
                  aria-valuenow={Math.round(currentTime)}
                  aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
                  onPointerDown={handleProgressPointerDown}
                  onPointerMove={handleProgressPointerMove}
                  onPointerUp={handleProgressPointerUp}
                  onPointerCancel={handleProgressPointerUp}
                  onKeyDown={handleProgressKeyDown}
                  className="neyza-film-progress-hit"
                >
                  <div className="neyza-film-progress-track">
                    <div
                      className="neyza-film-progress-fill"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
                    <span className="font-display text-[15px] sm:text-[16px] font-semibold tracking-[-0.025em] text-[#070709] whitespace-nowrap">
                      Hide the logo
                      <span
                        aria-hidden="true"
                        className="inline-block w-[0.22em] h-[0.22em] ml-[0.06em] rounded-full bg-[#244BFF] align-baseline"
                      />
                    </span>
                    <span className="hidden sm:inline text-[12.5px] text-[#626262] whitespace-nowrap">
                      Esc or Exit to close
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {hasSoundCompleted ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleWatchWithSound();
                        }}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[6px] bg-[#070709] hover:bg-[#3047FF] text-[#FFFFFF] px-4 text-[13px] font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] whitespace-nowrap"
                      >
                        <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Replay</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTogglePlayPause();
                        }}
                        aria-label={isPlaying ? 'Pause brand film' : 'Play brand film'}
                        aria-pressed={isPlaying}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[6px] border border-[#070709]/15 bg-[#FFFFFF] hover:border-[#070709] px-3 text-[13px] font-medium text-[#070709] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF]"
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                        )}
                        <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleMute();
                      }}
                      aria-label={isMuted ? 'Turn sound on' : 'Turn sound off'}
                      aria-pressed={!isMuted}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[6px] border border-[#070709]/15 bg-[#FFFFFF] hover:border-[#070709] px-3 text-[13px] font-medium text-[#070709] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF]"
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span className="hidden sm:inline">{isMuted ? 'Sound off' : 'Sound on'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={exitCinemaZoom}
                      aria-label="Exit full screen"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[6px] bg-[#070709] hover:bg-[#3047FF] text-[#FFFFFF] px-3.5 text-[13px] font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF]"
                    >
                      <Minimize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Exit</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Thin 2px accessible playback progress line beneath the frame */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Film playback progress"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
          onPointerDown={handleProgressPointerDown}
          onPointerMove={handleProgressPointerMove}
          onPointerUp={handleProgressPointerUp}
          onPointerCancel={handleProgressPointerUp}
          onKeyDown={handleProgressKeyDown}
          className="neyza-film-progress-hit"
        >
          <div className="neyza-film-progress-track">
            <div
              className="neyza-film-progress-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Restrained Editorial Control Row */}
        <div className="mt-2 sm:mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 min-w-0">
            <span className="font-display text-[17px] sm:text-[18px] font-semibold tracking-[-0.025em] text-[#101010] dark:text-[#FFFFFF] whitespace-nowrap">
              Hide the logo
              <span
                aria-hidden="true"
                className="inline-block w-[0.22em] h-[0.22em] ml-[0.06em] rounded-full bg-[#244BFF] align-baseline"
              />
              <span className="sr-only">.</span>
            </span>
            <span className="font-mono text-[12px] tracking-[0.04em] text-[#626262] dark:text-[#A6A6A6] tabular-nums whitespace-nowrap">
              Brand film — 00:46
            </span>
            {showSlowNotice && !hasFirstFrame && playerState !== 'error' && (
              <span
                role="status"
                aria-live="polite"
                className="text-[12.5px] text-[#626262] dark:text-[#A6A6A6] whitespace-nowrap"
              >
                Preparing film
              </span>
            )}
            {playerState === 'error' && (
              <span
                role="alert"
                className="text-[12.5px] text-[#626262] dark:text-[#A6A6A6]"
              >
                Playback unavailable — retry to play
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {hasSoundCompleted ? (
              <button
                type="button"
                onClick={handleWatchWithSound}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] bg-[#070709] hover:bg-[#3047FF] text-[#FFFFFF] px-4 sm:px-5 text-[13.5px] font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-2 whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Replay</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleWatchWithSound}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] bg-[#070709] hover:bg-[#3047FF] text-[#FFFFFF] px-4 sm:px-5 text-[13.5px] font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-2 whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Watch with sound</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleTogglePlayPause}
              aria-label={isPlaying ? 'Pause brand film' : 'Play brand film'}
              aria-pressed={isPlaying}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[6px] border border-[#DEDEDE] dark:border-[#292929] hover:border-[#101010] dark:hover:border-[#FFFFFF] px-3 text-[13px] font-medium text-[#101010] dark:text-[#FFFFFF] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-2"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden md:inline">{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Turn sound on' : 'Turn sound off'}
              aria-pressed={!isMuted}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[6px] border border-[#DEDEDE] dark:border-[#292929] hover:border-[#101010] dark:hover:border-[#FFFFFF] px-3 text-[13px] font-medium text-[#101010] dark:text-[#FFFFFF] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-2"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden md:inline">{isMuted ? 'Sound off' : 'Sound on'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              aria-pressed={isFullscreen}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[6px] border border-[#DEDEDE] dark:border-[#292929] hover:border-[#101010] dark:hover:border-[#FFFFFF] px-3 text-[13px] font-medium text-[#101010] dark:text-[#FFFFFF] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] focus-visible:ring-offset-2"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden lg:inline">
                {isFullscreen ? 'Exit' : 'Fullscreen'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
