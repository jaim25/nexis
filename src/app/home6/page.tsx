import type { Metadata } from 'next';
import Home6 from '@/components/home6/Home6';

export const metadata: Metadata = {
  title: 'Home 6 — Financial Clarity, Engineered | Agrawal Mathur & Associates',
  description:
    'Financial clarity, engineered. Chartered accountancy for people who would rather not think about chartered accountancy.',
};

export default function Home6Page() {
  return <Home6 />;
}
