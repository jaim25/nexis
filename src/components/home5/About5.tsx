'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Eye, Target, Award, CheckCircle2 } from 'lucide-react';

const values = [
  { id: 1, title: 'Integrity', icon: Shield, tint: 'bg-fg-lime' },
  { id: 2, title: 'Transparency', icon: Eye, tint: 'bg-fg-lilac' },
  { id: 3, title: 'Accuracy', icon: Target, tint: 'bg-fg-mint' },
  { id: 4, title: 'Excellence', icon: Award, tint: 'bg-fg-pink' },
];

const checklist = [
  'ICAI Certified Chartered Accountants',
  '15+ Years of Professional Excellence',
  'Pan-India Multi-State GST Coverage',
  'Startup & MSME Specialist Advisory',
];

const About5: React.FC = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-fg-coral">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          {/* Left Column: Values Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-sm">
              <div className="grid grid-cols-2 gap-4 relative z-10">
                {values.map((val, idx) => (
                  <motion.div
                    key={val.id}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="flex flex-col items-center justify-center w-[120px] h-[120px] bg-white rounded-3xl elev-1 border border-fg-line hover:elev-2 transition-shadow duration-300 mx-auto group relative overflow-hidden"
                  >
                    {/* Top border on hover */}
                    <div
                      className="absolute top-0 left-0 right-0 h-0 group-hover:h-[3px] transition-all duration-300"
                      style={{ backgroundColor: 'var(--color-fg-ink)' }}
                    />

                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${val.tint}`}
                    >
                      <val.icon size={20} className="text-fg-ink" />
                    </div>
                    <span className="font-bold text-sm uppercase text-fg-ink tracking-wider">
                      {val.title}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* AMA Badge Overlay */}
              <div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full flex items-center justify-center elev-1 border-4 border-fg-line"
                style={{ backgroundColor: 'var(--color-fg-ink)' }}
              >
                <span className="text-white fg-display text-lg">AMA</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Story Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col space-y-6"
          >
            <div>
              <p
                className="text-sm font-bold uppercase tracking-widest mb-2"
                style={{ color: 'var(--color-fg-ink)' }}
              >
                About Us
              </p>
              <h2 className="text-4xl md:text-5xl fg-display text-fg-ink leading-tight">
                Our Story
              </h2>
            </div>

            <p className="text-fg-mute text-lg leading-relaxed font-sans">
              Founded over 15 years ago, Agrawal Mathur & Associates (AMA) has grown from a
              specialized practice in Roorkee to a comprehensive chartered accountancy firm serving
              clients nationwide. We believe in empowering businesses with robust financial
              strategies.
            </p>
            <p className="text-fg-mute text-lg leading-relaxed font-sans">
              Our headquarters in Roorkee serves as the innovation hub for our advisory services. By
              combining deep technical knowledge with a modern, client-first approach, we simplify
              complex regulatory landscapes for enterprises, startups, and MSMEs.
            </p>

            <ul className="space-y-4 pt-2 pb-4">
              {checklist.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle2
                    size={24}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: 'var(--color-fg-ink)' }}
                  />
                  <span className="text-fg-mute font-medium font-sans">{item}</span>
                </li>
              ))}
            </ul>

            <div>
              <a
                href="#team"
                className="inline-flex items-center justify-center px-8 py-3.5 text-white font-medium rounded-lg hover:opacity-90 transition-opacity duration-300 elev-1"
                style={{ backgroundColor: 'var(--color-fg-ink)' }}
              >
                Meet Our Team &rarr;
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About5;
