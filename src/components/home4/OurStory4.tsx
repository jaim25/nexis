'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Eye,
  Target,
  Award,
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  Handshake,
  Compass,
  Zap,
} from 'lucide-react';

const crossBlocks = [
  {
    id: 'integrity',
    title: 'INTEGRITY',
    tagline: 'ETHICAL ADVISORY FIRST',
    icon: Shield,
    color: 'bg-nt-orange',
    borderColor: 'border-orange-400',
    shadowColor: 'shadow-orange-500/30',
    desc: 'We uphold the highest professional and ethical standards across every tax filing, audit engagement, and corporate advisory.',
    metrics: '100% ICAI Compliance',
  },
  {
    id: 'transparency',
    title: 'TRANSPARENCY',
    tagline: 'HONEST & CLEAR REPORTING',
    icon: Eye,
    color: 'bg-nt-primary',
    borderColor: 'border-nt-gold',
    shadowColor: '',
    desc: 'Clear communication, transparent fee structures, and real-time dashboard visibility into your filings and compliance deadlines.',
    metrics: 'No Hidden Fees',
  },
  {
    id: 'accuracy',
    title: 'ACCURACY',
    tagline: 'ZERO-ERROR TAX FILINGS',
    icon: Target,
    color: 'bg-nt-teal',
    borderColor: 'border-nt-teal',
    shadowColor: '',
    desc: 'Meticulous double-check auditing to ensure every deduction is legitimately claimed and every return is error-free.',
    metrics: '99.9% Audit Accuracy',
  },
  {
    id: 'excellence',
    title: 'EXCELLENCE',
    tagline: 'PROVEN CLIENT OUTCOMES',
    icon: Award,
    color: 'from-rose-500 to-red-600',
    borderColor: 'border-rose-400',
    shadowColor: 'shadow-rose-500/30',
    desc: '15+ years of delivering high-impact tax savings, MCA incorporations, and statutory audit excellence for clients across India.',
    metrics: '500+ Satisfied Firms',
  },
];

export default function OurStory4() {
  const [selectedBlock, setSelectedBlock] = useState<number>(0);
  const activeBlock = crossBlocks[selectedBlock];

  return (
    <section id="about" className="py-24 md:py-32 bg-nt-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: 3D 4-Block Isometric Perspective Cross Diagram */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative flex flex-col items-center justify-center"
          >
            {/* 3D Cross Container */}
            <div className="relative w-full max-w-md aspect-square p-6 flex items-center justify-center">
              {/* Central Axis Connecting Ring */}
              <div className="absolute w-36 h-36 rounded-full border-4 border-dashed border-nt-line animate-spin-slow pointer-events-none" />

              {/* Center Emblem */}
              <div className="relative z-20 w-20 h-20 rounded-2xl bg-nt-navy text-nt-gold flex items-center justify-center elev-3 border-2 border-nt-primary nt-display text-xl">
                AMA
              </div>

              {/* 4 Isometric Cross Blocks (Top-Left, Top-Right, Bottom-Left, Bottom-Right) */}
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-6 p-4">
                {crossBlocks.map((block, idx) => {
                  const isSelected = selectedBlock === idx;
                  const IconComp = block.icon;

                  return (
                    <motion.div
                      key={block.id}
                      onClick={() => setSelectedBlock(idx)}
                      onMouseEnter={() => setSelectedBlock(idx)}
                      whileHover={{ scale: 1.08, zIndex: 30 }}
                      animate={isSelected ? { scale: 1.05, y: -4 } : { scale: 1, y: 0 }}
                      className={`relative rounded-3xl p-6 bg-gradient-to-br ${block.color} text-white elev-2 cursor-pointer flex flex-col items-center justify-center text-center border-2 ${block.borderColor} ${block.shadowColor} transition-all duration-300 ${
                        isSelected
                          ? 'ring-4 ring-nt-primary elev-3'
                          : 'opacity-90 hover:opacity-100'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-3 shadow-inner">
                        <IconComp size={24} />
                      </div>
                      <h4 className="nt-display text-sm tracking-wider">{block.title}</h4>
                      <span className="mt-1 text-[10px] font-extrabold uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded-full">
                        {block.metrics}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: About Us & Interactive Selected Block Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="text-xs font-extrabold uppercase tracking-[0.25em] text-nt-primary mb-2">
              ABOUT US
            </div>
            <h2 className="nt-display text-3xl sm:text-5xl text-nt-ink mb-6">Our story</h2>

            <p className="text-nt-charcoal text-base leading-relaxed mb-8">
              Agrawal Mathur &amp; Associates is a full-service Chartered Accountancy firm
              headquartered in Roorkee, Uttarakhand. Over fifteen years, we have built a reputation
              on 4 foundational pillars: Integrity, Transparency, Accuracy, and Excellence.
            </p>

            {/* Dynamic Card Display for Selected Cross Block */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedBlock}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl p-6 sm:p-8 elev-2 border border-nt-line mb-8"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-r ${activeBlock.color} text-white flex items-center justify-center font-bold elev-1`}
                  >
                    <activeBlock.icon size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-nt-primary">
                      PILLAR 0{selectedBlock + 1}
                    </span>
                    <h4 className="nt-display text-lg text-nt-ink">
                      {activeBlock.title} &mdash; {activeBlock.tagline}
                    </h4>
                  </div>
                </div>

                <p className="text-nt-charcoal text-sm leading-relaxed mb-4">{activeBlock.desc}</p>

                <div className="inline-flex items-center gap-2 text-xs font-extrabold text-nt-ink bg-nt-surface px-3 py-1.5 rounded-lg border border-nt-line">
                  <CheckCircle2 size={15} className="text-nt-primary" />
                  <span>{activeBlock.metrics}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <a
              href="#contact"
              className="px-8 py-4 rounded-full text-sm font-medium text-white bg-nt-navy hover:bg-nt-navy-mid transition-colors elev-2 inline-flex items-center gap-2"
            >
              Consult With Our Experts <ArrowRight size={15} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
