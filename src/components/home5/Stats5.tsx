'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Happy Clients' },
  { value: 1200, suffix: '+', label: 'Projects Done' },
  { value: 99.9, suffix: '%', label: 'Success Rate' },
];

function Counter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      let animationFrame: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;

        if (progress < duration) {
          const percentage = progress / duration;
          // Easing function for smoother counter
          const easeOutQuart = 1 - Math.pow(1 - percentage, 4);

          if (end % 1 !== 0) {
            setCount(Number((end * easeOutQuart).toFixed(1)));
          } else {
            setCount(Math.floor(end * easeOutQuart));
          }
          animationFrame = requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      animationFrame = requestAnimationFrame(animate);

      return () => cancelAnimationFrame(animationFrame);
    }
  }, [end, duration, isInView]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats5() {
  return (
    <section className="relative py-20 overflow-hidden bg-fg-navy">
      {/* Background Shapes */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 45, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        className="absolute top-10 left-[10%] w-16 h-16 border border-white opacity-5"
      />
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -45, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-10 right-[15%] w-24 h-24 rounded-full border border-white opacity-5"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[40%] right-[40%] w-12 h-12 border border-white opacity-5"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`text-center flex flex-col items-center justify-center relative ${
                index !== 0
                  ? 'md:before:content-[""] md:before:absolute md:before:left-0 md:before:top-1/2 md:before:-translate-y-1/2 md:before:h-12 md:before:w-px md:before:bg-fg-navy/50'
                  : ''
              }`}
            >
              <div className="text-4xl md:text-5xl fg-display text-white mb-2">
                <Counter end={stat.value} />
                {stat.suffix}
              </div>
              <div className="text-xs md:text-sm uppercase tracking-widest text-fg-mute">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
