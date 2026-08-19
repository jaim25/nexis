'use client';

import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';

export default function ConsultationForm4() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-nt-navy text-white relative overflow-hidden">
      {/* Chalkboard Doodles Vector Accent Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="chalkboard-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path
                d="M 80 0 L 0 0 0 80"
                fill="none"
                stroke="#5645d4"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#chalkboard-grid)" />
        </svg>
      </div>

      <div className="relative max-w-5xl mx-auto px-5 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-medium bg-nt-primary/20 text-nt-gold border border-nt-primary/30 mb-4"
        >
          <Sparkles size={14} />
          <span>GET IN TOUCH</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="nt-display text-3xl sm:text-5xl text-white mb-12"
        >
          A FREE CONSULTATION
        </motion.h2>

        {/* 4-Field Form Box Container */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          onSubmit={(e) => {
            e.preventDefault();
            alert('Consultation request submitted! Our CA experts will contact you shortly.');
          }}
          className="bg-white/5 backdrop-blur-md rounded-3xl p-8 sm:p-12 border border-white/10 elev-3 space-y-6"
        >
          <div className="grid sm:grid-cols-3 gap-6">
            <input
              type="text"
              placeholder="Your Name *"
              required
              className="w-full px-5 py-4 rounded-xl bg-white text-nt-ink placeholder-nt-slate text-sm font-medium outline-none focus:ring-2 focus:ring-nt-primary transition-all shadow-inner"
            />
            <input
              type="email"
              placeholder="Your Email *"
              required
              className="w-full px-5 py-4 rounded-xl bg-white text-nt-ink placeholder-nt-slate text-sm font-medium outline-none focus:ring-2 focus:ring-nt-primary transition-all shadow-inner"
            />
            <input
              type="tel"
              placeholder="Your Phone *"
              required
              className="w-full px-5 py-4 rounded-xl bg-white text-nt-ink placeholder-nt-slate text-sm font-medium outline-none focus:ring-2 focus:ring-nt-primary transition-all shadow-inner"
            />
          </div>

          <select
            required
            className="w-full px-5 py-4 rounded-xl bg-white text-nt-ink text-sm font-medium outline-none focus:ring-2 focus:ring-nt-primary transition-all shadow-inner"
          >
            <option value="">Select Required Service...</option>
            <option value="itr">Income Tax Return (ITR) Filing</option>
            <option value="gst">GST Registration &amp; Filings</option>
            <option value="audit">Statutory &amp; Internal Audits</option>
            <option value="inc">Company / LLP Incorporation</option>
            <option value="advisory">Wealth &amp; Tax Advisory</option>
          </select>

          <button
            type="submit"
            className="w-full py-4 rounded-xl text-sm font-medium text-nt-ink bg-nt-primary hover:elev-2 transition-all flex items-center justify-center gap-2"
          >
            <span>SUBMIT NOW</span>
            <Send size={15} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}
