'use client';

import { motion, useScroll, useSpring, useReducedMotion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Scroll-reveal primitives shared by /home6…/home10.
 *
 * Native CSS scroll-driven animation (`animation-timeline: view()`) was the
 * first choice — zero JS — but it is Chromium-only, and these pages ship as
 * sellable templates where "no motion at all in Safari/Firefox" is a defect
 * rather than a graceful degradation. framer-motion is already a dependency
 * and already how /home2…/home5 do reveals, so this reuses that.
 *
 * Honours prefers-reduced-motion: the content renders in its final state.
 */

const variants: Record<string, Variants> = {
  up: {
    hidden: { opacity: 0, y: 40 },
    shown: { opacity: 1, y: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92 },
    shown: { opacity: 1, scale: 1 },
  },
  clip: {
    hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
    shown: { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
  },
  line: {
    hidden: { scaleX: 0 },
    shown: { scaleX: 1 },
  },
};

export function Reveal({
  children,
  className,
  variant = 'up',
  delay = 0,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  variant?: keyof typeof variants;
  delay?: number;
  as?: 'div' | 'article' | 'section' | 'li';
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as];

  if (reduced) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Tag
      data-reveal=""
      className={className}
      variants={variants[variant]}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      style={variant === 'line' ? { transformOrigin: 'left' } : undefined}
    >
      {children}
    </Tag>
  );
}

/** Fixed rail across the top that tracks page scroll progress. */
export function ScrollProgress({ className = 'bg-black' }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.3 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: 'left' }}
      className={`fixed inset-x-0 top-0 z-[60] h-0.5 ${className}`}
    />
  );
}
