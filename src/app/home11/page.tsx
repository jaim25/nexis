import type { Metadata } from 'next';
import Home11 from '@/components/home11/Home11';

export const metadata: Metadata = {
  title: 'Chartered Accountants · Agrawal Mathur & Associates (Flow Scroll Engine)',
  description:
    'Scroll-driven statutory tax compliance, GSTR-2B reconciliation, and corporate audit advisory for Indian enterprises.',
};

export default function Home11Page() {
  return <Home11 />;
}
