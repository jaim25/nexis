'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const homeOptions = [
  { name: 'Home 1', path: '/', badge: 'Default Dark', desc: 'Royal blue & interactive tax slider' },
  { name: 'Home 2', path: '/home2', badge: 'Light Lavender', desc: 'Floating cards & video modal' },
  { name: 'Home 3', path: '/home3', badge: 'Navy & Gold', desc: 'Finoffice style & stats' },
  { name: 'Home 4', path: '/home4', badge: '3D Pyramid', desc: 'Polygon mesh & chalkboard' },
  { name: 'Home 5', path: '/home5', badge: 'Solid Indigo', desc: 'Editorial minimal design' },
];

export default function Header5() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setHomeDropdownOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Services', href: '/#services' },
    { name: 'Calculators', href: '/calculators' },
    { name: 'Blog', href: '/blog' },
    { name: 'Calendar', href: '/calendar' },
    { name: 'Updates', href: '/updates' },
    { name: 'Library', href: '/library' },
    { name: 'Contact', href: '/#contact' },
  ];

  const isHomeActive =
    pathname === '/' ||
    pathname === '/home2' ||
    pathname === '/home3' ||
    pathname === '/home4' ||
    pathname === '/home5';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
        isScrolled ? 'elev-1 border-b border-fg-line py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/home5" className="flex items-center gap-3 group">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white elev-1"
              style={{ backgroundColor: 'var(--color-fg-ink)' }}
            >
              AMA
            </div>
            <div className="flex flex-col">
              <span className="text-xl fg-display text-fg-ink leading-tight">Agrawal Mathur</span>
              <span className="text-xs font-medium text-fg-mute tracking-wider">
                &amp; ASSOCIATES
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {/* Home Dropdown Menu */}
            <div
              className="relative"
              onMouseEnter={() => setHomeDropdownOpen(true)}
              onMouseLeave={() => setHomeDropdownOpen(false)}
            >
              <button
                onClick={() => setHomeDropdownOpen(!homeDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-full transition-colors"
                style={{
                  color: isHomeActive ? 'var(--color-fg-ink)' : 'var(--color-fg-mute)',
                  backgroundColor: isHomeActive ? 'var(--color-fg-line-soft)' : 'transparent',
                }}
              >
                <span>Home</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${homeDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {homeDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 mt-2 w-72 bg-white rounded-3xl elev-2 border border-fg-line p-2 z-50 overflow-hidden"
                  >
                    <div
                      className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-2 flex items-center gap-1.5 border-b border-fg-line mb-1"
                      style={{ color: 'var(--color-fg-ink)' }}
                    >
                      <Sparkles size={12} /> Select Home Variation
                    </div>
                    {homeOptions.map((opt) => {
                      const isActive = pathname === opt.path;
                      return (
                        <Link
                          key={opt.path}
                          href={opt.path}
                          onClick={() => setHomeDropdownOpen(false)}
                          className="flex items-center justify-between p-2.5 rounded-xl transition-all"
                          style={{
                            color: isActive ? 'var(--color-fg-ink)' : 'var(--color-fg-ink)',
                            backgroundColor: isActive ? 'var(--color-fg-line-soft)' : 'transparent',
                          }}
                        >
                          <div>
                            <div className="text-sm font-bold flex items-center gap-2">
                              {opt.name}
                              {isActive && (
                                <span
                                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                                  style={{ backgroundColor: 'var(--color-fg-ink)' }}
                                />
                              )}
                            </div>
                            <div className="text-[11px] text-fg-mute font-normal">{opt.desc}</div>
                          </div>
                          <span
                            className="text-[9px] font-extrabold px-2 py-0.5 rounded-md uppercase"
                            style={{
                              backgroundColor: 'var(--color-fg-line-soft)',
                              color: 'var(--color-fg-ink)',
                            }}
                          >
                            {opt.badge}
                          </span>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* General Nav Links */}
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium transition-colors"
                style={{
                  color: pathname === link.href ? 'var(--color-fg-ink)' : 'var(--color-fg-mute)',
                }}
              >
                <span className="hover:text-fg-ink transition-colors">{link.name}</span>
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center">
            <a
              href="tel:+917554293273"
              className="flex items-center gap-2 px-6 py-2.5 rounded-full text-white font-medium text-sm transition-transform hover:-translate-y-0.5 elev-1"
              style={{ backgroundColor: 'var(--color-fg-ink)' }}
            >
              <Phone className="w-4 h-4" />
              <span>Call Us</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-fg-mute hover:text-fg-ink"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-fg-line overflow-hidden"
          >
            <div className="px-5 py-6 flex flex-col gap-2">
              <div
                className="text-[10px] font-extrabold uppercase tracking-widest px-2 py-1"
                style={{ color: 'var(--color-fg-ink)' }}
              >
                Home Layouts
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {homeOptions.map((opt) => (
                  <Link
                    key={opt.path}
                    href={opt.path}
                    className="px-3 py-2 rounded-lg text-xs font-bold transition-all"
                    style={{
                      backgroundColor:
                        pathname === opt.path ? 'var(--color-fg-ink)' : 'var(--color-fg-line-soft)',
                      color: pathname === opt.path ? '#FFFFFF' : 'var(--color-fg-ink)',
                    }}
                  >
                    {opt.name} ({opt.badge})
                  </Link>
                ))}
              </div>

              <div className="text-[10px] font-extrabold uppercase tracking-widest text-fg-mute px-2 py-1">
                Navigation
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-fg-mute font-medium text-base py-2 border-b border-fg-line"
                >
                  {link.name}
                </Link>
              ))}

              <a
                href="tel:+917554293273"
                className="mt-3 px-5 py-3 rounded-full text-sm font-semibold text-white flex items-center justify-center gap-2"
                style={{ backgroundColor: 'var(--color-fg-ink)' }}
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
