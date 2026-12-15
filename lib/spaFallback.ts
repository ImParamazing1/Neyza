export interface NavigationRequestLike {
  method?: string;
  pathname: string;
  acceptHeader?: string | null;
  secFetchDest?: string | null;
  secFetchMode?: string | null;
}

const STATIC_PREFIXES = ['/assets/', '/images/'];

/**
 * Returns true strictly for extensionless page-navigation requests (GET/HEAD)
 * that should fall back to index.html in a client-rendered SPA.
 * Never matches /api/* routes, static prefixes, file paths with extensions,
 * or non-document subresource fetches.
 */
export function isSpaNavigationRequest({
  method = 'GET',
  pathname,
  acceptHeader,
  secFetchDest,
  secFetchMode,
}: NavigationRequestLike): boolean {
  const upperMethod = method.toUpperCase();
  if (upperMethod !== 'GET' && upperMethod !== 'HEAD') {
    return false;
  }

  if (pathname === '/api' || pathname.startsWith('/api/')) {
    return false;
  }

  for (const prefix of STATIC_PREFIXES) {
    if (pathname.startsWith(prefix)) {
      return false;
    }
  }

  const lastSegment = pathname.split('/').pop() || '';
  if (lastSegment.includes('.')) {
    return false;
  }

  const dest = (secFetchDest || '').trim().toLowerCase();
  if (dest && dest !== 'document') {
    return false;
  }

  const mode = (secFetchMode || '').trim().toLowerCase();
  const accept = (acceptHeader || '').trim().toLowerCase();

  if (mode === 'navigate') {
    return true;
  }

  if (accept && !accept.includes('text/html') && !accept.includes('*/*')) {
    return false;
  }

  return true;
}
