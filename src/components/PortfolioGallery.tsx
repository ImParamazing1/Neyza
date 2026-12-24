import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { ServiceData, ServicePortfolioMetaCard } from '../data/services';
import { MobileHorizontalScroller } from './MobileHorizontalScroller';
import ContactModal from './ContactModal';
import { useScrollLock } from '../providers/SmoothScrollProvider';

interface PortfolioItem {
  title: string;
  image: string;
  category: string;
  route?: string;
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
      className="py-24 bg-[#FAFAFC] dark:bg-[#030303] border-t border-zinc-200/80 dark:border-white/5 relative z-20 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-start mb-12 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] mb-5">
            <span className="text-xs font-semibold tracking-wider text-[#0048ff]">✦</span>
            <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-300 uppercase">
              FEATURED WORK
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-zinc-950 dark:text-white tracking-tight">
            {service.title}{' '}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#0048ff] to-[#c479ff] bg-clip-text text-transparent">
              Showcase
            </span>
          </h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400 text-base sm:text-lg">
            Explore selected deliverables, strategies, and visual executions from our team.
          </p>
        </div>

        <MobileHorizontalScroller className="md:grid md:grid-cols-2 md:gap-8" mobileGap="gap-5" mobileItemWidth="w-[85vw] sm:w-[65vw]">
          {portfolio.map((item, idx) => {
            if (item.route && item.metaCard) {
              const card = item.metaCard;
              return (
                <Link
                  key={`${item.title}-${idx}`}
                  to={item.route}
                  className="group w-full h-full flex flex-col text-left relative rounded-[24px] overflow-hidden bg-white dark:bg-[#0A0A10] border border-zinc-200 dark:border-white/10 shadow-sm hover:border-[#3047FF]/60 dark:hover:border-[#3047FF]/70 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF]"
                >
                  <div className="relative w-full aspect-[16/10] bg-[#0D0D12] p-6 sm:p-7 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-xs font-medium text-[#3047FF]">
                        {card.client}
                      </span>
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#F7F7FA]/80">
                        {card.periodBadge && (
                          <span className="text-[10px] tracking-[0.12em] uppercase text-[#B2B2C0]">
                            {card.periodBadge}
                          </span>
                        )}
                        <span>{card.yearLabel}</span>
                      </span>
                    </div>

                    <div className="my-auto py-2">
                      <div className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[#F7F7FA] tabular-nums text-[clamp(2.5rem,5vw,3.5rem)]">
                        {card.primaryValue}
                      </div>
                      <div className="mt-2 font-sans text-xs sm:text-sm text-[#B2B2C0]">
                        {card.primaryLabel}
                      </div>
                    </div>

                    <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-3.5">
                      <div className="min-w-0">
                        <span className="block font-display text-sm sm:text-base font-semibold tabular-nums text-[#F7F7FA]">
                          {card.secondaryValue}
                        </span>
                        <span className="block font-sans text-[11px] text-[#B2B2C0] truncate">
                          {card.secondaryLabel}
                        </span>
                      </div>
                      <span className="inline-flex px-3 py-1 rounded-full border border-white/15 bg-black/50 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F7F7FA]/90 shrink-0">
                        Case Study
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex items-center justify-between gap-4 mt-auto">
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#3047FF] mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-display font-bold text-xl text-zinc-950 dark:text-white">
                        {item.title}
                      </h3>
                      {item.overview && (
                        <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
                          {item.overview}
                        </p>
                      )}
                    </div>
                    <div className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/15 flex items-center justify-center shrink-0 text-zinc-700 dark:text-white group-hover:bg-[#3047FF] group-hover:border-[#3047FF] group-hover:text-white transition-colors">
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
                className="group w-full h-full flex flex-col text-left relative rounded-[24px] overflow-hidden bg-white dark:bg-[#0A0A10] border border-zinc-200 dark:border-white/10 shadow-sm hover:border-zinc-300 dark:hover:border-white/25 transition-all cursor-pointer"
              >
                <div className="relative w-full aspect-[16/10] bg-zinc-900 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span
                      className="inline-flex px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase border border-white/15 bg-black/55 backdrop-blur-md text-white"
                      style={{ color: service.color }}
                    >
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex items-center justify-between gap-4 mt-auto">
                  <div>
                    <h3 className="font-display font-bold text-xl text-zinc-950 dark:text-white">
                      {item.title}
                    </h3>
                    {item.overview && (
                      <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
                        {item.overview}
                      </p>
                    )}
                  </div>
                  <div className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/15 flex items-center justify-center shrink-0 text-zinc-700 dark:text-white group-hover:bg-zinc-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-colors">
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
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/75 dark:bg-[#030303]/90 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0A0A0F] border border-zinc-200 dark:border-white/10 rounded-3xl shadow-2xl flex flex-col"
            >
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close sample modal"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 text-white border border-white/20 flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full h-[240px] sm:h-[360px] shrink-0 overflow-hidden bg-zinc-900">
                <img
                  src={portfolio[selectedIndex].image}
                  alt={portfolio[selectedIndex].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs font-bold tracking-[0.18em] uppercase block mb-1" style={{ color: service.color }}>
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
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                      Overview
                    </h4>
                    <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {portfolio[selectedIndex].overview}
                    </p>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  {portfolio[selectedIndex].challenge && (
                    <div className="bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-5 rounded-2xl">
                      <h4 className="text-sm font-bold text-zinc-950 dark:text-white mb-2">Challenge</h4>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {portfolio[selectedIndex].challenge}
                      </p>
                    </div>
                  )}
                  {portfolio[selectedIndex].solution && (
                    <div className="bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-5 rounded-2xl">
                      <h4 className="text-sm font-bold text-zinc-950 dark:text-white mb-2">Approach</h4>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {portfolio[selectedIndex].solution}
                      </p>
                    </div>
                  )}
                </div>

                {portfolio[selectedIndex].technologies && portfolio[selectedIndex].technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {portfolio[selectedIndex].technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-4 border-t border-zinc-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                  {modalItems.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous sample"
                        className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/15 flex items-center justify-center text-zinc-700 dark:text-white hover:bg-zinc-100 dark:hover:bg-white/10 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next sample"
                        className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/15 flex items-center justify-center text-zinc-700 dark:text-white hover:bg-zinc-100 dark:hover:bg-white/10 cursor-pointer"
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
                    className="ml-auto px-6 py-3 rounded-full bg-gradient-to-r from-[#0048ff] to-[#9e3dff] text-white text-sm font-bold cursor-pointer"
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
