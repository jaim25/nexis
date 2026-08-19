'use client';

import { motion, useReducedMotion } from 'framer-motion';

/** Slow-drifting gradient blobs used to add subtle life to dark sections. */
export default function BackgroundBlobs() {
  const reduce = useReducedMotion();

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <motion.div
        className="absolute -top-32 -left-20 w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] rounded-full bg-vivid-pink/25 blur-[90px] sm:blur-[110px]"
        animate={reduce ? undefined : { x: [0, 40, -20, 0], y: [0, 30, -10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-24 -right-16 w-[260px] sm:w-[380px] h-[260px] sm:h-[380px] rounded-full bg-electric-cyan/20 blur-[90px] sm:blur-[110px]"
        animate={reduce ? undefined : { x: [0, -30, 20, 0], y: [0, -20, 15, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 left-1/2 w-[220px] sm:w-[300px] h-[220px] sm:h-[300px] rounded-full bg-royal-blue/25 blur-[90px] sm:blur-[110px]"
        animate={reduce ? undefined : { x: [0, 20, -30, 0], y: [0, -25, 10, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
