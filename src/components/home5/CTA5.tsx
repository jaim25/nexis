'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';

export default function CTA5() {
  return (
    <section className="relative w-full py-20 overflow-hidden flex items-center justify-center bg-fg-ink">
      {/* Decorative elements */}
      <motion.div
        className="absolute top-10 left-10 w-8 h-8 rounded-full bg-white opacity-10"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 0.1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-12 h-12 bg-white opacity-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 0.1 }}
        transition={{ duration: 2.5, repeat: Infinity, repeatType: 'reverse', delay: 0.5 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/4 w-4 h-4 rounded-full bg-white opacity-10"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.1 }}
        transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse', delay: 1 }}
      />

      <div className="container mx-auto px-4 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto flex flex-col items-center"
        >
          <h2 className="text-white fg-display text-3xl sm:text-5xl mb-6 leading-tight">
            Ready to Transform Your Financial Future?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-xl">
            Book a free consultation with our experts today and discover how we can help you achieve
            your business and financial goals.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-white rounded-full px-8 py-4 font-bold elev-2 transition-shadow hover:elev-2"
              style={{ color: 'var(--color-fg-ink)' }}
            >
              Book Free Consultation
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-transparent border-2 border-white text-white rounded-full px-8 py-4 font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Phone size={20} />
              Call Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
