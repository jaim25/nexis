'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Sparkles, FileText, ArrowRight, ShieldCheck } from 'lucide-react';
import ScrollCanvasFallback from './ScrollCanvasFallback';

export interface Stage {
  id: string;
  start: number;
  end: number;
  eyebrow: string;
  heading: string;
  body: string;
  badge?: string;
  callout?: { x: number; y: number; label: string } | null;
  stat?: string;
}

interface ScrollVideoStoryProps {
  stages: Stage[];
  videoSrc?: string;
  className?: string;
}

export default function ScrollVideoStory({
  stages,
  videoSrc = '/videos/ca-filing.mp4',
  className = '',
}: ScrollVideoStoryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [readAsText, setReadAsText] = useState(false);

  const totalDuration = useMemo(() => {
    return stages.length > 0 ? stages[stages.length - 1].end : 10.0;
  }, [stages]);

  const currentTime = useMemo(() => {
    return scrollProgress * totalDuration;
  }, [scrollProgress, totalDuration]);

  // Determine active stage from currentTime
  useEffect(() => {
    const idx = stages.findIndex((s) => currentTime >= s.start && currentTime <= s.end);
    if (idx !== -1 && idx !== currentStageIndex) {
      setCurrentStageIndex(idx);
    } else if (idx === -1 && currentTime >= totalDuration && stages.length > 0) {
      setCurrentStageIndex(stages.length - 1);
    }
  }, [currentTime, stages, currentStageIndex, totalDuration]);

  // Prime video for mobile iOS Safari & Android
  const handleVideoReady = () => {
    setVideoLoaded(true);
    setHasVideoError(false);
    if (videoRef.current) {
      // Safe iOS priming
      const v = videoRef.current;
      v.currentTime = 0;
      const playPromise = v.play();
      if (playPromise !== undefined) {
        playPromise.then(() => v.pause()).catch(() => {});
      }
    }
  };

  // Scroll listener mapped via requestAnimationFrame for 60fps responsiveness
  useEffect(() => {
    let animFrame: number;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height - windowHeight;

      if (totalScrollable <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / totalScrollable));
      setScrollProgress(progress);

      // Scrub real video if available and ready
      if (videoRef.current && videoLoaded && !hasVideoError) {
        const v = videoRef.current;
        const targetDuration = v.duration && !isNaN(v.duration) ? v.duration : totalDuration;
        const targetTime = progress * targetDuration;
        if (Math.abs(v.currentTime - targetTime) > 0.03) {
          v.currentTime = targetTime;
        }
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(animFrame);
      animFrame = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animFrame);
    };
  }, [totalDuration, videoLoaded, hasVideoError]);

  // Jump to specific stage on click
  const jumpToStage = (index: number) => {
    if (!containerRef.current) return;
    const stage = stages[index];
    if (!stage) return;

    const stageProgress = (stage.start + (stage.end - stage.start) * 0.3) / totalDuration;
    const rect = containerRef.current.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const totalScrollable = containerRef.current.clientHeight - window.innerHeight;
    const targetScrollY = containerTop + stageProgress * totalScrollable;

    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  const activeStage = stages[currentStageIndex] || stages[0];

  return (
    <div className={`relative ${className}`}>
      {/* Accessibility / SEO toggle bar */}
      <div className="mx-auto max-w-7xl px-5 md:px-8 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300 border border-amber-400/20">
            <Sparkles size={13} className="text-amber-400" /> 10-Second Physical Filing Story
          </span>
          <span className="text-xs text-white/50 hidden sm:inline">
            Scroll to scrub through the 9 audit & filing stages
          </span>
        </div>

        <button
          onClick={() => setReadAsText(!readAsText)}
          className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
        >
          <FileText size={13} /> {readAsText ? 'Show Interactive Scrubber' : 'Read as Plain Text (SEO/Audit)'}
        </button>
      </div>

      {readAsText ? (
        // Plain text accessible version for screen-readers & SEO
        <div className="mx-auto max-w-4xl px-5 md:px-8 py-10">
          <div className="grid gap-6">
            {stages.map((stage, _idx) => (
              <div key={stage.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono font-bold text-amber-400">{stage.eyebrow}</span>
                  <span className="text-xs text-white/40">({stage.start}s – {stage.end}s)</span>
                  {stage.badge && (
                    <span className="text-[11px] bg-white/10 px-2 py-0.5 rounded text-white/80">
                      {stage.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{stage.heading}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{stage.body}</p>
                {stage.stat && (
                  <div className="mt-3 inline-block text-xs font-semibold text-amber-300">
                    Statutory Metric: {stage.stat}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Full interactive top-to-bottom scroll-driven experience
        <div
          ref={containerRef}
          className="relative h-[550vh] bg-gradient-to-b from-transparent via-[#0d111a] to-transparent"
        >
          {/* Sticky viewport */}
          <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden px-5 md:px-8 py-6">
            <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* LEFT COLUMN: Stage Copy, Eyebrow, Progress Rail (Desktop: 5 cols, Mobile: stacked below) */}
              <div className="lg:col-span-5 flex flex-col justify-center z-10 order-2 lg:order-1">
                
                {/* Stage metadata badge */}
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="font-mono text-xs font-bold tracking-widest text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded border border-amber-400/25">
                    {activeStage.eyebrow}
                  </span>
                  <span className="text-xs font-mono text-white/40">
                    {currentTime.toFixed(1)}s / {totalDuration.toFixed(1)}s
                  </span>
                  {activeStage.badge && (
                    <span className="text-xs text-white/60 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      {activeStage.badge}
                    </span>
                  )}
                </div>

                {/* Animated Heading & Body */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4"
                  >
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                      {activeStage.heading}
                    </h2>
                    <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-lg">
                      {activeStage.body}
                    </p>

                    {activeStage.stat && (
                      <div className="inline-flex items-center gap-2 rounded-xl bg-amber-400/10 border border-amber-400/20 px-3.5 py-2 text-xs font-semibold text-amber-300">
                        <ShieldCheck size={16} className="text-amber-400" />
                        <span>{activeStage.stat}</span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Interactive Progress Rail */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="flex items-center justify-between text-xs text-white/50 mb-3">
                    <span className="font-semibold uppercase tracking-wider text-white/70">
                      Filing Journey Pipeline
                    </span>
                    <span className="font-mono text-amber-400 font-bold">
                      {Math.round(scrollProgress * 100)}%
                    </span>
                  </div>

                  {/* Stage Jump Dots */}
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {stages.map((st, i) => {
                      const isActive = i === currentStageIndex;
                      const isPast = i < currentStageIndex;

                      return (
                        <button
                          key={st.id}
                          onClick={() => jumpToStage(i)}
                          title={`Jump to Stage ${st.id}: ${st.heading}`}
                          className={`group relative flex-1 h-2 sm:h-2.5 rounded-full transition-all duration-300 ${
                            isActive
                              ? 'bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.6)] ring-2 ring-amber-400/40'
                              : isPast
                              ? 'bg-white/40 hover:bg-white/60'
                              : 'bg-white/10 hover:bg-white/20'
                          }`}
                        >
                          <span className="sr-only">Stage {st.id}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Quick Stage Labels */}
                  <div className="mt-2.5 flex justify-between text-[10px] font-mono text-white/30">
                    <span>01 Records</span>
                    <span>04 2B Recon</span>
                    <span>06 UDIN Seal</span>
                    <span>09 Peace</span>
                  </div>
                </div>

                {/* Consultation Quick CTA */}
                <div className="mt-6 flex items-center gap-3">
                  <a
                    href="#consultation"
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-black transition-all hover:bg-amber-300 hover:shadow-lg hover:shadow-amber-400/20"
                  >
                    Engage Our Practice <ArrowRight size={14} />
                  </a>
                  <a
                    href="#regime"
                    className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-white transition-colors"
                  >
                    Compare Tax Regimes <ChevronRight size={14} />
                  </a>
                </div>
              </div>

              {/* RIGHT COLUMN: Interactive Video / Canvas Scrubber Viewport (Desktop: 7 cols) */}
              <div className="lg:col-span-7 relative order-1 lg:order-2">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#0a0d14] border border-white/10 shadow-2xl shadow-black/80">
                  
                  {/* Real Video Element (Loads if available) */}
                  <video
                    ref={videoRef}
                    src={videoSrc}
                    playsInline
                    muted
                    preload="auto"
                    onLoadedMetadata={handleVideoReady}
                    onCanPlay={handleVideoReady}
                    onLoadedData={handleVideoReady}
                    onError={() => setHasVideoError(true)}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                      videoLoaded && !hasVideoError ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  />

                  {/* High-Performance Canvas & Physics Engine (Fallback & Instant Engine) */}
                  {(!videoLoaded || hasVideoError) && (
                    <ScrollCanvasFallback
                      progress={scrollProgress}
                      currentTime={currentTime}
                      className="absolute inset-0 w-full h-full"
                    />
                  )}

                  {/* Interactive Pinned Radar Callout Point */}
                  <AnimatePresence>
                    {activeStage.callout && (
                      <motion.div
                        key={activeStage.id + '-callout'}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.3 }}
                        style={{
                          left: `${activeStage.callout.x}%`,
                          top: `${activeStage.callout.y}%`,
                        }}
                        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20"
                      >
                        <div className="relative flex items-center">
                          {/* Pulsing Core Radar */}
                          <span className="relative flex h-4 w-4">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500 border-2 border-white" />
                          </span>

                          {/* Callout Tag */}
                          <div className="ml-3 whitespace-nowrap rounded-lg bg-black/85 backdrop-blur-md px-3 py-1 text-xs font-semibold text-amber-300 border border-amber-400/30 shadow-xl">
                            {activeStage.callout.label}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Viewport Overlay Badges */}
                  <div className="pointer-events-none absolute top-4 right-4 z-20 flex items-center gap-2">
                    <span className="rounded-full bg-black/70 backdrop-blur-md px-2.5 py-1 text-[11px] font-mono text-white/80 border border-white/10">
                      {videoLoaded && !hasVideoError ? 'VEOSCRUB 4K' : 'PHYSICS ENGINE SIM'}
                    </span>
                  </div>

                  <div className="pointer-events-none absolute bottom-4 left-4 z-20 text-[11px] text-white/50 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10">
                    Stage {activeStage.id}: {activeStage.heading}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Statutory Footer Disclaimer per Flow spec */}
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-6 text-center text-xs text-white/40 border-t border-white/5">
        This animation and accompanying text are general information only and do not constitute formal professional tax advice. Statutory rates and rules under the Income Tax Act & GST Act are subject to change. Consult Agrawal Mathur &amp; Associates regarding your entity.
      </div>
    </div>
  );
}
