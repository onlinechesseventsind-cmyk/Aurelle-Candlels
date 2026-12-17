import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
}

/** Soft fade-and-rise scroll reveal with reduced-motion support. */
export function Reveal({ children, className, delay = 0, y = 28, duration = 0.85, once = true }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-70px 0px -70px 0px' }}
      transition={{ duration, delay, ease: EASE_LUX }}
    >
      {children}
    </motion.div>
  );
}
