'use client';

import { motion } from 'framer-motion';
import { Landmark, Shield, Eye, Target, Users } from 'lucide-react';

const coreValues = [
  {
    icon: <Shield size={18} className="text-sp-primary" />,
    title: 'Integrity',
    desc: 'We uphold the highest ethical standards in every engagement, ensuring our advice is always in your best interest.',
  },
  {
    icon: <Eye size={18} className="text-sp-primary" />,
    title: 'Transparency',
    desc: 'Clear communication and honest reporting — no surprises, no fine print, no hidden complexities.',
  },
  {
    icon: <Target size={18} className="text-sp-primary" />,
    title: 'Accuracy',
    desc: 'Meticulous attention to detail ensures every figure, every filing, every statement is precisely correct.',
  },
  {
    icon: <Users size={18} className="text-sp-primary" />,
    title: 'Client Success',
    desc: 'Your financial success is our performance metric. We measure ourselves by the outcomes we deliver for you.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden elev-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80"
                alt="CA professional at work"
                loading="lazy"
                className="w-full h-[500px] object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-8 -right-8 rounded-2xl p-6 elev-3 bg-sp-dark border border-sp-primary/30"
            >
              <div className="sp-display tnum text-4xl text-sp-primary-pale mb-1">15+</div>
              <div className="font-sans text-sm text-white/80">
                Years of
                <br />
                Excellence
              </div>
            </motion.div>

            <div className="absolute -top-6 -left-6 rounded-2xl p-5 elev-2 hidden md:block bg-sp-primary text-white">
              <Landmark size={32} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-xs font-bold uppercase tracking-widest text-sp-primary mb-4">
              01 &mdash; About
            </div>

            <h2 className="sp-display text-3xl md:text-4xl text-sp-ink leading-tight mb-8 text-balance">
              Your trusted financial partner in Uttarakhand
            </h2>

            <p className="text-base text-sp-mute leading-relaxed mb-4">
              Agrawal Mathur &amp; Associates is a full-service Chartered Accountancy firm
              headquartered in Roorkee, Uttarakhand. Founded on the principles of integrity,
              precision, and client-first service, we have spent over fifteen years helping
              individuals, startups, SMEs, and large enterprises navigate the complexities of Indian
              taxation, regulatory compliance, and financial management.
            </p>
            <p className="text-base text-sp-mute leading-relaxed mb-10">
              Our multidisciplinary team of qualified CAs, tax advisors, and financial consultants
              is committed to delivering timely, accurate, and actionable advice that creates real
              value — not just compliance checkboxes.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              {coreValues.map((val) => (
                <motion.div
                  key={val.title}
                  whileHover={{ y: -5 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-sp-soft transition-colors group-hover:bg-sp-primary/10">
                    {val.icon}
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sp-ink mb-1">{val.title}</h4>
                    <p className="text-sm text-sp-mute leading-relaxed">{val.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
