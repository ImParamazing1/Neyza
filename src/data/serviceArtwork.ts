export type ServiceArtworkSlug =
  | 'website-development'
  | 'performance-marketing'
  | 'creative-content'
  | 'google-business-profile';

export interface ServiceArtworkConfig {
  slug: ServiceArtworkSlug;
  /** Target local path under /public/images/services/ */
  src: string;
  alt: string;
  /** Consistent container ratio across all four services */
  aspectRatio: '4/3';
  /** Preserve full sculptural framing once supplied artwork is active */
  fit: 'contain' | 'cover';
  /** Optional CSS object-position value (e.g. '50% 55%') */
  objectPosition?: string;
  /** Optional maximum hover scale (defaults to 1.025) */
  maxHoverZoom?: number;
  /** Neutral background used when fit is 'contain' */
  backdropClass: {
    light: string;
    dark: string;
  };
  /**
   * Set to true once the final handcrafted paper-sculpture asset is saved at `src`.
   * Kept false while assets are missing so the app renders a clean fallback with zero
   * broken image requests or silent substitution.
   */
  supplied: boolean;
}

export const SERVICE_ARTWORK: Record<ServiceArtworkSlug, ServiceArtworkConfig> = {
  'website-development': {
    slug: 'website-development',
    src: '/assets/aistudio/Web_Development_17275235.png',
    alt: 'Website Development — folded paper desktop and mobile interface connected by a cobalt-blue circle',
    aspectRatio: '4/3',
    fit: 'cover',
    objectPosition: '50% 50%',
    maxHoverZoom: 1.015,
    backdropClass: {
      light: 'bg-[#F5F5F3]',
      dark: 'bg-[#171717]',
    },
    supplied: true,
  },
  'performance-marketing': {
    slug: 'performance-marketing',
    src: '/assets/aistudio/Meta_ads_d2779b4b.png',
    alt: 'Meta Ads — cobalt-blue paper social advertisement card reaching three blue audience figures',
    aspectRatio: '4/3',
    fit: 'cover',
    objectPosition: '50% 55%',
    maxHoverZoom: 1.015,
    backdropClass: {
      light: 'bg-[#F5F5F3]',
      dark: 'bg-[#171717]',
    },
    supplied: true,
  },
  'creative-content': {
    slug: 'creative-content',
    src: '/assets/aistudio/Creative_Content_6a7082e8.png',
    alt: 'Creative Content — layered paper mountain print with blue sun and curling cobalt-blue film strip',
    aspectRatio: '4/3',
    fit: 'cover',
    objectPosition: '50% 50%',
    maxHoverZoom: 1.015,
    backdropClass: {
      light: 'bg-[#F5F5F3]',
      dark: 'bg-[#171717]',
    },
    supplied: true,
  },
  'google-business-profile': {
    slug: 'google-business-profile',
    src: '/assets/aistudio/GMB_235fc10f.png',
    alt: 'Google Business Profile — paper storefront with cobalt-blue location pin, awning, door, and route line',
    aspectRatio: '4/3',
    fit: 'cover',
    objectPosition: '50% 50%',
    maxHoverZoom: 1.015,
    backdropClass: {
      light: 'bg-[#F5F5F3]',
      dark: 'bg-[#171717]',
    },
    supplied: true,
  },
};

export function getServiceArtwork(slug: string): ServiceArtworkConfig | null {
  if (slug in SERVICE_ARTWORK) {
    return SERVICE_ARTWORK[slug as ServiceArtworkSlug];
  }
  return null;
}
