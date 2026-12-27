import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { ServiceData, ServicePortfolioMetaCard } from '../data/services';
import { MobileHorizontalScroller } from './MobileHorizontalScroller';
import ContactModal from './ContactModal';
import BluePeriod from './BluePeriod';
import ViEditorialCover from './ViEditorialCover';
import YummyBroCover from './YummyBroCover';
import { useScrollLock } from '../providers/SmoothScrollProvider';

interface PortfolioItem {
  title: string;
  image: string;
  category: string;
  route?: string;
  customCover?: 'vi' | 'yummy-bro';
  metaCard?: ServicePortfolioMetaCard;
  overview?: string;
  challenge?: string;
  solution?: string;
  technologies?: string[];
}

export default function PortfolioGallery({ service }: { service: ServiceData }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const portfolio = service.portfolio as PortfolioItem[];
  const modalItems = portfolio.filter((item) => !item.route);

  const handleClose = () => setSelectedIndex(null);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      for (let step = 1; step <= portfolio.length; step += 1) {
        const idx = (prev + step) % portfolio.length;
        if (!portfolio[idx].route) return idx;
      }
      return prev;
    });
  }, [portfolio]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      for (let step = 1; step <= portfolio.length; step += 1) {
        const idx = (prev - step + portfolio.length) % portfolio.length;
        if (!portfolio[idx].route) return idx;
      }
      return prev;
    });
  }, [portfolio]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handleNext, handlePrev]);

  useScrollLock(selectedIndex !== null);

  if (!portfolio.length) return null;

  return (
    <section
      id="portfolio-section"
      className="py-20 sm:py-24 bg-[#FFFFFF] border-t border-[#DEDEDE] relative z-20"
    >
      <div className="neyza-container">
        <div className="flex flex-col items-start mb-12 max-w-3xl">
          <span className="block font-mono text-[12px] tracking-[0.2em] text-[#244BFF] uppercase mb-3">
            Featured Work
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#101010] tracking-[-0.035em]">
            {service.title}{' '}
            <span className="whitespace-nowrap inline-block">
              showcase
              <BluePeriod />
            </span>
          </h2>
          <p className="mt-3 text-[#626262] text-[17px]">
            Explore selected deliverables, strategies, and visual executions from our team.
          </p>
        </div>

        <MobileHorizontalScroller className="md:grid md:grid-cols-2 md:gap-7" mobileGap="gap-5" mobileItemWidth="w-[85vw] sm:w-[65vw]">
          {portfolio.map((item, idx) => {
            if (item.route && item.metaCard) {
              const card = item.metaCard;
              return (
                <Link
                  key={`${item.title}-${idx}`}
                  to={item.route}
                  className="group w-full h-full flex flex-col text-left relative rounded-[8px] overflow-hidden bg-[#FFFFFF] border border-[#DEDEDE] hover:border-[#101010] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
                >
                  <div className="relative w-full min-h-[260px] bg-[#101010] p-6 sm:p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-xs font-semibold text-[#8FA8FF]">
                        {card.client}
                      </span>
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#A6A6A6]">
                        {card.periodBadge && (
                          <span className="uppercase">{card.periodBadge}</span>
                        )}
                        <span>{card.yearLabel}</span>
                      </span>
                    </div>

                    <div className="my-6">
                      <div className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[#FFFFFF] tabular-nums text-[clamp(2.5rem,4.5vw,3.5rem)]">
                        {card.primaryValue}
                      </div>
                      <div className="mt-2 font-sans text-sm text-[#C4C4C4]">
                        {card.primaryLabel}
                      </div>
                    </div>

                    <div className="flex items-end justify-between gap-4 border-t border-[#292929] pt-4">
                      <div className="min-w-0">
                        <span className="block font-display text-base font-semibold tabular-nums text-[#FFFFFF]">
                          {card.secondaryValue}
                        </span>
                        <span className="block font-sans text-xs text-[#A6A6A6]">
                          {card.secondaryLabel}
                        </span>
                      </div>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#244BFF] shrink-0">
                        Case Study
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex items-center justify-between gap-4 mt-auto">
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#244BFF] mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-display font-bold text-xl text-[#101010]">
                        {item.title}
                      </h3>
                      {item.overview && (
                        <p className="mt-1.5 text-sm text-[#626262] line-clamp-2">
                          {item.overview}
                        </p>
                      )}
                    </div>
                    <div className="w-10 h-10 rounded-[6px] border border-[#DEDEDE] flex items-center justify-center shrink-0 text-[#101010] group-hover:bg-[#244BFF] group-hover:border-[#244BFF] group-hover:text-[#FFFFFF] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            }

            if (item.route && !item.metaCard) {
              return (
                <Link
                  key={`${item.title}-${idx}`}
                  to={item.route}
                  className="group w-full h-full flex flex-col text-left relative rounded-[8px] overflow-hidden bg-[#FFFFFF] border border-[#DEDEDE] hover:border-[#101010] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
                >
                  <div className="relative w-full aspect-[16/10] bg-[#DCDAD4] overflow-hidden">
                    {item.customCover === 'vi' ? (
                      <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.02]">
                        <ViEditorialCover compact />
                      </div>
                    ) : item.customCover === 'yummy-bro' ? (
                      <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.02]">
                        <YummyBroCover compact />
                      </div>
                    ) : (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  <div className="p-6 flex items-center justify-between gap-4 mt-auto">
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#244BFF] mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-display font-bold text-xl text-[#101010]">
                        {item.title}
                      </h3>
                      {item.overview && (
                        <p className="mt-1.5 text-sm text-[#626262] line-clamp-2">
                          {item.overview}
                        </p>
                      )}
                    </div>
                    <div className="w-10 h-10 rounded-[6px] border border-[#DEDEDE] flex items-center justify-center shrink-0 text-[#101010] group-hover:bg-[#244BFF] group-hover:border-[#244BFF] group-hover:text-[#FFFFFF] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            }

            return (
              <button
                type="button"
                key={`${item.title}-${idx}`}
                onClick={() => setSelectedIndex(idx)}
                className="group w-full h-full flex flex-col text-left relative rounded-[8px] overflow-hidden bg-[#FFFFFF] border border-[#DEDEDE] hover:border-[#101010] transition-colors cursor-pointer"
              >
                <div className="relative w-full aspect-[16/10] bg-[#101010] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 flex items-center justify-between gap-4 mt-auto">
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#244BFF] mb-1">
                      {item.category}
                    </span>
                    <h3 className="font-display font-bold text-xl text-[#101010]">
                      {item.title}
                    </h3>
                    {item.overview && (
                      <p className="mt-1.5 text-sm text-[#626262] line-clamp-2">
                        {item.overview}
                      </p>
                    )}
                  </div>
                  <div className="w-10 h-10 rounded-[6px] border border-[#DEDEDE] flex items-center justify-center shrink-0 text-[#101010] group-hover:bg-[#101010] group-hover:border-[#101010] group-hover:text-[#FFFFFF] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </button>
            );
          })}
        </MobileHorizontalScroller>
      </div>

      {/* Modal Preview */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={portfolio[selectedIndex].title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080808]/80 backdrop-blur-[2px] p-4 sm:p-6"
          >
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] border border-[#DEDEDE] rounded-[10px] shadow-2xl flex flex-col"
            >
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close sample modal"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-[6px] bg-[#101010] text-[#FFFFFF] flex items-center justify-center hover:bg-[#244BFF] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full h-[240px] sm:h-[360px] shrink-0 overflow-hidden bg-[#101010]">
                <img
                  src={portfolio[selectedIndex].image}
                  alt={portfolio[selectedIndex].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#8FA8FF] block mb-1">
                    {portfolio[selectedIndex].category}
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-display font-bold">
                    {portfolio[selectedIndex].title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                {portfolio[selectedIndex].overview && (
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#626262] mb-2">
                      Overview
                    </h4>
                    <p className="text-base text-[#2A2A2A] leading-relaxed">
                      {portfolio[selectedIndex].overview}
                    </p>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  {portfolio[selectedIndex].challenge && (
                    <div className="bg-[#F5F5F3] border border-[#DEDEDE] p-5 rounded-[8px]">
                      <h4 className="text-sm font-bold text-[#101010] mb-2">Challenge</h4>
                      <p className="text-sm text-[#626262] leading-relaxed">
                        {portfolio[selectedIndex].challenge}
                      </p>
                    </div>
                  )}
                  {portfolio[selectedIndex].solution && (
                    <div className="bg-[#F5F5F3] border border-[#DEDEDE] p-5 rounded-[8px]">
                      <h4 className="text-sm font-bold text-[#101010] mb-2">Approach</h4>
                      <p className="text-sm text-[#626262] leading-relaxed">
                        {portfolio[selectedIndex].solution}
                      </p>
                    </div>
                  )}
                </div>

                {portfolio[selectedIndex].technologies && portfolio[selectedIndex].technologies.length > 0 && (
                  <p className="text-sm text-[#626262]">
                    {portfolio[selectedIndex].technologies.join(' · ')}
                  </p>
                )}

                <div className="pt-4 border-t border-[#DEDEDE] flex flex-wrap items-center justify-between gap-4">
                  {modalItems.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous sample"
                        className="w-10 h-10 rounded-[6px] border border-[#DEDEDE] flex items-center justify-center text-[#101010] hover:border-[#244BFF] hover:text-[#244BFF] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next sample"
                        className="w-10 h-10 rounded-[6px] border border-[#DEDEDE] flex items-center justify-center text-[#101010] hover:border-[#244BFF] hover:text-[#244BFF] cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      setIsContactOpen(true);
                    }}
                    className="ml-auto px-6 py-3 rounded-[6px] bg-[#101010] hover:bg-[#244BFF] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Start a Similar Project
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </section>
  );
}
