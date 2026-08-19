'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, FileText, CheckCircle, Play, Sun, X } from 'lucide-react';
import Image from 'next/image';

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Take A Advice',
    desc: 'Book a free initial consultation to discuss your tax liabilities, filings, or business incorporation requirements.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Plan & Strategize',
    desc: 'Our experienced CAs analyze your financial records to craft a customized tax minimization and compliance strategy.',
  },
  {
    number: '03',
    icon: CheckCircle,
    title: 'Execute & Support',
    desc: 'We execute filings, handle MCA & GST filings, and provide year-round ongoing advisory so you stay compliant.',
  },
];

export default function HowItWorks2() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section className="py-24 md:py-32 bg-ln-s1 relative overflow-hidden">
      {/* Decorative 3D Golden Star (Bottom Right) */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-12 right-6 md:right-16 z-20 hidden sm:block pointer-events-none"
      >
        <div className="w-16 h-16 rounded-2xl bg-ln-s3 border border-ln-line-2 elev-2 flex items-center justify-center transform -rotate-12">
          <Sun className="w-9 h-9 text-white animate-spin-slow" />
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-ln-s3 text-ln-primary border border-ln-line-2 mb-4">
            How It Works
          </div>
          <h2 className="ln-display text-3xl sm:text-5xl text-ln-ink">How It Works</h2>
        </div>

        {/* 3 Step Row */}
        <div className="grid md:grid-cols-3 gap-8 mb-16 relative">
          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="text-center flex flex-col items-center group"
            >
              {/* Circular Purple Icon Badge */}
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-2xl bg-ln-primary text-white flex items-center justify-center elev-2 group-hover:scale-110 group-hover:bg-ln-primary-hover transition-all duration-300">
                  <step.icon size={32} />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-ln-s3 text-ln-ink font-semibold text-xs flex items-center justify-center border-2 border-white elev-1">
                  {step.number}
                </div>
              </div>

              <h3 className="font-grotesk font-semibold text-2xl text-ln-ink mb-3">{step.title}</h3>
              <p className="text-ln-subtle text-sm leading-relaxed max-w-xs">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Large Media Player Container with Floating Play Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden elev-3 border border-ln-line max-w-5xl mx-auto h-[320px] sm:h-[450px] group"
        >
          <Image
            src="/images/consultation.jpg"
            alt="Financial Advisory Consultation Meeting"
            fill
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-ln-canvas via-ln-canvas/40 to-transparent" />

          {/* Central Pulsing Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={() => setVideoModalOpen(true)}
              className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-ln-primary text-white flex items-center justify-center elev-3 hover:scale-110 transition-transform group/btn"
              aria-label="Play consultation video"
            >
              {/* Outer pulsing ring */}
              <span className="absolute inset-0 rounded-full bg-ln-primary/40 animate-ping" />
              <Play size={32} className="fill-white translate-x-0.5 relative z-10" />
            </button>
          </div>

          <div className="absolute bottom-6 left-6 right-6 text-white text-left max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-ln-subtle">
              Watch Video Overview
            </span>
            <h4 className="font-grotesk font-semibold text-xl sm:text-2xl mt-1">
              See how our CA advisory process delivers peace of mind
            </h4>
          </div>
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {videoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setVideoModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-4xl bg-gray-900 rounded-3xl overflow-hidden elev-3 aspect-video border border-ln-line"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setVideoModalOpen(false)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-ln-s3 text-white hover:bg-ln-s1/20 flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Agrawal Mathur & Associates Video Overview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
