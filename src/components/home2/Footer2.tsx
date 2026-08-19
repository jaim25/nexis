'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, Send, Globe, Share2, MessageCircle } from 'lucide-react';

export default function Footer2() {
  return (
    <footer className="bg-ln-canvas text-white pt-20 pb-10 border-t border-ln-line relative overflow-hidden">
      {/* Subtle ambient light */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-ln-primary/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-ln-line">
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-4">
            <Link href="/home2" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-ln-primary elev-1">
                <span className="font-grotesk font-semibold text-sm text-white">AMA</span>
              </div>
              <div>
                <div className="font-grotesk font-semibold text-lg text-white leading-tight">
                  Agrawal Mathur
                </div>
                <div className="font-sans text-[0.65rem] text-ln-primary tracking-[0.15em] uppercase">
                  &amp; Associates
                </div>
              </div>
            </Link>

            <p className="text-ln-tertiary text-sm leading-relaxed mb-6">
              Full-service Chartered Accountancy &amp; financial advisory firm committed to
              integrity, accuracy, and client success across Roorkee, Uttarakhand, and Pan-India.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-ln-s2 border border-ln-line flex items-center justify-center text-ln-muted hover:bg-ln-primary hover:text-white hover:border-ln-primary transition-all"
                aria-label="Website"
              >
                <Globe size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-ln-s2 border border-ln-line flex items-center justify-center text-ln-muted hover:bg-ln-primary hover:text-white hover:border-ln-primary transition-all"
                aria-label="Share link"
              >
                <Share2 size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-ln-s2 border border-ln-line flex items-center justify-center text-ln-muted hover:bg-ln-primary hover:text-white hover:border-ln-primary transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-ln-s2 border border-ln-line flex items-center justify-center text-ln-muted hover:bg-ln-primary hover:text-white hover:border-ln-primary transition-all"
                aria-label="Email Us"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-grotesk text-xs font-semibold uppercase tracking-wider text-ln-subtle mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-ln-tertiary">
              <li>
                <Link href="/home2" className="hover:text-ln-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/home2#about" className="hover:text-ln-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/home2#services" className="hover:text-ln-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/calculators" className="hover:text-ln-primary transition-colors">
                  Calculators
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-ln-primary transition-colors">
                  Blog &amp; News
                </Link>
              </li>
              <li>
                <Link href="/" className="text-ln-primary hover:underline">
                  Home 1 Layout
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h4 className="font-grotesk text-xs font-semibold uppercase tracking-wider text-ln-subtle mb-5">
              Key Services
            </h4>
            <ul className="space-y-3 text-sm text-ln-tertiary">
              <li>ITR Return Filing</li>
              <li>GST Registration &amp; Returns</li>
              <li>Pvt Ltd &amp; LLP Incorporation</li>
              <li>ROC Annual Compliance</li>
              <li>Statutory &amp; Internal Audits</li>
              <li>Tax Planning &amp; Advisory</li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="font-grotesk text-xs font-semibold uppercase tracking-wider text-ln-subtle mb-5">
              Newsletter
            </h4>
            <p className="text-xs text-ln-tertiary mb-4 leading-relaxed">
              Subscribe for critical tax compliance updates and financial insights.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Subscribed!');
              }}
              className="space-y-3"
            >
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-ln-s2 border border-ln-line text-sm text-white placeholder-ln-tertiary outline-none focus:border-ln-primary transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 bottom-2 px-3 rounded-lg bg-ln-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                  aria-label="Submit newsletter email"
                >
                  <Send size={14} />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-ln-subtle gap-4">
          <div>
            &copy; {new Date().getFullYear()} Agrawal Mathur &amp; Associates. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-ln-muted transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-ln-muted transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-ln-muted transition-colors">
              Disclaimer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
