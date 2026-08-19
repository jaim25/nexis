'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    quote:
      'Agrawal Mathur & Associates streamlined our entire GST return process and corporate tax structuring. Their team identified key deductions that saved our firm over ₹4 Lakhs in our very first year.',
    author: 'Vikramaditya Shah',
    role: 'Managing Director, Apex InfraTech',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    stars: 5,
  },
  {
    quote:
      'Incorporating our Private Limited company and securing DPIIT startup recognition was seamless. The CA guidance was clear, fast, and completely stress-free.',
    author: 'Priya Malhotra',
    role: 'Co-Founder, EdVantage Solutions',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    stars: 5,
  },
  {
    quote:
      'Their statutory audit and compliance monitoring have given our board 100% confidence. Prompt, ethical, and extremely knowledgeable team.',
    author: 'Rajesh K. Singhal',
    role: 'CFO, Northern Logistics Ltd',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    stars: 5,
  },
];

export default function Testimonials2() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="py-24 md:py-32 bg-ln-s1 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-ln-s3 text-ln-primary border border-ln-line-2 mb-4">
            Testimonials
          </div>
          <h2 className="ln-display text-3xl sm:text-5xl text-ln-ink">Love From Clients</h2>
        </div>

        {/* 3 Review Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -6 }}
              className="bg-ln-s1 rounded-3xl p-8 elev-1 hover:elev-3 border border-ln-line transition-all flex flex-col justify-between"
            >
              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-ln-primary mb-5">
                  {[...Array(item.stars)].map((_, i) => (
                    <Star key={i} size={18} className="fill-ln-primary" />
                  ))}
                </div>

                <p className="text-ln-subtle text-sm md:text-base leading-relaxed mb-6 italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-ln-line">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 border-ln-line-2 elev-1">
                  <Image src={item.image} alt={item.author} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-grotesk font-semibold text-base text-ln-ink">
                    {item.author}
                  </h4>
                  <div className="text-xs text-ln-primary font-medium">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIdx === i ? 'w-8 bg-ln-primary' : 'w-2.5 bg-ln-line hover:bg-ln-line-2'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
