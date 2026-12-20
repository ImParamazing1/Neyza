import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { blogPosts } from '../data/blogs';

export default function BlogSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < maxScroll - 4);
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;

    const handleResize = () => updateScrollState();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [updateScrollState]);

  const scrollByCard = useCallback((direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-blog-card]');
    const step = firstCard ? firstCard.offsetWidth + 24 : Math.round(el.clientWidth * 0.75);
    el.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    const deltaX = e.clientX - dragStateRef.current.startX;
    if (Math.abs(deltaX) > 6) {
      dragStateRef.current.moved = true;
    }
    el.scrollLeft = dragStateRef.current.startScrollLeft - deltaX;
  };

  const endDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    // Reset moved flag on next tick so click handler can suppress navigation after a drag
    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 0);
  };

  const handleCardClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section
      id="blog-section"
      className="relative w-full py-24 sm:py-32 lg:py-40 bg-[#F5F6FA] dark:bg-[#0D0D12] text-[#0B0B11] dark:text-[#F7F7FA] overflow-x-clip border-t border-zinc-200 dark:border-white/[0.06] transition-colors duration-300"
    >
      <div className="relative z-10">
        {/* Heading Row */}
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 mb-12 sm:mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7"
            >
              <span className="block text-[11px] font-mono font-medium uppercase tracking-[0.22em] text-[#3047FF] dark:text-[#B99CFF] mb-4">
                IDEAS &amp; PERSPECTIVES
              </span>
              <h2 className="font-display text-[40px] sm:text-[56px] lg:text-[68px] font-bold tracking-[-0.03em] leading-[1.03] text-[#0B0B11] dark:text-[#F7F7FA]">
                Latest growth
                <br />
                <span className="neyza-accent-serif font-normal">insights.</span>
              </h2>
            </motion.div>

            <div className="lg:col-span-5 flex flex-col gap-6 lg:items-end lg:pb-2">
              <p className="text-[16px] sm:text-[18px] leading-[1.65] text-[#4E4E5E] dark:text-[#B2B2C0]">
                Clear perspectives on digital credibility, websites that convert, Meta Ads creative quality, and local search visibility.
              </p>

              {/* Horizontal scroll controls */}
              <div className="flex items-center gap-2.5 self-start lg:self-end">
                <button
                  type="button"
                  onClick={() => scrollByCard('left')}
                  disabled={!canScrollLeft}
                  aria-label="Scroll insights left"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#14141D] text-[#0B0B11] dark:text-[#F7F7FA] transition-all duration-200 hover:border-[#3047FF] hover:text-[#3047FF] dark:hover:border-white/40 dark:hover:text-white disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:border-zinc-300 dark:disabled:hover:border-white/15"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard('right')}
                  disabled={!canScrollRight}
                  aria-label="Scroll insights right"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#14141D] text-[#0B0B11] dark:text-[#F7F7FA] transition-all duration-200 hover:border-[#3047FF] hover:text-[#3047FF] dark:hover:border-white/40 dark:hover:text-white disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:border-zinc-300 dark:disabled:hover:border-white/15"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontally Scrollable Cards Rail */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          className={`flex gap-6 overflow-x-auto hide-scrollbar pb-4 select-none ${
            isDragging ? 'cursor-grabbing' : 'snap-x snap-mandatory cursor-grab'
          } pl-5 pr-5 sm:pl-8 sm:pr-8 lg:pl-[max(3rem,calc((100vw-1340px)/2+3rem))] lg:pr-12 scroll-pl-5 sm:scroll-pl-8 lg:scroll-pl-[max(3rem,calc((100vw-1340px)/2+3rem))]`}
        >
          {blogPosts.map((post, idx) => (
            <motion.div
              key={post.id}
              data-blog-card
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: Math.min(idx * 0.06, 0.24) }}
              className="w-[84vw] max-w-[360px] sm:w-[420px] sm:max-w-none lg:w-[460px] xl:w-[490px] shrink-0 snap-start"
            >
              <Link
                to={`/blog/${post.slug}`}
                onClick={handleCardClick}
                draggable={false}
                className="group flex flex-col h-full rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#14141D] hover:border-[#3047FF]/45 dark:hover:border-white/25 transition-all duration-300 shadow-sm dark:shadow-none"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070709]">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/60 via-transparent to-transparent" />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.16em] text-[#3047FF] dark:text-[#B99CFF] mb-3.5">
                      <span>{post.category}</span>
                      <span className="text-zinc-400">·</span>
                      <span className="text-zinc-500 dark:text-[#B2B2C0]">{post.readingTime}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B11] dark:text-[#F7F7FA] leading-snug mb-3 group-hover:text-[#3047FF] dark:group-hover:text-[#B99CFF] transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#4E4E5E] dark:text-[#B2B2C0] line-clamp-3 mb-6">
                      {post.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B11] dark:text-[#F7F7FA]">
                    <span>Read Insight</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Subtle Scroll Progress Indicator */}
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 mt-6">
          <div className="h-[2px] w-full rounded-full bg-zinc-200 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#3047FF] dark:bg-[#B99CFF] transition-transform duration-150 ease-out origin-left"
              style={{
                width: '32%',
                transform: `translateX(${scrollProgress * 212.5}%)`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
