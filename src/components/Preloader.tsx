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
              ? { scale: 1.06 }
              : { scale: 1 }
          }
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Base Word */}
          <span className="text-[#101010]">
            neyza
          </span>
          {phase === 'revealing' && (
            <span className="inline-block w-[0.18em] h-[0.18em] ml-[0.045em] rounded-full bg-[#244BFF] align-baseline" />
          )}

          {/* Animated Periods */}
          {phase === 'cycling' && (
            <span className="absolute left-full top-0 text-[#244BFF] w-16 text-left">
              {periods[index]}
            </span>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
