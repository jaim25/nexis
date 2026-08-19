'use client';

import { motion } from 'framer-motion';
import { Globe, Mail, Share2 } from 'lucide-react';
import Image from 'next/image';

const team4 = [
  {
    name: 'CA Ramesh Agrawal',
    role: 'Senior Managing Partner',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600',
    bio: '20+ years expertise in corporate tax structuring and statutory audits.',
  },
  {
    name: 'CA Sunita Mathur',
    role: 'Head of Tax Advisory',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    bio: 'Specialist in direct and indirect taxation, advance tax strategies.',
  },
  {
    name: 'CA Rohan Verma',
    role: 'Lead Audit & Assurance',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600',
    bio: 'Expert in risk assessment and internal corporate controls.',
  },
  {
    name: 'Ananya Sharma',
    role: 'ROC & Legal Specialist',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600',
    bio: 'Directs company incorporations, LLP filings, and MCA compliance.',
  },
];

export default function OurTeam4() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-extrabold uppercase tracking-[0.25em] text-nt-primary mb-2"
          >
            EXPERT ADVISORS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="nt-display text-3xl sm:text-5xl text-nt-ink"
          >
            OUR TEAM!
          </motion.h2>
          <div className="w-16 h-1 bg-nt-primary mx-auto rounded-full mt-3" />
        </div>

        {/* 4 Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team4.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -8 }}
              className="bg-nt-surface rounded-3xl overflow-hidden elev-1 hover:elev-2 border border-nt-line transition-all text-center group"
            >
              <div className="relative h-64 w-full overflow-hidden bg-nt-surface">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />

                {/* Social Overlay on Hover */}
                <div className="absolute inset-0 bg-nt-navy-deep/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white text-nt-ink flex items-center justify-center hover:bg-nt-primary transition-colors"
                    aria-label="Website"
                  >
                    <Globe size={18} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white text-nt-ink flex items-center justify-center hover:bg-nt-primary transition-colors"
                    aria-label="Share"
                  >
                    <Share2 size={18} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white text-nt-ink flex items-center justify-center hover:bg-nt-primary transition-colors"
                    aria-label="Email"
                  >
                    <Mail size={18} />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="nt-display text-lg text-nt-ink mb-1">{member.name}</h3>
                <div className="text-xs font-semibold text-nt-primary uppercase tracking-wider mb-2">
                  {member.role}
                </div>
                <p className="text-xs text-nt-slate leading-relaxed">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
