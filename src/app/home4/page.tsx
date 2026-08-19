import type { Metadata } from 'next';
import Hero4 from '@/components/home4/Hero4';
import OurServices4 from '@/components/home4/OurServices4';
import OurStory4 from '@/components/home4/OurStory4';
import ConsultationForm4 from '@/components/home4/ConsultationForm4';
import OurTeam4 from '@/components/home4/OurTeam4';
import TestimonialSlider4 from '@/components/home4/TestimonialSlider4';
import FaqWorkflow4 from '@/components/home4/FaqWorkflow4';
import OurBlog4 from '@/components/home4/OurBlog4';
import CyanCallBar4 from '@/components/home4/CyanCallBar4';

export const metadata: Metadata = {
  title: 'Home 4 — Financial Planning & 3D Pyramid Advisory | Agrawal Mathur & Associates',
  description:
    'Financial Planning For Your Better Future. 3D Pyramid Advisory, 4-Block Core Story, Free Chalkboard Consultation, and Corporate CA Advisory.',
};

export default function Home4Page() {
  return (
    <main className="min-h-screen bg-nt-canvas">
      <Hero4 />
      <OurServices4 />
      <OurStory4 />
      <ConsultationForm4 />
      <OurTeam4 />
      <TestimonialSlider4 />
      <FaqWorkflow4 />
      <OurBlog4 />
      <CyanCallBar4 />
    </main>
  );
}
