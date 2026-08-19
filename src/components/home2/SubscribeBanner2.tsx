'use client';

import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';

export default function SubscribeBanner2() {
  return (
    <section className="py-12 bg-ln-s1 relative">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden bg-ln-primary text-white p-8 md:p-14 elev-3 flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          {/* Decorative ambient glowing background circles */}
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-ln-s3 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-ln-primary/20 rounded-full blur-2xl pointer-events-none" />

          {/* Left Text */}
          <div className="max-w-xl text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-ln-s1/15 text-ln-muted backdrop-blur-md mb-4 border border-ln-line-2">
              <Sparkles size={13} className="text-ln-primary animate-pulse" />
              <span>Newsletter &amp; Regulatory Alerts</span>
            </div>
            <h3 className="ln-display text-2xl sm:text-4xl text-white leading-tight">
              Subscribe For Latest Update About Finance
            </h3>
            <p className="text-ln-muted text-sm sm:text-base mt-2 opacity-90">
              Get timely notifications on GST deadlines, Income Tax due dates, and finance updates
              straight to your inbox.
            </p>
          </div>

          {/* Right Input Form */}
          <div className="w-full max-w-md relative z-10">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Subscribed successfully!');
              }}
              className="flex items-center p-1.5 bg-ln-s1/95 backdrop-blur-md rounded-full border border-white/30 elev-2 focus-within:ring-2 focus-within:ring-ln-primary transition-all"
            >
              <input
                type="email"
                placeholder="Enter email address..."
                required
                className="flex-1 px-5 py-3 text-sm text-ln-ink placeholder-ln-tertiary bg-transparent outline-none rounded-full"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-ln-primary hover:bg-ln-primary-hover transition-colors flex items-center gap-2 flex-shrink-0"
              >
                <span>Subscribe</span>
                <Send size={14} />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
