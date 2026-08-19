import type { Metadata } from 'next';
import Hero2 from '@/components/home2/Hero2';
import Stats2 from '@/components/home2/Stats2';
import DualFeatureCards from '@/components/home2/DualFeatureCards';
import SplitFeatures from '@/components/home2/SplitFeatures';
import QualityServicesDark from '@/components/home2/QualityServicesDark';
import HowItWorks2 from '@/components/home2/HowItWorks2';
import ExpertTeam2 from '@/components/home2/ExpertTeam2';
import SubscribeBanner2 from '@/components/home2/SubscribeBanner2';
import Testimonials2 from '@/components/home2/Testimonials2';
import Faq2 from '@/components/home2/Faq2';
import Contact2 from '@/components/home2/Contact2';

export const metadata: Metadata = {
  title: 'Home 2 — Smarter Investing, Brilliantly Spending | Agrawal Mathur & Associates',
  description:
    'Smarter Investing, Brilliantly Spending. Modern Chartered Accountancy & financial advisory services — tax optimization, GST compliance, audits, and business incorporation.',
};

export default function Home2Page() {
  return (
    <main className="min-h-screen bg-ln-canvas">
      <Hero2 />
      <Stats2 />
      <DualFeatureCards />
      <SplitFeatures />
      <QualityServicesDark />
      <HowItWorks2 />
      <ExpertTeam2 />
      <SubscribeBanner2 />
      <Testimonials2 />
      <Faq2 />
      <Contact2 />
    </main>
  );
}
