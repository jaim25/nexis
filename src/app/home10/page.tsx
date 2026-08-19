import type { Metadata } from 'next';
import Home10 from '@/components/home10/Home10';

export const metadata: Metadata = {
  title: 'Home 10 — Money Moves, Kept Accountable | Agrawal Mathur & Associates',
  description:
    'Money moves. We keep it accountable. Tax, GST, audit and corporate advisory for growing businesses.',
};

export default function Home10Page() {
  return <Home10 />;
}
