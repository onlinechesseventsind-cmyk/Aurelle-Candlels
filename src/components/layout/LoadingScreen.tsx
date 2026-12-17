import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { EASE_LUX } from '../ui/Reveal';

const letters = 'AURELLE'.split('');

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(onComplete, prefersReduced ? 350 : 1750);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      role="status"
      aria-label="Loading Aurelle Candles"
      initial={{ opacity: 1 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.85, ease: EASE_LUX }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-espresso text-ivory"
    >
      {/* Warm ambient glow, like candlelight on a wall */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(184,154,104,0.28) 0%, rgba(184,154,104,0.08) 42%, transparent 70%)',
        }}
      />

      <div className="relative flex flex-col items-center px-6">
        {/* Tiny flame mark */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 32 42"
          className="mb-7 h-9 w-7 text-goldlight"
          fill="none"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_LUX }}
        >
          <motion.path
            d="M16 2c7 9 12 15 12 23 0 8-5.4 14-12 14S4 33 4 25C4 17 9 11 16 2Z"
            stroke="currentColor"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.15, ease: EASE_LUX, delay: 0.1 }}
          />
          <motion.path
            d="M16 21c3.2 4.2 5.4 7 5.4 10.4 0 3.5-2.4 6.1-5.4 6.1s-5.4-2.6-5.4-6.1c0-3.4 2.2-6.2 5.4-10.4Z"
            fill="currentColor"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE_LUX, delay: 0.55 }}
            style={{ transformOrigin: '16px 31px' }}
          />
        </motion.svg>

        <div className="flex overflow-hidden" aria-hidden="true">
          {letters.map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE_LUX, delay: 0.18 + index * 0.055 }}
              className="font-serif text-[2.6rem] font-semibold leading-none tracking-[0.28em] text-ivory sm:text-[3.4rem]"
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-3 pl-[0.5em] font-sans text-[9px] font-medium uppercase tracking-[0.56em] text-ivory/60"
        >
          Candles
        </motion.p>

        <div className="mt-10 h-px w-40 overflow-hidden bg-ivory/15 sm:w-52">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.25, ease: EASE_LUX, delay: 0.25 }}
            className="h-full w-full origin-left bg-goldlight"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: EASE_LUX }}
          className="mt-7 font-serif text-[1.15rem] italic tracking-wide text-ivory/70 sm:text-[1.3rem]"
        >
          Lighting something beautiful…
        </motion.p>
      </div>

      <p className="absolute bottom-7 font-sans text-[9px] font-medium uppercase tracking-[0.28em] text-ivory/35">
        Light Your Moments · Feel the Difference
      </p>
    </motion.div>
  );
}
