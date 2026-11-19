import React, { useRef, useEffect, useState, ReactNode, Children } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface MobileHorizontalScrollerProps {
  children: ReactNode;
  className?: string;
  mobileGap?: string;
  mobileItemWidth?: string;
}

export function MobileHorizontalScroller({
  children,
  className = "",
  mobileGap = "gap-4 sm:gap-6",
  mobileItemWidth = "w-[85vw] sm:w-[60vw]",
}: MobileHorizontalScrollerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 });
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const updateConstraints = () => {
      if (containerRef.current && trackRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const trackWidth = trackRef.current.scrollWidth;
        const rightConstraint = Math.min(0, containerWidth - trackWidth);
        setDragConstraints({ left: rightConstraint, right: 0 });
      }
    };

    updateConstraints();
    window.addEventListener('resize', updateConstraints);
    const timeout = setTimeout(updateConstraints, 200);
    return () => {
      window.removeEventListener('resize', updateConstraints);
      clearTimeout(timeout);
    };
  }, [children]);

  const isScrollable = dragConstraints.left < 0;

  return (
    <div className="relative w-full -mx-4 sm:-mx-6 md:mx-0 overflow-hidden md:overflow-visible" ref={containerRef}>
      {/* Mobile Edge Gradients */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#FAFAFC] dark:from-[#050505] to-transparent z-10 pointer-events-none md:hidden" />
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#FAFAFC] dark:from-[#050505] to-transparent z-10 pointer-events-none md:hidden" />

      {/* Mobile Framer Motion Drag Track */}
      <motion.div 
        ref={trackRef}
        drag="x"
        dragConstraints={dragConstraints}
        dragElastic={0.15}
        dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
        onDragStart={() => setHasScrolled(true)}
        className={`md:hidden flex ${mobileGap} px-4 sm:px-6 pb-4 pt-4 w-max cursor-grab active:cursor-grabbing`}
      >
        {Children.map(children, (child, idx) => (
          <div key={idx} className={`shrink-0 ${mobileItemWidth}`}>
            {child}
          </div>
        ))}
      </motion.div>

      {/* Swipe Indicator (Mobile Only) */}
      {isScrollable && !hasScrolled && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="md:hidden flex items-center justify-center gap-2 pb-6 text-zinc-500/80 pointer-events-none"
        >
          <span className="text-[9px] font-bold tracking-widest uppercase">Swipe to explore</span>
          <motion.div 
            animate={{ x: [0, 6, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ArrowRight className="w-3 h-3" />
          </motion.div>
        </motion.div>
      )}

      {/* Desktop Native Grid/Flex Fallback (Controlled by parent's md: classes) */}
      <div className={`hidden md:flex ${className} w-full`}>
        {Children.map(children, (child, idx) => (
          <div key={idx} className="md:w-auto md:shrink">
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
