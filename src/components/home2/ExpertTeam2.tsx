'use client';

import { motion } from 'framer-motion';
import { Globe, Mail, Share2 } from 'lucide-react';
import Image from 'next/image';

const teamMembers = [
  {
    name: 'CA Ramesh Agrawal',
    role: 'Senior Managing Partner',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600',
    bio: '20+ years expertise in corporate tax structuring, statutory audits, and enterprise advisory.',
  },
  {
    name: 'CA Sunita Mathur',
    role: 'Head of Tax Advisory',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    bio: 'Specialist in direct and indirect taxation, advance tax strategies, and high-value Appeals.',
  },
  {
    name: 'CA Rohan Verma',
    role: 'Lead Audit & Assurance',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600',
    bio: 'Expert in risk assessment, internal controls evaluation, and corporate governance.',
  },
  {
    name: 'Ananya Sharma',
    role: 'ROC & Legal Specialist',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600',
    bio: 'Directs company incorporations, LLP filings, DPIIT approvals, and MCA compliance.',
  },
];

export default function ExpertTeam2() {
  return (
    <section className="py-24 md:py-32 bg-ln-s1 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-ln-s3 text-ln-primary border border-ln-line-2 mb-4">
            Our Team
          </div>
          <h2 className="ln-display text-3xl sm:text-5xl text-ln-ink">Our Expert Team</h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -8 }}
              className="bg-ln-s1 rounded-3xl overflow-hidden elev-1 hover:elev-3 border border-ln-line transition-all text-center group"
            >
              {/* Photo Container */}
              <div className="relative h-72 w-full overflow-hidden bg-ln-s3">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                {/* Social Overlay on Hover */}
                <div className="absolute inset-0 bg-ln-canvas/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-ln-s1 text-ln-primary flex items-center justify-center hover:bg-ln-primary hover:text-white transition-colors"
                    aria-label="Website"
                  >
                    <Globe size={18} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-ln-s1 text-ln-primary flex items-center justify-center hover:bg-ln-primary hover:text-white transition-colors"
                    aria-label="Share profile"
                  >
                    <Share2 size={18} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-ln-s1 text-ln-primary flex items-center justify-center hover:bg-ln-primary hover:text-white transition-colors"
                    aria-label="Email member"
                  >
                    <Mail size={18} />
                  </a>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6">
                <h3 className="font-grotesk font-semibold text-xl text-ln-ink mb-1">
                  {member.name}
                </h3>
                <div className="text-xs font-semibold text-ln-primary uppercase tracking-wider mb-3">
                  {member.role}
                </div>
                <p className="text-xs text-ln-subtle leading-relaxed">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
