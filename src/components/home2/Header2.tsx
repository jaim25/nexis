'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X, ArrowUpRight, ChevronDown, Sparkles } from 'lucide-react';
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
  { name: 'About', path: '/home2#about' },
  { name: 'Services', path: '/home2#services' },
  { name: 'Calculators', path: '/calculators' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/home2#contact' },
];

export default function Header2() {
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
          ? 'bg-ln-s1/90 backdrop-blur-xl border-b border-ln-line elev-1 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/home2" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-ln-primary elev-1 group-hover:scale-105 transition-transform">
            <span className="font-grotesk font-semibold text-sm text-white">AMA</span>
          </div>
          <div className="leading-tight">
            <div className="font-grotesk font-semibold text-base text-ln-ink leading-tight">
              Agrawal Mathur
            </div>
            <div className="font-sans font-medium text-[0.65rem] text-ln-primary tracking-[0.15em] uppercase">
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
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                isHomeActive
                  ? 'text-ln-primary bg-ln-s3 font-semibold'
                  : 'text-ln-subtle hover:text-ln-primary hover:bg-ln-s2'
              }`}
              aria-expanded={homeDropdownOpen}
            >
              <span>Home</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${homeDropdownOpen ? 'rotate-180 text-ln-primary' : 'text-ln-subtle'}`}
              />
            </button>

            <AnimatePresence>
              {homeDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full left-0 mt-1.5 w-72 rounded-2xl bg-ln-s1 backdrop-blur-2xl border border-ln-line elev-3 p-2 z-50 overflow-hidden"
                >
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-ln-primary px-3 py-2 flex items-center gap-1.5 border-b border-ln-line mb-1">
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
                            ? 'bg-ln-s3 text-ln-primary font-bold border border-ln-line-2'
                            : 'text-ln-muted hover:bg-ln-s2 hover:text-ln-primary'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-bold flex items-center gap-2">
                            {opt.name}
                            {isActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-ln-primary animate-pulse" />
                            )}
                          </div>
                          <div className="text-[11px] text-ln-subtle font-normal">{opt.desc}</div>
                        </div>
                        <span className="text-[9px] font-semibold px-2 py-0.5 rounded-md bg-ln-s2 text-ln-primary uppercase">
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
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'text-ln-primary bg-ln-s3 font-semibold'
                    : 'text-ln-subtle hover:text-ln-primary hover:bg-ln-s2'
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
            href="#contact"
            className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:elev-3 hover:-translate-y-0.5 bg-ln-primary text-white flex items-center gap-2"
          >
            Get Started <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden text-ln-ink p-2 rounded-lg hover:bg-ln-s2 transition-colors"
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
            className="lg:hidden bg-ln-s1/98 backdrop-blur-xl border-b border-ln-line elev-2 overflow-hidden"
          >
            <div className="px-5 py-6 flex flex-col gap-2">
              <div className="text-[10px] font-semibold uppercase tracking-widest text-ln-primary px-2 py-1">
                Home Layouts
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {homeOptions.map((opt) => (
                  <Link
                    key={opt.path}
                    href={opt.path}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                      pathname === opt.path
                        ? 'bg-ln-primary text-white'
                        : 'bg-ln-s2 text-ln-muted hover:bg-ln-s3'
                    }`}
                  >
                    {opt.name} ({opt.badge})
                  </Link>
                ))}
              </div>

              <div className="text-[10px] font-semibold uppercase tracking-widest text-ln-tertiary px-2 py-1">
                Navigation
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className="text-ln-muted hover:text-ln-primary font-medium text-base py-2 border-b border-ln-line"
                >
                  {link.name}
                </Link>
              ))}

              <a
                href="#contact"
                className="mt-3 px-5 py-3 rounded-full text-sm font-semibold bg-ln-primary text-white flex items-center justify-center gap-2"
              >
                Get Started <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
