import React from 'react';
import { motion } from 'motion/react';

export default function HeroStats() {
  const avatars = [
    { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80', alt: 'Client 1' },
    { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80', alt: 'Client 2' },
    { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80', alt: 'Client 3' },
    { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80', alt: 'Client 4' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.45 }}
      className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 mt-10 sm:mt-14 lg:mt-20"
    >
      {/* Avatars Stack */}
      <div className="flex -space-x-3">
        {avatars.map((avatar, i) => (
          <div 
            key={i} 
            className="w-10 h-10 sm:w-[46px] sm:h-[46px] rounded-full p-[2px] border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/5 backdrop-blur-xl relative shadow-lg"
            style={{ zIndex: 10 - i }}
          >
            <div className="w-full h-full rounded-full overflow-hidden bg-zinc-200 dark:bg-black/50">
              <img 
                src={avatar.src} 
                alt={avatar.alt} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Ratings & Text */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1 mb-0.5">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-3.5 h-3.5 sm:w-[16px] sm:h-[16px] text-[#FFB800]" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-zinc-950 dark:text-white font-medium ml-1.5 text-sm sm:text-[15px] font-sans">5.0</span>
        </div>
        <div className="text-zinc-600 dark:text-zinc-400 text-[13px] sm:text-[14px] font-medium tracking-wide">
          Trusted by <span className="text-zinc-950 dark:text-white font-semibold">150+</span> clients globally
        </div>
      </div>
    </motion.div>
  );
}
