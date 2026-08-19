'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Sparkles, ArrowRight } from 'lucide-react';
import RotatingBadge from './RotatingBadge';
import { metrics } from '@/lib/ca';

export default function HeroSection() {
  const [videoModal, setVideoModal] = useState(false);

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-[#121417] text-[#FBF9F5]">
      {/* Background Cinematic Video Layer */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/images/interlock-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105"
      >
        <source src="/videos/clip-hero-interlock.mp4" type="video/mp4" />
        <source src="/videos/ca-filing.mp4" type="video/mp4" />
      </video>

      {/* Raking Light Scrim Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-[#121417]/70 to-[#121417]/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#121417] via-[#121417]/50 to-transparent pointer-events-none" />

      {/* Floating Top Right Rotating Badge (from GY theme pattern) */}
      <div className="absolute top-24 right-8 z-20 hidden lg:block">
        <RotatingBadge
          text="BOOK A REVIEW · VERITAS & ASSOCIATES"
          icon={ArrowUpRight}
          bg="#C9A227"
          fg="#121417"
          size={115}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 md:px-8 text-center pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#E4C158] text-xs font-['IBM_Plex_Mono',monospace] tracking-wider uppercase mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#E4C158]" />
          <span>PEER-REVIEWED ICAI PRACTICE · EST. 1998</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-['Fraunces',Georgia,serif] text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight mb-6 text-white"
        >
          Every statutory filing, <br />
          <em className="italic text-[#E4C158] font-light">reconciled</em> to the last rupee.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-base sm:text-lg md:text-xl text-[#FBF9F5]/75 max-w-2xl mx-auto mb-10 font-light leading-relaxed"
        >
          Institutional-grade direct tax advisory, 100% matched GSTR-2B input credit reconciliation, partner-led statutory audit, and seamless electronic portal filing for Indian enterprises.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-['IBM_Plex_Mono',monospace] text-xs"
        >
          <a
            href="#booking"
            className="bg-[#C9A227] text-[#121417] px-6 py-3.5 rounded-sm font-semibold tracking-wider uppercase hover:bg-[#E4C158] transition-all hover:scale-105 shadow-lg shadow-[#C9A227]/20 inline-flex items-center gap-2"
          >
            <span>Book Partner Review</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Pulsing Video Play Button (from GY hero pattern) */}
          <button
            onClick={() => setVideoModal(true)}
            className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3 rounded-sm text-[#FBF9F5] transition-all hover:scale-105 backdrop-blur-md"
          >
            <span className="relative flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E4C158] opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#C9A227]" />
            </span>
            <span className="uppercase tracking-wider">Watch 10s Filing Film</span>
          </button>
        </motion.div>

        {/* Floating Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          <div className="bg-white/5 border border-white/10 backdrop-blur-md p-4 rounded-sm text-center">
            <div className="font-['IBM_Plex_Mono',monospace] text-2xl sm:text-3xl font-bold text-[#E4C158]">
              ₹1,800+ Cr
            </div>
            <div className="text-[11px] text-[#FBF9F5]/60 mt-1 uppercase font-mono">Turnover Audited</div>
          </div>
          <div className="bg-white/5 border border-white/10 backdrop-blur-md p-4 rounded-sm text-center">
            <div className="font-['IBM_Plex_Mono',monospace] text-2xl sm:text-3xl font-bold text-[#E4C158]">
              99.8%
            </div>
            <div className="text-[11px] text-[#FBF9F5]/60 mt-1 uppercase font-mono">On-Time Filing</div>
          </div>
          <div className="bg-white/5 border border-white/10 backdrop-blur-md p-4 rounded-sm text-center">
            <div className="font-['IBM_Plex_Mono',monospace] text-2xl sm:text-3xl font-bold text-[#E4C158]">
              {metrics.years}+ Yrs
            </div>
            <div className="text-[11px] text-[#FBF9F5]/60 mt-1 uppercase font-mono">Practice Standing</div>
          </div>
          <div className="bg-white/5 border border-white/10 backdrop-blur-md p-4 rounded-sm text-center">
            <div className="font-['IBM_Plex_Mono',monospace] text-2xl sm:text-3xl font-bold text-[#E4C158]">
              {metrics.clients}+
            </div>
            <div className="text-[11px] text-[#FBF9F5]/60 mt-1 uppercase font-mono">Active Retainers</div>
          </div>
        </motion.div>
      </div>

      {/* Cinematic Video Modal */}
      <AnimatePresence>
        {videoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
            onClick={() => setVideoModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full bg-[#121417] rounded-sm overflow-hidden border border-[#C9A227]/40 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 bg-[#191C21] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C9A227]" />
                  <span className="font-['Fraunces',Georgia,serif] text-sm text-white">
                    The Physical Metaphor: 10-Second Tax &amp; Statutory Filing Film
                  </span>
                </div>
                <button
                  onClick={() => setVideoModal(false)}
                  className="p-1 rounded text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="aspect-video bg-black relative">
                <video
                  autoPlay
                  controls
                  playsInline
                  className="w-full h-full object-contain"
                >
                  <source src="/videos/ca-filing.mp4" type="video/mp4" />
                </video>
              </div>

              <div className="p-4 bg-[#121417] flex items-center justify-between text-xs text-[#FBF9F5]/60 font-['IBM_Plex_Mono',monospace]">
                <span>9 Continuous Physical Scenes · Zero Hallucinated Text</span>
                <span className="text-[#E4C158]">Google Flow / Veo 4K Master</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
