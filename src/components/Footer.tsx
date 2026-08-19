'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Footer2 from '@/components/home2/Footer2';
import Footer3 from '@/components/home3/Footer3';
import Footer4 from '@/components/home4/Footer4';
import Footer5 from '@/components/home5/Footer5';

/** /home6…/home11 render their own ThemedFooter inside the page, so the
 *  layout-level footer stands down for them rather than doubling up. */
const selfChromed = ['/home6', '/home7', '/home8', '/home9', '/home10', '/home11'];

export default function Footer() {
  const pathname = usePathname();

  if (selfChromed.includes(pathname)) {
    return null;
  }

  if (pathname === '/home2') {
    return <Footer2 />;
  }

  if (pathname === '/home3') {
    return <Footer3 />;
  }

  if (pathname === '/home4') {
    return <Footer4 />;
  }

  if (pathname === '/home5') {
    return <Footer5 />;
  }

  return (
    <footer className="bg-sp-dark pt-20 pb-10 border-t border-sp-line relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="footer-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00DDFF" strokeWidth="1"></path>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footer-grid)"></rect>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-sp-primary">
                <span className="sp-display text-sm text-white">AMA</span>
              </div>
              <div className="leading-tight">
                <div className="sp-display text-lg text-white">Agrawal Mathur</div>
                <div className="font-sans text-[0.65rem] text-sp-primary tracking-[0.12em] uppercase">
                  &amp; Associates
                </div>
              </div>
            </Link>
            <p className="text-sm text-white/70 leading-relaxed mb-6">
              Delivering precise, ethical, and client-centric financial advisory services across
              Uttarakhand and Pan-India since 2009.
            </p>
          </div>

          <div>
            <h4 className="sp-display text-white text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Firm', href: '/#about' },
                { label: 'Our Services', href: '/#services' },
                { label: 'Financial Calculators', href: '/calculators' },
                { label: 'Blog', href: '/blog' },
                { label: 'Compliance Calendar', href: '/calendar' },
                { label: 'Latest Updates', href: '/updates' },
                { label: 'Contact Us', href: '/#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-sp-primary-pale transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sp-primary/50"></span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="sp-display text-white text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              {[
                'Income Tax Filing',
                'GST Registration',
                'Company Formation',
                'Statutory Audits',
                'Tax Planning',
                'Startup Advisory',
              ].map((link) => (
                <li key={link}>
                  <Link
                    href="/#services"
                    className="text-sm text-white/70 hover:text-sp-primary-pale transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sp-primary/50"></span> {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="sp-display text-white text-lg mb-6">Contact Details</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/70">
                <MapPin size={18} className="text-sp-primary flex-shrink-0 mt-0.5" />
                <span>
                  123 Finance Hub, Civil Lines,
                  <br />
                  Roorkee, Uttarakhand 247667
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Phone size={18} className="text-sp-primary flex-shrink-0" />
                <a href="tel:+917554293273" className="hover:text-sp-ink transition-colors">
                  +91 755 429 3273
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Mail size={18} className="text-sp-primary flex-shrink-0" />
                <a
                  href="mailto:contact@agrawalmathur.com"
                  className="hover:text-sp-ink transition-colors"
                >
                  contact@agrawalmathur.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Clock size={18} className="text-sp-primary flex-shrink-0" />
                <span>Mon - Sat: 10:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sp-line pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} Agrawal Mathur &amp; Associates. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-white/50 hover:text-sp-primary-soft">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-white/50 hover:text-sp-primary-soft">
              Terms of Service
            </a>
            <Link href="/license" className="text-xs text-white/50 hover:text-sp-primary-soft">
              Site Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
