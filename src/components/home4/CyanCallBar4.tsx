'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, Send } from 'lucide-react';

export default function CyanCallBar4() {
  return (
    <section className="py-8 bg-nt-teal text-white relative elev-2">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Phone & Email Highlights */}
          <div className="flex flex-wrap items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                <Phone size={18} />
              </div>
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-white/70">
                  CALL ADVISOR
                </div>
                <a
                  href="tel:+917554293273"
                  className="nt-display font-extrabold text-base sm:text-lg text-white hover:underline"
                >
                  +91 755 429 3273
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                <Mail size={18} />
              </div>
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-white/70">
                  EMAIL SUPPORT
                </div>
                <a
                  href="mailto:contact@agrawalmathur.com"
                  className="nt-display font-extrabold text-base sm:text-lg text-white hover:underline"
                >
                  contact@agrawalmathur.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Subscribe/Search Field */}
          <div className="w-full md:w-auto">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Subscribed to advisory updates!');
              }}
              className="flex items-center p-1 bg-white/15 backdrop-blur-md rounded-full border border-white/30"
            >
              <input
                type="email"
                placeholder="Enter email address..."
                required
                className="px-4 py-2 text-xs text-white placeholder-white/60 bg-transparent outline-none w-48 sm:w-60"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-full text-xs font-bold bg-white text-nt-teal hover:bg-nt-mint transition-colors flex items-center gap-1"
              >
                <span>Subscribe</span>
                <Send size={12} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
