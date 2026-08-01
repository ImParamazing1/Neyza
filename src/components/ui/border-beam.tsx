import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface BorderBeamProps {
  className?: string;
  size?: number;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
  colorVia?: string;
}

export const BorderBeam = ({
  className,
  size = 500,
  duration = 9,
  colorFrom = '#3B82F6',
  colorVia = '#6366F1',
  colorTo = '#A855F7',
}: BorderBeamProps) => {
  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit]',
        className
      )}
      style={{
        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        maskComposite: 'exclude',
        WebkitMaskComposite: 'xor',
        padding: '1.5px',
      }}
    >
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ ease: 'linear', duration, repeat: Infinity }}
        className="absolute left-1/2 top-1/2 origin-center -translate-x-1/2 -translate-y-1/2 aspect-square"
        style={{
          width: size,
          background: `conic-gradient(from 0deg, transparent 30%, ${colorFrom} 60%, ${colorVia} 80%, ${colorTo} 100%)`,
          filter: 'blur(8px)',
        }}
      />
    </div>
  );
};
