import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/#services' },
    { name: 'Tools & Utilities', path: '/#tools' },
    { name: 'Compliance Calendar', path: '/calendar' },
    { name: 'Latest Updates', path: '/updates' },
    { name: 'Digital Library', path: '/library' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || location.pathname !== '/'
          ? 'bg-navy-900/95 backdrop-blur-xl border-b border-brand-400/20 shadow-2xl py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-vivid-pink to-rose-pink shadow-[0_2px_12px_rgba(255,29,88,0.4)] group-hover:scale-105 transition-transform">
            <span className="font-serif font-bold text-sm text-white">AMA</span>
          </div>
          <div className="leading-tight hidden sm:block">
            <div className="font-serif font-bold text-base text-white leading-tight">Agrawal Mathur</div>
            <div className="font-sans font-normal text-[0.65rem] text-electric-cyan tracking-[0.12em] uppercase">
              & Associates
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path || (location.pathname === '/' && link.path.startsWith('/#') && location.hash === link.path.substring(1));
            return (
            <Link 
              key={link.name} 
              to={link.path}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:text-electric-cyan ${
                isActive ? 'text-electric-cyan bg-electric-cyan/15' : 'text-white/80'
              }`}
            >
              {link.name}
            </Link>
          )})}
          <a 
            href="tel:07554293273" 
            className="ml-4 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 bg-gradient-to-br from-vivid-pink to-rose-pink text-white font-sans flex items-center gap-1.5 shadow-md hover:shadow-vivid-pink/30"
          >
            <Phone size={14} className="stroke-[2.5px]" /> Call Us
          </a>
        </nav>

        <button 
          className="lg:hidden text-white p-2 hover:text-brand-400 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-navy-950/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-5 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  className="text-white/90 hover:text-brand-400 font-medium text-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
