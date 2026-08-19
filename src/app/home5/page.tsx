import type { Metadata } from 'next';
import Hero5 from '@/components/home5/Hero5';
import Services5 from '@/components/home5/Services5';
import Stats5 from '@/components/home5/Stats5';
import About5 from '@/components/home5/About5';
import Team5 from '@/components/home5/Team5';
import Testimonials5 from '@/components/home5/Testimonials5';
import FAQ5 from '@/components/home5/FAQ5';
import CTA5 from '@/components/home5/CTA5';

export const metadata: Metadata = {
  title: 'Home 5 — Premium Financial Advisory | Agrawal Mathur & Associates',
  description:
    'We Make Your Financial Future Crystal Clear. Premium Chartered Accountancy advisory — Tax, GST, Audit, Company Registration & Wealth Planning.',
};

export default function Home5Page() {
  return (
    <main className="min-h-screen bg-fg-canvas">
      <Hero5 />
      <Services5 />
      <Stats5 />
      <About5 />
      <Team5 />
      <Testimonials5 />
      <FAQ5 />
      <CTA5 />
    </main>
  );
}
