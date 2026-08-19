import type { Metadata } from 'next';
import Home9 from '@/components/home9/Home9';

export const metadata: Metadata = {
  title: 'Home 9 — Compliance As Infrastructure | Agrawal Mathur & Associates',
  description:
    'Compliance, delivered as infrastructure. Tax, GST, audit and corporate law under one engagement.',
};

export default function Home9Page() {
  return <Home9 />;
}
