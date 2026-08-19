'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Clock, ArrowUpRight, Send } from 'lucide-react';

const address = '123 Finance Hub, Civil Lines, Roorkee, Uttarakhand 247667';

const methods = [
  {
    icon: Phone,
    label: 'Call Us Now',
    value: '+91 755 429 3273',
    href: 'tel:+917554293273',
  },
  {
    icon: Mail,
    label: 'Email Advisory',
    value: 'contact@agrawalmathur.com',
    href: 'mailto:contact@agrawalmathur.com',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp Chat',
    value: 'Instant WhatsApp Support',
    href: 'https://wa.me/917554293273',
  },
  {
    icon: MapPin,
    label: 'Office Location',
    value: 'Civil Lines, Roorkee',
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  },
];

export default function Contact2() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-ln-s1 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="rounded-3xl overflow-hidden relative bg-ln-s1 p-8 sm:p-12 md:p-16 border border-ln-line-2 elev-3 text-white">
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="contact2-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#5e6ad2" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#contact2-grid)" />
            </svg>
          </div>

          <div className="relative grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-ln-s1/95 text-ln-subtle border border-ln-line-2 mb-4">
                Get In Touch
              </div>

              <h2 className="ln-display text-3xl sm:text-5xl text-white leading-tight mb-5">
                Let&rsquo;s talk about your financial goals
              </h2>

              <p className="text-ln-muted text-sm sm:text-base leading-relaxed mb-8">
                Connect with our team of Service Professionals for personalized tax advisory,
                statutory audit, and incorporation services.
              </p>

              <div className="space-y-3 text-sm text-ln-muted">
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-ln-primary flex-shrink-0" />
                  <span>Mon &ndash; Sat: 10:00 AM &ndash; 6:00 PM</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-ln-primary flex-shrink-0 mt-0.5" />
                  <span>{address}</span>
                </div>
              </div>
            </motion.div>

            {/* Right Contact Cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-6 grid sm:grid-cols-2 gap-4"
            >
              {methods.map((m) => (
                <a
                  key={m.label}
                  href={m.href}
                  target={m.href.startsWith('http') ? '_blank' : undefined}
                  rel={m.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="bg-ln-s2 border border-ln-line hover:border-ln-line-2 hover:bg-ln-s3 rounded-2xl p-5 transition-all flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-ln-primary flex items-center justify-center text-white elev-1">
                      <m.icon size={20} />
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-ln-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-ln-subtle mb-1">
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
