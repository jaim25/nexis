'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X, ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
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
  { name: 'About', path: '/home3#about' },
  { name: 'Services', path: '/home3#services' },
  { name: 'Calculators', path: '/calculators' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/home3#contact' },
];

export default function Header3() {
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ws-forest/95 backdrop-blur-xl border-b border-ws-pale/20 elev-3 py-3'
          : 'bg-[#162E50]/80 backdrop-blur-md py-4 border-b border-ws-pale/20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/home3" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-ws-lime elev-1  group-hover:scale-105 transition-transform">
            <span className="ws-display text-sm text-ws-ink">AMA</span>
          </div>
          <div className="leading-tight">
            <div className="ws-display text-lg text-white tracking-wide leading-tight">
              Agrawal Mathur
            </div>
            <div className="font-sans font-bold text-[0.65rem] text-ws-lime tracking-[0.2em] uppercase">
              &amp; Associates
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {/* Home Dropdown Menu */}
          <div
            className="relative"
            onMouseEnter={() => setHomeDropdownOpen(true)}
            onMouseLeave={() => setHomeDropdownOpen(false)}
          >
            <button
              onClick={() => setHomeDropdownOpen((v) => !v)}
              className={`px-3.5 py-2 rounded-md text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                isHomeActive ? 'text-ws-lime bg-ws-pale' : 'text-white/80 hover:text-ws-lime'
              }`}
              aria-expanded={homeDropdownOpen}
            >
              <span>Home</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${homeDropdownOpen ? 'rotate-180 text-ws-lime' : 'text-white/60'}`}
              />
            </button>

            <AnimatePresence>
              {homeDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full left-0 mt-1.5 w-72 rounded-2xl bg-ws-forest/98 backdrop-blur-2xl border border-ws-lime/30 elev-3 p-2 z-50 overflow-hidden"
                >
                  <div className="text-[10px] font-extrabold uppercase tracking-widest text-ws-lime px-3 py-2 flex items-center gap-1.5 border-b border-ws-pale/20 mb-1">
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
                            ? 'bg-ws-lime/20 text-ws-lime font-bold border border-ws-lime/40'
                            : 'text-white/90 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-bold flex items-center gap-2">
                            {opt.name}
                            {isActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-ws-lime animate-pulse" />
                            )}
                          </div>
                          <div className="text-[11px] text-white/60 font-normal">{opt.desc}</div>
                        </div>
                        <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-md bg-white/10 text-ws-lime uppercase">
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
                className={`px-3.5 py-2 rounded-md text-sm font-semibold transition-all duration-200 ${
                  isActive ? 'text-ws-lime bg-ws-pale' : 'text-white/80 hover:text-ws-lime'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+917554293273"
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-ws-ink bg-ws-lime hover:bg-ws-lime-active transition-colors elev-2 flex items-center gap-1.5"
          >
            <Phone size={14} className="stroke-[2.5px]" /> Call Us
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

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-ws-forest/98 backdrop-blur-xl border-b border-ws-pale/20 elev-3 overflow-hidden"
          >
            <div className="px-5 py-6 flex flex-col gap-2">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-ws-lime px-2 py-1">
                Home Layouts
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {homeOptions.map((opt) => (
                  <Link
                    key={opt.path}
                    href={opt.path}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                      pathname === opt.path
                        ? 'bg-ws-lime text-ws-ink'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {opt.name} ({opt.badge})
                  </Link>
                ))}
              </div>

              <div className="text-[10px] font-extrabold uppercase tracking-widest text-white/50 px-2 py-1">
                Navigation
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className="text-white/90 hover:text-ws-lime font-medium text-base py-2 border-b border-ws-pale/20"
                >
                  {link.name}
                </Link>
              ))}

              <a
                href="tel:+917554293273"
                className="mt-3 px-5 py-3 rounded-xl text-sm font-semibold bg-ws-lime text-ws-ink flex items-center justify-center gap-2"
              >
                <Phone size={16} /> Call Us Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
