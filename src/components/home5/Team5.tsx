'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { User, Briefcase, MessageCircle, Mail } from 'lucide-react';

const teamMembers = [
  {
    id: 1,
    name: 'CA Rajesh Agrawal',
    title: 'Senior Partner',
  },
  {
    id: 2,
    name: 'CA Priya Mathur',
    title: 'Tax Advisory Head',
  },
  {
    id: 3,
    name: 'CA Vikram Singh',
    title: 'GST Compliance Lead',
  },
  {
    id: 4,
    name: 'CA Sneha Sharma',
    title: 'Startup Advisory',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Team5: React.FC = () => {
  return (
    <section className="py-24 bg-fg-lilac">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            className="text-sm font-bold uppercase tracking-widest mb-2"
            style={{ color: 'var(--color-fg-ink)' }}
          >
            Our Team
          </p>
          <h2 className="text-4xl md:text-5xl fg-display text-fg-ink">Meet The Experts</h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              variants={cardVariants}
              className="bg-white rounded-3xl overflow-hidden elev-1 border border-fg-line group relative"
            >
              {/* Top Image Placeholder */}
              <div
                className="relative h-[200px] w-full flex items-center justify-center transition-transform duration-500 group-hover:-translate-y-2"
                style={{ backgroundColor: 'var(--color-fg-line-soft)' }}
              >
                <User size={80} style={{ color: 'rgba(0,0,0,0.2)' }} />

                {/* Hover Overlay */}
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}
                >
                  <div className="flex space-x-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white transition-colors duration-300"
                    >
                      <Briefcase size={18} className="text-white hover:text-fg-ink" />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white transition-colors duration-300"
                    >
                      <MessageCircle size={18} className="text-white hover:text-fg-ink" />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white transition-colors duration-300"
                    >
                      <Mail size={18} className="text-white hover:text-fg-ink" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom Content */}
              <div className="p-6 text-center">
                <h3 className="fg-display text-xl text-fg-ink mb-1">{member.name}</h3>
                <p className="text-sm font-sans text-fg-mute mb-6">{member.title}</p>

                {/* Always visible social icons row (optional based on requirements, but requirement asked for "Social icons row (3 small circle buttons with hover black bg)") */}
                <div className="flex justify-center space-x-3">
                  <a
                    href="#"
                    className="w-8 h-8 rounded-full bg-fg-soft flex items-center justify-center group/icon hover:bg-fg-ink transition-colors duration-300"
                  >
                    <Briefcase
                      size={14}
                      className="text-fg-mute group-hover/icon:text-white transition-colors"
                    />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 rounded-full bg-fg-soft flex items-center justify-center group/icon hover:bg-fg-ink transition-colors duration-300"
                  >
                    <MessageCircle
                      size={14}
                      className="text-fg-mute group-hover/icon:text-white transition-colors"
                    />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 rounded-full bg-fg-soft flex items-center justify-center group/icon hover:bg-fg-ink transition-colors duration-300"
                  >
                    <Mail
                      size={14}
                      className="text-fg-mute group-hover/icon:text-white transition-colors"
                    />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Team5;
