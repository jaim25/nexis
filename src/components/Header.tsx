'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Header2 from '@/components/home2/Header2';
import Header3 from '@/components/home3/Header3';
import Header4 from '@/components/home4/Header4';
import Header5 from '@/components/home5/Header5';

import { homeOptions, generalNavLinks, homePaths } from '@/lib/nav';

export default function Header() {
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

  // /home6…/home11 render their own ThemedHeader inside the page.
  if (['/home6', '/home7', '/home8', '/home9', '/home10', '/home11'].includes(pathname)) {
    return null;
  }

  if (pathname === '/home2') {
    return <Header2 />;
  }

  if (pathname === '/home3') {
    return <Header3 />;
  }

  if (pathname === '/home4') {
    return <Header4 />;
  }

  if (pathname === '/home5') {
    return <Header5 />;
  }

  const isHomeActive = homePaths.includes(pathname);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || pathname !== '/'
          ? 'bg-sp-canvas/95 backdrop-blur-xl border-b border-sp-line elev-2 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-sp-primary elev-1 group-hover:scale-105 transition-transform">
            <span className="sp-display text-sm text-white">AMA</span>
          </div>
          <div className="leading-tight hidden sm:block">
            <div className="sp-display text-base text-sp-ink leading-tight">Agrawal Mathur</div>
            <div className="font-sans font-normal text-[0.65rem] text-sp-primary tracking-[0.12em] uppercase">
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
              className={`px-3.5 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                isHomeActive
                  ? 'text-sp-primary bg-sp-primary/10 font-semibold'
                  : 'text-sp-ink-2 hover:text-sp-primary'
              }`}
              aria-expanded={homeDropdownOpen}
            >
              <span>Home</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${homeDropdownOpen ? 'rotate-180 text-sp-primary' : 'text-sp-mute'}`}
              />
            </button>

            <AnimatePresence>
              {homeDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full left-0 mt-1.5 w-72 rounded-2xl bg-sp-canvas backdrop-blur-2xl border border-sp-line elev-2 p-2 z-50 overflow-hidden"
                >
                  <div className="text-[10px] font-extrabold uppercase tracking-widest text-sp-primary px-3 py-2 flex items-center gap-1.5 border-b border-sp-line mb-1">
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
                            ? 'bg-sp-primary/10 text-sp-primary font-bold border border-sp-primary/30'
                            : 'text-sp-ink-2 hover:bg-sp-soft hover:text-sp-ink'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-bold flex items-center gap-2">
                            {opt.name}
                            {isActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-sp-primary animate-pulse" />
                            )}
                          </div>
                          <div className="text-[11px] text-sp-mute font-normal">{opt.desc}</div>
                        </div>
                        <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-md bg-sp-primary/10 text-sp-primary-deep uppercase">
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
          {generalNavLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.name}
                href={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:text-sp-primary focus-visible:text-sp-primary ${
                  isActive ? 'text-sp-primary bg-sp-primary/10' : 'text-sp-ink-2'
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          <a
            href="tel:+917554293273"
            className="ml-4 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:elev-2 hover:-translate-y-0.5 bg-sp-primary text-white font-sans flex items-center gap-1.5 elev-1"
          >
            <Phone size={14} className="stroke-[2.5px]" /> Call Us
          </a>
        </nav>

        {/* Mobile menu toggle button */}
        <button
          className="lg:hidden text-sp-ink p-2.5 -mr-2.5 hover:text-sp-primary transition-colors"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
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
            className="lg:hidden bg-sp-canvas backdrop-blur-xl border-b border-sp-line overflow-hidden"
          >
            <div className="px-5 py-6 flex flex-col gap-1">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-sp-primary px-2 py-1">
                Home Layouts
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {homeOptions.map((opt) => (
                  <Link
                    key={opt.path}
                    href={opt.path}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                      pathname === opt.path
                        ? 'bg-sp-primary text-white'
                        : 'bg-sp-soft text-sp-ink hover:bg-sp-primary/10'
                    }`}
                  >
                    {opt.name} ({opt.badge})
                  </Link>
                ))}
              </div>

              <div className="text-[10px] font-extrabold uppercase tracking-widest text-sp-mute px-2 py-1">
                Navigation
              </div>
              {generalNavLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className="text-sp-ink-2 hover:text-sp-primary font-medium text-base py-2 px-2 rounded-lg hover:bg-white/5"
                >
                  {link.name}
                </Link>
              ))}

              <a
                href="tel:+917554293273"
                className="mt-3 px-5 py-3.5 rounded-lg text-sm font-semibold bg-sp-primary text-white flex items-center justify-center gap-2"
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
