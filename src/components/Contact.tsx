'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Clock, ArrowUpRight } from 'lucide-react';

const address = '123 Finance Hub, Civil Lines, Roorkee, Uttarakhand 247667';

const methods = [
  {
    icon: Phone,
    label: 'Call Now',
    value: '+91 755 429 3273',
    href: 'tel:+917554293273',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'contact@agrawalmathur.com',
    href: 'mailto:contact@agrawalmathur.com',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with our team',
    href: 'https://wa.me/917554293273',
  },
  {
    icon: MapPin,
    label: 'Get Directions',
    value: 'Civil Lines, Roorkee',
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="rounded-[2rem] md:rounded-[2.5rem] overflow-hidden relative bg-sp-dark p-8 sm:p-12 md:p-16">
          <div className="absolute inset-0 pointer-events-none opacity-[0.06]">
            <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="contact-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#00DDFF" strokeWidth="1"></path>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#contact-grid)"></rect>
            </svg>
          </div>

          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-xs font-bold uppercase tracking-widest text-sp-primary-pale mb-4">
                Get in touch
              </div>
              <h2 className="sp-display text-3xl md:text-4xl text-white leading-tight mb-5 text-balance">
                Let&rsquo;s talk about your financial goals
              </h2>
              <p className="text-white/60 leading-relaxed mb-6 max-w-md">
                Reach out for a consultation — our team typically responds within one business day.
              </p>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <Clock size={16} className="text-sp-primary-pale flex-shrink-0" />
                Mon &ndash; Sat: 10:00 AM &ndash; 6:00 PM
              </div>
              <div className="flex items-start gap-3 text-sm text-white/50 mt-3">
                <MapPin size={16} className="text-sp-primary-pale flex-shrink-0 mt-0.5" />
                {address}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="grid sm:grid-cols-2 gap-4"
            >
              {methods.map((m) => (
                <a
                  key={m.label}
                  href={m.href}
                  target={m.href.startsWith('http') ? '_blank' : undefined}
                  rel={m.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group glass-card rounded-2xl p-5 hover:bg-white/15 transition-colors flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-sp-primary flex items-center justify-center text-white">
                      <m.icon size={18} />
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-white/30 group-hover:text-sp-primary-pale transition-colors"
                    />
                  </div>
                  <div>
                    <div className="text-[0.65rem] font-bold uppercase tracking-widest text-white/40 mb-1">
                      {m.label}
                    </div>
                    <div className="text-sm font-semibold text-white">{m.value}</div>
                  </div>
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
