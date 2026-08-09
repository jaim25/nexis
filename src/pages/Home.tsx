import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import ToolsSection from '../components/ToolsSection';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <ToolsSection />
    </main>
  );
}
