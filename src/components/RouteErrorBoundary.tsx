import React from 'react';

const RELOAD_STORAGE_PREFIX = 'neyza_chunk_reload:';
const RELOAD_COOLDOWN_MS = 15_000;

export function isDynamicImportError(error: unknown): boolean {
  if (!error) return false;
  const message =
    error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  return /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|Loading chunk|ChunkLoadError/i.test(
    message
  );
}

function canAttemptReload(key: string): boolean {
  try {
    const raw = window.sessionStorage.getItem(`${RELOAD_STORAGE_PREFIX}${key}`);
    if (!raw) return true;
    const last = Number(raw);
    return !Number.isFinite(last) || Date.now() - last > RELOAD_COOLDOWN_MS;
  } catch {
    return false;
  }
}

function markReloadAttempted(key: string): void {
  try {
    window.sessionStorage.setItem(
      `${RELOAD_STORAGE_PREFIX}${key}`,
      String(Date.now())
    );
  } catch {
    // Ignore storage quota or restricted iframe errors
  }
}

function clearReloadAttempt(key: string): void {
  try {
    window.sessionStorage.removeItem(`${RELOAD_STORAGE_PREFIX}${key}`);
  } catch {
    // Ignore storage errors
  }
}

export function lazyWithRetry<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
  routeKey: string
): React.LazyExoticComponent<T> {
  return React.lazy(async () => {
    try {
      const mod = await factory();
      clearReloadAttempt(routeKey);
      return mod;
    } catch (firstError) {
      if (!isDynamicImportError(firstError)) {
        throw firstError;
      }

      // Brief retry in case of a transient dev-server or network blip
      await new Promise((resolve) => window.setTimeout(resolve, 300));

      try {
        const mod = await factory();
        clearReloadAttempt(routeKey);
        return mod;
      } catch (secondError) {
        if (
          typeof window !== 'undefined' &&
          isDynamicImportError(secondError) &&
          canAttemptReload(routeKey)
        ) {
          markReloadAttempted(routeKey);
          window.location.reload();
          // Keep Suspense pending while the browser reloads cleanly
          return new Promise<{ default: T }>(() => {});
        }
        throw secondError;
      }
    }
  });
}

interface RouteErrorBoundaryProps {
  resetKey: string;
  children: React.ReactNode;
}

interface RouteErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
}

export default class RouteErrorBoundary extends React.Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  declare props: RouteErrorBoundaryProps;
  state: RouteErrorBoundaryState;
  declare setState: (next: RouteErrorBoundaryState) => void;

  constructor(props: RouteErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, isChunkError: false };
  }

  static getDerivedStateFromError(error: unknown): RouteErrorBoundaryState {
    return {
      hasError: true,
      isChunkError: isDynamicImportError(error),
    };
  }

  componentDidUpdate(prevProps: RouteErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, isChunkError: false });
    }
  }

  handleReload = (): void => {
    window.location.reload();
  };

  handleGoHome = (): void => {
    window.location.assign('/');
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className="min-h-screen bg-[#FFFFFF] text-[#101010] flex items-center justify-center px-6 py-24">
        <div className="max-w-md w-full text-center">
          <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-[#244BFF] mb-4">
            {this.state.isChunkError ? 'Update available' : 'Page unavailable'}
          </p>
          <h1 className="font-display text-[32px] sm:text-[40px] font-semibold tracking-[-0.04em] leading-[1.05] text-[#101010]">
            {this.state.isChunkError
              ? 'This page needs a quick refresh.'
              : 'Something went wrong loading this page.'}
          </h1>
          <p className="mt-4 text-[15.5px] leading-[1.6] text-[#626262]">
            {this.state.isChunkError
              ? 'A newer version of the site may have loaded while this tab was open.'
              : 'Please refresh the page or return to the homepage.'}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex h-11 items-center justify-center rounded-[6px] bg-[#244BFF] hover:bg-[#173ADC] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Reload page
            </button>
            <button
              type="button"
              onClick={this.handleGoHome}
              className="inline-flex h-11 items-center justify-center rounded-[6px] border border-[#DEDEDE] hover:border-[#101010] px-6 text-sm font-semibold text-[#101010] transition-colors cursor-pointer"
            >
              Back to home
            </button>
          </div>
        </div>
      </main>
    );
  }
}
