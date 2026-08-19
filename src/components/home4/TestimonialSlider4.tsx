'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const testimonials4 = [
  {
    quote:
      'Agrawal Mathur & Associates completely transformed our financial audit readiness and GST compliance. Their proactive tax structuring saved us significant capital in FY 2025.',
    author: 'Vikramaditya Shah',
    role: 'Managing Director, Apex InfraTech',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  },
  {
    quote:
      'Incorporating our startup and securing DPIIT recognition was seamless. The CA guidance was clear, fast, and 100% stress-free.',
    author: 'Priya Malhotra',
    role: 'Co-Founder, EdVantage Solutions',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  },
  {
    quote:
      'Prompt, highly ethical, and deeply knowledgeable team. Their tax advisory has given our enterprise board complete confidence.',
    author: 'Rajesh K. Singhal',
    role: 'CFO, Northern Logistics Ltd',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
  },
];

export default function TestimonialSlider4() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = testimonials4[activeIdx];

  return (
    <section className="py-20 md:py-28 bg-nt-surface/70 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center"
          >
            {/* Avatar Photo Centered */}
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-nt-primary elev-2 mb-6">
              <Image src={current.image} alt={current.author} fill className="object-cover" />
            </div>

            {/* Stars */}
            <div className="flex items-center gap-1 text-nt-gold mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="fill-nt-gold" />
              ))}
            </div>

            {/* Quote Text */}
            <p className="text-nt-charcoal text-base sm:text-xl font-medium leading-relaxed italic max-w-2xl mb-6">
              &ldquo;{current.quote}&rdquo;
            </p>

            {/* Author */}
            <h4 className="nt-display text-lg text-nt-ink">{current.author}</h4>
            <div className="text-xs font-bold text-nt-primary uppercase tracking-widest mt-1">
              {current.role}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Pagination Dots Slider */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials4.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`h-3 rounded-full transition-all duration-300 ${
                activeIdx === i ? 'w-8 bg-nt-primary' : 'w-3 bg-nt-line hover:bg-nt-slate'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
