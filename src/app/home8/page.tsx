import type { Metadata } from 'next';
import Home8 from '@/components/home8/Home8';

export const metadata: Metadata = {
  title: 'Home 8 — Compliance On Rails | Agrawal Mathur & Associates',
  description:
    'Run your finances like a system, not a scramble. Predictable tax, GST and audit schedules with every filing reviewed twice.',
};

export default function Home8Page() {
  return <Home8 />;
}
