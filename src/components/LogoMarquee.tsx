import React from 'react';
import { motion } from 'motion/react';

export interface LogoItem {
  name: string;
  icon?: React.ReactNode;
  highlight?: string;
  textClass?: string;
}

interface LogoMarqueeProps {
  items: LogoItem[];
  speed?: 'normal' | 'slow' | 'fast';
}

export function LogoMarquee({ items, speed = 'normal' }: LogoMarqueeProps) {
  const baseSet = [...items, ...items, ...items, ...items];
  const duplicatedItems = [...baseSet, ...baseSet];

  return (
    <div 
      className="relative flex overflow-hidden w-full py-2 sm:py-3 active:cursor-grabbing"
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 20px, black calc(100% - 60px), transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 20px, black calc(100% - 60px), transparent)'
      }}
    >
      <div 
        className={`flex shrink-0 gap-8 sm:gap-14 items-center animate-marquee [animation-duration:25s] md:[animation-duration:40s] hover:[animation-play-state:paused] data-[active=true]:[animation-play-state:paused] active:[animation-play-state:paused] z-10 w-max`}      
      >
        {duplicatedItems.map((brand, i) => (
          <motion.div
            key={`${brand.name}-${i}`}
            whileHover={{ y: -2 }}
            className={`group/brand flex shrink-0 items-center gap-3 text-zinc-600 hover:text-zinc-950 data-[active=true]:text-zinc-950 dark:text-zinc-300 dark:hover:text-white dark:data-[active=true]:text-white transition-all duration-300 backdrop-blur-sm cursor-pointer ${brand.highlight || ''}`}
          >
            {brand.icon && (
              <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor">
                {brand.icon}
              </svg>
            )}
            <span className={`font-sans text-[16px] sm:text-[18px] tracking-tight ${brand.textClass || 'font-bold'}`}>
              {brand.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
