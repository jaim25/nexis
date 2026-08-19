import type { Metadata } from 'next';
import Home7 from '@/components/home7/Home7';

export const metadata: Metadata = {
  title: 'Home 7 — A Steady Hand | Agrawal Mathur & Associates',
  description:
    'Your accounts, handled with a steady hand. Tax, GST, audit and advisory for founders and families.',
};

export default function Home7Page() {
  return <Home7 />;
}
