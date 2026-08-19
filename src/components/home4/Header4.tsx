'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, Clock, Menu, X, Sparkles, ChevronDown, Globe, Share2 } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const homeOptions = [
  { name: 'Home 1', path: '/', badge: 'Default Dark', desc: 'Royal blue & interactive tax slider' },
  { name: 'Home 2', path: '/home2', badge: 'Light Lavender', desc: 'Floating cards & video modal' },
  { name: 'Home 3', path: '/home3', badge: 'Navy & Gold', desc: 'Finoffice style & stats' },
  { name: 'Home 4', path: '/home4', badge: '3D Pyramid', desc: 'Polygon mesh & chalkboard' },
  { name: 'Home 5', path: '/home5', badge: 'Solid Indigo', desc: 'Editorial minimal design' },
];

const navLinks = [
  { name: 'About', path: '/home4#about' },
  { name: 'Services', path: '/home4#services' },
  { name: 'Calculators', path: '/calculators' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/home4#contact' },
];

export default function Header4() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setHomeDropdownOpen(false);
  }, [pathname]);

  const isHomeActive =
    pathname === '/' ||
    pathname === '/home2' ||
    pathname === '/home3' ||
    pathname === '/home4' ||
    pathname === '/home5';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Contact Bar */}
      <div className="hidden md:block bg-gray-900 text-white/70 text-xs py-2 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone size={13} className="text-nt-gold" />
              <span>+91 755 429 3273</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={13} className="text-nt-gold" />
              <span>contact@agrawalmathur.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={13} className="text-nt-teal" />
              <span>Mon - Sat: 10:00 AM - 6:00 PM</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-white/60">
            <div className="flex items-center gap-2">
              <a href="#" className="hover:text-nt-gold transition-colors" aria-label="Website">
                <Globe size={13} />
              </a>
              <a href="#" className="hover:text-nt-gold transition-colors" aria-label="Share">
                <Share2 size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-nt-navy/95 backdrop-blur-xl border-b border-white/10 elev-3 py-3'
            : 'bg-nt-navy py-4 border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/home4" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-tr from-nt-primary via-orange-500 to-nt-teal elev-1 group-hover:scale-105 transition-transform">
              <span className="nt-display text-sm text-white">AMA</span>
            </div>
            <div className="leading-tight">
              <div className="nt-display text-lg text-white tracking-wide">Agrawal Mathur</div>
              <div className="font-sans font-bold text-[0.65rem] text-nt-teal tracking-[0.2em] uppercase">
                &amp; Associates
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Home Dropdown Menu */}
            <div
              className="relative"
              onMouseEnter={() => setHomeDropdownOpen(true)}
              onMouseLeave={() => setHomeDropdownOpen(false)}
            >
              <button
                onClick={() => setHomeDropdownOpen((v) => !v)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 ${
                  isHomeActive
                    ? 'text-nt-gold bg-nt-primary/10'
                    : 'text-white/80 hover:text-nt-gold hover:bg-white/5'
                }`}
                aria-expanded={homeDropdownOpen}
              >
                <span>Home</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${homeDropdownOpen ? 'rotate-180 text-nt-gold' : 'text-white/60'}`}
                />
              </button>

              <AnimatePresence>
                {homeDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 mt-1.5 w-72 rounded-2xl bg-nt-navy/98 backdrop-blur-2xl border border-nt-primary/30 elev-3 p-2 z-50 overflow-hidden"
                  >
                    <div className="text-[10px] font-extrabold uppercase tracking-widest text-nt-gold px-3 py-2 flex items-center gap-1.5 border-b border-white/10 mb-1">
                      <Sparkles size={12} /> Select Home Variation
                    </div>
                    {homeOptions.map((opt) => {
                      const isActive = pathname === opt.path;
                      return (
                        <Link
                          key={opt.path}
                          href={opt.path}
                          onClick={() => setHomeDropdownOpen(false)}
                          className={`flex items-center justify-between p-2.5 rounded-xl transition-all ${
                            isActive
                              ? 'bg-nt-primary/20 text-nt-gold font-bold border border-nt-primary/40'
                              : 'text-white/80 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <div>
                            <div className="text-sm font-bold flex items-center gap-2">
                              {opt.name}
                              {isActive && (
                                <span className="w-1.5 h-1.5 rounded-full bg-nt-primary animate-pulse" />
                              )}
                            </div>
                            <div className="text-[11px] text-white/60 font-normal">{opt.desc}</div>
                          </div>
                          <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-md bg-white/10 text-nt-gold uppercase">
                            {opt.badge}
                          </span>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* General Links */}
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                    isActive
                      ? 'text-nt-gold bg-nt-primary/10'
                      : 'text-white/80 hover:text-nt-gold hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Search Trigger / Call CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-full text-sm font-medium bg-nt-primary text-white hover:elev-2 transition-all hover:-translate-y-0.5"
            >
              Consult Now
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-nt-navy border-b border-white/10 overflow-hidden"
          >
            <div className="px-5 py-6 flex flex-col gap-2">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-nt-gold px-2 py-1">
                Home Layouts
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {homeOptions.map((opt) => (
                  <Link
                    key={opt.path}
                    href={opt.path}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                      pathname === opt.path
                        ? 'bg-nt-primary text-gray-900'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {opt.name} ({opt.badge})
                  </Link>
                ))}
              </div>

              <div className="text-[10px] font-extrabold uppercase tracking-widest text-white/60 px-2 py-1">
                Navigation
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className="text-white/90 hover:text-nt-gold text-sm font-semibold uppercase tracking-wider py-2 border-b border-white/10"
                >
                  {link.name}
                </Link>
              ))}

              <a
                href="#contact"
                className="mt-3 px-5 py-3 rounded-full text-sm font-medium bg-nt-primary text-white flex items-center justify-center gap-2"
              >
                Consult Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
