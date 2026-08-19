'use client';

import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';

// The marketing chrome (Header/Footer) belongs on every route except
// /dashboard (its own full-screen shell) and /portal (a client opening a
// document-request link with no context on what "Agrawal Mathur & Associates"
// the marketing header promotes even means yet — bare page, just the form).
// Kept as one small client component rather than restructuring every
// existing marketing route into a route group — root layout stays a server
// component, nothing else moves.
export function ChromeGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/dashboard') || pathname?.startsWith('/portal')) return <>{children}</>;

  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
