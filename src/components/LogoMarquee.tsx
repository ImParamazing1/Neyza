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
  // We need enough items to fill ultra-wide screens, so we multiply the base items.
  // 6 items * 4 = 24 items. Then we duplicate THAT whole block to make 2 identical halves.
  const baseSet = [...items, ...items, ...items, ...items];
  const duplicatedItems = [...baseSet, ...baseSet];

  return (
    <div 
      className="relative flex overflow-hidden w-full py-2 sm:py-3 active:cursor-grabbing"
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 40px, black calc(100% - 40px), transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 40px, black calc(100% - 40px), transparent)'
      }}
    >
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-gradient-to-r from-transparent via-[#A855F7]/5 to-transparent blur-[80px] pointer-events-none" />

      <div 
        className={`flex shrink-0 gap-7 sm:gap-10 items-center animate-marquee [animation-duration:25s] md:[animation-duration:40s] hover:[animation-play-state data-[active=true]:[animation-play-state:paused] active:[animation-play-state:paused] z-10 w-max`}
        
      >
        {duplicatedItems.map((brand, i) => (
          <motion.div
            key={`${brand.name}-${i}`}
            whileHover={{ y: -4, scale: 1.04 }}
            className={`group/brand flex shrink-0 items-center gap-3 px-4 sm:px-6 py-3.5 sm:py-5 rounded-[1.25rem] text-zinc-500/70 hover:text-white data-[active=true]:text-white transition-all duration-300 opacity-80 hover:opacity-100 data-[active=true]:opacity-100 backdrop-blur-sm cursor-pointer ${brand.highlight || ''}`}
          >
            {brand.icon && (
              <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="currentColor">
                {brand.icon}
              </svg>
            )}
            <span className={`font-sans text-[20px] sm:text-[24px] tracking-tight ${brand.textClass || 'font-bold'}`}>
              {brand.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
