import type { Metadata } from 'next';
import Hero3 from '@/components/home3/Hero3';
import CoreValues3 from '@/components/home3/CoreValues3';
import GoldenBanner3 from '@/components/home3/GoldenBanner3';
import GrowthOfClients3 from '@/components/home3/GrowthOfClients3';
import NumbersSpeak3 from '@/components/home3/NumbersSpeak3';
import Contact3 from '@/components/home3/Contact3';

export const metadata: Metadata = {
  title: 'Home 3 — What Makes Us Special | Agrawal Mathur & Associates',
  description:
    'What Makes Us Special. Leading Chartered Accountancy & financial advisory services in India — tax planning, GST compliance, audits, and business advisory.',
};

export default function Home3Page() {
  return (
    <main className="min-h-screen bg-ws-canvas">
      <Hero3 />
      <CoreValues3 />
      <GoldenBanner3 />
      <GrowthOfClients3 />
      <NumbersSpeak3 />
      <Contact3 />
    </main>
  );
}
