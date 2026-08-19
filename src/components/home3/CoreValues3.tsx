'use client';

import { motion } from 'framer-motion';
import { Shield, Eye, Globe, Award, FastForward, Users } from 'lucide-react';

const values = [
  { icon: Shield, label: 'TRUST' },
  { icon: Eye, label: 'FOCUS' },
  { icon: Globe, label: 'INTEGRITY' },
  { icon: Award, label: 'EXCELLENCE' },
  { icon: FastForward, label: 'CONSISTENCY' },
  { icon: Users, label: 'TEAM WORK' },
];

export default function CoreValues3() {
  return (
    <section id="about" className="py-20 md:py-28 bg-ws-soft relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <div className="text-xs font-extrabold uppercase tracking-[0.25em] text-ws-forest mb-3">
            DRIVING TECHNOLOGY FOR LEADING BRANDS
          </div>
          <h2 className="ws-display text-3xl sm:text-5xl text-ws-ink mb-4">Our core values</h2>
          <div className="w-16 h-1 bg-ws-lime mx-auto rounded-full" />
        </motion.div>

        {/* 6 Icons Horizontal Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {values.map((v, idx) => (
            <motion.div
              key={v.label}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="bg-white rounded-2xl p-6 elev-1 hover:elev-2 border border-ws-soft transition-all flex flex-col items-center group cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-ws-forest text-ws-lime flex items-center justify-center mb-4 group-hover:bg-ws-lime group-hover:text-ws-ink transition-all elev-1">
                <v.icon size={28} />
              </div>
              <span className="font-sans font-extrabold text-xs text-ws-ink tracking-widest uppercase">
                {v.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
