'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { homeOptions, generalNavLinks, homePaths } from '@/lib/nav';

/**
 * One chrome, themed by class strings.
 *
 * /home2…/home5 each ship a bespoke Header/Footer because they were authored
 * that way. The five newer variants don't need five more copies of the same
 * markup — the nav structure is identical across them and only the surface,
 * ink and accent change. So this takes those as a plain object of Tailwind
 * classes rather than growing five near-duplicate components.
 */
export type ChromeTheme = {
  /** header bar once scrolled (and on every non-home route) */
  bar: string;
  /** logo tile + wordmark */
  logo: string;
  wordmark: string;
  /** nav links, resting and active */
  link: string;
  linkActive: string;
  /** the single filled CTA */
  cta: string;
  /** dropdown + mobile drawer surface */
  panel: string;
  panelItem: string;
  panelItemActive: string;
  /** footer surface + type */
  footer: string;
  footerHeading: string;
  footerText: string;
  footerLink: string;
  /** display-type utility for this language */
  display: string;
  /** rounding personality: e.g. 'rounded-full' or 'rounded-none' */
  radius: string;
};

export function ThemedHeader({ theme }: { theme: ChromeTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [homeOpen, setHomeOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setHomeOpen(false);
  }, [pathname]);

  const isHome = homePaths.includes(pathname);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? `${theme.bar} py-3` : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center ${theme.radius} ${theme.logo}`}
          >
            <span className="text-[11px] font-semibold">AMA</span>
          </span>
          <span className={`hidden leading-tight sm:block ${theme.wordmark}`}>
            <span className={`block text-[15px] ${theme.display}`}>Agrawal Mathur</span>
            <span className="block text-[10px] tracking-[0.14em] uppercase opacity-60">
              &amp; Associates
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setHomeOpen(true)}
            onMouseLeave={() => setHomeOpen(false)}
          >
            <button
              type="button"
              onClick={() => setHomeOpen((v) => !v)}
              aria-expanded={homeOpen}
              className={`flex items-center gap-1.5 px-3.5 py-2 text-sm transition-colors ${theme.radius} ${
                isHome ? theme.linkActive : theme.link
              }`}
            >
              Home
              <ChevronDown
                size={14}
                className={`transition-transform ${homeOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {homeOpen && (
              <div
                className={`absolute top-full left-0 mt-1.5 grid w-[30rem] grid-cols-2 gap-1 p-2 ${theme.radius} ${theme.panel}`}
              >
                {homeOptions.map((opt) => (
                  <Link
                    key={opt.path}
                    href={opt.path}
                    className={`px-3 py-2 text-xs transition-colors ${theme.radius} ${
                      pathname === opt.path ? theme.panelItemActive : theme.panelItem
                    }`}
                  >
                    <span className="block font-medium">{opt.name}</span>
                    <span className="block text-[11px] opacity-60">{opt.badge}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {generalNavLinks.map((l) => (
            <Link
              key={l.name}
              href={l.path}
              className={`px-3 py-2 text-sm transition-colors ${theme.radius} ${
                pathname === l.path ? theme.linkActive : theme.link
              }`}
            >
              {l.name}
            </Link>
          ))}

          <a
            href="tel:+917554293273"
            className={`ml-3 inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium transition-colors ${theme.radius} ${theme.cta}`}
          >
            <Phone size={14} /> Call us
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className={`-mr-2 p-2.5 lg:hidden ${theme.link}`}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className={`mt-3 lg:hidden ${theme.panel}`}>
          <div className="flex flex-col gap-1 px-5 py-5">
            <div className="grid grid-cols-2 gap-1.5 pb-3">
              {homeOptions.map((opt) => (
                <Link
                  key={opt.path}
                  href={opt.path}
                  className={`px-3 py-2 text-xs transition-colors ${theme.radius} ${
                    pathname === opt.path ? theme.panelItemActive : theme.panelItem
                  }`}
                >
                  {opt.name}
                </Link>
              ))}
            </div>
            {generalNavLinks.map((l) => (
              <Link
                key={l.name}
                href={l.path}
                className={`px-3 py-2.5 text-sm ${theme.radius} ${theme.link}`}
              >
                {l.name}
              </Link>
            ))}
            <a
              href="tel:+917554293273"
              className={`mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium ${theme.radius} ${theme.cta}`}
            >
              <Phone size={15} /> Call us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

const footerCols = [
  {
    head: 'Services',
    links: ['Tax planning', 'GST compliance', 'Statutory audit', 'Incorporation'],
  },
  { head: 'Company', links: ['About', 'Our team', 'Careers', 'Contact'] },
  { head: 'Resources', links: ['Calculators', 'Blog', 'Compliance calendar', 'Library'] },
];

export function ThemedFooter({ theme }: { theme: ChromeTheme }) {
  return (
    <footer className={theme.footer}>
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className={`mb-3 text-lg ${theme.display} ${theme.footerHeading}`}>
              Agrawal Mathur &amp; Associates
            </div>
            <p className={`max-w-xs text-sm leading-relaxed ${theme.footerText}`}>
              Chartered accountants in Roorkee, Uttarakhand. Tax, GST, audit and advisory for
              businesses across India.
            </p>
          </div>

          {footerCols.map((col) => (
            <div key={col.head}>
              <div
                className={`mb-4 text-xs font-semibold tracking-wider uppercase ${theme.footerHeading}`}
              >
                {col.head}
              </div>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <span className={`text-sm transition-colors ${theme.footerLink}`}>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className={`mt-14 flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between ${theme.footerText}`}
        >
          <span>&copy; {new Date().getFullYear()} Agrawal Mathur &amp; Associates</span>
          <Link href="/license" className={theme.footerLink}>
            Site status
          </Link>
        </div>
      </div>
    </footer>
  );
}
