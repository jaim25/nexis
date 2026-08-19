'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, User, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote:
      'Agrawal Mathur transformed our tax strategy and helped us scale faster without worrying about compliance overhead.',
    name: 'Arjun Mehta',
    title: 'CEO TechStart India',
  },
  {
    id: 2,
    quote:
      'The accuracy and professionalism of their audit team have given our investors tremendous confidence.',
    name: 'Priyanka Reddy',
    title: 'Director Pinnacle Exports',
  },
  {
    id: 3,
    quote:
      "Best CA firm we've worked with. Their proactive approach to GST and taxation changes has saved us millions.",
    name: 'Suresh Kumar',
    title: 'Founder GreenLeaf Organics',
  },
];

export default function Testimonials5() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-fg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-wider uppercase mb-3 inline-block"
            style={{ color: 'var(--color-fg-ink)' }}
          >
            TESTIMONIALS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl fg-display text-white"
          >
            What Our Clients Say
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <Quote
              className="w-16 h-16 absolute top-8 left-8 opacity-20"
              style={{ color: 'var(--color-fg-ink)' }}
            />

            <div className="relative z-10 min-h-[250px] flex flex-col justify-center items-center text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center"
                >
                  <p className="text-xl md:text-2xl text-white italic mb-10 max-w-2xl fg-display leading-relaxed">
                    "{testimonials[currentIndex].quote}"
                  </p>

                  <div className="flex flex-col items-center">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                      style={{ backgroundColor: 'var(--color-fg-line-soft)' }}
                    >
                      <User className="w-6 h-6" style={{ color: 'var(--color-fg-ink)' }} />
                    </div>
                    <h4 className="text-white font-bold text-lg">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-fg-mute text-sm mt-1">{testimonials[currentIndex].title}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex justify-center items-center gap-6 mt-10">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-fg-line flex items-center justify-center text-fg-mute hover:text-white hover:border-transparent transition-all group relative overflow-hidden focus:outline-none"
            >
              <div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: 'var(--color-fg-ink)' }}
              />
              <ChevronLeft className="w-5 h-5 relative z-10" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all focus:outline-none ${
                    idx === currentIndex ? 'w-8' : 'bg-fg-mute'
                  }`}
                  style={{
                    backgroundColor: idx === currentIndex ? 'var(--color-fg-ink)' : undefined,
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-fg-line flex items-center justify-center text-fg-mute hover:text-white hover:border-transparent transition-all group relative overflow-hidden focus:outline-none"
            >
              <div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: 'var(--color-fg-ink)' }}
              />
              <ChevronRight className="w-5 h-5 relative z-10" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
