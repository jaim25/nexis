import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import PullQuote from '@/components/PullQuote';
import Services from '@/components/Services';
import Process from '@/components/Process';
import ToolsSection from '@/components/ToolsSection';
import { Deadlines, Engagements } from '@/components/Compliance';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="bg-sp-canvas">
      <Hero />
      <Stats />
      <About />
      <PullQuote />
      <Services />
      <Process />
      <ToolsSection />
      <Deadlines />
      <Engagements />
      <Faq />
      <Contact />
    </main>
  );
}
