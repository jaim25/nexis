'use client';

import Link from 'next/link';
import { ArrowUp, Globe, Mail, Phone, MapPin, Share2 } from 'lucide-react';
import Image from 'next/image';

const galleryImages = [
  'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=200',
  'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=200',
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=200',
  'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=200',
];

export default function Footer4() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0a1530] text-white pt-16 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-16 border-b border-white/10">
          {/* Column 1: Brand Info */}
          <div>
            <Link href="/home4" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-tr from-nt-primary via-orange-500 to-nt-teal text-white nt-display elev-1">
                AMA
              </div>
              <div>
                <div className="nt-display text-lg text-white">Agrawal Mathur</div>
                <div className="font-sans text-[0.65rem] text-nt-teal tracking-[0.2em] uppercase">
                  &amp; Associates
                </div>
              </div>
            </Link>
            <p className="text-nt-slate text-sm leading-relaxed mb-6">
              Empowering clients with ethical tax planning, GST filings, statutory audits, and
              financial restructuring across Roorkee, Uttarakhand, and Pan-India.
            </p>
            <div className="flex items-center gap-3 text-xs text-nt-slate">
              <MapPin size={14} className="text-nt-gold flex-shrink-0" />
              <span>Civil Lines, Roorkee, Uttarakhand 247667</span>
            </div>
          </div>

          {/* Column 2: Recent Posts */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-nt-gold mb-6">
              Recent posts
            </h4>
            <div className="space-y-4 text-sm">
              <div>
                <Link
                  href="/blog/new-vs-old-tax-regime-fy-2025-26"
                  className="font-semibold text-white/80 hover:text-nt-gold transition-colors line-clamp-1"
                >
                  New vs. Old Tax Regime FY 2025-26 Comparison
                </Link>
                <div className="text-xs text-nt-slate mt-1">August 8, 2026</div>
              </div>
              <div>
                <Link
                  href="/blog/gstr-9-9c-annual-return-checklist"
                  className="font-semibold text-white/80 hover:text-nt-gold transition-colors line-clamp-1"
                >
                  GSTR-9 &amp; 9C Annual Return Audit Checklist
                </Link>
                <div className="text-xs text-nt-slate mt-1">July 28, 2026</div>
              </div>
            </div>
          </div>

          {/* Column 3: Gallery / Instagram */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-nt-gold mb-6">
              Gallery
            </h4>
            <div className="grid grid-cols-2 gap-3 max-w-xs">
              {galleryImages.map((src, i) => (
                <div
                  key={i}
                  className="relative h-20 rounded-xl overflow-hidden border border-white/10 group cursor-pointer"
                >
                  <Image
                    src={src}
                    alt="Gallery item"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-nt-slate">
          <div>
            &copy; {new Date().getFullYear()} Agrawal Mathur &amp; Associates. All rights reserved.
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full bg-nt-primary text-nt-ink flex items-center justify-center font-bold elev-1 hover:scale-110 transition-transform"
            aria-label="Scroll to top"
          >
            <ArrowUp size={16} />
          </button>

          <div className="flex gap-4">
            <a href="#" className="hover:text-nt-gold transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-nt-gold transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
