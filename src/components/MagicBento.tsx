import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, CheckCircle2, Zap, Star, Shield, Target } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface MagicCardProps extends React.ComponentProps<"div"> {
  color?: string;
  gradientSize?: number;
  gradientOpacity?: number;
  children?: React.ReactNode;
  className?: string;
}

export function MagicCard({
  children,
  className,
  color = '#9e3dff',
  gradientSize = 200,
  gradientOpacity = 0.8,
  ...props
}: MagicCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cardRef.current) {
        const { left, top } = cardRef.current.getBoundingClientRect();
        setMouseX(e.clientX - left);
        setMouseY(e.clientY - top);
      }
    };

    const card = cardRef.current;
    if (card) {
      card.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (card) {
        card.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={cn(
        'group relative flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white/90 dark:bg-[#09090b]/80 border border-zinc-200 dark:border-white/10 backdrop-blur-md shadow-[0_12px_35px_rgba(15,23,42,0.06)] dark:shadow-none',
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 z-0 transition-opacity duration-500 ease-in-out">
        <div
          className="absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${color}33, transparent 100%)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${color}15, transparent 100%)`,
          }}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-0"
        style={{
          background: `radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${color}55, transparent 100%)`,
          WebkitMaskImage: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskImage: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          padding: '1px',
        }}
      />
      <div className="relative z-10 h-full w-full flex flex-col">
        {children}
      </div>
    </div>
  );
}

const icons = [Sparkles, Target, Star, Shield, Zap, CheckCircle2];

export function MagicBentoGrid({ items, color = '#9e3dff' }: { items: string[]; color?: string }) {
  // Common bento grid classes based on item index (assuming 5 items)
  const getBentoClass = (index: number) => {
    switch (index) {
      case 0:
        return 'md:col-span-2 md:row-span-2 min-h-[300px] md:min-h-[400px]';
      case 1:
        return 'md:col-span-1 md:row-span-1 min-h-[200px]';
      case 2:
        return 'md:col-span-1 md:row-span-1 min-h-[200px]';
      case 3:
        return 'md:col-span-1 md:row-span-1 min-h-[200px]';
      case 4:
        return 'md:col-span-2 md:row-span-1 min-h-[200px]';
      default:
        return 'md:col-span-1 md:row-span-1 min-h-[200px]';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-min gap-4 max-w-6xl mx-auto">
      {items.map((item, i) => {
        const Icon = icons[i % icons.length];
        
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={getBentoClass(i)}
          >
            <MagicCard color={color} className="flex flex-col justify-between group p-8">
              <div 
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                style={{ backgroundColor: `${color}20`, color: color }}
              >
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-semibold text-zinc-950 dark:text-white mb-2 leading-tight">
                  {item}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                  Premium delivery standard
                </p>
              </div>
            </MagicCard>
          </motion.div>
        );
      })}
    </div>
  );
}
