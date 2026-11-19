import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

const periods = ["", ".", "..", "...", "..", "."];

export default function Preloader({ onComplete }: { onComplete: () => void; key?: React.Key }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'cycling' | 'revealing' | 'done'>('cycling');

  useEffect(() => {
    if (phase !== 'cycling') return;

    let iterations = 0;
    const interval = setInterval(() => {
      setIndex((prev) => {
        if (iterations > 12 && prev === 0) {
          clearInterval(interval);
          setPhase('revealing');
          return 0; // stop on no periods
        }
        iterations++;
        return (prev + 1) % periods.length;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    if (phase === 'revealing') {
      const timeout = setTimeout(() => {
        onComplete();
        setTimeout(() => setPhase('done'), 1500); // Safety fallback
      }, 1000); // Hold the glowing final text for a moment
      return () => clearTimeout(timeout);
    }
  }, [phase, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FAFAFC] dark:bg-[#030303] overflow-hidden"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        className="relative flex items-center justify-center"
      >
        <motion.div
          className="relative text-5xl md:text-7xl font-bold tracking-tighter"
          animate={
            phase === 'revealing'
              ? { scale: 1.1 }
              : { scale: 1 }
          }
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Base Word */}
          <span className={phase === 'revealing' ? "bg-gradient-to-r from-[#0048ff] to-[#c479ff] text-transparent bg-clip-text" : "text-zinc-900 dark:text-white"}>
            neyza
          </span>

          {/* Animated Periods */}
          {phase === 'cycling' && (
            <span className="absolute left-full top-0 text-zinc-900 dark:text-white w-16 text-left">
              {periods[index]}
            </span>
          )}
        </motion.div>
        
        {/* Glow effect during reveal */}
        {phase === 'revealing' && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-[#0048ff] to-[#c479ff] blur-[60px]"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.3, scale: 1.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ zIndex: -1 }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}
