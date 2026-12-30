import { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Full-width editorial New Year 2027 promotional announcement bar.
 * Positioned above the site header inside the unified fixed top chrome.
 */
export default function NewYearAnnouncementBar() {
  const {
    showAnnouncementBar,
    dismissAnnouncementBar,
    requestMonthlyBilling,
    setBannerHeightPx,
  } = useCampaign();
  const { scrollToTarget } = useSmoothScroll();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const barRef = useRef<HTMLDivElement>(null);

  // Measure actual rendered height for CSS var --neyza-banner-h (zero hardcoded jump)
  useEffect(() => {
    if (!showAnnouncementBar) {
      setBannerHeightPx(0);
      return;
    }

    const measure = () => {
      const el = barRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.height > 0) {
        setBannerHeightPx(Math.round(rect.height));
      }
    };

    measure();
    if (typeof ResizeObserver === 'undefined' || !barRef.current) {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }

    const ro = new ResizeObserver(measure);
    ro.observe(barRef.current);
    return () => ro.disconnect();
  }, [showAnnouncementBar, setBannerHeightPx]);

  const handleNavigateToPlans = () => {
    requestMonthlyBilling();
    const localPricing =
      typeof document !== 'undefined' ? document.getElementById('pricing-section') : null;
    if (localPricing) {
      scrollToTarget(localPricing, { force: true });
      return;
    }
    navigate('/services#pricing-section', {
      state: { billing: 'monthly', promoEntry: true },
    });
  };

  return (
    <AnimatePresence initial={true}>
      {showAnnouncementBar && (
        <motion.div
          key="neyza-new-year-bar"
          role="region"
          aria-label="New Year 2027 Offer"
          initial={prefersReducedMotion ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={prefersReducedMotion ? { opacity: 0, height: 0 } : { opacity: 0, height: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.01 }
              : { duration: 0.32, ease: EASE }
          }
          className="relative w-full overflow-hidden bg-[#0047FF] text-[#FFFFFF]"
        >
          <div
            ref={barRef}
            className="relative flex min-h-[40px] sm:min-h-[42px] w-full items-center justify-center pl-4 pr-11 sm:px-14 py-2"
          >
            <button
              type="button"
              onClick={handleNavigateToPlans}
              className="group inline-flex items-center justify-center gap-x-2.5 min-[390px]:gap-x-3 sm:gap-x-5 font-sans text-[11.5px] min-[390px]:text-[12.5px] sm:text-[13.5px] font-medium leading-[1.25] tracking-[-0.005em] text-[#FFFFFF] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0047FF] rounded-[3px] whitespace-nowrap"
            >
              {/* Desktop copy */}
              <span className="hidden md:inline">
                New Year Offer — Save{' '}
                <strong className="font-semibold">up to 50%</strong> on your first month.
              </span>
              <span className="hidden md:inline-flex items-center gap-1 underline decoration-[#FFFFFF]/70 underline-offset-[4px] group-hover:decoration-[#FFFFFF] transition-colors font-medium">
                <span>Explore plans</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>

              {/* Mobile / Tablet copy */}
              <span className="md:hidden">
                New Year Offer ·{' '}
                <strong className="font-semibold">Up to 50% off</strong>
              </span>
              <span className="md:hidden inline-flex items-center gap-0.5 underline decoration-[#FFFFFF]/70 underline-offset-[3px] group-hover:decoration-[#FFFFFF] transition-colors font-medium">
                <span>View plans</span>
                <ArrowUpRight
                  className="h-3 w-3 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>

            <button
              type="button"
              onClick={dismissAnnouncementBar}
              aria-label="Dismiss New Year offer announcement"
              className="absolute right-1.5 sm:right-4 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#FFFFFF]/85 hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/12 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
            >
              <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
