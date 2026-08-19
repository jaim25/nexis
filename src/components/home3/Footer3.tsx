'use client';

import Link from 'next/link';
import { ArrowUp, Globe, Mail, Phone, MapPin, Share2 } from 'lucide-react';

export default function Footer3() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-ws-soft text-ws-ink pt-16 border-t border-ws-soft">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-16">
          {/* Column 1: SERVICES */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ws-ink mb-6">
              SERVICES
            </h4>
            <ul className="space-y-3 text-sm text-ws-body font-medium">
              <li>
                <Link href="/home3#services" className="hover:text-ws-forest transition-colors">
                  Income Tax Return Filing
                </Link>
              </li>
              <li>
                <Link href="/home3#services" className="hover:text-ws-forest transition-colors">
                  GST Registration &amp; Filings
                </Link>
              </li>
              <li>
                <Link href="/home3#services" className="hover:text-ws-forest transition-colors">
                  Statutory &amp; Internal Audits
                </Link>
              </li>
              <li>
                <Link href="/home3#services" className="hover:text-ws-forest transition-colors">
                  Company &amp; LLP Incorporation
                </Link>
              </li>
              <li>
                <Link href="/home3#services" className="hover:text-ws-forest transition-colors">
                  Financial Advisory &amp; CMA Reports
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: INDUSTRIES */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ws-ink mb-6">
              INDUSTRIES
            </h4>
            <ul className="space-y-3 text-sm text-ws-body font-medium">
              <li>E-Commerce &amp; Retail</li>
              <li>Healthcare &amp; Pharma</li>
              <li>Manufacturing &amp; Export</li>
              <li>Technology &amp; SaaS Startups</li>
              <li>Real Estate &amp; Construction</li>
            </ul>
          </div>

          {/* Column 3: ABOUT */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ws-ink mb-6">
              ABOUT
            </h4>
            <ul className="space-y-3 text-sm text-ws-body font-medium">
              <li>
                <Link href="/home3#about" className="hover:text-ws-forest transition-colors">
                  Firm Profile
                </Link>
              </li>
              <li>
                <Link href="/home3#about" className="hover:text-ws-forest transition-colors">
                  Core Values
                </Link>
              </li>
              <li>
                <Link href="/calculators" className="hover:text-ws-forest transition-colors">
                  Financial Calculators
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-ws-forest transition-colors">
                  Tax Insights &amp; News
                </Link>
              </li>
              <li>
                <Link href="/license" className="hover:text-ws-forest transition-colors">
                  Status &amp; Verification
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: FOLLOW US & CONTACT */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ws-ink mb-6">
              FOLLOW US
            </h4>
            <p className="text-xs text-ws-body leading-relaxed mb-4">
              123 Finance Hub, Civil Lines, Roorkee, Uttarakhand 247667
              <br />
              Call: +91 755 429 3273
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-ws-forest text-ws-forest flex items-center justify-center hover:bg-ws-lime hover:text-ws-ink transition-colors"
                aria-label="Website"
              >
                <Globe size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-ws-forest text-ws-forest flex items-center justify-center hover:bg-ws-lime hover:text-ws-ink transition-colors"
                aria-label="Share"
              >
                <Share2 size={16} />
              </a>
              <a
                href="mailto:contact@agrawalmathur.com"
                className="w-9 h-9 rounded-full bg-ws-forest text-ws-forest flex items-center justify-center hover:bg-ws-lime hover:text-ws-ink transition-colors"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Dark Navy Bottom Bar */}
      <div className="bg-[#0E1E36] text-white py-5 border-t border-ws-pale/20">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            &copy; {new Date().getFullYear()} Agrawal Mathur &amp; Associates. All rights reserved.
          </div>

          {/* Center Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full bg-ws-lime text-[#0E1E36] flex items-center justify-center font-bold elev-1 hover:scale-110 transition-transform"
            aria-label="Scroll to top"
          >
            <ArrowUp size={16} />
          </button>

          <div className="flex gap-4 text-gray-400">
            <a href="#" className="hover:text-ws-forest transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-ws-forest transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
