import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { getServiceArtwork } from '../data/serviceArtwork';
import ServiceEditorialVisual from './ServiceEditorialVisual';

interface ServiceArtworkProps {
  slug: string;
  surface?: 'dark' | 'light';
  compact?: boolean;
  priority?: boolean;
  className?: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Reusable 4:3 service artwork frame.
 * When final artwork is placed at /public/images/services/<slug>.webp and marked supplied
 * in src/data/serviceArtwork.ts, it renders untouched with zero overlays, badges, gradients,
 * padding clutter, or artificial drop shadows.
 */
export default function ServiceArtwork({
  slug,
  surface = 'light',
  compact = false,
  priority = false,
  className = '',
}: ServiceArtworkProps) {
  const config = getServiceArtwork(slug);
  const [hasError, setHasError] = useState(false);
  const reducedMotion = useReducedMotion();

  const shouldRenderSuppliedImage = Boolean(config && config.supplied && !hasError);
  const backdrop =
    surface === 'dark'
      ? config?.backdropClass.dark ?? 'bg-[#171717]'
      : config?.backdropClass.light ?? 'bg-[#F5F5F3]';

  const maxHoverZoom = config?.maxHoverZoom ?? 1.025;
  const hoverZoomClass =
    maxHoverZoom <= 1.015
      ? 'group-hover/artwork:scale-[1.015]'
      : 'group-hover/artwork:scale-[1.025]';

  return (
    <div
      className={`group/artwork relative w-full aspect-[4/3] overflow-hidden rounded-[10px] ${
        shouldRenderSuppliedImage ? backdrop : ''
      } ${className}`}
    >
      <motion.div
        initial={reducedMotion ? false : { scale: maxHoverZoom }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="w-full h-full"
      >
        {shouldRenderSuppliedImage && config ? (
          <img
            src={config.src}
            alt={config.alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding={priority ? 'sync' : 'async'}
            onError={() => setHasError(true)}
            style={
              config.objectPosition
                ? { objectPosition: config.objectPosition }
                : undefined
            }
            className={`w-full h-full block ${
              config.fit === 'contain' ? 'object-contain' : 'object-cover'
            } transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${hoverZoomClass}`}
          />
        ) : (
          <div className={`w-full h-full transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${hoverZoomClass}`}>
            <ServiceEditorialVisual slug={slug} surface={surface} compact={compact} />
          </div>
        )}
      </motion.div>
    </div>
  );
}
